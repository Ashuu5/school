const express = require('express');
const { createClient } = require('@libsql/client');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

let nodemailer = null;
try { nodemailer = require('nodemailer'); } catch (e) {}

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});
app.use(express.json({ limit: '25mb', verify: (req, res, buf) => { req.rawBody = buf.toString('utf8'); } }));
app.use(express.static('public'));

const OWNER_EMAIL = process.env.SUPERADMIN_EMAIL || 'syedali55582@gmail.com';
const OWNER_WHATSAPP = process.env.OWNER_WHATSAPP || '+923165090716';

function getClientIp(req) {
  const xf = req.headers['x-forwarded-for'];
  if (xf) return String(xf).split(',')[0].trim();
  return req.ip || 'unknown';
}

function addMonthsToDate(dateStr, months = 1) {
  const d = dateStr ? new Date(dateStr + 'T00:00:00Z') : new Date();
  if (isNaN(d.getTime())) return new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

// ============ PERSISTENT RATE LIMITER ============
async function checkRateLimit(ip) {
  await masterReady;
  const now = Date.now(), win = 15 * 60 * 1000;
  const r = await masterDb.execute({ sql: 'SELECT count, first_at FROM login_attempts WHERE ip=?', args: [ip] }).catch(() => ({ rows: [] }));
  if (!r.rows.length) return true;
  const rec = r.rows[0];
  if (now - Number(rec.first_at) > win) {
    await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ip] }).catch(() => {});
    return true;
  }
  return Number(rec.count) < 10;
}

async function recordFailedLogin(ip) {
  await masterReady;
  const now = Date.now(), win = 15 * 60 * 1000;
  const r = await masterDb.execute({ sql: 'SELECT count, first_at FROM login_attempts WHERE ip=?', args: [ip] }).catch(() => ({ rows: [] }));
  if (!r.rows.length || now - Number(r.rows[0].first_at) > win) {
    await masterDb.execute({ sql: 'INSERT OR REPLACE INTO login_attempts(ip, count, first_at) VALUES(?,1,?)', args: [ip, now] }).catch(() => {});
  } else {
    await masterDb.execute({ sql: 'UPDATE login_attempts SET count=count+1 WHERE ip=?', args: [ip] }).catch(() => {});
  }
}

async function clearFailedLogin(ip) {
  await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ip] }).catch(() => {});
}

