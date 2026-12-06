const pool = require('../config/db');

// GET /api/faculty?department=CSE
const getAll = async (req, res) => {
  try {
    const { department } = req.query;
    let result;
    if (department && department !== 'All') {
      result = await pool.query(
        `SELECT * FROM faculty WHERE is_active = true AND LOWER(department) = LOWER($1) ORDER BY name ASC`,
        [department]
      );
    } else {
      result = await pool.query(
        `SELECT * FROM faculty WHERE is_active = true ORDER BY department ASC, name ASC`
      );
    }
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch faculty' });
  }
};

// GET /api/faculty/departments
const getDepartments = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT DISTINCT department FROM faculty WHERE is_active = true ORDER BY department ASC`
    );
    res.json(result.rows.map(r => r.department));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
};

module.exports = { getAll, getDepartments };