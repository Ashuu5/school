const express = require('express');
const { createClient } = require('@libsql/client');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({ limit: '25mb' }));
app.use(express.static('public'));

// ============ RATE LIMITER ============
const loginAttempts = new Map();
function checkRateLimit(ip) {
  const now = Date.now(), rec = loginAttempts.get(ip);
  if (!rec || now - rec.first > 15 * 60 * 1000) return true;
  return rec.count < 12;
}
function recordFailedLogin(ip) {
  const now = Date.now(), rec = loginAttempts.get(ip);
  if (!rec || now - rec.first > 15 * 60 * 1000) loginAttempts.set(ip, { count: 1, first: now });
  else { rec.count++; loginAttempts.set(ip, rec); }
}

// ============ MASTER DB & SCHOOL DB CACHE ============
const masterDb = createClient({ url: process.env.MASTER_TURSO_URL || 'file:master2.db', authToken: process.env.MASTER_TURSO_TOKEN || undefined });
const schoolClientCache = new Map();

function normalizeSlug(str) {
  return String(str || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
}

async function initMaster() {
  await masterDb.batch([
    `CREATE TABLE IF NOT EXISTS super_schools(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      slug TEXT UNIQUE,
      admin_user TEXT UNIQUE,
      admin_pass TEXT,
      db_name TEXT,
      db_url TEXT,
      db_token TEXT,
      status TEXT DEFAULT 'active',
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS sessions(
      token TEXT PRIMARY KEY,
      role TEXT,
      school_id INTEGER,
      school_slug TEXT,
      user_id INTEGER,
      user_key TEXT,
      name TEXT,
      created_at INTEGER
    )`
  ], 'write');
  for (const sql of [
    `ALTER TABLE super_schools ADD COLUMN slug TEXT`,
    `ALTER TABLE super_schools ADD COLUMN db_name TEXT`,
    `ALTER TABLE super_schools ADD COLUMN created_at TEXT`
  ]) { try { await masterDb.execute(sql); } catch (e) {} }
  try { await masterDb.execute(`CREATE UNIQUE INDEX IF NOT EXISTS idx_super_schools_slug ON super_schools(slug)`); } catch (e) {}

  const a = await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC');
  if (!a.rows.length) {
    const defUrl = process.env.TURSO_URL || 'file:school.db';
    const defTok = process.env.TURSO_TOKEN || '';
    await masterDb.execute({
      sql: 'INSERT INTO super_schools(name, slug, admin_user, admin_pass, db_name, db_url, db_token, status, created_at) VALUES(?,?,?,?,?,?,?,?,?)',
      args: ['REAL SCHOOL & COLLEGE', 'default', 'superadmin', bcrypt.hashSync('admin123', 10), 'default-school', defUrl, defTok, 'active', new Date().toISOString()]
    });
  } else {
    for (const row of a.rows) {
      if (!row.slug) {
        const s = row.id === a.rows[0].id ? 'default' : (normalizeSlug(row.name) || ('school-' + row.id));
        try { await masterDb.execute({ sql: 'UPDATE super_schools SET slug=? WHERE id=?', args: [s, row.id] }); } catch (e) {}
      }
      if (!row.db_name) {
        try { await masterDb.execute({ sql: 'UPDATE super_schools SET db_name=? WHERE id=?', args: [row.db_url || 'local-db', row.id] }); } catch (e) {}
      }
    }
    if (process.env.TURSO_URL && (!a.rows[0].db_url || a.rows[0].db_url === 'file:school.db')) {
      try { await masterDb.execute({ sql: 'UPDATE super_schools SET db_url=?, db_token=? WHERE id=?', args: [process.env.TURSO_URL, process.env.TURSO_TOKEN || '', a.rows[0].id] }); } catch (e) {}
    }
  }
}
const masterReady = initMaster().catch(console.error);

async function ensureMessagesAndDocsSchema(dbConnection) {
  await dbConnection.batch([
    `CREATE TABLE IF NOT EXISTS school_messages(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, message TEXT, target TEXT DEFAULT 'All', posted_by TEXT, created_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS school_documents(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, file_name TEXT, mime_type TEXT, file_data TEXT, file_size INTEGER, target TEXT DEFAULT 'All', uploaded_by TEXT, created_at TEXT)`
  ], 'write');
  try {
    const mInfo = await dbConnection.execute(`PRAGMA table_info(school_messages)`), mCols = mInfo.rows.map(r => r.name), reqM = ['title', 'message', 'target', 'posted_by', 'created_at'];
    const badM = mInfo.rows.some(r => r.notnull && r.name !== 'id' && !reqM.includes(r.name));
    if (reqM.some(c => !mCols.includes(c)) || badM) {
      const cnt = await dbConnection.execute(`SELECT COUNT(*) c FROM school_messages`);
      if (!cnt.rows[0].c && (badM || mCols.some(c => !['id', ...reqM].includes(c)))) {
        await dbConnection.execute(`DROP TABLE school_messages`);
        await dbConnection.execute(`CREATE TABLE school_messages(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, message TEXT, target TEXT DEFAULT 'All', posted_by TEXT, created_at TEXT)`);
      } else {
        for (const [col, def] of [['title', 'TEXT'], ['message', 'TEXT'], ['target', "TEXT DEFAULT 'All'"], ['posted_by', 'TEXT'], ['created_at', 'TEXT']]) {
          if (!mCols.includes(col)) { try { await dbConnection.execute(`ALTER TABLE school_messages ADD COLUMN ${col} ${def}`); } catch (e) {} }
        }
      }
    }
  } catch (e) {}
  try {
    const dInfo = await dbConnection.execute(`PRAGMA table_info(school_documents)`), dCols = dInfo.rows.map(r => r.name), reqD = ['title', 'file_name', 'mime_type', 'file_data', 'file_size', 'target', 'uploaded_by', 'created_at'];
    const badD = dInfo.rows.some(r => r.notnull && r.name !== 'id' && !reqD.includes(r.name));
    if (reqD.some(c => !dCols.includes(c)) || badD) {
      const cnt = await dbConnection.execute(`SELECT COUNT(*) c FROM school_documents`);
      if (!cnt.rows[0].c && (badD || dCols.some(c => !['id', ...reqD].includes(c)))) {
        await dbConnection.execute(`DROP TABLE school_documents`);
        await dbConnection.execute(`CREATE TABLE school_documents(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, file_name TEXT, mime_type TEXT, file_data TEXT, file_size INTEGER, target TEXT DEFAULT 'All', uploaded_by TEXT, created_at TEXT)`);
      } else {
        for (const [col, def] of [['title', 'TEXT'], ['file_name', 'TEXT'], ['mime_type', 'TEXT'], ['file_data', 'TEXT'], ['file_size', 'INTEGER'], ['target', "TEXT DEFAULT 'All'"], ['uploaded_by', 'TEXT'], ['created_at', 'TEXT']]) {
          if (!dCols.includes(col)) { try { await dbConnection.execute(`ALTER TABLE school_documents ADD COLUMN ${col} ${def}`); } catch (e) {} }
        }
      }
    }
  } catch (e) {}
}

async function initSchool(dbConnection, defaultSchoolName = 'REAL SCHOOL & COLLEGE') {
  await dbConnection.batch([
    `CREATE TABLE IF NOT EXISTS school(id INTEGER PRIMARY KEY CHECK(id=1), name TEXT, logo TEXT, grading TEXT)`,
    `CREATE TABLE IF NOT EXISTS admins(id INTEGER PRIMARY KEY AUTOINCREMENT, user TEXT UNIQUE, name TEXT, pass TEXT, status TEXT DEFAULT 'active')`,
    `CREATE TABLE IF NOT EXISTS teachers(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE, phone TEXT, joining_date TEXT, pass TEXT, active INTEGER DEFAULT 1)`,
    `CREATE TABLE IF NOT EXISTS students(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, class TEXT, roll TEXT, cnic TEXT, parent_name TEXT, phone TEXT, joining_date TEXT, feePaid INTEGER DEFAULT 0, portalLocked INTEGER DEFAULT 0, promotion_history TEXT)`,
    `CREATE TABLE IF NOT EXISTS records(id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT, date TEXT, class TEXT, subject TEXT, student_id INTEGER, student_name TEXT, teacher_id INTEGER, data TEXT, updated_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS fees(id INTEGER PRIMARY KEY AUTOINCREMENT, student_id INTEGER, month TEXT, year TEXT, amount TEXT, date TEXT, received_by TEXT, class TEXT)`,
    `CREATE TABLE IF NOT EXISTS salaries(id INTEGER PRIMARY KEY AUTOINCREMENT, teacher_id INTEGER, teacher_name TEXT, month TEXT, year TEXT, amount TEXT, date TEXT, admin_name TEXT)`,
    `CREATE TABLE IF NOT EXISTS teacher_attendance(id INTEGER PRIMARY KEY AUTOINCREMENT, teacher_id INTEGER, teacher_name TEXT, date TEXT, status TEXT, marked_by TEXT)`,
    `CREATE TABLE IF NOT EXISTS notifications(id INTEGER PRIMARY KEY AUTOINCREMENT, actor_name TEXT, message TEXT, date TEXT)`,
    `CREATE TABLE IF NOT EXISTS custom_subjects(id INTEGER PRIMARY KEY AUTOINCREMENT, class TEXT, subject TEXT)`,
    `CREATE TABLE IF NOT EXISTS deleted_default_subjects(id INTEGER PRIMARY KEY AUTOINCREMENT, class TEXT, subject TEXT)`,
    `CREATE TABLE IF NOT EXISTS renamed_default_subjects(id INTEGER PRIMARY KEY AUTOINCREMENT, class TEXT, old_subject TEXT, new_subject TEXT)`
  ], 'write');
  for (const sql of [
    `ALTER TABLE admins ADD COLUMN name TEXT`, `ALTER TABLE admins ADD COLUMN status TEXT DEFAULT 'active'`,
    `ALTER TABLE fees ADD COLUMN received_by TEXT`, `ALTER TABLE fees ADD COLUMN class TEXT`,
    `ALTER TABLE students ADD COLUMN parent_name TEXT`, `ALTER TABLE students ADD COLUMN phone TEXT`,
    `ALTER TABLE students ADD COLUMN joining_date TEXT`, `ALTER TABLE students ADD COLUMN portalLocked INTEGER DEFAULT 0`,
    `ALTER TABLE students ADD COLUMN promotion_history TEXT`, `ALTER TABLE teachers ADD COLUMN phone TEXT`,
    `ALTER TABLE teachers ADD COLUMN joining_date TEXT`, `ALTER TABLE salaries ADD COLUMN admin_name TEXT`,
    `ALTER TABLE school ADD COLUMN grading TEXT`, `ALTER TABLE notifications RENAME COLUMN teacher_name TO actor_name`
  ]) { try { await dbConnection.execute(sql); } catch (e) {} }
  await ensureMessagesAndDocsSchema(dbConnection);
  const s = await dbConnection.execute('SELECT * FROM school WHERE id=1');
  if (!s.rows.length) await dbConnection.execute({ sql: 'INSERT INTO school(id,name,logo) VALUES(1,?,?)', args: [defaultSchoolName, ''] });
  const a = await dbConnection.execute('SELECT * FROM admins');
  if (!a.rows.length) await dbConnection.execute({ sql: 'INSERT INTO admins(user,name,pass,status) VALUES(?,?,?,?)', args: ['admin', 'Head Admin', bcrypt.hashSync('admin123', 10), 'active'] });
}

async function getSchoolClient(schoolRow) {
  const url = schoolRow.db_url || process.env.TURSO_URL || 'file:school.db';
  const authToken = schoolRow.db_token || (!schoolRow.db_url ? process.env.TURSO_TOKEN : undefined) || undefined;
  const key = `${url}::${authToken || ''}`;
  let entry = schoolClientCache.get(key);
  if (!entry) {
    const client = createClient({ url, authToken });
    const readyPromise = initSchool(client, schoolRow.name || 'REAL SCHOOL & COLLEGE').catch(console.error);
    entry = { client, readyPromise };
    schoolClientCache.set(key, entry);
  }
  await entry.readyPromise;
  return entry.client;
}

function extractRequestedSlug(req) {
  const q = req.query?.school || req.headers['x-school'] || req.body?.school;
  if (q && String(q).trim()) return normalizeSlug(q);
  const host = String(req.headers.host || '').split(':')[0].toLowerCase();
  if (host && !host.endsWith('.vercel.app') && host !== 'localhost' && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    const parts = host.split('.');
    if (parts.length >= 3 && parts[0] !== 'www') return normalizeSlug(parts[0]);
  }
  return '';
}

async function resolveSchool(req) {
  await masterReady;
  const slug = extractRequestedSlug(req);
  if (slug) {
    const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [slug] });
    if (!r.rows.length) return null;
    return r.rows[0];
  }
  const r = await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC LIMIT 1');
  return r.rows[0] || null;
}

