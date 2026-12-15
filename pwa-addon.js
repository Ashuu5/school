const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

module.exports = function registerPwaAddon(app, deps) {
  const { auth, masterDb, masterReady, getSchoolClient, sendOwnerEmail } = deps;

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

  function normalizeOrigin(raw) {
    const s = String(raw || '').trim().replace(/\/+$/, '');
    if (!s) return '';
    return /^https?:\/\//i.test(s) ? s : `https://${s}`;
  }

  async function resolvePlatformBase(req, pCfgOverride = null) {
    const pCfg = pCfgOverride || await getPwaSettings();
    if (process.env.PUBLIC_BASE_URL && process.env.PUBLIC_BASE_URL.trim()) {
      return normalizeOrigin(process.env.PUBLIC_BASE_URL);
    }
    if (pCfg.primary_domain && pCfg.primary_domain.trim()) {
      return normalizeOrigin(pCfg.primary_domain);
    }
    const mainRow = (await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='main'" }).catch(() => ({ rows: [] }))).rows[0];
    if (mainRow) {
      try { const mc = JSON.parse(mainRow.value || '{}'); if (mc.platform_url?.trim()) return normalizeOrigin(mc.platform_url); } catch (e) {}
    }
    if (process.env.APP_BASE_URL) return normalizeOrigin(process.env.APP_BASE_URL);
    const proto = (req && req.headers['x-forwarded-proto']) || (req && req.protocol) || 'https', host = (req && req.get('host')) || '';
    return host ? `${proto}://${host}` : '';
  }

  function buildSchoolUrls(slug, schoolRow, pCfg, baseUrl) {
    const clean = String(slug || 'default').trim().toLowerCase();
    const base = normalizeOrigin(baseUrl);
    const customDom = schoolRow?.custom_domain ? normalizeOrigin(schoolRow.custom_domain) : '';
    const style = pCfg?.url_style || 'query';
    let portalUrl = `${base}/?school=${encodeURIComponent(clean)}`;
    let installUrl = `${base}/${encodeURIComponent(clean)}/install`;
    let startUrl = `/?school=${encodeURIComponent(clean)}`;
    let scope = '/';

    if (customDom) {
      portalUrl = `${customDom}/`;
      installUrl = `${customDom}/${encodeURIComponent(clean)}/install`;
      startUrl = `/?school=${encodeURIComponent(clean)}`;
      scope = '/';
    } else if (style === 'subdomain' && base) {
      try {
        const u = new URL(base);
        const hostNoWww = u.host.replace(/^www\./i, '');
        if (!hostNoWww.endsWith('.vercel.app') && !hostNoWww.startsWith('localhost')) {
          portalUrl = `${u.protocol}//${clean}.${hostNoWww}/`;
          installUrl = `${u.protocol}//${clean}.${hostNoWww}/${encodeURIComponent(clean)}/install`;
          startUrl = `/?school=${encodeURIComponent(clean)}`;
          scope = '/';
        } else {
          portalUrl = `${base}/${encodeURIComponent(clean)}`;
          startUrl = `/${encodeURIComponent(clean)}/?school=${encodeURIComponent(clean)}`;
          scope = `/${encodeURIComponent(clean)}/`;
        }
      } catch (e) {}
    } else if (style === 'path') {
      portalUrl = clean === 'default' ? `${base}/` : `${base}/${encodeURIComponent(clean)}`;
      installUrl = `${base}/${encodeURIComponent(clean)}/install`;
      startUrl = clean === 'default' ? '/' : `/${encodeURIComponent(clean)}/?school=${encodeURIComponent(clean)}`;
      scope = clean === 'default' ? '/' : `/${encodeURIComponent(clean)}/`;
    }
    const pwaQrUrl = `${base}/api/pwa/qr/${encodeURIComponent(clean)}`;
    return { portalUrl, installUrl, pwaQrUrl, startUrl, scope, baseUrl: base };
  }

  function deriveShortName(name, customShort) {
    const raw = String(customShort || '').trim();
    if (raw) return raw.slice(0, 12);
    const clean = String(name || 'SchoolField').trim();
    return clean.slice(0, 12) || 'SchoolField';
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
    return `/api/apk/${encodeURIComponent(clean)}?exp=${exp}&sig=${signApkToken(clean, exp)}`;
  }
  function verifySignedApkParams(slug, exp, sig) {
    if (!exp || !sig) return false;
    const expNum = Number(exp);
    if (!Number.isFinite(expNum) || Date.now() > expNum) return false;
    const expected = signApkToken(slug, expNum);
    try { return crypto.timingSafeEqual(Buffer.from(String(sig)), Buffer.from(expected)); } catch (e) { return false; }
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
      if (!portalUrl) throw new Error('Set PUBLIC_BASE_URL or Primary Domain.');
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

  function isSafePngOrImg(s) {
    if (!s) return false;
    return /^data:image\/(png|jpe?g|webp);base64,[a-zA-Z0-9+/=\s]+$/i.test(String(s).trim()) && String(s).length <= 2 * 1024 * 1024;
  }

  app.locals.pwaGate = {
    getPwaSettings,
    resolveEffectiveDist,
    buildSignedApkUrl,
    notifyApkBuildFailure,
    buildSchoolUrls,
    resolvePlatformBase,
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

  // ---- DYNAMIC MANIFEST (PER SCHOOL, 404 WHEN UNKNOWN / LOCKED / PWA OFF) ----
  async function serveDynamicManifest(req, res) {
    try {
      await ensurePwaMaster();
      const rawSlug = String(req.query.slug || req.query.school || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      const sc = rawSlug
        ? (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [rawSlug] })).rows[0]
        : (await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC LIMIT 1')).rows[0];
      if (!sc || sc.status === 'locked') return res.status(404).json({ error: 'School not found or suspended' });
      const cfg = await getPwaSettings();
      const eff = resolveEffectiveDist(sc, cfg);
      if (!eff.pwa_enabled) return res.status(404).json({ error: 'PWA disabled for this school' });

      const base = await resolvePlatformBase(req, cfg);
      const urls = buildSchoolUrls(sc.slug, sc, cfg, base);
      const shortName = deriveShortName(sc.name, sc.pwa_short_name);
      const theme = /^#[0-9a-f]{6}$/i.test(sc.theme_color || '') ? sc.theme_color : '#19472F';

      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=60');
      res.json({
        id: `schoolfield-${sc.slug}`,
        name: sc.name || 'SchoolField Portal',
        short_name: shortName,
        start_url: urls.startUrl,
        scope: urls.scope,
        display: 'standalone',
        orientation: 'portrait',
        lang: 'en',
        background_color: '#F7F1E3',
        theme_color: theme,
        icons: [
          { src: `/api/pwa/icon/${encodeURIComponent(sc.slug)}/192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: `/api/pwa/icon/${encodeURIComponent(sc.slug)}/512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: `/api/pwa/icon/${encodeURIComponent(sc.slug)}/maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  }
  app.get('/api/manifest', serveDynamicManifest);
  app.get('/api/saas/manifest.json', serveDynamicManifest);

  // ---- PER-SCHOOL ICONS ENDPOINT (SERVES PADDED STORED ICON OR SCHOOL LOGO OR DEFAULT) ----
  app.get('/api/pwa/icon/:slug/:file', async (req, res) => {
    try {
      await ensurePwaMaster();
      const slug = String(req.params.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      const file = String(req.params.file || '192.png').toLowerCase();
      const sc = (await masterDb.execute({ sql: 'SELECT id, slug, db_url, db_token, icon_192, icon_512, icon_maskable_512, icon_apple_180 FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [slug] })).rows[0];
      let dataUrl = '';
      if (sc) {
        if (file.includes('180')) dataUrl = sc.icon_apple_180 || sc.icon_192 || '';
        else if (file.includes('maskable')) dataUrl = sc.icon_maskable_512 || sc.icon_512 || '';
        else if (file.includes('512')) dataUrl = sc.icon_512 || sc.icon_192 || '';
        else dataUrl = sc.icon_192 || sc.icon_512 || '';

        if (!dataUrl && getSchoolClient) {
          try {
            const sdb = await getSchoolClient(sc);
            dataUrl = (await sdb.execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || '';
          } catch (e) {}
        }
      }
      if (dataUrl && /^data:image\/([^;]+);base64,(.+)$/i.test(dataUrl)) {
        const m = dataUrl.match(/^data:image\/([^;]+);base64,(.+)$/i);
        res.setHeader('Content-Type', `image/${m[1] === 'jpg' ? 'jpeg' : m[1]}`);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.send(Buffer.from(m[2], 'base64'));
      }
      const fallbackFile = path.join(__dirname, 'public', file.includes('512') ? 'icon-512.png' : 'icon-192.png');
      if (fs.existsSync(fallbackFile)) {
        res.setHeader('Content-Type', 'image/png');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.sendFile(fallbackFile);
      }
      res.status(404).end();
    } catch (e) { res.status(404).end(); }
  });

  // ---- ON-DEMAND DOMAIN-PROOF QR ENDPOINT ----
  app.get('/api/pwa/qr/:slug', async (req, res) => {
    try {
      await ensurePwaMaster();
      const slug = String(req.params.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (!slug) return res.status(400).send('Invalid slug');
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [slug] })).rows[0];
      const cfg = await getPwaSettings();
      const base = await resolvePlatformBase(req, cfg);
      const eff = sc ? resolveEffectiveDist(sc, cfg) : { pwa_enabled: true, apk_enabled: false };
      const urls = buildSchoolUrls(slug, sc, cfg, base);
      const target = req.query.mode === 'portal' ? urls.portalUrl : (eff.pwa_enabled ? urls.installUrl : urls.portalUrl);
      const qrRes = await fetch(`https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=12&data=${encodeURIComponent(target)}`);
      if (!qrRes.ok) return res.status(502).send('QR error');
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'no-store');
      if (req.query.download === '1') res.setHeader('Content-Disposition', `attachment; filename="${slug}-pwa-qr.png"`);
      res.send(Buffer.from(await qrRes.arrayBuffer()));
    } catch (e) { res.status(500).send(e.message); }
  });

  // ---- SAVE GENERATED PADDED ICONS (ADMIN ON UPLOAD OR SUPERADMIN BACKFILL) ----
  app.put('/api/pwa/school-icons', auth(['Admin', 'SuperAdmin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const sid = req.sess.role === 'SuperAdmin' ? Number(req.body.school_id || 0) : Number(req.sess.school_id || 0);
      if (!sid) return res.status(400).json({ error: 'School ID required' });
      const { icon_192, icon_512, icon_maskable_512, icon_apple_180, pwa_short_name, theme_color } = req.body;
      for (const img of [icon_192, icon_512, icon_maskable_512, icon_apple_180]) {
        if (img && !isSafePngOrImg(img)) return res.status(400).json({ error: 'Invalid icon format' });
      }
      await masterDb.execute({
        sql: `UPDATE super_schools SET icon_192=COALESCE(NULLIF(?,''),icon_192), icon_512=COALESCE(NULLIF(?,''),icon_512), icon_maskable_512=COALESCE(NULLIF(?,''),icon_maskable_512), icon_apple_180=COALESCE(NULLIF(?,''),icon_apple_180), pwa_short_name=COALESCE(NULLIF(?,''),pwa_short_name), theme_color=COALESCE(NULLIF(?,''),theme_color) WHERE id=?`,
        args: [icon_192 || '', icon_512 || '', icon_maskable_512 || '', icon_apple_180 || '', String(pwa_short_name || '').slice(0, 12), String(theme_color || '').slice(0, 20), sid]
      });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // ---- NON-INVASIVE INTERCEPTORS ON EXISTING ENDPOINTS ----
  app.use('/api/saas/superadmin/school/:id/build-apk', async (req, res, next) => {
    if (req.method !== 'POST') return next();
    try {
      await ensurePwaMaster();
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] })).rows[0];
      if (sc && !(await app.locals.pwaGate.isApkEnabledForSchool(sc))) return res.status(403).json({ error: 'APK is disabled for this school.' });
    } catch (e) {}
    next();
  });

  app.use('/api/saas/bootstrap', async (req, res, next) => {
    try {
      const cfg = await getPwaSettings();
      const base = await resolvePlatformBase(req, cfg);
      const reqSlug = String(req.query.school || req.headers['x-school'] || '').trim().toLowerCase();
      const sc = reqSlug ? (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [reqSlug] })).rows[0] : null;
      const origJson = res.json.bind(res);
      res.json = body => {
        if (body && typeof body === 'object') {
          const eff = sc ? resolveEffectiveDist(sc, cfg) : { pwa_enabled: !!cfg.default_pwa_enabled, apk_enabled: !!cfg.default_apk_enabled };
          const urls = buildSchoolUrls(sc?.slug || reqSlug || 'default', sc, cfg, base);
          body.pwa = {
            ...eff,
            primary_base_url: base,
            url_style: cfg.url_style || 'query',
            min_app_version: cfg.min_app_version || '1.0.0',
            short_name: sc ? deriveShortName(sc.name, sc.pwa_short_name) : 'SchoolField',
            theme_color: sc?.theme_color || '#19472F',
            ...urls
          };
        }
        return origJson(body);
      };
    } catch (e) {}
    next();
  });

  app.use('/api/saas/school-billing-apk', async (req, res, next) => {
    try {
      const cfg = await getPwaSettings();
      const base = await resolvePlatformBase(req, cfg);
      const origJson = res.json.bind(res);
      res.json = body => {
        if (body && body.school && body.apk) {
          const fullSc = req.school || body.school;
          const eff = resolveEffectiveDist(fullSc, cfg);
          const urls = buildSchoolUrls(fullSc.slug || body.school.slug, fullSc, cfg, base);
          body.distribution = eff;
          body.pwa = { ...eff, ...urls };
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
      const base = await resolvePlatformBase(req, cfg);
      const key = String(req.body?.ref_or_slug || '').trim();
      const sc = key ? (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE UPPER(ref_code)=UPPER(?) OR LOWER(slug)=LOWER(?) LIMIT 1', args: [key, key] })).rows[0] : null;
      const origJson = res.json.bind(res);
      res.json = body => {
        if (body && body.status === 'approved') {
          const eff = sc ? resolveEffectiveDist(sc, cfg) : { pwa_enabled: !!cfg.default_pwa_enabled, apk_enabled: !!cfg.default_apk_enabled };
          const urls = buildSchoolUrls(body.slug || sc?.slug, sc, cfg, base);
          body.pwa_enabled = eff.pwa_enabled;
          body.apk_enabled = eff.apk_enabled;
          body.portal_url = urls.portalUrl;
          body.pwa_install_url = eff.pwa_enabled ? urls.installUrl : '';
          body.pwa_qr_url = eff.pwa_enabled ? urls.pwaQrUrl : '';
          if (!eff.apk_enabled) { body.apk_url = ''; body.apk_ready = false; }
          else if (body.slug) { body.apk_url = `${base}${buildSignedApkUrl(body.slug)}`; }
        }
        return origJson(body);
      };
    } catch (e) {}
    next();
  });

  // ---- SUPERADMIN DISTRIBUTION + DOMAIN APIs ----
  app.get('/api/pwa/superadmin/distribution', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensurePwaMaster();
      const cfg = await getPwaSettings();
      const base = await resolvePlatformBase(req, cfg);
      const schools = (await masterDb.execute("SELECT id, name, slug, status, plan_status, apk_status, apk_build_status, pwa_enabled, apk_enabled, pwa_short_name, theme_color, custom_domain, icon_192, last_apk_build_at FROM super_schools WHERE slug!='demo' ORDER BY id ASC")).rows;
      const audits = (await masterDb.execute('SELECT * FROM distribution_audit_logs ORDER BY id DESC LIMIT 100')).rows;
      const enriched = schools.map(s => {
        const effective = resolveEffectiveDist(s, cfg);
        const urls = buildSchoolUrls(s.slug, s, cfg, base);
        return { ...s, has_icons: !!(s.icon_192), effective, urls };
      });
      res.json({ defaults: cfg, effective_base_url: base, env_public_base_url: process.env.PUBLIC_BASE_URL || '', schools: enriched, audits });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/pwa/superadmin/distribution-defaults', auth(['SuperAdmin']), async (req, res) => {
    try {
      const oldCfg = await getPwaSettings();
      const nextCfg = { ...oldCfg };
      if (req.body.default_pwa_enabled !== undefined) nextCfg.default_pwa_enabled = !!req.body.default_pwa_enabled;
      if (req.body.default_apk_enabled !== undefined) nextCfg.default_apk_enabled = !!req.body.default_apk_enabled;
      if (req.body.primary_domain !== undefined) nextCfg.primary_domain = String(req.body.primary_domain || '').trim();
      if (req.body.url_style !== undefined && ['query', 'path', 'subdomain'].includes(req.body.url_style)) nextCfg.url_style = req.body.url_style;
      if (req.body.min_app_version !== undefined) nextCfg.min_app_version = String(req.body.min_app_version || '1.0.0').trim();
      await savePwaSettings(nextCfg);
      const actor = req.sess.name || req.sess.user || 'SuperAdmin';
      for (const f of ['default_pwa_enabled', 'default_apk_enabled', 'primary_domain', 'url_style', 'min_app_version']) {
        if (String(oldCfg[f]) !== String(nextCfg[f])) {
          await logDistributionAudit(0, 'GLOBAL', actor, 'global_default', f, String(oldCfg[f] ?? ''), String(nextCfg[f] ?? ''));
        }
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
      const nextDom = req.body.custom_domain !== undefined ? String(req.body.custom_domain || '').trim() : (sc.custom_domain || '');
      const nextShort = req.body.pwa_short_name !== undefined ? String(req.body.pwa_short_name || '').trim().slice(0, 12) : (sc.pwa_short_name || '');
      const nextTheme = req.body.theme_color !== undefined ? String(req.body.theme_color || '#19472F').trim() : (sc.theme_color || '#19472F');

      await masterDb.execute({
        sql: 'UPDATE super_schools SET pwa_enabled=?, apk_enabled=?, custom_domain=?, pwa_short_name=?, theme_color=? WHERE id=?',
        args: [nextPwa, nextApk, nextDom, nextShort, nextTheme, sid]
      });
      const updated = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      const newEff = resolveEffectiveDist(updated, cfg);

      if (req.body.pwa_enabled !== undefined && (String(sc.pwa_enabled) !== String(nextPwa) || oldEff.pwa_enabled !== newEff.pwa_enabled)) {
        await logDistributionAudit(sid, sc.slug, actor, 'school', 'pwa_enabled', `${oldEff.pwa_enabled} (${oldEff.pwa_inherited ? 'inherited' : 'override'})`, `${newEff.pwa_enabled} (${newEff.pwa_inherited ? 'inherited' : 'override'})`);
      }
      if (req.body.apk_enabled !== undefined && (String(sc.apk_enabled) !== String(nextApk) || oldEff.apk_enabled !== newEff.apk_enabled)) {
        await logDistributionAudit(sid, sc.slug, actor, 'school', 'apk_enabled', `${oldEff.apk_enabled} (${oldEff.apk_inherited ? 'inherited' : 'override'})`, `${newEff.apk_enabled} (${newEff.apk_inherited ? 'inherited' : 'override'})`);
      }
      if (req.body.custom_domain !== undefined && String(sc.custom_domain || '') !== nextDom) {
        await logDistributionAudit(sid, sc.slug, actor, 'school', 'custom_domain', String(sc.custom_domain || '-'), nextDom || '-');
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

  // ---- SERVER-SIDE HTML FOR /<slug> & /<slug>/install (PER-SCHOOL MANIFEST & iPHONE TAGS) ----
  app.get(['/:slug', '/:slug/install'], async (req, res, next) => {
    const rawSlug = String(req.params.slug || '').trim().toLowerCase();
    if (!rawSlug || rawSlug.includes('.') || ['api', 'apk'].includes(rawSlug)) return next();
    try {
      await ensurePwaMaster();
      const isInstallPage = req.path.replace(/\/+$/, '').endsWith('/install');
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [rawSlug] })).rows[0];
      if (isInstallPage && !sc) return res.status(404).send('School not found');
      const cfg = await getPwaSettings();
      const eff = sc ? resolveEffectiveDist(sc, cfg) : { pwa_enabled: !!cfg.default_pwa_enabled, apk_enabled: !!cfg.default_apk_enabled };
      if (isInstallPage && !eff.pwa_enabled) return res.status(404).send('PWA is disabled for this school');

      const indexPath = path.join(__dirname, 'public', 'index.html');
      let html = fs.readFileSync(indexPath, 'utf8');
      const escAttr = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

      if (sc) {
        const shortName = deriveShortName(sc.name, sc.pwa_short_name);
        const theme = /^#[0-9a-f]{6}$/i.test(sc.theme_color || '') ? sc.theme_color : '#19472F';
        const headTags = eff.pwa_enabled
          ? `<link rel="manifest" href="/api/manifest?slug=${escAttr(sc.slug)}">
             <link rel="apple-touch-icon" href="/api/pwa/icon/${escAttr(sc.slug)}/180.png">
             <meta name="apple-mobile-web-app-capable" content="yes">
             <meta name="apple-mobile-web-app-title" content="${escAttr(shortName)}">
             <meta name="apple-mobile-web-app-status-bar-style" content="default">
             <meta name="theme-color" content="${escAttr(theme)}">`
          : `<meta name="theme-color" content="${escAttr(theme)}">`;

        const bootScript = `<script>window.__SF_PATH_SLUG__=${JSON.stringify(sc.slug)};window.__SF_INSTALL_PAGE__=${isInstallPage ? 'true' : 'false'};window.__SF_PWA_ENABLED__=${eff.pwa_enabled ? 'true' : 'false'};try{var _u=new URL(location.href);if(_u.searchParams.get('school')!==${JSON.stringify(sc.slug)}){_u.searchParams.set('school',${JSON.stringify(sc.slug)});history.replaceState(null,'',_u.toString());}}catch(e){}</script>`;

        html = html
          .replace(/<title>.*?<\/title>/i, `<title>${escAttr(sc.name)} — Portal</title>`)
          .replace(/<meta name="viewport"[^>]*>/i, `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">`)
          .replace(/<link rel="manifest"[^>]*>/i, '')
          .replace(/<meta name="theme-color"[^>]*>/i, '')
          .replace(/<link rel="apple-touch-icon"[^>]*>/i, '')
          .replace(/<\/head>/i, `${headTags}\n${bootScript}\n</head>`);
      }

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      res.send(html);
    } catch (e) { next(); }
  });

  return { ensurePwaMaster, getPwaSettings, resolveEffectiveDist, buildSignedApkUrl };
};