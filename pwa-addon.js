module.exports = function registerPwaAddon(app, deps) {
  const { masterDb, masterReady } = deps;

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

  ensurePwaMaster().catch(console.error);
  app.use('/api/ping', async (req, res, next) => { try { await ensurePwaMaster(); } catch (e) {} next(); });

  return { ensurePwaMaster, PWA_DEFAULTS };
};