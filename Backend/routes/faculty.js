const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// PUBLIC - website: only active faculty
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, designation, department, qualification, experience, email, phone, photo, specialization, is_active, created_at, au_id, aicte_id, display_order
       FROM faculty WHERE is_active = true ORDER BY department ASC, display_order ASC, name ASC`
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch faculty' });
  }
});

// ADMIN - all faculty including hidden
router.get('/admin/all', auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, designation, department, qualification, experience, email, phone, photo, specialization, is_active, created_at, au_id, aicte_id, display_order
       FROM faculty ORDER BY department ASC, display_order ASC, name ASC`
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch faculty' });
  }
});

// CREATE
router.post('/', auth, async (req, res) => {
  const { name, designation, department, qualification, experience, email, phone, photo, specialization, au_id, aicte_id, is_active, display_order } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO faculty (name, designation, department, qualification, experience, email, phone, photo, specialization, au_id, aicte_id, is_active, display_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
      [name, designation, department, qualification, experience, email, phone, photo, specialization, au_id || '', aicte_id || '', is_active !== false, display_order ?? 999]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to create faculty' });
  }
});

// UPDATE
router.put('/:id', auth, async (req, res) => {
  const { name, designation, department, qualification, experience, email, phone, photo, specialization, au_id, aicte_id, is_active, display_order } = req.body;
  try {
    const result = await pool.query(
      `UPDATE faculty SET name=$1, designation=$2, department=$3, qualification=$4, experience=$5, email=$6, phone=$7, photo=$8, specialization=$9, au_id=$10, aicte_id=$11, is_active=$12, display_order=$13
       WHERE id=$14 RETURNING *`,
      [name, designation, department, qualification, experience, email, phone, photo, specialization, au_id || '', aicte_id || '', is_active !== false, display_order ?? 999, req.params.id]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update faculty' });
  }
});

// TOGGLE Hide / Show
router.put('/:id/toggle', auth, async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE faculty SET is_active = NOT is_active WHERE id=$1 RETURNING *`,
      [req.params.id]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to toggle faculty' });
  }
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query(`DELETE FROM faculty WHERE id=$1`, [req.params.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to delete faculty' });
  }
});

module.exports = router;