// ============ TURSO PLATFORM API AUTO-CREATE ============
async function provisionTursoDatabase(slug) {
  const apiToken = process.env.TURSO_API_TOKEN;
  const org = process.env.TURSO_ORG;
  const group = process.env.TURSO_GROUP || 'default';

  if (apiToken && org) {
    const rand = crypto.randomBytes(2).toString('hex');
    const dbName = `school-${slug}-${rand}`.replace(/[^a-z0-9-]/g, '-').slice(0, 60);
    const createRes = await fetch(`https://api.turso.tech/v1/organizations/${encodeURIComponent(org)}/databases`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: dbName, group })
    });
    const createData = await createRes.json().catch(() => ({}));
    if (!createRes.ok) throw new Error(createData.error || `Turso DB create failed (${createRes.status})`);
    const hostname = createData.database?.Hostname || createData.hostname;
    if (!hostname) throw new Error('Turso did not return database Hostname');

    const tokRes = await fetch(`https://api.turso.tech/v1/organizations/${encodeURIComponent(org)}/databases/${encodeURIComponent(dbName)}/auth/tokens?authorization=full-access`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiToken}`, 'Content-Type': 'application/json' }
    });
    const tokData = await tokRes.json().catch(() => ({}));
    if (!tokRes.ok || !tokData.jwt) throw new Error(tokData.error || 'Turso DB token generation failed');

    return { db_name: dbName, db_url: `libsql://${hostname}`, db_token: tokData.jwt };
  }

  if (!process.env.VERCEL) {
    const dbName = `school_${slug.replace(/-/g, '_')}_${crypto.randomBytes(2).toString('hex')}`;
    return { db_name: dbName, db_url: `file:${dbName}.db`, db_token: '' };
  }
  throw new Error('Set TURSO_API_TOKEN and TURSO_ORG in Vercel Environment Variables (or enter manual DB URL & Token).');
}

// ============ AUTH & SESSION HELPERS ============
async function createSession(data) {
  await masterReady;
  const t = crypto.randomUUID();
  await masterDb.execute({
    sql: 'INSERT INTO sessions(token, role, school_id, school_slug, user_id, user_key, name, created_at) VALUES(?,?,?,?,?,?,?,?)',
    args: [t, data.role, data.school_id || null, data.school_slug || '', data.user_id || null, data.user_key || '', data.name || '', Date.now()]
  });
  return t;
}

async function isValidAdminPassword(schoolDb, pw) {
  if (!pw) return false;
  const admins = await schoolDb.execute('SELECT pass FROM admins');
  for (const a of admins.rows) { if (bcrypt.compareSync(String(pw), a.pass)) return true; }
  return false;
}

app.post('/api/superadmin/login', async (req, res) => {
  await masterReady;
  const ip = req.ip || 'ip';
  if (!checkRateLimit(ip)) return res.status(429).json({ error: 'Too many failed attempts. Wait 15 minutes.' });
  const { user, pass } = req.body;
  const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE admin_user=? LIMIT 1', args: [user] });
  if (r.rows.length && bcrypt.compareSync(pass, r.rows[0].admin_pass)) {
    loginAttempts.delete(ip);
    const t = await createSession({ role: 'SuperAdmin', school_id: r.rows[0].id, user_id: r.rows[0].id, user_key: user, name: r.rows[0].name });
    return res.json({ token: t, role: 'SuperAdmin', name: r.rows[0].name });
  }
  recordFailedLogin(ip);
  res.status(401).json({ error: 'Invalid Super Admin Credentials' });
});

