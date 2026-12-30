module.exports = function registerFinanceRoutes(app, auth) {
  const readyDbs = new WeakSet();

  async function ensureFinanceTables(db) {
    if (readyDbs.has(db)) return;
    await db.batch([
      `CREATE TABLE IF NOT EXISTS school_expenses(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        month TEXT,
        year TEXT,
        category TEXT,
        title TEXT,
        amount REAL,
        date TEXT,
        note TEXT,
        added_by TEXT,
        created_at TEXT
      )`,
      `CREATE TABLE IF NOT EXISTS school_extra_collections(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        month TEXT,
        year TEXT,
        category TEXT,
        title TEXT,
        amount REAL,
        date TEXT,
        note TEXT,
        added_by TEXT,
        created_at TEXT
      )`
    ], 'write');
    readyDbs.add(db);
  }

  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Monthly Summary: Auto Fees + Extra Collections vs Auto Teacher Salaries + Manual Expenses
  app.get('/api/finance/summary', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      const month = String(req.query.month || MONTHS[new Date().getMonth()]).trim();
      const year = String(req.query.year || new Date().getFullYear()).trim();

      const [feesRes, salRes, expRes, colRes] = await Promise.all([
        req.db.execute({ sql: 'SELECT amount FROM fees WHERE month=? AND CAST(year AS TEXT)=?', args: [month, year] }),
        req.db.execute({ sql: 'SELECT id, teacher_name, amount, date, admin_name FROM salaries WHERE month=? AND CAST(year AS TEXT)=? ORDER BY id DESC', args: [month, year] }),
        req.db.execute({ sql: 'SELECT * FROM school_expenses WHERE month=? AND CAST(year AS TEXT)=? ORDER BY id DESC', args: [month, year] }),
        req.db.execute({ sql: 'SELECT * FROM school_extra_collections WHERE month=? AND CAST(year AS TEXT)=? ORDER BY id DESC', args: [month, year] })
      ]);

      const studentFeeTotal = feesRes.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
      const teacherSalaryTotal = salRes.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
      const manualExpenseTotal = expRes.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
      const extraCollectionTotal = colRes.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);

      const totalCollection = studentFeeTotal + extraCollectionTotal;
      const totalExpense = teacherSalaryTotal + manualExpenseTotal;
      const netProfit = totalCollection - totalExpense;

      res.json({
        month,
        year,
        studentFeeTotal,
        studentFeeCount: feesRes.rows.length,
        extraCollectionTotal,
        totalCollection,
        teacherSalaryTotal,
        teacherSalaryCount: salRes.rows.length,
        salaries: salRes.rows,
        manualExpenseTotal,
        totalExpense,
        netProfit,
        expenses: expRes.rows,
        extraCollections: colRes.rows
      });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  // Yearly Summary (Jan - Dec)
  app.get('/api/finance/yearly', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      const year = String(req.query.year || new Date().getFullYear()).trim();

      const [feesRes, salRes, expRes, colRes] = await Promise.all([
        req.db.execute({ sql: 'SELECT month, amount FROM fees WHERE CAST(year AS TEXT)=?', args: [year] }),
        req.db.execute({ sql: 'SELECT month, amount FROM salaries WHERE CAST(year AS TEXT)=?', args: [year] }),
        req.db.execute({ sql: 'SELECT month, amount FROM school_expenses WHERE CAST(year AS TEXT)=?', args: [year] }),
        req.db.execute({ sql: 'SELECT month, amount FROM school_extra_collections WHERE CAST(year AS TEXT)=?', args: [year] })
      ]);

      const sumByMonth = (rows, m) => rows
        .filter(r => String(r.month || '').toLowerCase() === m.toLowerCase())
        .reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);

      const months = MONTHS.map(m => {
        const studentFees = sumByMonth(feesRes.rows, m);
        const extraCollection = sumByMonth(colRes.rows, m);
        const teacherSalaries = sumByMonth(salRes.rows, m);
        const otherExpenses = sumByMonth(expRes.rows, m);
        const totalCollection = studentFees + extraCollection;
        const totalExpense = teacherSalaries + otherExpenses;
        const netProfit = totalCollection - totalExpense;
        return {
          month: m,
          studentFees,
          extraCollection,
          totalCollection,
          teacherSalaries,
          otherExpenses,
          totalExpense,
          netProfit
        };
      });

      const totals = months.reduce((acc, row) => ({
        studentFees: acc.studentFees + row.studentFees,
        extraCollection: acc.extraCollection + row.extraCollection,
        totalCollection: acc.totalCollection + row.totalCollection,
        teacherSalaries: acc.teacherSalaries + row.teacherSalaries,
        otherExpenses: acc.otherExpenses + row.otherExpenses,
        totalExpense: acc.totalExpense + row.totalExpense,
        netProfit: acc.netProfit + row.netProfit
      }), {
        studentFees: 0, extraCollection: 0, totalCollection: 0,
        teacherSalaries: 0, otherExpenses: 0, totalExpense: 0, netProfit: 0
      });

      res.json({ year, months, totals });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  // Expenses CRUD
  app.post('/api/finance/expense', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      const { month, year, category, title, amount, date, note } = req.body;
     const amt = parseFloat(amount);
      if (!MONTHS.includes(String(month)) || !/^\d{4}$/.test(String(year)) || !Number.isFinite(amt) || amt <= 0 || amt > 1e9) return res.status(400).json({ error: 'Valid month, 4-digit year and positive amount required' });
      const addedBy = req.sess.name || req.sess.user || 'Admin';
      await req.db.execute({
        sql: 'INSERT INTO school_expenses(month, year, category, title, amount, date, note, added_by, created_at) VALUES(?,?,?,?,?,?,?,?,?)',
        args: [String(month), String(year), String(category || 'Other'), String(title || category || 'Expense').trim(), amt, String(date || new Date().toISOString().slice(0, 10)), String(note || '').trim(), addedBy, new Date().toISOString()]
      });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/finance/expense/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      const { category, title, amount, date, note } = req.body;
      const amt = parseFloat(amount);
      if (!Number.isFinite(amt) || amt <= 0 || amt > 1e9) return res.status(400).json({ error: 'Valid positive amount required' });
      await req.db.execute({
        sql: 'UPDATE school_expenses SET category=?, title=?, amount=?, date=?, note=? WHERE id=?',
        args: [String(category || 'Other'), String(title || category || 'Expense').trim(), amt, String(date || ''), String(note || '').trim(), req.params.id]
      });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/finance/expense/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      await req.db.execute({ sql: 'DELETE FROM school_expenses WHERE id=?', args: [req.params.id] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Extra Collections CRUD
  app.post('/api/finance/collection', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      const { month, year, category, title, amount, date, note } = req.body;
     const amt = parseFloat(amount);
      if (!MONTHS.includes(String(month)) || !/^\d{4}$/.test(String(year)) || !Number.isFinite(amt) || amt <= 0 || amt > 1e9) return res.status(400).json({ error: 'Valid month, 4-digit year and positive amount required' });
      const addedBy = req.sess.name || req.sess.user || 'Admin';
      await req.db.execute({
        sql: 'INSERT INTO school_extra_collections(month, year, category, title, amount, date, note, added_by, created_at) VALUES(?,?,?,?,?,?,?,?,?)',
        args: [String(month), String(year), String(category || 'Other'), String(title || category || 'Collection').trim(), amt, String(date || new Date().toISOString().slice(0, 10)), String(note || '').trim(), addedBy, new Date().toISOString()]
      });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/finance/collection/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      const { category, title, amount, date, note } = req.body;
      const amt = parseFloat(amount);
      if (!Number.isFinite(amt) || amt <= 0 || amt > 1e9) return res.status(400).json({ error: 'Valid positive amount required' });
      await req.db.execute({
        sql: 'UPDATE school_extra_collections SET category=?, title=?, amount=?, date=?, note=? WHERE id=?',
        args: [String(category || 'Other'), String(title || category || 'Collection').trim(), amt, String(date || ''), String(note || '').trim(), req.params.id]
      });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/finance/collection/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureFinanceTables(req.db);
      await req.db.execute({ sql: 'DELETE FROM school_extra_collections WHERE id=?', args: [req.params.id] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/ping', (req, res) => {
    res.json({ ok: 1, ts: Date.now() });
  });
};