// ============ GMAIL SMTP HELPER ============
async function sendOwnerEmail(subject, htmlBody) {
  // 1) Resend (Sab se aasan - No npm install needed)
  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'SchoolHub <onboarding@resend.dev>',
        to: [OWNER_EMAIL],
        subject,
        html: htmlBody
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || `Resend email failed (${res.status})`);
    return;
  }

  // 2) Brevo Backup
  if (process.env.BREVO_API_KEY) {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'SchoolHub', email: OWNER_EMAIL },
        to: [{ email: OWNER_EMAIL }],
        subject,
        htmlContent: htmlBody
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || `Brevo email failed (${res.status})`);
    return;
  }

  // 3) Gmail SMTP Backup
  const user = process.env.SMTP_EMAIL || OWNER_EMAIL;
  const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  if (nodemailer && pass) {
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await transporter.sendMail({ from: `"SchoolHub" <${user}>`, to: OWNER_EMAIL, subject, html: htmlBody });
    return;
  }

  throw new Error('Vercel Environment Variables mein RESEND_API_KEY set karein.');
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
      phone TEXT,
      email TEXT,
      address TEXT,
      monthly_fee REAL DEFAULT 0,
      next_due_date TEXT,
      last_paid_date TEXT,
      last_alert_date TEXT,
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
    )`,
    `CREATE TABLE IF NOT EXISTS school_payments(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id INTEGER,
      school_name TEXT,
      month TEXT,
      year TEXT,
      amount REAL,
      paid_date TEXT,
      method TEXT,
      note TEXT,
      next_due_after TEXT,
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS support_tickets(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id INTEGER,
      school_name TEXT,
      school_slug TEXT,
      sender_name TEXT,
      sender_role TEXT,
      contact TEXT,
      subject TEXT,
      message TEXT,
      status TEXT DEFAULT 'open',
      admin_reply TEXT,
      created_at TEXT,
      resolved_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS super_otps(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT,
      otp_hash TEXT,
      attempts INTEGER DEFAULT 0,
      expires_at INTEGER,
      created_at INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS login_attempts(
      ip TEXT PRIMARY KEY,
      count INTEGER,
      first_at INTEGER
    )`
  ], 'write');
  for (const sql of [
    `ALTER TABLE super_schools ADD COLUMN slug TEXT`,
    `ALTER TABLE super_schools ADD COLUMN db_name TEXT`,
    `ALTER TABLE super_schools ADD COLUMN created_at TEXT`,
    `ALTER TABLE super_schools ADD COLUMN phone TEXT`,
    `ALTER TABLE super_schools ADD COLUMN email TEXT`,
    `ALTER TABLE super_schools ADD COLUMN address TEXT`,
    `ALTER TABLE super_schools ADD COLUMN monthly_fee REAL DEFAULT 0`,
    `ALTER TABLE super_schools ADD COLUMN next_due_date TEXT`,
    `ALTER TABLE super_schools ADD COLUMN last_paid_date TEXT`,
    `ALTER TABLE super_schools ADD COLUMN last_alert_date TEXT`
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
}

async function initSchool(dbConnection, defaultSchoolName = 'REAL SCHOOL & COLLEGE') {
  await dbConnection.batch([
    `CREATE TABLE IF NOT EXISTS school(id INTEGER PRIMARY KEY CHECK(id=1), name TEXT, logo TEXT, grading TEXT, phone TEXT, email TEXT, address TEXT)`,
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
    `ALTER TABLE school ADD COLUMN grading TEXT`, `ALTER TABLE school ADD COLUMN phone TEXT`,
    `ALTER TABLE school ADD COLUMN email TEXT`, `ALTER TABLE school ADD COLUMN address TEXT`,
    `ALTER TABLE notifications RENAME COLUMN teacher_name TO actor_name`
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

// ============ TURSO PLATFORM API CREATE & DELETE ============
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

// ============ AUTH & SESSION HELPERS ============
async function createSession(data) {
  await masterReady;
  const t = crypto.randomUUID();
  const expiredBefore = Date.now() - 12 * 60 * 60 * 1000;
  await masterDb.execute({ sql: 'DELETE FROM sessions WHERE created_at < ?', args: [expiredBefore] }).catch(() => {});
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

// ============ SUPER ADMIN LOGIN & GMAIL OTP PASSWORD RESET ============
app.post('/api/superadmin/login', async (req, res) => {
  await masterReady;
  const ip = getClientIp(req);
  const { user, pass } = req.body || {};
  if (typeof user !== 'string' || typeof pass !== 'string' || !user.trim() || !pass) return res.status(400).json({ error: 'Username & Password required' });
  const saKey = `sa:${user.trim().toLowerCase()}`;
  if (!(await checkRateLimit(ip)) || !(await checkRateLimit(saKey))) return res.status(429).json({ error: 'Too many failed attempts. Wait 15 minutes.' });
  const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE admin_user=? LIMIT 1', args: [user.trim()] });
  if (r.rows.length && bcrypt.compareSync(pass, r.rows[0].admin_pass)) {
    await clearFailedLogin(ip); await clearFailedLogin(saKey);
    const t = await createSession({ role: 'SuperAdmin', school_id: r.rows[0].id, user_id: r.rows[0].id, user_key: user.trim(), name: r.rows[0].name });
    return res.json({ token: t, role: 'SuperAdmin', name: r.rows[0].name });
  }
  await recordFailedLogin(ip); await recordFailedLogin(saKey);
  res.status(401).json({ error: 'Invalid Super Admin Credentials' });
});
app.post('/api/superadmin/forgot-password', async (req, res) => {
  await masterReady;
  const ip = getClientIp(req);
  if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many requests. Wait 15 minutes.' });

  const email = String(req.body?.email || '').trim().toLowerCase();
  if (email !== OWNER_EMAIL.toLowerCase()) {
    await recordFailedLogin(ip);
    return res.status(403).json({ error: 'Only registered Owner Gmail is authorized for reset!' });
  }

  try {
    const recent = await masterDb.execute({
      sql: 'SELECT COUNT(*) c FROM super_otps WHERE email=? AND created_at > ?',
      args: [OWNER_EMAIL, Date.now() - 15 * 60 * 1000]
    });
    if (Number(recent.rows[0]?.c || 0) >= 3) {
      return res.status(429).json({ error: 'Maximum 3 OTP requests allowed in 15 minutes.' });
    }

    const otp = String(crypto.randomInt(100000, 999999));
    const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
    const expiresAt = Date.now() + 10 * 60 * 1000;

    await masterDb.execute({ sql: 'DELETE FROM super_otps WHERE email=?', args: [OWNER_EMAIL] });
    await masterDb.execute({
      sql: 'INSERT INTO super_otps(email, otp_hash, attempts, expires_at, created_at) VALUES(?,?,0,?,?)',
      args: [OWNER_EMAIL, otpHash, expiresAt, Date.now()]
    });

    await sendOwnerEmail(
      'SchoolHub SuperAdmin Password Reset OTP',
      `<div style="font-family:Arial,sans-serif;max-width:460px;padding:20px;border:2px solid #C8A24A;border-radius:12px;">
        <h2 style="color:#19472F;margin-top:0;">🛡️ Super Admin Password Reset</h2>
        <p>Your 6-digit OTP verification code is:</p>
        <div style="font-size:28px;font-weight:bold;letter-spacing:6px;background:#FAF5E8;padding:14px;text-align:center;border-radius:8px;color:#19472F;">${otp}</div>
        <p style="font-size:12px;color:#666;margin-top:14px;">Valid for 10 minutes. IP: ${ip}</p>
      </div>`
    );

    res.json({ ok: 1, message: `OTP sent to ${OWNER_EMAIL}` });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/superadmin/reset-password', async (req, res) => {
  await masterReady;
  const ip = getClientIp(req);
  if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many attempts. Wait 15 minutes.' });

  const email = String(req.body?.email || '').trim().toLowerCase();
  const otp = String(req.body?.otp || '').trim();
  const newPass = String(req.body?.newPass || '');

  if (email !== OWNER_EMAIL.toLowerCase()) return res.status(403).json({ error: 'Unauthorized Gmail' });
  if (!otp || otp.length !== 6) return res.status(400).json({ error: 'Enter 6-digit OTP' });
  if (newPass.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

  const rec = await masterDb.execute({ sql: 'SELECT * FROM super_otps WHERE email=? ORDER BY id DESC LIMIT 1', args: [OWNER_EMAIL] });
  if (!rec.rows.length) return res.status(400).json({ error: 'No active OTP. Request a new OTP.' });

  const row = rec.rows[0];
  if (Date.now() > Number(row.expires_at)) {
    await masterDb.execute({ sql: 'DELETE FROM super_otps WHERE id=?', args: [row.id] });
    return res.status(400).json({ error: 'OTP expired. Request a new one.' });
  }
  if (Number(row.attempts) >= 5) {
    await masterDb.execute({ sql: 'DELETE FROM super_otps WHERE id=?', args: [row.id] });
    return res.status(429).json({ error: 'Too many wrong OTP attempts. Request a new OTP.' });
  }

  const inputHash = crypto.createHash('sha256').update(otp).digest('hex');
  if (inputHash !== row.otp_hash) {
    await masterDb.execute({ sql: 'UPDATE super_otps SET attempts=attempts+1 WHERE id=?', args: [row.id] });
    await recordFailedLogin(ip);
    return res.status(400).json({ error: 'Invalid OTP code' });
  }

  const masterRow = await masterDb.execute('SELECT id FROM super_schools ORDER BY id ASC LIMIT 1');
  if (!masterRow.rows.length) return res.status(500).json({ error: 'Master account missing' });

  await masterDb.execute({ sql: 'UPDATE super_schools SET admin_pass=? WHERE id=?', args: [bcrypt.hashSync(newPass, 10), masterRow.rows[0].id] });
  await masterDb.execute({ sql: 'DELETE FROM super_otps WHERE email=?', args: [OWNER_EMAIL] });
  await masterDb.execute({ sql: "DELETE FROM sessions WHERE role='SuperAdmin'" });
  await clearFailedLogin(ip);

  res.json({ ok: 1, message: 'Password reset successful! Please login with new password.' });
});

app.post('/api/login', async (req, res) => {
  const ip = getClientIp(req);
  if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many failed login attempts. Try again after 15 minutes.' });
  const { role, user, pass } = req.body || {};
  if (typeof role !== 'string' || typeof user !== 'string' || !user.trim() || (pass !== undefined && typeof pass !== 'string')) return res.status(400).json({ error: 'Invalid login format' });
  try {
    const schoolRow = await resolveSchool(req);
    if (!schoolRow) return res.status(404).json({ error: 'School not found! Check your School Code / Link.' });
    if (schoolRow.status === 'locked') return res.status(403).json({ error: `School portal is LOCKED. Contact Support: WhatsApp ${OWNER_WHATSAPP}` });

    const schoolDb = await getSchoolClient(schoolRow);
    const cleanUser = user.trim();
    if (role === 'Admin') {
      const ak = `adm:${schoolRow.id}:${cleanUser.toLowerCase()}`;
      if (!(await checkRateLimit(ak))) return res.status(429).json({ error: 'Too many failed attempts on this Admin account. Wait 15 minutes.' });
      const r = await schoolDb.execute({ sql: 'SELECT * FROM admins WHERE user=?', args: [cleanUser] });
      if (!r.rows.length || !bcrypt.compareSync(String(pass || ''), r.rows[0].pass)) { await recordFailedLogin(ip); await recordFailedLogin(ak); return res.status(401).json({ error: 'Wrong admin login' }); }
      if (r.rows[0].status === 'blocked') return res.status(403).json({ error: 'Admin account is BLOCKED by Super Admin.' });
      await clearFailedLogin(ip); await clearFailedLogin(ak);
      const adminDisplay = r.rows[0].name || cleanUser;
      const t = await createSession({ role: 'Admin', school_id: schoolRow.id, school_slug: schoolRow.slug, user_id: r.rows[0].id, user_key: cleanUser, name: adminDisplay });
      return res.json({ token: t, role: 'Admin', name: adminDisplay, id: r.rows[0].id, school: schoolRow.slug });
    }
    if (role === 'Teacher') {
      const tk = `tch:${schoolRow.id}:${cleanUser.toLowerCase()}`;
      if (!(await checkRateLimit(tk))) return res.status(429).json({ error: 'Too many failed attempts on this Teacher account. Wait 15 minutes.' });
      const r = await schoolDb.execute({ sql: 'SELECT * FROM teachers WHERE email=?', args: [cleanUser] });
      if (!r.rows.length || !bcrypt.compareSync(String(pass || ''), r.rows[0].pass)) { await recordFailedLogin(ip); await recordFailedLogin(tk); return res.status(401).json({ error: 'Wrong teacher login' }); }
      if (!r.rows[0].active) return res.status(403).json({ error: 'Account deactivated' });
      await clearFailedLogin(ip); await clearFailedLogin(tk);
      const t = await createSession({ role: 'Teacher', school_id: schoolRow.id, school_slug: schoolRow.slug, user_id: r.rows[0].id, user_key: cleanUser, name: r.rows[0].name });
      return res.json({ token: t, role: 'Teacher', name: r.rows[0].name, id: r.rows[0].id, school: schoolRow.slug });
    }
    if (role === 'Parent') {
      if (app.locals.handleParentLogin) return await app.locals.handleParentLogin(req, res, schoolRow, schoolDb, ip);
      const r = await schoolDb.execute({ sql: 'SELECT * FROM students WHERE cnic=?', args: [user] });
      if (!r.rows.length) { await recordFailedLogin(ip); return res.status(401).json({ error: 'CNIC not registered' }); }
      if (r.rows.every(st => st.portalLocked)) {
        const scInfo = await schoolDb.execute('SELECT phone FROM school WHERE id=1');
        const scPh = scInfo.rows[0]?.phone ? ` (${scInfo.rows[0].phone})` : '';
        return res.status(403).json({ error: `Portal LOCKED due to fee/admin restriction. Contact School${scPh}.` });
      }
      await clearFailedLogin(ip);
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
        if (Number(s.hq_origin_school_id || 0) > 0) {
          const hqRes = await masterDb.execute({ sql: 'SELECT status, hq_access_enabled FROM super_schools WHERE id=?', args: [Number(s.hq_origin_school_id)] });
          const hqRow = hqRes.rows[0];
          if (!hqRow || hqRow.status === 'locked' || Number(hqRow.hq_access_enabled) !== 1 || (Number(schoolRow.parent_school_id) !== Number(s.hq_origin_school_id) && Number(schoolRow.id) !== Number(s.hq_origin_school_id))) {
            await masterDb.execute({ sql: 'DELETE FROM sessions WHERE token=?', args: [t] });
            return res.status(403).json({ error: 'Multi-Branch HQ access was disabled by SuperAdmin.' });
          }
        }
        const schoolDb = await getSchoolClient(schoolRow);
        if (s.role === 'Admin' && !Number(s.hq_origin_school_id || 0)) {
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
      req.sess = { role: s.role, id: s.user_id, user: s.user_key, cnic: s.user_key, name: s.name, school_id: s.school_id, school_slug: s.school_slug, hq_origin_school_id: Number(s.hq_origin_school_id || 0) };
      next();
    } catch (e) { res.status(500).json({ error: e.message }); }
  };
}

// ============ BILLING ALERTS HELPER ============
function computeBillingAlerts(schools) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const soonDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
  const alerts = [];
  for (const s of schools) {
    if (s.slug === 'default' || s.admin_user === 'superadmin') continue;
    if (!s.next_due_date) continue;
    if (s.next_due_date < todayStr) {
      const days = Math.max(1, Math.floor((new Date(todayStr) - new Date(s.next_due_date)) / 86400000));
      alerts.push({ school_id: s.id, name: s.name, slug: s.slug, phone: s.phone || '', monthly_fee: s.monthly_fee || 0, due_date: s.next_due_date, last_paid_date: s.last_paid_date || '-', status: s.status, level: 'overdue', days, last_alert_date: s.last_alert_date || '' });
    } else if (s.next_due_date <= soonDate) {
      const days = Math.max(0, Math.floor((new Date(s.next_due_date) - new Date(todayStr)) / 86400000));
      alerts.push({ school_id: s.id, name: s.name, slug: s.slug, phone: s.phone || '', monthly_fee: s.monthly_fee || 0, due_date: s.next_due_date, last_paid_date: s.last_paid_date || '-', status: s.status, level: days === 0 ? 'due_today' : 'due_soon', days, last_alert_date: s.last_alert_date || '' });
    }
  }
  return alerts;
}

// ============ SUPER ADMIN ROUTES ============
app.get('/api/superadmin/schools', auth(['SuperAdmin']), async (req, res) => {
  const r = await masterDb.execute('SELECT id, name, slug, admin_user, status, db_name, db_url, phone, email, address, monthly_fee, next_due_date, last_paid_date, last_alert_date, created_at FROM super_schools ORDER BY id ASC');
  res.json(r.rows);
});

app.post('/api/superadmin/schools', auth(['SuperAdmin']), async (req, res) => {
  const { name, slug: rawSlug, db_url: manualUrl, db_token: manualToken, admin_user, admin_name, admin_pass, monthly_fee, next_due_date, phone } = req.body;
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
    if (phone) {
      await newSchoolDb.execute({ sql: 'UPDATE school SET phone=? WHERE id=1', args: [phone.trim()] });
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    const dueStr = (next_due_date || '').trim() || addMonthsToDate(todayStr, 1);
    const feeNum = Number(monthly_fee) || 0;

    await masterDb.execute({
      sql: 'INSERT INTO super_schools(name, slug, admin_user, admin_pass, db_name, db_url, db_token, status, phone, monthly_fee, next_due_date, created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
      args: [name.trim(), slug, `school_${slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', (phone || '').trim(), feeNum, dueStr, new Date().toISOString()]
    });
    res.json({ ok: 1, slug, db_name: dbInfo.db_name, db_url: dbInfo.db_url });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/superadmin/school/:id', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { name, slug: rawSlug, monthly_fee, next_due_date, phone } = req.body;
    const slug = normalizeSlug(rawSlug || name);
    if (!name || !slug) return res.status(400).json({ error: 'School Name and Code required' });
    const dup = await masterDb.execute({ sql: 'SELECT id FROM super_schools WHERE LOWER(slug)=LOWER(?) AND id!=?', args: [slug, req.params.id] });
    if (dup.rows.length) return res.status(400).json({ error: `School code "${slug}" already exists` });
    await masterDb.execute({
      sql: 'UPDATE super_schools SET name=?, slug=?, monthly_fee=COALESCE(?,monthly_fee), next_due_date=COALESCE(?,next_due_date), phone=COALESCE(?,phone) WHERE id=?',
      args: [name.trim(), slug, monthly_fee !== undefined ? Number(monthly_fee) || 0 : null, next_due_date !== undefined ? (next_due_date || null) : null, phone !== undefined ? String(phone) : null, req.params.id]
    });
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

app.delete('/api/superadmin/school/:id', auth(['SuperAdmin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [id] });
    if (!r.rows.length) return res.status(404).json({ error: 'School not found' });
    const school = r.rows[0];
    if (school.slug === 'default' || school.id === req.sess.id || school.admin_user === 'superadmin') {
      return res.status(400).json({ error: 'Default / Master school cannot be deleted!' });
    }
    if (school.db_url && school.db_url.startsWith('libsql://') && school.db_name && !school.db_name.startsWith('manual-') && !school.db_name.startsWith('default-')) {
      await deleteTursoDatabase(school.db_name);
    }
    const cacheKey = `${school.db_url || ''}::${school.db_token || ''}`;
    schoolClientCache.delete(cacheKey);
    await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [id] });
    await masterDb.execute({ sql: 'DELETE FROM super_schools WHERE id=?', args: [id] });
    res.json({ ok: 1, deletedDb: school.db_name || '' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ============ SCHOOL BILLING & PAYMENT HISTORY ============
app.get('/api/superadmin/billing', auth(['SuperAdmin']), async (req, res) => {
  try {
    const [scRes, payRes] = await Promise.all([
      masterDb.execute('SELECT id, name, slug, admin_user, status, phone, email, address, monthly_fee, next_due_date, last_paid_date, last_alert_date FROM super_schools ORDER BY id ASC'),
      masterDb.execute('SELECT * FROM school_payments ORDER BY id DESC LIMIT 500')
    ]);
    const alerts = computeBillingAlerts(scRes.rows);
    res.json({ schools: scRes.rows, payments: payRes.rows, alerts });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/superadmin/billing/pay', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { school_id, month, year, amount, paid_date, method, note, next_due_date, unlock_school } = req.body;
    const scRes = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [school_id] });
    if (!scRes.rows.length) return res.status(404).json({ error: 'School not found' });
    const sc = scRes.rows[0];
    const pDate = (paid_date || '').trim() || new Date().toISOString().slice(0, 10);
    const nextDue = (next_due_date || '').trim() || addMonthsToDate(sc.next_due_date && sc.next_due_date > pDate ? sc.next_due_date : pDate, 1);

    await masterDb.execute({
      sql: 'INSERT INTO school_payments(school_id, school_name, month, year, amount, paid_date, method, note, next_due_after, created_at) VALUES(?,?,?,?,?,?,?,?,?,?)',
      args: [sc.id, sc.name, month || '', String(year || new Date().getFullYear()), Number(amount) || 0, pDate, method || 'Cash', note || '', nextDue, new Date().toISOString()]
    });
    await masterDb.execute({
      sql: `UPDATE super_schools SET last_paid_date=?, next_due_date=?, last_alert_date='', status=CASE WHEN ? THEN 'active' ELSE status END WHERE id=?`,
      args: [pDate, nextDue, unlock_school ? 1 : 0, sc.id]
    });
    res.json({ ok: 1, next_due_date: nextDue });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/superadmin/billing/payment/:id', auth(['SuperAdmin']), async (req, res) => {
  try { await masterDb.execute({ sql: 'DELETE FROM school_payments WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/superadmin/billing/send-alerts', auth(['SuperAdmin']), async (req, res) => {
  try {
    const todayStr = new Date().toISOString().slice(0, 10);
    const scRes = await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC');
    const alerts = computeBillingAlerts(scRes.rows).filter(a => a.last_alert_date !== todayStr || req.body?.force);
    if (!alerts.length) return res.json({ ok: 1, sent: 0, message: 'No pending new due alerts for today.' });

    const rowsHtml = alerts.map(a => `<tr><td style="padding:8px;border:1px solid #ddd;"><b>${a.name}</b> (${a.slug})</td><td style="padding:8px;border:1px solid #ddd;">${a.due_date}</td><td style="padding:8px;border:1px solid #ddd;">Rs. ${a.monthly_fee}</td><td style="padding:8px;border:1px solid #ddd;color:${a.level==='overdue'?'#dc2626':'#d97706'};"><b>${a.level==='overdue'?`Overdue (${a.days}d)`:`Due in ${a.days}d`}</b></td><td style="padding:8px;border:1px solid #ddd;">${a.phone || '-'}</td></tr>`).join('');
    await sendOwnerEmail(
      `⚠️ SchoolHub Payment Due Alert (${alerts.length} School${alerts.length > 1 ? 's' : ''})`,
      `<div style="font-family:Arial,sans-serif;max-width:650px;">
        <h2 style="color:#19472F;">🔔 School Payment Reminder (${todayStr})</h2>
        <p>In schools ki payment date aa gayi hai / guzar gayi hai aur abhi tak pay mark nahi hua:</p>
        <table style="border-collapse:collapse;width:100%;font-size:13px;">
          <thead><tr style="background:#FAF5E8;"><th style="padding:8px;border:1px solid #ddd;">School</th><th style="padding:8px;border:1px solid #ddd;">Due Date</th><th style="padding:8px;border:1px solid #ddd;">Fee</th><th style="padding:8px;border:1px solid #ddd;">Status</th><th style="padding:8px;border:1px solid #ddd;">Phone</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`
    );

    for (const a of alerts) {
      await masterDb.execute({ sql: 'UPDATE super_schools SET last_alert_date=? WHERE id=?', args: [todayStr, a.school_id] });
    }
    res.json({ ok: 1, sent: alerts.length, message: `Email alert sent to ${OWNER_EMAIL} for ${alerts.length} school(s)!` });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ============ SUPPORT TICKETS (SCHOOL ADMIN <-> SUPER ADMIN) ============
app.get('/api/support/tickets', auth(['Admin', 'SuperAdmin']), async (req, res) => {
  try {
    if (req.sess.role === 'SuperAdmin') {
      const r = await masterDb.execute('SELECT * FROM support_tickets ORDER BY id DESC LIMIT 200');
      return res.json(r.rows);
    }
    const r = await masterDb.execute({ sql: 'SELECT * FROM support_tickets WHERE school_id=? ORDER BY id DESC LIMIT 50', args: [req.sess.school_id] });
    res.json(r.rows);
  } catch (e) { res.json([]); }
});

app.post('/api/support/tickets', auth(['Admin']), async (req, res) => {
  try {
    const { subject, message, contact } = req.body;
    if (!message || !message.trim()) return res.status(400).json({ error: 'Message is required' });
    await masterDb.execute({
      sql: 'INSERT INTO support_tickets(school_id, school_name, school_slug, sender_name, sender_role, contact, subject, message, status, created_at) VALUES(?,?,?,?,?,?,?,?,?,?)',
      args: [req.sess.school_id, req.school?.name || 'School', req.school?.slug || '', req.sess.name || req.sess.user || 'Admin', 'Admin', (contact || req.school?.phone || '').trim(), (subject || 'General Help').trim(), message.trim(), 'open', new Date().toISOString()]
    });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/superadmin/tickets/:id', auth(['SuperAdmin']), async (req, res) => {
  try {
    const { status, admin_reply } = req.body;
    await masterDb.execute({
      sql: 'UPDATE support_tickets SET status=?, admin_reply=?, resolved_at=? WHERE id=?',
      args: [status || 'resolved', admin_reply || '', status === 'resolved' ? new Date().toISOString() : null, req.params.id]
    });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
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
  try {
    if (!req.body.pass || String(req.body.pass).length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
    await masterDb.execute({ sql: 'UPDATE super_schools SET admin_pass=? WHERE id=?', args: [bcrypt.hashSync(req.body.pass, 10), req.sess.id] });
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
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
        summary.push(`${s.name} (${s.slug}): Verified & repaired (${fixes} fixes applied)`);
        fixedCount++;
      } catch (e) { summary.push(`${s.name}: Skipped (${e.message})`); }
    }
    res.json({ ok: 1, message: `All ${fixedCount} school(s) repaired!`, summary });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ============ SCHOOL ROUTES ============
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
    if (!schoolRow) {
      return res.status(404).json({
        error: 'School not found! Check your School Code / Link.',
        name: 'School Not Found',
        logo: '',
        ownerSupport: { whatsapp: OWNER_WHATSAPP, email: OWNER_EMAIL }
      });
    }
    const schoolDb = await getSchoolClient(schoolRow);
    const r = await schoolDb.execute('SELECT * FROM school WHERE id=1');
    const info = r.rows[0] || { name: schoolRow.name, logo: '', grading: null, phone: '', email: '', address: '' };
    res.json({
      ...info,
      phone: info.phone || schoolRow.phone || '',
      email: info.email || schoolRow.email || '',
      address: info.address || schoolRow.address || '',
      slug: schoolRow.slug,
      status: schoolRow.status,
      ownerSupport: { whatsapp: OWNER_WHATSAPP, email: OWNER_EMAIL }
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/school', auth(['Admin']), async (req, res) => {
  const logo = String(req.body.logo || '');
  if (logo && !/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(logo)) {
    return res.status(400).json({ error: 'Invalid logo image format (only PNG/JPG/WEBP/GIF allowed)' });
  }
  if (req.body.grading) {
    try {
      const curSc = await req.db.execute('SELECT grading FROM school WHERE id=1');
      let prevGrading = [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' }, { min: 0, max: 39, grade: 'F', color: '#991b1b' }];
      if (curSc.rows.length && curSc.rows[0].grading) { try { prevGrading = JSON.parse(curSc.rows[0].grading); } catch (e) {} }
      const oldTests = await req.db.execute("SELECT id, data FROM records WHERE type='test'");
      for (const r of oldTests.rows) { try { const d = JSON.parse(r.data); if (d && !d.gradingSnapshot) { d.gradingSnapshot = prevGrading; await req.db.execute({ sql: 'UPDATE records SET data=? WHERE id=?', args: [JSON.stringify(d), r.id] }); } } catch (e) {} }
    } catch (e) {}
  }
  const ph = String(req.body.phone || '').trim();
  const em = String(req.body.email || '').trim();
  const addr = String(req.body.address || '').trim();
  await req.db.execute({
    sql: 'UPDATE school SET name=?, logo=?, grading=?, phone=?, email=?, address=? WHERE id=1',
    args: [req.body.name, logo, req.body.grading ? JSON.stringify(req.body.grading) : null, ph, em, addr]
  });
  if (req.school?.id) {
    try {
      await masterDb.execute({
        sql: 'UPDATE super_schools SET name=COALESCE(NULLIF(?,\'\'),name), phone=?, email=?, address=? WHERE id=?',
        args: [req.body.name || '', ph, em, addr, req.school.id]
      });
    } catch (e) {}
  }
  res.json({ ok: 1 });
});

app.put('/api/admins/me/password', auth(['Admin']), async (req, res) => {
  try {
    if (!req.body.pass || req.body.pass.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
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
  if (mt.includes('svg') || /\.svg$/i.test(fn)) return false; // Block SVG XSS
  if (/^image\/(png|jpe?g|gif|webp|bmp)$/i.test(mt) || /\.(png|jpe?g|gif|webp|bmp)$/i.test(fn)) return true;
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
    if (!isAllowedDocType(file_name, mime_type)) return res.status(400).json({ error: 'Only PNG/JPG/WEBP/GIF, PDF, or Word files allowed' });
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
    if (!isAllowedDocType(file_name, mime_type)) return res.status(400).json({ error: 'Only PNG/JPG/WEBP/GIF, PDF, or Word files allowed' });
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
app.post('/api/admins', auth(['Admin']), async (req, res) => { const u = String(req.body?.user || '').trim(), p = String(req.body?.pass || ''); if (!u || p.length < 4) return res.status(400).json({ error: 'Username & 4+ char password required' }); try { await req.db.execute({ sql: 'INSERT INTO admins(user,name,pass,status) VALUES(?,?,?,?)', args: [u, String(req.body?.name || 'Admin').trim(), bcrypt.hashSync(p, 10), 'active'] }); res.json({ ok: 1 }); } catch (e) { res.status(400).json({ error: 'User exists' }); } });
app.put('/api/admins/:id', auth(['Admin']), async (req, res) => {
  try {
    const { user, name, pass } = req.body || {}, u = String(user || '').trim(), n = String(name || '').trim();
    if (!u || !n) return res.status(400).json({ error: 'Name & Username required' });
    if (pass !== undefined && pass !== '' && String(pass).length < 4) return res.status(400).json({ error: 'Password must be at least 4 chars' });
    if (pass && String(pass).trim()) await req.db.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=? WHERE id=?', args: [u, n, bcrypt.hashSync(String(pass), 10), req.params.id] });
    else await req.db.execute({ sql: 'UPDATE admins SET user=?, name=? WHERE id=?', args: [u, n, req.params.id] });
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
    const name = String(req.body?.name || '').trim(), email = String(req.body?.email || '').trim(), pass = String(req.body?.pass || '');
    if (!name || !email || pass.length < 4) return res.status(400).json({ error: 'Name, Username & 4+ char password required' });
    const jd = String(req.body?.joining_date || '').trim() || new Date().toISOString().slice(0, 10);
    await req.db.execute({ sql: 'INSERT INTO teachers(name,email,phone,joining_date,pass) VALUES(?,?,?,?,?)', args: [name, email, String(req.body?.phone || '').trim(), jd, bcrypt.hashSync(pass, 10)] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: 'Username already exists' }); }
});
app.put('/api/teachers/:id', auth(['Admin']), async (req, res) => {
  try {
    const { name, email, phone, joining_date, pass } = req.body || {}, nm = String(name || '').trim(), em = String(email || '').trim();
    if (!nm || !em) return res.status(400).json({ error: 'Name & Username required' });
    if (pass !== undefined && pass !== '' && String(pass).length < 4) return res.status(400).json({ error: 'Password must be at least 4 chars' });
    if (pass && String(pass).trim()) await req.db.execute({ sql: 'UPDATE teachers SET name=?, email=?, phone=?, joining_date=?, pass=? WHERE id=?', args: [nm, em, String(phone || '').trim(), String(joining_date || '').trim(), bcrypt.hashSync(String(pass), 10), req.params.id] });
    else await req.db.execute({ sql: 'UPDATE teachers SET name=?, email=?, phone=?, joining_date=? WHERE id=?', args: [nm, em, String(phone || '').trim(), String(joining_date || '').trim(), req.params.id] });
    await req.db.execute({ sql: 'UPDATE salaries SET teacher_name=? WHERE teacher_id=?', args: [nm, req.params.id] });
    res.json({ ok: 1 });
  } catch (e) { res.status(400).json({ error: 'Username already exists' }); }
});
app.put('/api/teachers/:id/reset', auth(['Admin']), async (req, res) => { const p = String(req.body?.pass || ''); if (p.length < 4) return res.status(400).json({ error: 'Min 4 char password required' }); await req.db.execute({ sql: 'UPDATE teachers SET pass=? WHERE id=?', args: [bcrypt.hashSync(p, 10), req.params.id] }); res.json({ ok: 1 }); });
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
  const { teacher_id, teacher_name, month, year, amount, date, paid_by, admin_name, adminName } = req.body || {};
  const amt = parseFloat(amount);
  if (!teacher_id || !month || !year || !Number.isFinite(amt) || amt <= 0) return res.status(400).json({ error: 'Valid Teacher, Month, Year & positive Amount required' });
  const tc = (await req.db.execute({ sql: 'SELECT id, name FROM teachers WHERE id=?', args: [teacher_id] })).rows[0];
  if (!tc) return res.status(404).json({ error: 'Teacher not found' });
  const actor = req.sess.name || paid_by || admin_name || adminName || req.sess.user || 'Admin';
  await req.db.execute({ sql: 'INSERT INTO salaries(teacher_id,teacher_name,month,year,amount,date,admin_name) VALUES(?,?,?,?,?,?,?)', args: [tc.id, tc.name || teacher_name, String(month), String(year), String(amt), String(date || new Date().toISOString().slice(0, 10)), actor] });
  res.json({ ok: 1 });
});
app.put('/api/salaries/:id', auth(['Admin']), async (req, res) => { const amt = parseFloat(req.body?.amount); if (!Number.isFinite(amt) || amt <= 0) return res.status(400).json({ error: 'Valid positive amount required' }); await req.db.execute({ sql: 'UPDATE salaries SET amount=?, date=? WHERE id=?', args: [String(amt), String(req.body?.date || ''), req.params.id] }); res.json({ ok: 1 }); });
app.delete('/api/salaries/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'DELETE FROM salaries WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); });

app.get('/api/students', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
  if (req.sess.role === 'Parent') { const r = await req.db.execute({ sql: 'SELECT * FROM students WHERE cnic=?', args: [req.sess.cnic] }); return res.json(r.rows); }
  const q = req.query.class ? { sql: 'SELECT * FROM students WHERE class=? ORDER BY name', args: [req.query.class] } : { sql: 'SELECT * FROM students ORDER BY class,name' };
  const r = await req.db.execute(q); res.json(r.rows);
});
app.post('/api/students', auth(['Admin']), async (req, res) => {
  if (app.locals.validateStudentPayload) {
    const chk = await app.locals.validateStudentPayload(req, [req.body], false);
    if (!chk.ok) return res.status(chk.status || 400).json({ error: chk.error });
    req.body = chk.rows[0];
  }
  const { name, class: c, roll, cnic, parent_name, phone, joining_date } = req.body;
  const jd = (joining_date || '').trim() || new Date().toISOString().slice(0, 10);
  await req.db.execute({ sql: 'INSERT INTO students(name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(?,?,?,?,?,?,?,0,0)', args: [name, c, roll || '', cnic || '', parent_name || '', phone || '', jd] });
  res.json({ ok: 1 });
});
app.post('/api/students/bulk', auth(['Admin']), async (req, res) => {
  let rows = Array.isArray(req.body) ? req.body : [];
  if (!rows.length) return res.status(400).json({ error: 'No student rows provided' });
  if (rows.length > 500) return res.status(400).json({ error: 'Max 500 students per bulk upload' });
  if (app.locals.validateStudentPayload) {
    const chk = await app.locals.validateStudentPayload(req, rows, false);
    if (!chk.ok) return res.status(chk.status || 400).json({ error: chk.error });
    rows = chk.rows;
  }
  const defJd = new Date().toISOString().slice(0, 10);
  for (const r of rows) await req.db.execute({ sql: 'INSERT INTO students(name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(?,?,?,?,?,?,?,0,0)', args: [r.name, r.class, r.roll || '', r.cnic || '', r.parent_name || '', r.phone || '', (r.joining_date || '').trim() || defJd] });
  res.json({ ok: rows.length });
});
app.get('/api/students/search', auth(['Admin']), async (req, res) => { const q = `%${req.query.q || ''}%`; const r = await req.db.execute({ sql: 'SELECT * FROM students WHERE name LIKE ? OR parent_name LIKE ? OR cnic LIKE ? OR phone LIKE ?', args: [q, q, q, q] }); res.json(r.rows); });
app.put('/api/students/:id', auth(['Admin']), async (req, res) => {
  if (app.locals.validateStudentPayload) {
    const chk = await app.locals.validateStudentPayload(req, [req.body], true);
    if (!chk.ok) return res.status(chk.status || 400).json({ error: chk.error });
    req.body = chk.rows[0];
  }
  const { name, parent_name, class: c, roll, cnic, phone, joining_date } = req.body;
  await req.db.execute({ sql: 'UPDATE students SET name=?, parent_name=?, class=?, roll=?, cnic=?, phone=?, joining_date=? WHERE id=?', args: [name, parent_name || '', c, roll || '', cnic || '', phone || '', joining_date || '', req.params.id] });
  await req.db.execute({ sql: 'UPDATE records SET student_name=? WHERE student_id=?', args: [name, req.params.id] });
  res.json({ ok: 1 });
});
app.put('/api/students/:id/promote', auth(['Admin']), async (req, res) => {
  let targetCls = String(req.body?.newClass || '').trim();
  if (app.locals.validateStudentClass) {
    const chk = await app.locals.validateStudentClass(req.db, req.school, targetCls);
    if (!chk.ok) return res.status(400).json({ error: chk.error });
    targetCls = chk.canonical;
  }
  const st = await req.db.execute({ sql: 'SELECT class, promotion_history FROM students WHERE id=?', args: [req.params.id] });
  if (!st.rows.length) return res.status(404).json({ error: 'Not found' });
  let hist = []; try { hist = JSON.parse(st.rows[0].promotion_history || '[]'); } catch (e) {}
  hist.push({ from: st.rows[0].class, to: targetCls, date: new Date().toISOString().slice(0, 10), by: req.sess.name || req.sess.user || 'Admin', status: req.body.status || 'Promoted' });
  await req.db.execute({ sql: 'UPDATE students SET class=?, promotion_history=? WHERE id=?', args: [targetCls, JSON.stringify(hist), req.params.id] });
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
  try {
    const st = (await req.db.execute({ sql: 'SELECT cnic FROM students WHERE id=?', args: [req.params.id] })).rows[0];
    await req.db.execute({ sql: 'DELETE FROM students WHERE id=?', args: [req.params.id] });
    await req.db.execute({ sql: 'DELETE FROM records WHERE student_id=?', args: [req.params.id] });
    await req.db.execute({ sql: 'DELETE FROM fees WHERE student_id=?', args: [req.params.id] });
    if (st?.cnic) {
      const rem = await req.db.execute({ sql: 'SELECT COUNT(*) c FROM students WHERE LOWER(TRIM(cnic))=LOWER(?)', args: [String(st.cnic).trim()] });
      if (Number(rem.rows[0]?.c || 0) === 0) {
        await req.db.execute({ sql: 'DELETE FROM parent_accounts WHERE LOWER(TRIM(login_key))=LOWER(?)', args: [String(st.cnic).trim()] }).catch(() => {});
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [req.sess.school_id, String(st.cnic).trim()] }).catch(() => {});
      }
    }
    res.json({ ok: 1 });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/fees', auth(['Admin']), async (req, res) => { const r = await req.db.execute('SELECT * FROM fees ORDER BY id DESC'); res.json(r.rows); });
app.post('/api/fees', auth(['Admin']), async (req, res) => {
  const { student_id, month, year, amount, date, received_by, adminName, admin_name } = req.body || {};
  const amt = parseFloat(amount);
  if (!student_id || !month || !year || !Number.isFinite(amt) || amt <= 0) return res.status(400).json({ error: 'Valid Student, Month, Year & positive Amount required' });
  const st = await req.db.execute({ sql: 'SELECT id, class FROM students WHERE id=?', args: [student_id] });
  if (!st.rows.length) return res.status(404).json({ error: 'Student not found' });
  const recBy = req.sess.name || received_by || adminName || admin_name || req.sess.user || 'Admin';
  const cls = req.body.class || st.rows[0].class || '';
  await req.db.execute({ sql: 'INSERT INTO fees(student_id, month, year, amount, date, received_by, class) VALUES(?,?,?,?,?,?,?)', args: [st.rows[0].id, String(month), String(year), String(amt), String(date || new Date().toISOString().slice(0, 10)), recBy, cls] });
  await req.db.execute({ sql: 'UPDATE students SET feePaid=1, portalLocked=0 WHERE id=?', args: [st.rows[0].id] });
  res.json({ ok: 1 });
});
app.put('/api/fees/:id', auth(['Admin']), async (req, res) => { const amt = parseFloat(req.body?.amount); if (!Number.isFinite(amt) || amt <= 0) return res.status(400).json({ error: 'Valid positive amount required' }); await req.db.execute({ sql: 'UPDATE fees SET amount=?, date=? WHERE id=?', args: [String(amt), String(req.body?.date || ''), req.params.id] }); res.json({ ok: 1 }); });
app.delete('/api/fees/:id', auth(['Admin']), async (req, res) => { await req.db.execute({ sql: 'DELETE FROM fees WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); });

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
  const ip = getClientIp(req);
  if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many failed attempts. Wait 15 minutes.' });
  try {
    if (await isValidAdminPassword(req.db, req.body.password)) { await clearFailedLogin(ip); return res.json({ ok: 1 }); }
    await recordFailedLogin(ip); res.status(401).json({ error: 'Ghalat Admin Password' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/subjects', auth(['Admin', 'Teacher']), async (req, res) => {
  try {
    const custom = await req.db.execute('SELECT * FROM custom_subjects'), deleted = await req.db.execute('SELECT * FROM deleted_default_subjects'), renamed = await req.db.execute('SELECT * FROM renamed_default_subjects');
    res.json({ custom: custom.rows, deleted: deleted.rows, renamed: renamed.rows });
  } catch (e) { res.json({ custom: [], deleted: [], renamed: [] }); }
});
app.post('/api/subjects', auth(['Admin']), async (req, res) => { const { class: c, subject } = req.body; if (c === '__CLASS__' || c === '__DEL_CLASS__') return res.status(403).json({ error: 'Classes are locked! Request new classes from SuperAdmin in Manage Classes.' }); try { await req.db.execute({ sql: 'INSERT INTO custom_subjects(class, subject) VALUES(?,?)', args: [c, subject] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
app.delete('/api/subjects/custom/:id', auth(['Admin']), async (req, res) => { try { const ex = await req.db.execute({ sql: 'SELECT class FROM custom_subjects WHERE id=?', args: [req.params.id] }); if (ex.rows[0] && (ex.rows[0].class === '__CLASS__' || ex.rows[0].class === '__DEL_CLASS__')) return res.status(403).json({ error: 'Classes are locked by SuperAdmin!' }); await req.db.execute({ sql: 'DELETE FROM custom_subjects WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });app.post('/api/subjects/delete-default', auth(['Admin']), async (req, res) => { const { class: c, subject } = req.body; try { await req.db.execute({ sql: 'INSERT INTO deleted_default_subjects(class, subject) VALUES(?,?)', args: [c, subject] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
app.post('/api/subjects/rename-default', auth(['Admin']), async (req, res) => { const { class: c, old_subject, new_subject } = req.body; try { await req.db.execute({ sql: 'INSERT INTO renamed_default_subjects(class, old_subject, new_subject) VALUES(?,?,?)', args: [c, old_subject, new_subject] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

app.get(['/apk/:slug', '/api/apk/:slug'], (req, res) => {
  const slug = normalizeSlug(req.params.slug);
  if (!slug) return res.status(404).send('Invalid school');
  const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder';
  res.redirect(302, `https://github.com/${repo}/releases/download/school-${slug}/${slug}-school.apk`);
});

require('./saas-addon')(app, { auth, masterDb, masterReady, resolveSchool, getSchoolClient, provisionTursoDatabase, deleteTursoDatabase, initSchool, createSession, bcrypt, checkRateLimit, recordFailedLogin, getClientIp, schoolClientCache, sendOwnerEmail });
require('./finance')(app, auth);
module.exports = app;
if (process.env.NODE_ENV !== 'production') { app.listen(process.env.PORT || 3000, () => console.log('✅ Server is running on port 3000')); }