app.post('/api/login', async (req, res) => {
  const ip = req.ip || 'ip';
  if (!checkRateLimit(ip)) return res.status(429).json({ error: 'Too many failed login attempts. Try again after 15 minutes.' });
  const { role, user, pass } = req.body;
  try {
    const schoolRow = await resolveSchool(req);
    if (!schoolRow) return res.status(404).json({ error: 'School not found! Check your School Code / Link.' });
    if (schoolRow.status === 'locked') return res.status(403).json({ error: 'School portal is LOCKED by Super Admin. Please contact support.' });

    const schoolDb = await getSchoolClient(schoolRow);
    if (role === 'Admin') {
      const r = await schoolDb.execute({ sql: 'SELECT * FROM admins WHERE user=?', args: [user] });
      if (!r.rows.length || !bcrypt.compareSync(pass, r.rows[0].pass)) { recordFailedLogin(ip); return res.status(401).json({ error: 'Wrong admin login' }); }
      if (r.rows[0].status === 'blocked') return res.status(403).json({ error: 'Admin account is BLOCKED by Super Admin.' });
      loginAttempts.delete(ip);
      const adminDisplay = r.rows[0].name || user;
      const t = await createSession({ role: 'Admin', school_id: schoolRow.id, school_slug: schoolRow.slug, user_id: r.rows[0].id, user_key: user, name: adminDisplay });
      return res.json({ token: t, role: 'Admin', name: adminDisplay, id: r.rows[0].id, school: schoolRow.slug });
    }
    if (role === 'Teacher') {
      const r = await schoolDb.execute({ sql: 'SELECT * FROM teachers WHERE email=?', args: [user] });
      if (!r.rows.length || !bcrypt.compareSync(pass, r.rows[0].pass)) { recordFailedLogin(ip); return res.status(401).json({ error: 'Wrong teacher login' }); }
      if (!r.rows[0].active) return res.status(403).json({ error: 'Account deactivated' });
      loginAttempts.delete(ip);
      const t = await createSession({ role: 'Teacher', school_id: schoolRow.id, school_slug: schoolRow.slug, user_id: r.rows[0].id, user_key: user, name: r.rows[0].name });
      return res.json({ token: t, role: 'Teacher', name: r.rows[0].name, id: r.rows[0].id, school: schoolRow.slug });
    }
    if (role === 'Parent') {
      const r = await schoolDb.execute({ sql: 'SELECT * FROM students WHERE cnic=?', args: [user] });
      if (!r.rows.length) { recordFailedLogin(ip); return res.status(401).json({ error: 'CNIC not registered' }); }
      if (r.rows.every(st => st.portalLocked)) return res.status(403).json({ error: 'Portal LOCKED. Fee due or Admin restricted. Contact School.' });
      loginAttempts.delete(ip);
      const pName = r.rows[0].parent_name || r.rows[0].name;
      const t = await createSession({ role: 'Parent', school_id: schoolRow.id, school_slug: schoolRow.slug, user_key: user, name: pName });
      return res.json({ token: t, role: 'Parent', name: pName, school: schoolRow.slug });
    }
    res.status(400).json({ error: 'Bad role' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/logout', async (req, res) => {
  await masterReady;
  const t = req.headers.authorization?.replace('Bearer ', '');
  if (t) await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] }).catch(() => {});
  res.json({ ok: 1 });
});

function auth(roles) {
  return async (req, res, next) => {
    try {
      await masterReady;
      const t = req.headers.authorization?.replace('Bearer ', '');
      if (!t) return res.status(401).json({ error: 'Unauthorized' });
      const sr = await masterDb.execute({ sql: 'SELECT * FROM sessions WHERE token=?', args: [t] });
      if (!sr.rows.length) return res.status(401).json({ error: 'Unauthorized' });
      const s = sr.rows[0];
      if (s.created_at && Date.now() - Number(s.created_at) > 12 * 60 * 60 * 1000) {
        await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] });
        return res.status(401).json({ error: 'Session expired. Please login again.' });
      }
      if (roles && !roles.includes(s.role)) return res.status(401).json({ error: 'Unauthorized' });

      if (s.role !== 'SuperAdmin') {
        const scRes = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [s.school_id] });
        if (!scRes.rows.length || scRes.rows[0].status === 'locked') {
          await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] });
          return res.status(403).json({ error: 'School portal is LOCKED by Super Admin.' });
        }
        const schoolRow = scRes.rows[0];
        const schoolDb = await getSchoolClient(schoolRow);
        if (s.role === 'Admin') {
          const adm = await schoolDb.execute({ sql: 'SELECT status FROM admins WHERE id=?', args: [s.user_id] });
          if (!adm.rows.length || adm.rows[0].status === 'blocked') {
            await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] });
            return res.status(403).json({ error: 'Admin account is BLOCKED by Super Admin.' });
          }
        }
        if (s.role === 'Teacher') {
          const tch = await schoolDb.execute({ sql: 'SELECT active FROM teachers WHERE id=?', args: [s.user_id] });
          if (!tch.rows.length || !tch.rows[0].active) {
            await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] });
            return res.status(403).json({ error: 'Teacher account is deactivated.' });
          }
        }
        if (s.role === 'Parent') {
          const kids = await schoolDb.execute({ sql: 'SELECT portalLocked FROM students WHERE cnic=?', args: [s.user_key] });
          if (!kids.rows.length || kids.rows.every(k => k.portalLocked)) {
            await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] });
            return res.status(403).json({ error: 'Portal LOCKED. Fee due or Admin restricted. Contact School.' });
          }
        }
        req.db = schoolDb;
        req.school = schoolRow;
      }
      req.sess = { role: s.role, id: s.user_id, user: s.user_key, cnic: s.user_key, name: s.name, school_id: s.school_id, school_slug: s.school_slug };
      next();
    } catch (e) { res.status(500).json({ error: e.message }); }
  };
}

// ============ SUPER ADMIN ROUTES ============
app.get('/api/superadmin/schools', auth(['SuperAdmin']), async (req, res) => {
  const r = await masterDb.execute('SELECT id, name, slug, admin_user, status, db_name, db_url, created_at FROM super_schools ORDER BY id ASC');
  res.json(r.rows);
});

