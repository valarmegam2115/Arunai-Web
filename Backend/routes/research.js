const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

console.log('RESEARCH ROUTE LOADED - NEW FILE');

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

// PUBLIC - all pages
router.get('/pages', async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM research_pages WHERE is_active = true ORDER BY sort_order ASC`);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error('PAGES ERROR:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUBLIC - one page + items - ONE QUERY VERSION
router.get('/pages/:slug', async (req, res) => {
  try {
    console.log('SLUG RECEIVED:', req.params.slug);
    const pageResult = await pool.query(`SELECT * FROM research_pages WHERE slug = $1`, [req.params.slug]);
    console.log('PAGE FOUND:', pageResult.rows.length);
    if (!pageResult.rows.length) return res.status(404).json({ success: false, message: 'Page not found' });

    let items = [];
    try {
      const itemsResult = await pool.query(`SELECT * FROM research_items WHERE page_slug = $1 ORDER BY display_order ASC, id ASC`, [req.params.slug]);
      items = itemsResult.rows;
    } catch (itemErr) {
      console.error('ITEMS ERROR, returning empty:', itemErr.message);
      items = [];
    }

    const data = pageResult.rows[0];
    data.items = items;
    res.json({ success: true, data });
  } catch (err) {
    console.error('PAGE ERROR:', err.message);
    res.status(500).json({ success: false, message: 'REAL ERROR: ' + err.message });
  }
});

// ADMIN - all items
router.get('/admin/items', auth, async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM research_items WHERE page_slug = $1 ORDER BY display_order ASC`, [req.query.page_slug]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// CREATE
router.post('/items', auth, async (req, res) => {
  const { page_slug, title, subtitle, description, link_url, file_url, category, is_active, display_order } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO research_items (page_slug, title, subtitle, description, link_url, file_url, category, is_active, display_order) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [page_slug, title, subtitle || '', description || '', link_url || '', file_url || '', category || '', is_active !== false, display_order ?? 999]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// UPDATE
router.put('/items/:id', auth, async (req, res) => {
  const { page_slug, title, subtitle, description, link_url, file_url, category, is_active, display_order } = req.body;
  try {
    const result = await pool.query(
      `UPDATE research_items SET page_slug=$1, title=$2, subtitle=$3, description=$4, link_url=$5, file_url=$6, category=$7, is_active=$8, display_order=$9 WHERE id=$10 RETURNING *`,
      [page_slug, title, subtitle || '', description || '', link_url || '', file_url || '', category || '', is_active !== false, display_order ?? 999, req.params.id]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// UPDATE PAGE
router.put('/pages/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, intro } = req.body;
    const result = await pool.query(
      `UPDATE research_pages
       SET title = COALESCE($1, title),
           intro = COALESCE($2, intro)
       WHERE id = $3 RETURNING *`,
      [title || null, intro ?? null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: 'Page not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update page' });
  }
});
// TOGGLE
router.put('/items/:id/toggle', auth, async (req, res) => {
  try {
    const result = await pool.query(`UPDATE research_items SET is_active = NOT is_active WHERE id=$1 RETURNING *`, [req.params.id]);
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE
router.delete('/items/:id', auth, async (req, res) => {
  try {
    await pool.query(`DELETE FROM research_items WHERE id=$1`, [req.params.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;