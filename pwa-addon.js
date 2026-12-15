const fs = require('fs');
const path = require('path');

module.exports = function registerSimplePwa(app, deps) {
  const { masterDb, masterReady, resolveSchool, getSchoolClient } = deps;

  app.get('/api/pwa/icon/:slug/:file', async (req, res) => {
    try {
      await masterReady;
      const slug = String(req.params.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      const file = String(req.params.file || '192.png').toLowerCase();
      const sc = slug
        ? (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [slug] })).rows[0]
        : (await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC LIMIT 1')).rows[0];
      let logo = '';
      if (sc && getSchoolClient) {
        try {
          const sdb = await getSchoolClient(sc);
          logo = (await sdb.execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || '';
        } catch (e) {}
      }
      if (logo && /^data:image\/([^;]+);base64,(.+)$/i.test(logo)) {
        const m = logo.match(/^data:image\/([^;]+);base64,(.+)$/i);
        res.setHeader('Content-Type', `image/${m[1] === 'jpg' ? 'jpeg' : m[1]}`);
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.send(Buffer.from(m[2], 'base64'));
      }
      const fb = path.join(__dirname, 'public', file.includes('512') ? 'icon-512.png' : 'icon-192.png');
      if (fs.existsSync(fb)) {
        res.setHeader('Content-Type', 'image/png');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.sendFile(fb);
      }
      res.status(404).end();
    } catch (e) { res.status(404).end(); }
  });

  app.get('/api/saas/manifest.json', async (req, res) => {
    try {
      await masterReady;
      const slug = req.query.school ? String(req.query.school).trim().toLowerCase() : '';
      const schoolRow = slug ? await resolveSchool({ query: { school: slug }, headers: req.headers }) : await resolveSchool(req);
      const appName = schoolRow ? schoolRow.name : 'SchoolField Portal';
      const cleanSlug = (schoolRow && schoolRow.slug) ? schoolRow.slug : 'default';
      const startUrl = cleanSlug !== 'default' ? `/?school=${encodeURIComponent(cleanSlug)}` : '/';
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        id: `schoolfield-${cleanSlug}`,
        name: appName,
        short_name: String(appName).slice(0, 12),
        start_url: startUrl,
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F7F1E3',
        theme_color: '#19472F',
        icons: [
          { src: `/api/pwa/icon/${encodeURIComponent(cleanSlug)}/192.png`, sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: `/api/pwa/icon/${encodeURIComponent(cleanSlug)}/512.png`, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
};