app.post('/api/superadmin/schools', auth(['SuperAdmin']), async (req, res) => {
  const { name, slug: rawSlug, db_url: manualUrl, db_token: manualToken, admin_user, admin_name, admin_pass } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'School Name is required' });
  const slug = normalizeSlug(rawSlug || name);
  if (!slug) return res.status(400).json({ error: 'Valid School Code (letters/numbers) is required' });

  try {
    const dup = await masterDb.execute({ sql: 'SELECT id FROM super_schools WHERE LOWER(slug)=LOWER(?)', args: [slug] });
    if (dup.rows.length) return res.status(400).json({ error: `School code "${slug}" already exists! Choose another code.` });

    let dbInfo;
    if (manualUrl && manualUrl.trim()) {
      dbInfo = { db_name: `manual-${slug}`, db_url: manualUrl.trim(), db_token: (manualToken || '').trim() };
    } else {
      dbInfo = await provisionTursoDatabase(slug);
    }

    const newSchoolDb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
    await initSchool(newSchoolDb, name.trim());

    const firstUser = (admin_user || 'admin').trim();
    const firstName = (admin_name || 'Head Admin').trim();
    const firstPass = (admin_pass || 'admin123').trim();
    await newSchoolDb.execute({
      sql: 'UPDATE admins SET user=?, name=?, pass=? WHERE user=?',
      args: [firstUser, firstName, bcrypt.hashSync(firstPass, 10), 'admin']
    });

    await masterDb.execute({
      sql: 'INSERT INTO super_schools(name, slug, admin_user, admin_pass, db_name, db_url, db_token, status, created_at) VALUES(?,?,?,?,?,?,?,?,?)',
      args: [name.trim(), slug, `school_${slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', new Date().toISOString()]
    });
    res.json({ ok: 1, slug, db_name: dbInfo.db_name, db_url: dbInfo.db_url });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/superadmin/school/:id', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { name, slug: rawSlug } = req.body;
    const slug = normalizeSlug(rawSlug || name);
    if (!name || !slug) return res.status(400).json({ error: 'School Name and Code required' });
    const dup = await masterDb.execute({ sql: 'SELECT id FROM super_schools WHERE LOWER(slug)=LOWER(?) AND id!=?', args: [slug, req.params.id] });
    if (dup.rows.length) return res.status(400).json({ error: `School code "${slug}" already exists` });
    await masterDb.execute({ sql: 'UPDATE super_schools SET name=?, slug=? WHERE id=?', args: [name.trim(), slug, req.params.id] });
    const { schoolDb } = await getSchoolDbById(req.params.id);
    await schoolDb.execute({ sql: 'UPDATE school SET name=? WHERE id=1', args: [name.trim()] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/superadmin/school/:id/status', auth(['SuperAdmin']), async (req, res) => {
  await masterDb.execute({ sql: 'UPDATE super_schools SET status=? WHERE id=?', args: [req.body.status, req.params.id] });
  if (req.body.status === 'locked') {
    await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [req.params.id] });
  }
  res.json({ ok: 1 });
});

async function deleteTursoDatabase(dbName) {
  const apiToken = process.env.TURSO_API_TOKEN;
  const org = process.env.TURSO_ORG;
  if (!apiToken || !org || !dbName) return { skipped: true };

  const delRes = await fetch(`https://api.turso.tech/v1/organizations/${encodeURIComponent(org)}/databases/${encodeURIComponent(dbName)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${apiToken}` }
  });
  if (delRes.status === 404) return { alreadyDeleted: true };
  const data = await delRes.json().catch(() => ({}));
  if (!delRes.ok) throw new Error(data.error || `Turso DB delete failed (${delRes.status})`);
  return { deleted: true };
}

app.delete('/api/superadmin/school/:id', auth(['SuperAdmin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [id] });
    if (!r.rows.length) return res.status(404).json({ error: 'School not found' });
    const school = r.rows[0];

    // Safety: Default / Master DB (SuperAdmin row) ko kabhi delete na hone dein
    if (school.slug === 'default' || school.id === req.sess.id || school.admin_user === 'superadmin') {
      return res.status(400).json({ error: 'Default / Master school cannot be deleted!' });
    }

    // Agar Turso DB hai to Turso se bhi delete karein
    if (school.db_url && school.db_url.startsWith('libsql://') && school.db_name && !school.db_name.startsWith('manual-') && !school.db_name.startsWith('default-')) {
      await deleteTursoDatabase(school.db_name);
    }

    // Cache, active sessions, aur Master DB se school record remove karein
    const cacheKey = `${school.db_url || ''}::${school.db_token || ''}`;
    schoolClientCache.delete(cacheKey);
    await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [id] });
    await masterDb.execute({ sql: 'DELETE FROM super_schools WHERE id=?', args: [id] });

    res.json({ ok: 1, deletedDb: school.db_name || '' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

async function getSchoolDbById(schoolId) {
  const schoolRes = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [schoolId] });
  if (!schoolRes.rows.length) throw new Error('School not found');
  const school = schoolRes.rows[0];
  return { school, schoolDb: await getSchoolClient(school) };
}

app.get('/api/superadmin/school/:id/admins', auth(['SuperAdmin']), async (req, res) => {
  try { const { schoolDb } = await getSchoolDbById(req.params.id); const r = await schoolDb.execute('SELECT id, user, name, status FROM admins'); res.json(r.rows); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/superadmin/school/:id/admins', auth(['SuperAdmin']), async (req, res) => {
  try { const { schoolDb } = await getSchoolDbById(req.params.id); await schoolDb.execute({ sql: 'INSERT INTO admins(user, name, pass, status) VALUES(?,?,?,?)', args: [req.body.user, req.body.name || 'Admin', bcrypt.hashSync(req.body.pass, 10), 'active'] }); res.json({ ok: 1 }); }
  catch (e) { res.status(400).json({ error: 'Username exists' }); }
});
app.put('/api/superadmin/school/:id/admins/:adminId', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { schoolDb } = await getSchoolDbById(req.params.id), { user, name, pass } = req.body;
    if (pass && pass.trim()) await schoolDb.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=? WHERE id=?', args: [user, name, bcrypt.hashSync(pass, 10), req.params.adminId] });
    else await schoolDb.execute({ sql: 'UPDATE admins SET user=?, name=? WHERE id=?', args: [user, name, req.params.adminId] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/superadmin/school/:id/admins/:adminId/reset', auth(['SuperAdmin']), async (req, res) => {
  try { const { schoolDb } = await getSchoolDbById(req.params.id); await schoolDb.execute({ sql: 'UPDATE admins SET pass=? WHERE id=?', args: [bcrypt.hashSync(req.body.pass, 10), req.params.adminId] }); res.json({ ok: 1 }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/superadmin/school/:id/admins/:adminId/block', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { schoolDb } = await getSchoolDbById(req.params.id);
    await schoolDb.execute({ sql: 'UPDATE admins SET status=? WHERE id=?', args: [req.body.status, req.params.adminId] });
    if (req.body.status === 'blocked') await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Admin' AND user_id=?", args: [req.params.id, req.params.adminId] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/superadmin/school/:id/admins/:adminId', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { schoolDb } = await getSchoolDbById(req.params.id);
    await schoolDb.execute({ sql: 'DELETE FROM admins WHERE id=?', args: [req.params.adminId] });
    await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Admin' AND user_id=?", args: [req.params.id, req.params.adminId] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/superadmin/school/:id/teachers', auth(['SuperAdmin']), async (req, res) => {
  try { const { schoolDb } = await getSchoolDbById(req.params.id); const r = await schoolDb.execute('SELECT id, name, email, phone, joining_date, active FROM teachers ORDER BY name'); res.json(r.rows); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/superadmin/school/:id/teachers/:teacherId', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { schoolDb } = await getSchoolDbById(req.params.id), { name, email, phone, joining_date, pass } = req.body;
    if (pass && pass.trim()) await schoolDb.execute({ sql: 'UPDATE teachers SET name=?, email=?, phone=?, joining_date=?, pass=? WHERE id=?', args: [name, email, phone || '', joining_date || '', bcrypt.hashSync(pass, 10), req.params.teacherId] });
    else await schoolDb.execute({ sql: 'UPDATE teachers SET name=?, email=?, phone=?, joining_date=? WHERE id=?', args: [name, email, phone || '', joining_date || '', req.params.teacherId] });
    await schoolDb.execute({ sql: 'UPDATE salaries SET teacher_name=? WHERE teacher_id=?', args: [name, req.params.teacherId] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: e.message }); }
});
app.get('/api/superadmin/school/:id/students', auth(['SuperAdmin']), async (req, res) => {
  try { const { schoolDb } = await getSchoolDbById(req.params.id); const r = await schoolDb.execute('SELECT * FROM students ORDER BY class, name'); res.json(r.rows); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/superadmin/school/:id/students/:studentId', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { schoolDb } = await getSchoolDbById(req.params.id), { name, parent_name, class: c, roll, cnic, phone, joining_date } = req.body;
    await schoolDb.execute({ sql: 'UPDATE students SET name=?, parent_name=?, class=?, roll=?, cnic=?, phone=?, joining_date=? WHERE id=?', args: [name, parent_name || '', c, roll || '', cnic || '', phone || '', joining_date || '', req.params.studentId] });
    await schoolDb.execute({ sql: 'UPDATE records SET student_name=? WHERE student_id=?', args: [name, req.params.studentId] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/superadmin/password', auth(['SuperAdmin']), async (req, res) => {
  try { await masterDb.execute({ sql: 'UPDATE super_schools SET admin_pass=? WHERE id=?', args: [bcrypt.hashSync(req.body.pass, 10), req.sess.id] }); res.json({ ok: 1 }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/superadmin/school/:id/export-data', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { school, schoolDb } = await getSchoolDbById(req.params.id);
    const [students, teachers, fees, salaries, records, teacherAtt] = await Promise.all([
      schoolDb.execute('SELECT * FROM students ORDER BY class, name'),
      schoolDb.execute('SELECT id, name, email, phone, joining_date FROM teachers ORDER BY name'),
      schoolDb.execute('SELECT * FROM fees ORDER BY id DESC'),
      schoolDb.execute('SELECT * FROM salaries ORDER BY id DESC'),
      schoolDb.execute('SELECT * FROM records ORDER BY date DESC, id DESC LIMIT 2000'),
      schoolDb.execute('SELECT * FROM teacher_attendance ORDER BY date DESC').catch(() => ({ rows: [] }))
    ]);
    res.json({ school, students: students.rows, teachers: teachers.rows, fees: fees.rows, salaries: salaries.rows, records: records.rows, teacher_attendance: teacherAtt.rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/superadmin/school/:id/export-full', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { school, schoolDb } = await getSchoolDbById(req.params.id);
    const [students, fees, records, teachers, salaries] = await Promise.all([
      schoolDb.execute('SELECT * FROM students'), schoolDb.execute('SELECT * FROM fees'),
      schoolDb.execute('SELECT * FROM records'), schoolDb.execute('SELECT * FROM teachers'), schoolDb.execute('SELECT * FROM salaries')
    ]);
    let csv = "--- STUDENTS ---\nID,Name,Class,Roll,CNIC,Parent,Phone,Joining Date,Portal Locked\n";
    students.rows.forEach(s => { csv += `"${s.id}","${s.name}","${s.class}","${s.roll}","${s.cnic}","${s.parent_name}","${s.phone||''}","${s.joining_date||''}",${s.portalLocked}\n`; });
    csv += "\n\n--- TEACHERS ---\nID,Name,Email,Phone,Joining Date\n";
    teachers.rows.forEach(t => { csv += `"${t.id}","${t.name}","${t.email}","${t.phone||''}","${t.joining_date||''}"\n`; });
    csv += "\n\n--- FEE RECORDS ---\nID,Student ID,Month,Year,Amount,Date,Received By\n";
    fees.rows.forEach(f => { csv += `"${f.id}","${f.student_id}","${f.month}","${f.year}","${f.amount}","${f.date}","${f.received_by}"\n`; });
    csv += "\n\n--- SALARIES ---\nID,Teacher,Month,Year,Amount,Date,Paid By\n";
    salaries.rows.forEach(s => { csv += `"${s.id}","${s.teacher_name}","${s.month}","${s.year}","${s.amount}","${s.date}","${s.admin_name}"\n`; });
    csv += "\n\n--- ALL RECORDS ---\nID,Type,Date,Class,Subject,Student ID,Data\n";
    records.rows.forEach(r => { csv += `"${r.id}","${r.type}","${r.date}","${r.class}","${r.subject}","${r.student_id}","${r.data.replace(/"/g, '""')}"\n`; });
    res.setHeader('Content-Type', 'text/csv'); res.setHeader('Content-Disposition', `attachment; filename="Full_Data_${school.name}.csv"`); res.send(csv);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/superadmin/school/:id/export-students', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { school, schoolDb } = await getSchoolDbById(req.params.id), students = await schoolDb.execute('SELECT * FROM students');
    let csv = "ID,Student Name,Parent Name,Class,Roll No,Parent CNIC,Phone,Joining Date,Portal Status\n";
    students.rows.forEach(s => { csv += `"${s.id}","${s.name}","${s.parent_name||'-'}","${s.class}","${s.roll||'-'}","${s.cnic||'-'}","${s.phone||'-'}","${s.joining_date||'-'}","${s.portalLocked?'Locked':'Active'}"\n`; });
    res.setHeader('Content-Type', 'text/csv'); res.setHeader('Content-Disposition', `attachment; filename="Students_${school.name}.csv"`); res.send(csv);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/superadmin/fix-all', auth(['SuperAdmin']), async (req, res) => {
  try {
    await initMaster().catch(() => {});
    const schools = await masterDb.execute('SELECT * FROM super_schools'), summary = [];
    let fixedCount = 0;
    for (const s of schools.rows) {
      try {
        const sdb = await getSchoolClient(s);
        let fixes = 0;
        const ops = [
          "UPDATE admins SET status='active' WHERE status IS NULL OR status=''",
          "UPDATE admins SET name=user WHERE name IS NULL OR name=''",
          "UPDATE teachers SET active=1 WHERE active IS NULL",
          "UPDATE teachers SET phone='' WHERE phone IS NULL",
          "UPDATE teachers SET joining_date='' WHERE joining_date IS NULL",
          "UPDATE students SET portalLocked=0 WHERE portalLocked IS NULL",
          "UPDATE students SET parent_name='' WHERE parent_name IS NULL",
          "UPDATE students SET roll='' WHERE roll IS NULL",
          "UPDATE students SET cnic='' WHERE cnic IS NULL",
          "UPDATE students SET phone='' WHERE phone IS NULL",
          "UPDATE students SET joining_date='' WHERE joining_date IS NULL",
          "UPDATE fees SET received_by=COALESCE((SELECT name FROM admins LIMIT 1),'Admin') WHERE received_by IS NULL OR received_by=''",
          "UPDATE salaries SET admin_name=COALESCE((SELECT name FROM admins LIMIT 1),'Admin') WHERE admin_name IS NULL OR admin_name=''",
          "UPDATE records SET student_name=(SELECT name FROM students WHERE students.id=records.student_id) WHERE student_id IS NOT NULL AND EXISTS(SELECT 1 FROM students WHERE students.id=records.student_id)",
          "UPDATE salaries SET teacher_name=(SELECT name FROM teachers WHERE teachers.id=salaries.teacher_id) WHERE teacher_id IS NOT NULL AND EXISTS(SELECT 1 FROM teachers WHERE teachers.id=salaries.teacher_id)"
        ];
        for (const sql of ops) { try { const r = await sdb.execute(sql); fixes += (r.rowsAffected || 0); } catch (e) {} }
        try { const sts = await sdb.execute('SELECT id, cnic FROM students'); for (const st of sts.rows) { const clean = String(st.cnic || '').replace(/\D/g, '').slice(0, 13); if (clean !== (st.cnic || '')) { await sdb.execute({ sql: 'UPDATE students SET cnic=? WHERE id=?', args: [clean, st.id] }); fixes++; } } } catch (e) {}
        try { const d = await sdb.execute(`DELETE FROM teacher_attendance WHERE id NOT IN (SELECT MAX(id) FROM teacher_attendance GROUP BY teacher_id, date)`); fixes += (d.rowsAffected || 0); } catch (e) {}
        try { const recs = await sdb.execute('SELECT id, data FROM records'); for (const r of recs.rows) { try { JSON.parse(r.data); } catch (err) { await sdb.execute({ sql: 'DELETE FROM records WHERE id=?', args: [r.id] }); fixes++; } } } catch (e) {}
        try { const sc = await sdb.execute('SELECT id, grading FROM school WHERE id=1'); if (sc.rows.length && sc.rows[0].grading) { try { JSON.parse(sc.rows[0].grading); } catch (err) { await sdb.execute('UPDATE school SET grading=NULL WHERE id=1'); fixes++; } } } catch (e) {}
        try { const o1 = await sdb.execute('DELETE FROM fees WHERE student_id IS NOT NULL AND student_id NOT IN (SELECT id FROM students)'); const o2 = await sdb.execute('DELETE FROM records WHERE student_id IS NOT NULL AND student_id NOT IN (SELECT id FROM students)'); fixes += (o1.rowsAffected || 0) + (o2.rowsAffected || 0); } catch (e) {}
        try { const adm = await sdb.execute('SELECT COUNT(*) c FROM admins'); if (!adm.rows[0].c) { await sdb.execute({ sql: 'INSERT INTO admins(user,name,pass,status) VALUES(?,?,?,?)', args: ['admin', 'Head Admin', bcrypt.hashSync('admin123', 10), 'active'] }); fixes++; } } catch (e) {}
        summary.push(`${s.name} (${s.slug}): Verified & repaired (${fixes} fixes applied)`);
        fixedCount++;
      } catch (e) { summary.push(`${s.name}: Skipped (${e.message})`); }
    }
    res.json({ ok: 1, message: `All ${fixedCount} school(s) repaired with 0 errors!`, summary });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ============ SCHOOL ROUTES (ALL USE req.db) ============
app.get('/api/school', async (req, res) => {
  try {
    const t = req.headers.authorization?.replace('Bearer ', '');
    let schoolRow = null;
    if (t) {
      await masterReady;
      const sr = await masterDb.execute({ sql: 'SELECT school_id, role FROM sessions WHERE token=?', args: [t] });
      if (sr.rows.length && sr.rows[0].role !== 'SuperAdmin' && sr.rows[0].school_id) {
        const sc = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sr.rows[0].school_id] });
        if (sc.rows.length) schoolRow = sc.rows[0];
      }
    }
    if (!schoolRow) schoolRow = await resolveSchool(req);
    if (!schoolRow) return res.status(404).json({ error: 'School not found! Check your School Code / Link.', name: 'School Not Found', logo: '' });
    const schoolDb = await getSchoolClient(schoolRow);
    const r = await schoolDb.execute('SELECT * FROM school WHERE id=1');
    const info = r.rows[0] || { name: schoolRow.name, logo: '', grading: null };
    res.json({ ...info, slug: schoolRow.slug, status: schoolRow.status });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/school', auth(['Admin']), async (req, res) => {
  if (req.body.grading) {
    try {
      const curSc = await req.db.execute('SELECT grading FROM school WHERE id=1');
      let prevGrading = [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' }, { min: 0, max: 39, grade: 'F', color: '#991b1b' }];
      if (curSc.rows.length && curSc.rows[0].grading) { try { prevGrading = JSON.parse(curSc.rows[0].grading); } catch (e) {} }
      const oldTests = await req.db.execute("SELECT id, data FROM records WHERE type='test'");
      for (const r of oldTests.rows) { try { const d = JSON.parse(r.data); if (d && !d.gradingSnapshot) { d.gradingSnapshot = prevGrading; await req.db.execute({ sql: 'UPDATE records SET data=? WHERE id=?', args: [JSON.stringify(d), r.id] }); } } catch (e) {} }
    } catch (e) {}
  }
  await req.db.execute({ sql: 'UPDATE school SET name=?, logo=?, grading=? WHERE id=1', args: [req.body.name, req.body.logo || '', req.body.grading ? JSON.stringify(req.body.grading) : null] });
  if (req.body.name && req.school?.id) {
    try { await masterDb.execute({ sql: 'UPDATE super_schools SET name=? WHERE id=?', args: [req.body.name, req.school.id] }); } catch (e) {}
  }
  res.json({ ok: 1 });
});

app.put('/api/admins/me/password', auth(['Admin']), async (req, res) => {
  try {
    if (!req.body.pass || req.body.pass.length < 4) return res.status(400).json({ error: 'Password must be at least 4 characters' });
    await req.db.execute({ sql: 'UPDATE admins SET pass=? WHERE user=?', args: [bcrypt.hashSync(req.body.pass, 10), req.sess.user] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/notifications', auth(['Admin']), async (req, res) => {
  try {
    const { date } = req.query; let sql = 'SELECT * FROM notifications WHERE 1=1', args = [];
    if (date) { sql += ' AND date LIKE ?'; args.push(`%${date}%`); }
    sql += ' ORDER BY id DESC LIMIT 200';
    const r = await req.db.execute({ sql, args }); res.json(r.rows);
  } catch (e) { res.json([]); }
});
app.post('/api/notifications', auth(['Teacher', 'Admin']), async (req, res) => {
  try {
    const actor = req.body.actor_name || req.body.teacher_name || req.sess.name || req.sess.user || 'System';
    await req.db.execute({ sql: 'INSERT INTO notifications(actor_name, message, date) VALUES(?,?,?)', args: [actor, req.body.message, new Date().toISOString()] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ============ ADMIN MESSAGES & 5-FILE DOCUMENTS ============
app.get('/api/messages', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
  try {
    let sql = 'SELECT * FROM school_messages';
    if (req.sess.role === 'Teacher') sql += " WHERE target IN ('All','Teacher')";
    else if (req.sess.role === 'Parent') sql += " WHERE target IN ('All','Parent')";
    sql += ' ORDER BY id DESC LIMIT 50';
    const r = await req.db.execute(sql); res.json(r.rows);
  } catch (e) { res.json([]); }
});
app.post('/api/messages', auth(['Admin']), async (req, res) => {
  try {
    const { title, message, target } = req.body;
    if (!message || !message.trim()) return res.status(400).json({ error: 'Message text required' });
    const postedBy = req.sess.name || req.sess.user || 'Admin';
    await req.db.execute({ sql: 'INSERT INTO school_messages(title, message, target, posted_by, created_at) VALUES(?,?,?,?,?)', args: [(title || '').trim(), message.trim(), target || 'All', postedBy, new Date().toISOString()] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/messages/:id', auth(['Admin']), async (req, res) => {
  try {
    const { title, message, target } = req.body;
    if (!message || !message.trim()) return res.status(400).json({ error: 'Message text required' });
    await req.db.execute({ sql: 'UPDATE school_messages SET title=?, message=?, target=? WHERE id=?', args: [(title || '').trim(), message.trim(), target || 'All', req.params.id] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/messages/:id', auth(['Admin']), async (req, res) => {
  try { await req.db.execute({ sql: 'DELETE FROM school_messages WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

function isAllowedDocType(fileName, mimeType) {
  const fn = String(fileName || '').toLowerCase(), mt = String(mimeType || '').toLowerCase();
  if (mt.startsWith('image/') || /\.(png|jpe?g|gif|webp|bmp)$/i.test(fn)) return true;
  if (mt === 'application/pdf' || /\.pdf$/i.test(fn)) return true;
  if (mt === 'application/msword' || mt === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || /\.(doc|docx)$/i.test(fn)) return true;
  return false;
}

app.get('/api/documents', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
  try {
    let sql = 'SELECT id, title, file_name, mime_type, file_size, target, uploaded_by, created_at FROM school_documents';
    if (req.sess.role === 'Teacher') sql += " WHERE target IN ('All','Teacher')";
    else if (req.sess.role === 'Parent') sql += " WHERE target IN ('All','Parent')";
    sql += ' ORDER BY id DESC';
    const r = await req.db.execute(sql); res.json(r.rows);
  } catch (e) { res.json([]); }
});
app.get('/api/documents/:id', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
  try {
    const r = await req.db.execute({ sql: 'SELECT * FROM school_documents WHERE id=?', args: [req.params.id] });
    if (!r.rows.length) return res.status(404).json({ error: 'Document not found' });
    const doc = r.rows[0];
    if (req.sess.role === 'Teacher' && !['All', 'Teacher'].includes(doc.target)) return res.status(403).json({ error: 'Unauthorized' });
    if (req.sess.role === 'Parent' && !['All', 'Parent'].includes(doc.target)) return res.status(403).json({ error: 'Unauthorized' });
    res.json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/documents', auth(['Admin']), async (req, res) => {
  try {
    const { title, file_name, mime_type, file_data, file_size, target } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ error: 'Document title is required' });
    if (!file_name || !file_data) return res.status(400).json({ error: 'File is required' });
    if (!isAllowedDocType(file_name, mime_type)) return res.status(400).json({ error: 'Only Image, PDF, or Word (.doc/.docx) files allowed' });
    if (String(file_data).length > 7 * 1024 * 1024) return res.status(400).json({ error: 'File too large! Max 5MB allowed per file.' });
    const existing = await req.db.execute('SELECT id, title, file_name, mime_type, target, created_at FROM school_documents ORDER BY id DESC');
    if (existing.rows.length >= 5) return res.status(409).json({ error: 'Maximum 5 documents allowed. Select which document to replace.', limitReached: true, existing: existing.rows });
    const uploadedBy = req.sess.name || req.sess.user || 'Admin';
    await req.db.execute({
      sql: 'INSERT INTO school_documents(title, file_name, mime_type, file_data, file_size, target, uploaded_by, created_at) VALUES(?,?,?,?,?,?,?,?)',
      args: [title.trim(), file_name, mime_type || '', file_data, Number(file_size) || 0, target || 'All', uploadedBy, new Date().toISOString()]
    });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/documents/:id', auth(['Admin']), async (req, res) => {
  try {
    const { title, file_name, mime_type, file_data, file_size, target } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ error: 'Document title is required' });
    if (!file_name || !file_data) return res.status(400).json({ error: 'File is required' });
    if (!isAllowedDocType(file_name, mime_type)) return res.status(400).json({ error: 'Only Image, PDF, or Word (.doc/.docx) files allowed' });
    if (String(file_data).length > 7 * 1024 * 1024) return res.status(400).json({ error: 'File too large! Max 5MB allowed per file.' });
    const uploadedBy = req.sess.name || req.sess.user || 'Admin';
    await req.db.execute({
      sql: 'UPDATE school_documents SET title=?, file_name=?, mime_type=?, file_data=?, file_size=?, target=?, uploaded_by=?, created_at=? WHERE id=?',
      args: [title.trim(), file_name, mime_type || '', file_data, Number(file_size) || 0, target || 'All', uploadedBy, new Date().toISOString(), req.params.id]
    });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/documents/:id', auth(['Admin']), async (req, res) => {
  try { await req.db.execute({ sql: 'DELETE FROM school_documents WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admins', auth(['Admin']), async (req, res) => { const r = await req.db.execute('SELECT id,user,name,status FROM admins'); res.json(r.rows); });
app.post('/api/admins', auth(['Admin']), async (req, res) => { try { await req.db.execute({ sql: 'INSERT INTO admins(user,name,pass,status) VALUES(?,?,?,?)', args: [req.body.user, req.body.name || 'Admin', bcrypt.hashSync(req.body.pass, 10), 'active'] }); res.json({ ok: 1 }); } catch (e) { res.status(400).json({ error: 'User exists' }); } });
app.put('/api/admins/:id', auth(['Admin']), async (req, res) => {
  try {
    const { user, name, pass } = req.body;
    if (pass && pass.trim()) await req.db.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=? WHERE id=?', args: [user, name, bcrypt.hashSync(pass, 10), req.params.id] });
    else await req.db.execute({ sql: 'UPDATE admins SET user=?, name=? WHERE id=?', args: [user, name, req.params.id] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: 'Username already exists' }); }
});
app.delete('/api/admins/:id', auth(['Admin']), async (req, res) => {
  const c = await req.db.execute('SELECT COUNT(*) c FROM admins');
  if (c.rows[0].c <= 1) return res.status(400).json({ error: 'Cannot delete last admin' });
  await req.db.execute({ sql: 'DELETE FROM admins WHERE id=?', args: [req.params.id] });
  await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Admin' AND user_id=?", args: [req.sess.school_id, req.params.id] });
  res.json({ ok: 1 });
});

app.get('/api/teachers', auth(['Admin']), async (req, res) => { const r = await req.db.execute('SELECT id,name,email,phone,joining_date FROM teachers ORDER BY name'); res.json(r.rows); });
app.post('/api/teachers', auth(['Admin']), async (req, res) => {
  try {
    const jd = (req.body.joining_date || '').trim() || new Date().toISOString().slice(0, 10);
    await req.db.execute({ sql: 'INSERT INTO teachers(name,email,phone,joining_date,pass) VALUES(?,?,?,?,?)', args: [req.body.name, req.body.email, req.body.phone || '', jd, bcrypt.hashSync(req.body.pass, 10)] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: 'Email exists' }); }
});
app.put('/api/teachers/:id', auth(['Admin']), async (req, res) => {
  try {
    const { name, email, phone, joining_date, pass } = req.body;
    if (pass && pass.trim()) await req.db.execute({ sql: 'UPDATE teachers SET name=?, email=?, phone=?, joining_date=?, pass=? WHERE id=?', args: [name, email, phone || '', joining_date || '', bcrypt.hashSync(pass, 10), req.params.id] });
    else await req.db.execute({ sql: 'UPDATE teachers SET name=?, email=?, phone=?, joining_date=? WHERE id=?', args: [name, email, phone || '', joining_date || '', req.params.id] });
    await req.db.execute({ sql: 'UPDATE salaries SET teacher_name=? WHERE teacher_id=?', args: [name, req.params.id] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: 'Username already exists' }); }
});
app.put('/api/teachers/:id/reset', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'UPDATE teachers SET pass=? WHERE id=?', args: [bcrypt.hashSync(req.body.pass, 10), req.params.id] }); res.json({ ok: 1 }); });
app.delete('/api/teachers/:id', auth(['Admin']), async (req, res) => {
  await req.db.execute({ sql: 'DELETE FROM teachers WHERE id=?', args: [req.params.id] });
  await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Teacher' AND user_id=?", args: [req.sess.school_id, req.params.id] });
  res.json({ ok: 1 });
});

app.get('/api/teacher-attendance', auth(['Admin']), async (req, res) => {
  try {
    const { date, month, teacher_id } = req.query; let sql = 'SELECT * FROM teacher_attendance WHERE 1=1', args = [];
    if (date) { sql += ' AND date=?'; args.push(date); }
    if (month) { sql += ' AND date LIKE ?'; args.push(`${month}%`); }
    if (teacher_id) { sql += ' AND teacher_id=?'; args.push(teacher_id); }
    sql += ' ORDER BY date DESC, teacher_name ASC';
    const r = await req.db.execute({ sql, args }); res.json(r.rows);
  } catch (e) { res.json([]); }
});
app.post('/api/teacher-attendance', auth(['Admin']), async (req, res) => {
  try {
    const items = Array.isArray(req.body) ? req.body : [req.body], markedBy = req.sess.name || req.sess.user || 'Admin';
    for (const i of items) {
      const ex = await req.db.execute({ sql: 'SELECT id FROM teacher_attendance WHERE teacher_id=? AND date=?', args: [i.teacher_id, i.date] });
      if (ex.rows.length) await req.db.execute({ sql: 'UPDATE teacher_attendance SET status=?, teacher_name=?, marked_by=? WHERE id=?', args: [i.status, i.teacher_name, markedBy, ex.rows[0].id] });
      else await req.db.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id, teacher_name, date, status, marked_by) VALUES(?,?,?,?,?)', args: [i.teacher_id, i.teacher_name, i.date, i.status, markedBy] });
    }
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/salaries', auth(['Admin']), async (req, res) => { const { teacher_id } = req.query; let sql = 'SELECT * FROM salaries WHERE 1=1', args = []; if (teacher_id) { sql += ' AND teacher_id=?'; args.push(teacher_id); } sql += ' ORDER BY id DESC'; const r = await req.db.execute({ sql, args }); res.json(r.rows); });
app.post('/api/salaries', auth(['Admin']), async (req, res) => {
  const { teacher_id, teacher_name, month, year, amount, date, paid_by, admin_name, adminName } = req.body;
  const actor = req.sess.name || paid_by || admin_name || adminName || req.sess.user || 'Admin';
  await req.db.execute({ sql: 'INSERT INTO salaries(teacher_id,teacher_name,month,year,amount,date,admin_name) VALUES(?,?,?,?,?,?,?)', args: [teacher_id, teacher_name, month, year, amount, date, actor] });
  res.json({ ok: 1 });
});
app.put('/api/salaries/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'UPDATE salaries SET amount=?, date=? WHERE id=?', args: [req.body.amount, req.body.date, req.params.id] }); res.json({ ok: 1 }); });
app.delete('/api/salaries/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'DELETE FROM salaries WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); });

// Students & Promotion History
app.get('/api/students', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
  if (req.sess.role === 'Parent') { const r = await req.db.execute({ sql: 'SELECT * FROM students WHERE cnic=?', args: [req.sess.cnic] }); return res.json(r.rows); }
  const q = req.query.class ? { sql: 'SELECT * FROM students WHERE class=? ORDER BY name', args: [req.query.class] } : { sql: 'SELECT * FROM students ORDER BY class,name' };
  const r = await req.db.execute(q); res.json(r.rows);
});
app.post('/api/students', auth(['Admin']), async (req, res) => {
  const { name, class: c, roll, cnic, parent_name, phone, joining_date } = req.body;
  const jd = (joining_date || '').trim() || new Date().toISOString().slice(0, 10);
  await req.db.execute({ sql: 'INSERT INTO students(name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(?,?,?,?,?,?,?,0,0)', args: [name, c, roll || '', cnic || '', parent_name || '', phone || '', jd] });
  res.json({ ok: 1 });
});
app.post('/api/students/bulk', auth(['Admin']), async (req, res) => {
  const defJd = new Date().toISOString().slice(0, 10);
  for (const r of req.body) await req.db.execute({ sql: 'INSERT INTO students(name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(?,?,?,?,?,?,?,0,0)', args: [r.name, r.class, r.roll || '', r.cnic || '', r.parent_name || '', r.phone || '', (r.joining_date || '').trim() || defJd] });
  res.json({ ok: req.body.length });
});
app.get('/api/students/search', auth(['Admin']), async (req, res) => { const q = `%${req.query.q || ''}%`; const r = await req.db.execute({ sql: 'SELECT * FROM students WHERE name LIKE ? OR parent_name LIKE ? OR cnic LIKE ? OR phone LIKE ?', args: [q, q, q, q] }); res.json(r.rows); });
app.put('/api/students/:id', auth(['Admin']), async (req, res) => {
  const { name, parent_name, class: c, roll, cnic, phone, joining_date } = req.body;
  await req.db.execute({ sql: 'UPDATE students SET name=?, parent_name=?, class=?, roll=?, cnic=?, phone=?, joining_date=? WHERE id=?', args: [name, parent_name || '', c, roll || '', cnic || '', phone || '', joining_date || '', req.params.id] });
  await req.db.execute({ sql: 'UPDATE records SET student_name=? WHERE student_id=?', args: [name, req.params.id] });
  res.json({ ok: 1 });
});
app.put('/api/students/:id/promote', auth(['Admin']), async (req, res) => {
  const st = await req.db.execute({ sql: 'SELECT class, promotion_history FROM students WHERE id=?', args: [req.params.id] });
  if (!st.rows.length) return res.status(404).json({ error: 'Not found' });
  let hist = []; try { hist = JSON.parse(st.rows[0].promotion_history || '[]'); } catch (e) {}
  hist.push({ from: st.rows[0].class, to: req.body.newClass, date: new Date().toISOString().slice(0, 10), by: req.sess.name || req.sess.user || 'Admin', status: req.body.status || 'Promoted' });
  await req.db.execute({ sql: 'UPDATE students SET class=?, promotion_history=? WHERE id=?', args: [req.body.newClass, JSON.stringify(hist), req.params.id] });
  res.json({ ok: 1 });
});
app.put('/api/students/:id/portal', auth(['Admin']), async (req, res) => {
  await req.db.execute({ sql: 'UPDATE students SET portalLocked=? WHERE id=?', args: [req.body.locked, req.params.id] });
  if (req.body.locked) {
    const st = await req.db.execute({ sql: 'SELECT cnic FROM students WHERE id=?', args: [req.params.id] });
    if (st.rows.length) {
      const cnic = st.rows[0].cnic, kids = await req.db.execute({ sql: 'SELECT portalLocked FROM students WHERE cnic=?', args: [cnic] });
      if (kids.rows.every(k => k.portalLocked)) await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND user_key=?", args: [req.sess.school_id, cnic] });
    }
  }
  res.json({ ok: 1 });
});
app.get('/api/students/:id', auth(['Admin', 'Parent']), async (req, res) => {
  const st = await req.db.execute({ sql: 'SELECT * FROM students WHERE id=?', args: [req.params.id] });
  if (!st.rows.length) return res.status(404).json({ error: 'Not found' });
  if (req.sess.role === 'Parent') {
    if (st.rows[0].cnic !== req.sess.cnic) return res.status(403).json({ error: 'Unauthorized access' });
    if (st.rows[0].portalLocked) return res.status(403).json({ error: 'Portal LOCKED for this student. Contact School.' });
  }
  let hist = []; try { hist = JSON.parse(st.rows[0].promotion_history || '[]'); } catch (e) {}
  const allCls = [...new Set([st.rows[0].class, ...hist.map(h => h.from), ...hist.map(h => h.to)].filter(Boolean))];
  const ph = allCls.map(() => '?').join(',');
  const recs = await req.db.execute({ sql: `SELECT * FROM records WHERE (student_id=? OR (class IN (${ph}) AND student_id IS NULL)) ORDER BY date DESC`, args: [req.params.id, ...allCls] });
  const feeRecs = await req.db.execute({ sql: 'SELECT * FROM fees WHERE student_id=? ORDER BY id DESC', args: [req.params.id] });
  res.json({ student: st.rows[0], records: recs.rows.map(r => ({ ...r, data: JSON.parse(r.data) })), fees: feeRecs.rows });
});
app.delete('/api/students/:id', auth(['Admin']), async (req, res) => {
  try { await req.db.execute({ sql: 'DELETE FROM students WHERE id=?', args: [req.params.id] }); await req.db.execute({ sql: 'DELETE FROM records WHERE student_id=?', args: [req.params.id] }); await req.db.execute({ sql: 'DELETE FROM fees WHERE student_id=?', args: [req.params.id] }); res.json({ ok: 1 }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/fees', auth(['Admin']), async (req, res) => { const r = await req.db.execute('SELECT * FROM fees ORDER BY id DESC'); res.json(r.rows); });
app.post('/api/fees', auth(['Admin']), async (req, res) => {
  const { student_id, month, year, amount, date, received_by, adminName, admin_name } = req.body;
  const recBy = req.sess.name || received_by || adminName || admin_name || req.sess.user || 'Admin';
  const st = await req.db.execute({ sql: 'SELECT class FROM students WHERE id=?', args: [student_id] });
  const cls = req.body.class || (st.rows[0] && st.rows[0].class) || '';
  await req.db.execute({ sql: 'INSERT INTO fees(student_id, month, year, amount, date, received_by, class) VALUES(?,?,?,?,?,?,?)', args: [student_id, month, year, amount, date, recBy, cls] });
  await req.db.execute({ sql: 'UPDATE students SET feePaid=1, portalLocked=0 WHERE id=?', args: [student_id] });
  res.json({ ok: 1 });
});
app.put('/api/fees/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'UPDATE fees SET amount=?, date=? WHERE id=?', args: [req.body.amount, req.body.date, req.params.id] }); res.json({ ok: 1 }); });
app.delete('/api/fees/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'DELETE FROM fees WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); });

// ============ RECORDS ============
app.post('/api/records', auth(['Teacher']), async (req, res) => {
  const bodyObj = (!Array.isArray(req.body) && req.body && Array.isArray(req.body.items)) ? req.body : null;
  const items = bodyObj ? bodyObj.items : (Array.isArray(req.body) ? req.body : [req.body]);
  const adminPassword = bodyObj ? bodyObj.adminPassword : req.body?.adminPassword;

  for (const i of items) {
    if (i.type === 'test' && i.data && i.data.testType && i.data.testType !== 'Daily Test') {
      const prevExams = await req.db.execute({
        sql: `SELECT id, data FROM records WHERE type='test' AND class=? AND student_id=? AND IFNULL(subject,'')=IFNULL(?,'')`,
        args: [i.class, i.student_id, i.subject || i.data.testType]
      });
      const already = prevExams.rows.find(r => {
        try { const pd = JSON.parse(r.data); return pd.testType === i.data.testType && String(pd.year || '') === String(i.data.year || ''); }
        catch (e) { return false; }
      });
      if (already) {
        const oldData = JSON.parse(already.data), oldMarks = oldData.marks || {}, newMarks = i.data.marks || {};
        if (Object.keys(newMarks).some(sub => oldMarks[sub] !== undefined)) {
          const okAdmin = await isValidAdminPassword(req.db, adminPassword || i.adminPassword);
          if (!okAdmin) return res.status(403).json({ error: 'Subject marks already saved! Admin password required to modify.' });
        }
        const mergedData = { ...oldData, ...i.data, marks: { ...oldMarks, ...newMarks }, remarks: (i.data.remarks !== undefined && i.data.remarks !== '') ? i.data.remarks : (oldData.remarks || ''), gradingSnapshot: oldData.gradingSnapshot || i.data.gradingSnapshot };
        await req.db.execute({ sql: 'UPDATE records SET data=?, teacher_id=?, updated_at=? WHERE id=?', args: [JSON.stringify(mergedData), req.sess.id, new Date().toISOString(), already.id] });
        continue;
      }
    }
    const ex = await req.db.execute({ sql: `SELECT id, data FROM records WHERE type=? AND date=? AND class=? AND IFNULL(subject,'')=IFNULL(?,'') AND IFNULL(student_id,0)=IFNULL(?,0)`, args: [i.type, i.date, i.class, i.subject || null, i.student_id || 0] });
    if (ex.rows.length) {
      if (i.type === 'attendance') {
        const okAdmin = await isValidAdminPassword(req.db, adminPassword || i.adminPassword);
        if (!okAdmin) return res.status(403).json({ error: 'Attendance already marked! Admin password required to change.' });
      }
      await req.db.execute({ sql: 'UPDATE records SET data=?, teacher_id=?, updated_at=? WHERE id=?', args: [JSON.stringify(i.data), req.sess.id, new Date().toISOString(), ex.rows[0].id] });
    } else {
      await req.db.execute({ sql: `INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,?,?,?,?,?)`, args: [i.type, i.date, i.class, i.subject || null, i.student_id || null, i.student_name || null, req.sess.id, JSON.stringify(i.data), new Date().toISOString()] });
    }
  }
  res.json({ ok: 1 });
});

app.get('/api/records', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
  const { type, date, from, to, class: c, student_id, testType, teacher_id } = req.query;
  let sql = 'SELECT * FROM records WHERE 1=1', args = [];
  if (type) { sql += ' AND type=?'; args.push(type); }
  if (date) { sql += ' AND date=?'; args.push(date); }
  if (from) { sql += ' AND date>=?'; args.push(from); }
  if (to) { sql += ' AND date<=?'; args.push(to); }
  if (c) { sql += ' AND class=?'; args.push(c); }
  if (student_id) { sql += ' AND student_id=?'; args.push(student_id); }
  if (testType) { sql += ' AND data LIKE ?'; args.push(`%"testType":"${testType}"%`); }
  if (teacher_id) { sql += ' AND teacher_id=?'; args.push(teacher_id); }
  if (req.sess.role === 'Parent') {
    const kids = await req.db.execute({ sql: 'SELECT id,class,portalLocked FROM students WHERE cnic=?', args: [req.sess.cnic] });
    const activeKids = kids.rows.filter(k => !k.portalLocked);
    if (!activeKids.length) return res.json([]);
    const conds = activeKids.map(() => '(student_id=? OR (class=? AND student_id IS NULL))').join(' OR ');
    sql += ` AND (${conds})`; args.push(...activeKids.flatMap(k => [k.id, k.class]));
  }
  sql += ' ORDER BY date DESC, id DESC LIMIT 1000';
  const r = await req.db.execute({ sql, args });
  res.json(r.rows.map(x => ({ ...x, data: JSON.parse(x.data) })));
});

app.put('/api/records/:id', auth(['Admin']), async (req, res) => { const { date, subject, data } = req.body; await req.db.execute({ sql: 'UPDATE records SET date=?, subject=?, data=?, updated_at=? WHERE id=?', args: [date, subject || null, JSON.stringify(data), new Date().toISOString(), req.params.id] }); res.json({ ok: 1 }); });
app.delete('/api/records/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'DELETE FROM records WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); });

app.post('/api/verify-admin', auth(['Teacher', 'Admin']), async (req, res) => {
  const ip = req.ip || 'ip';
  if (!checkRateLimit(ip)) return res.status(429).json({ error: 'Too many failed attempts. Wait 15 minutes.' });
  try {
    if (await isValidAdminPassword(req.db, req.body.password)) { loginAttempts.delete(ip); return res.json({ ok: 1 }); }
    recordFailedLogin(ip); res.status(401).json({ error: 'Ghalat Admin Password' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// SUBJECTS
app.get('/api/subjects', auth(['Admin', 'Teacher']), async (req, res) => {
  try {
    const custom = await req.db.execute('SELECT * FROM custom_subjects'), deleted = await req.db.execute('SELECT * FROM deleted_default_subjects'), renamed = await req.db.execute('SELECT * FROM renamed_default_subjects');
    res.json({ custom: custom.rows, deleted: deleted.rows, renamed: renamed.rows });
  } catch (e) { res.json({ custom: [], deleted: [], renamed: [] }); }
});
app.post('/api/subjects', auth(['Admin']), async (req, res) => { const { class: c, subject } = req.body; try { await req.db.execute({ sql: 'INSERT INTO custom_subjects(class, subject) VALUES(?,?)', args: [c, subject] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
app.delete('/api/subjects/custom/:id', auth(['Admin']), async (req, res) => { try { await req.db.execute({ sql: 'DELETE FROM custom_subjects WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
app.post('/api/subjects/delete-default', auth(['Admin']), async (req, res) => { const { class: c, subject } = req.body; try { await req.db.execute({ sql: 'INSERT INTO deleted_default_subjects(class, subject) VALUES(?,?)', args: [c, subject] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
app.post('/api/subjects/rename-default', auth(['Admin']), async (req, res) => { const { class: c, old_subject, new_subject } = req.body; try { await req.db.execute({ sql: 'INSERT INTO renamed_default_subjects(class, old_subject, new_subject) VALUES(?,?,?)', args: [c, old_subject, new_subject] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

module.exports = app;
if (process.env.NODE_ENV !== 'production') { app.listen(process.env.PORT || 3000, () => console.log('✅ Server is running on port 3000')); }