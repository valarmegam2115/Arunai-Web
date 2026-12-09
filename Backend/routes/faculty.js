const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middlewares/authMiddleware');

router.get('/departments', async (req, res) => {
  try {
    const r = await db.query(`SELECT DISTINCT department FROM faculty WHERE department <> '' ORDER BY department`);
    res.json(r.rows.map(x => x.department));
  } catch { res.json([]); }
});

router.get('/', async (req, res) => {
  try {
    const { department } = req.query;
    const r = department
      ? await db.query(`SELECT * FROM faculty WHERE department = $1 ORDER BY name`, [department])
      : await db.query(`SELECT * FROM faculty ORDER BY department, name`);
    res.json(r.rows);
  } catch { res.json([]); }
});

router.post('/', auth, async (req, res) => {
  try {
    const f = req.body;
    const r = await db.query(
      `INSERT INTO faculty (name, designation, department, qualification, experience, email, phone, photo, specialization, is_active, au_id, aicte_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [f.name, f.designation||'', f.department||'', f.qualification||'', f.experience||'', f.email||'', f.phone||'', f.photo||'', f.specialization||'', true, f.au_id||'', f.aicte_id||'']
    );
    res.json({ success: true, faculty: r.rows[0] });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.post('/bulk', auth, async (req, res) => {
  try {
    let count = 0;
    for (const f of req.body.faculty) {
      await db.query(
        `INSERT INTO faculty (name, designation, department, qualification, experience, email, phone, photo, specialization, is_active, au_id, aicte_id)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [f.name, f.designation||'', f.department||'', f.qualification||'', f.experience||'', f.email||'', f.phone||'', f.photo||'', f.specialization||'', true, f.au_id||'', f.aicte_id||'']
      );
      count++;
    }
    res.json({ success: true, inserted: count });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

module.exports = router;