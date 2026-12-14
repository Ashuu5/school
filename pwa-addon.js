const crypto = require('crypto');

module.exports = function registerPwaAddon(app, deps) {
  const { auth, masterDb, masterReady, sendOwnerEmail } = deps;

  const PWA_DEFAULTS = {
    primary_domain: '',
    url_style: 'query',
    default_pwa_enabled: true,
    default_apk_enabled: false,
    min_app_version: '1.0.0'
  };

  let pwaInitDone = false;
  async function ensurePwaMaster() {
    await masterReady;
    if (pwaInitDone) return;
    await masterDb.batch([
      `CREATE TABLE IF NOT EXISTS saas_config(key TEXT PRIMARY KEY, value TEXT)`,
      `CREATE TABLE IF NOT EXISTS distribution_audit_logs(id INTEGER PRIMARY KEY AUTOINCREMENT, school_id INTEGER, school_slug TEXT, actor TEXT, target_scope TEXT, field TEXT, old_value TEXT, new_value TEXT, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS leads(id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT, name TEXT, school_name TEXT, whatsapp TEXT, country TEXT, students_range TEXT, source TEXT, status TEXT DEFAULT 'new', created_at TEXT)`
    ], 'write');

    const alterCols = [
      `ALTER TABLE super_schools ADD COLUMN pwa_enabled INTEGER`,
      `ALTER TABLE super_schools ADD COLUMN apk_enabled INTEGER`,
      `ALTER TABLE super_schools ADD COLUMN apk_build_status TEXT DEFAULT ''`,
      `ALTER TABLE super_schools ADD COLUMN pwa_short_name TEXT DEFAULT ''`,
      `ALTER TABLE super_schools ADD COLUMN theme_color TEXT DEFAULT '#19472F'`,
      `ALTER TABLE super_schools ADD COLUMN custom_domain TEXT DEFAULT ''`,
      `ALTER TABLE super_schools ADD COLUMN icon_192 TEXT DEFAULT ''`,
      `ALTER TABLE super_schools ADD COLUMN icon_512 TEXT DEFAULT ''`,
      `ALTER TABLE super_schools ADD COLUMN icon_maskable_512 TEXT DEFAULT ''`,
      `ALTER TABLE super_schools ADD COLUMN icon_apple_180 TEXT DEFAULT ''`,
      `ALTER TABLE pending_signups ADD COLUMN pwa_short_name TEXT DEFAULT ''`,
      `ALTER TABLE pending_signups ADD COLUMN theme_color TEXT DEFAULT '#19472F'`,
      `ALTER TABLE pending_signups ADD COLUMN icon_192 TEXT DEFAULT ''`,
      `ALTER TABLE pending_signups ADD COLUMN icon_512 TEXT DEFAULT ''`,
      `ALTER TABLE pending_signups ADD COLUMN icon_maskable_512 TEXT DEFAULT ''`,
      `ALTER TABLE pending_signups ADD COLUMN icon_apple_180 TEXT DEFAULT ''`
    ];
    for (const sql of alterCols) { try { await masterDb.execute(sql); } catch (e) {} }

    const bf = await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='phase1_dist_backfill'" }).catch(() => ({ rows: [] }));
    if (!bf.rows.length) {
      await masterDb.execute("UPDATE super_schools SET pwa_enabled=COALESCE(pwa_enabled,1), apk_enabled=COALESCE(apk_enabled,1)").catch(() => {});
      await masterDb.execute("UPDATE super_schools SET apk_build_status=COALESCE(NULLIF(apk_build_status,''),apk_status,'none')").catch(() => {});
      await masterDb.execute({ sql: "INSERT OR REPLACE INTO saas_config(key,value) VALUES('phase1_dist_backfill','1')" }).catch(() => {});
    }
    const cfgRow = await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='pwa_settings'" }).catch(() => ({ rows: [] }));
    if (!cfgRow.rows.length) {
      await masterDb.execute({ sql: "INSERT OR REPLACE INTO saas_config(key,value) VALUES('pwa_settings',?)", args: [JSON.stringify(PWA_DEFAULTS)] }).catch(() => {});
    }
    pwaInitDone = true;
  }

  async function getPwaSettings() {
    await ensurePwaMaster();
    const r = await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='pwa_settings'" }).catch(() => ({ rows: [] }));
    if (!r.rows.length) return { ...PWA_DEFAULTS };
    try { return { ...PWA_DEFAULTS, ...JSON.parse(r.rows[0].value || '{}') }; } catch (e) { return { ...PWA_DEFAULTS }; }
  }

  async function savePwaSettings(next) {
    await ensurePwaMaster();
    const merged = { ...PWA_DEFAULTS, ...next };
    await masterDb.execute({ sql: "INSERT OR REPLACE INTO saas_config(key,value) VALUES('pwa_settings',?)", args: [JSON.stringify(merged)] });
    return merged;
  }

  function resolveEffectiveDist(schoolRow, pwaCfg) {
    const pwaInh = schoolRow?.pwa_enabled === null || schoolRow?.pwa_enabled === undefined || schoolRow?.pwa_enabled === '';
    const apkInh = schoolRow?.apk_enabled === null || schoolRow?.apk_enabled === undefined || schoolRow?.apk_enabled === '';
    return {
      pwa_enabled: pwaInh ? !!pwaCfg.default_pwa_enabled : Number(schoolRow.pwa_enabled) === 1,
      apk_enabled: apkInh ? !!pwaCfg.default_apk_enabled : Number(schoolRow.apk_enabled) === 1,
      pwa_inherited: pwaInh,
      apk_inherited: apkInh,
      apk_build_status: String(schoolRow?.apk_build_status || schoolRow?.apk_status || 'none')
    };
  }

  function getApkSigningSecret() {
    return String(process.env.APK_SIGNING_SECRET || process.env.VAULT_SECRET || process.env.TURSO_API_TOKEN || 'sf-apk-sign-2026');
  }

  function signApkToken(slug, expMs) {
    return crypto.createHmac('sha256', getApkSigningSecret()).update(`${slug}:${expMs}`).digest('hex').slice(0, 32);
  }

  function buildSignedApkUrl(slug, ttlMs = 30 * 60 * 1000) {
    const clean = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    const exp = Date.now() + ttlMs;
    const sig = signApkToken(clean, exp);
    return `/api/apk/${encodeURIComponent(clean)}?exp=${exp}&sig=${sig}`;
  }

  function verifySignedApkParams(slug, exp, sig) {
    if (!exp || !sig) return false;
    const expNum = Number(exp);
    if (!Number.isFinite(expNum) || Date.now() > expNum) return false;
    const expected = signApkToken(slug, expNum);
    try { return crypto.timingSafeEqual(Buffer.from(String(sig)), Buffer.from(expected)); } catch (e) { return false; }
  }

  async function resolvePlatformBase(req) {
    const pCfg = await getPwaSettings();
    if (pCfg.primary_domain && pCfg.primary_domain.trim()) {
      const d = pCfg.primary_domain.trim().replace(/\/+$/, '');
      return /^https?:\/\//i.test(d) ? d : `https://${d}`;
    }
    if (process.env.PUBLIC_BASE_URL) return process.env.PUBLIC_BASE_URL.trim().replace(/\/+$/, '');
    const mainRow = (await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='main'" }).catch(() => ({ rows: [] }))).rows[0];
    if (mainRow) {
      try { const mc = JSON.parse(mainRow.value || '{}'); if (mc.platform_url?.trim()) return mc.platform_url.trim().replace(/\/+$/, ''); } catch (e) {}
    }
    if (process.env.APP_BASE_URL) return process.env.APP_BASE_URL.trim().replace(/\/+$/, '');
    const proto = (req && req.headers['x-forwarded-proto']) || (req && req.protocol) || 'https', host = (req && req.get('host')) || '';
    return host ? `${proto}://${host}` : '';
  }

  async function logDistributionAudit(schoolId, schoolSlug, actor, targetScope, field, oldVal, newVal) {
    try {
      await ensurePwaMaster();
      await masterDb.execute({
        sql: 'INSERT INTO distribution_audit_logs(school_id,school_slug,actor,target_scope,field,old_value,new_value,created_at) VALUES(?,?,?,?,?,?,?,?)',
        args: [Number(schoolId || 0), String(schoolSlug || ''), String(actor || 'SuperAdmin'), String(targetScope || 'school'), String(field), String(oldVal), String(newVal), new Date().toISOString()]
      });
    } catch (e) {}
  }

  async function notifyApkBuildFailure(schoolRow, errMsg) {
    try {
      if (sendOwnerEmail) {
        sendOwnerEmail(`❌ APK Build Failed: ${schoolRow.name} (${schoolRow.slug})`, `<p>School: <b>${schoolRow.name}</b> (${schoolRow.slug})<br>Error: ${String(errMsg || 'Unknown')}</p>`).catch(() => {});
      }
    } catch (e) {}
  }

  async function checkApkReleaseReadyPwa(slug) {
    const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder', headers = { 'User-Agent': 'SchoolHub-Server' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}/releases/tags/school-${encodeURIComponent(slug)}`, { headers });
      if (!r.ok) return null;
      const d = await r.json(), a = (d.assets || []).find(x => String(x.name).endsWith('.apk'));
      if (a) return { ready: true, apkUrl: a.browser_download_url };
    } catch (e) {}
    return null;
  }

  async function triggerApkBuildDirect(schoolRow, req) {
    const ghToken = process.env.GITHUB_TOKEN, repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder', workflow = process.env.GITHUB_APK_WORKFLOW || 'build-apk.yml';
    try {
      if (!ghToken) throw new Error('Set GITHUB_TOKEN in Vercel Environment Variables.');
      const portalUrl = await resolvePlatformBase(req);
      if (!portalUrl) throw new Error('Set PUBLIC_BASE_URL or Platform URL.');
      await masterDb.execute({ sql: "UPDATE super_schools SET apk_build_status='queued' WHERE id=?", args: [schoolRow.id] }).catch(() => {});
      const res = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${workflow}/dispatches`, {
        method: 'POST', headers: { Authorization: `Bearer ${ghToken}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ref: 'main', inputs: { portal_url: portalUrl, school_slug: String(schoolRow.slug), school_name: String(schoolRow.name || '').slice(0, 40) } })
      });
      if (!res.ok) throw new Error(`GitHub APK Trigger Failed (${res.status})`);
      await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='building', apk_build_status='building', last_apk_build_at=? WHERE id=?", args: [new Date().toISOString(), schoolRow.id] });
      return { portalUrl };
    } catch (err) {
      await masterDb.execute({ sql: "UPDATE super_schools SET apk_build_status='failed' WHERE id=?", args: [schoolRow.id] }).catch(() => {});
      notifyApkBuildFailure(schoolRow, err.message);
      throw err;
    }
  }

  app.locals.pwaGate = {
    getPwaSettings,
    resolveEffectiveDist,
    buildSignedApkUrl,
    notifyApkBuildFailure,
    async isApkEnabledForSchool(schoolRow) {
      if (!schoolRow) return false;
      const cfg = await getPwaSettings();
      return resolveEffectiveDist(schoolRow, cfg).apk_enabled;
    },
    async isPwaEnabledForSchool(schoolRow) {
      if (!schoolRow) return false;
      const cfg = await getPwaSettings();
      return resolveEffectiveDist(schoolRow, cfg).pwa_enabled;
    },
    async handleApkDownload(req, res) {
      try {
        await ensurePwaMaster();
        const slug = String(req.params.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
        if (!slug) return res.status(404).send('Invalid school');
        const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [slug] })).rows[0];
        if (!sc || sc.status === 'locked') return res.status(403).send('School unavailable');
        const cfg = await getPwaSettings();
        const eff = resolveEffectiveDist(sc, cfg);
        if (!eff.apk_enabled) return res.status(403).send('APK download is disabled for this school.');
        const hasSig = req.query.sig !== undefined || req.query.exp !== undefined;
        if (hasSig || process.env.APK_STRICT_SIGNED === '1') {
          if (!verifySignedApkParams(slug, req.query.exp, req.query.sig)) {
            return res.status(403).send('Signed APK link is invalid or expired. Please refresh the portal.');
          }
        }
        const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder';
        return res.redirect(302, `https://github.com/${repo}/releases/download/school-${slug}/${slug}-school.apk`);
      } catch (e) { return res.status(500).send(e.message); }
    }
  };

  ensurePwaMaster().catch(console.error);
  app.use('/api/ping', async (req, res, next) => { try { await ensurePwaMaster(); } catch (e) {} next(); });

  // Non-invasive interceptors so saas-addon.js does not need route edits
  app.use('/api/saas/superadmin/school/:id/build-apk', async (req, res, next) => {
    if (req.method !== 'POST') return next();
    try {
      await ensurePwaMaster();
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] })).rows[0];
      if (sc && !(await app.locals.pwaGate.isApkEnabledForSchool(sc))) {
        return res.status(403).json({ error: 'APK is disabled for this school.' });
      }
    } catch (e) {}
    next();
  });

  app.use('/api/saas/school-billing-apk', async (req, res, next) => {
    try {
      const cfg = await getPwaSettings();
      const origJson = res.json.bind(res);
      res.json = body => {
        if (body && body.school && body.apk) {
          const eff = resolveEffectiveDist(body._rawSchool || body.school, cfg);
          body.distribution = eff;
          if (!eff.apk_enabled) body.apk = { ...body.apk, enabled: false, status: 'disabled', downloadUrl: '' };
          else body.apk = { ...body.apk, enabled: true, downloadUrl: body.apk.downloadUrl ? buildSignedApkUrl(body.school.slug) : '' };
        }
        return origJson(body);
      };
    } catch (e) {}
    next();
  });

  app.use('/api/saas/check-signup-status', async (req, res, next) => {
    try {
      const cfg = await getPwaSettings();
      const key = String(req.body?.ref_or_slug || '').trim();
      let sc = null;
      if (key) {
        sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE UPPER(ref_code)=UPPER(?) OR LOWER(slug)=LOWER(?) LIMIT 1', args: [key, key] })).rows[0] || null;
      }
      const origJson = res.json.bind(res);
      res.json = body => {
        if (body && body.status === 'approved') {
          const eff = sc ? resolveEffectiveDist(sc, cfg) : { pwa_enabled: !!cfg.default_pwa_enabled, apk_enabled: !!cfg.default_apk_enabled };
          body.pwa_enabled = eff.pwa_enabled;
          body.apk_enabled = eff.apk_enabled;
          if (!eff.apk_enabled) { body.apk_url = ''; body.apk_ready = false; }
          else if (body.slug) { body.apk_url = buildSignedApkUrl(body.slug); }
        }
        return origJson(body);
      };
    } catch (e) {}
    next();
  });

  // ---- SUPERADMIN DISTRIBUTION APIs ----
  app.get('/api/pwa/superadmin/distribution', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const cfg = await getPwaSettings();
      const schools = (await masterDb.execute("SELECT id, name, slug, status, plan_status, apk_status, apk_build_status, pwa_enabled, apk_enabled, pwa_short_name, theme_color, custom_domain, last_apk_build_at FROM super_schools WHERE slug!='demo' ORDER BY id ASC")).rows;
      const audits = (await masterDb.execute('SELECT * FROM distribution_audit_logs ORDER BY id DESC LIMIT 100')).rows;
      const enriched = schools.map(s => ({ ...s, effective: resolveEffectiveDist(s, cfg) }));
      res.json({ defaults: cfg, schools: enriched, audits });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/pwa/superadmin/distribution-defaults', auth(['SuperAdmin']), async (req, res) => {
    try {
      const oldCfg = await getPwaSettings();
      const nextCfg = { ...oldCfg };
      if (req.body.default_pwa_enabled !== undefined) nextCfg.default_pwa_enabled = !!req.body.default_pwa_enabled;
      if (req.body.default_apk_enabled !== undefined) nextCfg.default_apk_enabled = !!req.body.default_apk_enabled;
      await savePwaSettings(nextCfg);
      const actor = req.sess.name || req.sess.user || 'SuperAdmin';
      if (oldCfg.default_pwa_enabled !== nextCfg.default_pwa_enabled) {
        await logDistributionAudit(0, 'GLOBAL', actor, 'global_default', 'default_pwa_enabled', String(oldCfg.default_pwa_enabled), String(nextCfg.default_pwa_enabled));
      }
      if (oldCfg.default_apk_enabled !== nextCfg.default_apk_enabled) {
        await logDistributionAudit(0, 'GLOBAL', actor, 'global_default', 'default_apk_enabled', String(oldCfg.default_apk_enabled), String(nextCfg.default_apk_enabled));
      }
      res.json({ ok: 1, defaults: nextCfg });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/pwa/superadmin/school/:id/distribution', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const sid = Number(req.params.id);
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const cfg = await getPwaSettings();
      const oldEff = resolveEffectiveDist(sc, cfg);
      const actor = req.sess.name || req.sess.user || 'SuperAdmin';

      const parseTri = v => (v === null || v === undefined || v === 'inherit' || v === '') ? null : (v === true || v === 1 || v === '1' || v === 'true' ? 1 : 0);
      const nextPwa = req.body.pwa_enabled !== undefined ? parseTri(req.body.pwa_enabled) : sc.pwa_enabled;
      const nextApk = req.body.apk_enabled !== undefined ? parseTri(req.body.apk_enabled) : sc.apk_enabled;

      await masterDb.execute({ sql: 'UPDATE super_schools SET pwa_enabled=?, apk_enabled=? WHERE id=?', args: [nextPwa, nextApk, sid] });
      const updated = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      const newEff = resolveEffectiveDist(updated, cfg);

      if (req.body.pwa_enabled !== undefined && (String(sc.pwa_enabled) !== String(nextPwa) || oldEff.pwa_enabled !== newEff.pwa_enabled)) {
        await logDistributionAudit(sid, sc.slug, actor, 'school', 'pwa_enabled', `${oldEff.pwa_enabled} (${oldEff.pwa_inherited ? 'inherited' : 'override'})`, `${newEff.pwa_enabled} (${newEff.pwa_inherited ? 'inherited' : 'override'})`);
      }
      if (req.body.apk_enabled !== undefined && (String(sc.apk_enabled) !== String(nextApk) || oldEff.apk_enabled !== newEff.apk_enabled)) {
        await logDistributionAudit(sid, sc.slug, actor, 'school', 'apk_enabled', `${oldEff.apk_enabled} (${oldEff.apk_inherited ? 'inherited' : 'override'})`, `${newEff.apk_enabled} (${newEff.apk_inherited ? 'inherited' : 'override'})`);
      }
      res.json({ ok: 1, effective: newEff });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/pwa/superadmin/school/:id/build-apk', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const sid = Number(req.params.id);
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const cfg = await getPwaSettings();
      const eff = resolveEffectiveDist(sc, cfg);
      if (!eff.apk_enabled) return res.status(403).json({ error: 'APK is OFF for this school. Enable APK first.' });
      const info = await triggerApkBuildDirect(sc, req);
      res.json({ ok: 1, status: 'building', message: `APK Build started for "${sc.slug}" (${info.portalUrl})` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/pwa/superadmin/school/:id/apk-status', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const sid = Number(req.params.id);
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const cfg = await getPwaSettings();
      const eff = resolveEffectiveDist(sc, cfg);
      let status = eff.apk_build_status || sc.apk_status || 'none';
      if (eff.apk_enabled && (status === 'building' || status === 'queued')) {
        const rel = await checkApkReleaseReadyPwa(sc.slug);
        if (rel?.ready) {
          status = 'ready';
          await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='ready', apk_build_status='ready' WHERE id=?", args: [sid] });
        }
      }
      res.json({ apk_enabled: eff.apk_enabled, pwa_enabled: eff.pwa_enabled, status, downloadUrl: (eff.apk_enabled && status === 'ready') ? buildSignedApkUrl(sc.slug) : '' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/pwa/signed-apk-url/:slug', auth(['SuperAdmin', 'Admin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const slug = String(req.params.slug || '').trim().toLowerCase();
      if (req.sess.role === 'Admin' && req.school?.slug !== slug) return res.status(403).json({ error: 'Forbidden' });
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [slug] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const cfg = await getPwaSettings();
      const eff = resolveEffectiveDist(sc, cfg);
      if (!eff.apk_enabled) return res.status(403).json({ error: 'APK is disabled for this school' });
      res.json({ url: buildSignedApkUrl(sc.slug), expires_in_sec: 1800 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  return { ensurePwaMaster, getPwaSettings, resolveEffectiveDist, buildSignedApkUrl };
};