const db = require('../config/db');

exports.getAllMembers = async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM iqac_members ORDER BY sno ASC');
        res.status(200).json({ success: true, data: rows });
    } catch (err) {
        console.error('Error fetching IQAC members:', err);
        res.status(500).json({ success: false, message: 'Server error fetching IQAC members' });
    }
};

exports.createMember = async (req, res) => {
    const { sno, name, designation, role } = req.body;

    if (!name || !designation || !role) {
        return res.status(400).json({ success: false, message: 'Name, designation, and role are required' });
    }

    try {
        const query = `
            INSERT INTO iqac_members (sno, name, designation, role)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `;
        const { rows } = await db.query(query, [sno || 0, name, designation, role]);
        res.status(201).json({ success: true, data: rows[0] });
    } catch (err) {
        console.error('Error creating IQAC member:', err);
        res.status(500).json({ success: false, message: 'Server error creating member' });
    }
};

exports.updateMember = async (req, res) => {
    const { id } = req.params;
    const { sno, name, designation, role } = req.body;

    if (!name || !designation || !role) {
        return res.status(400).json({ success: false, message: 'Name, designation, and role are required' });
    }

    try {
        const query = `
            UPDATE iqac_members 
            SET sno = $1, name = $2, designation = $3, role = $4
            WHERE id = $5
            RETURNING *
        `;
        const { rows } = await db.query(query, [sno || 0, name, designation, role, id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Member not found' });
        }
        res.status(200).json({ success: true, data: rows[0] });
    } catch (err) {
        console.error('Error updating IQAC member:', err);
        res.status(500).json({ success: false, message: 'Server error updating member' });
    }
};

exports.deleteMember = async (req, res) => {
    const { id } = req.params;

    try {
        const { rows } = await db.query('DELETE FROM iqac_members WHERE id = $1 RETURNING *', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Member not found' });
        }
        res.status(200).json({ success: true, message: 'Member deleted' });
    } catch (err) {
        console.error('Error deleting IQAC member:', err);
        res.status(500).json({ success: false, message: 'Server error deleting member' });
    }
};

exports.getSettings = async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM iqac_settings');
        const settings = {};
        rows.forEach(row => {
            settings[row.key] = row.value;
        });
        res.status(200).json({ success: true, data: settings });
    } catch (err) {
        console.error('Error fetching IQAC settings:', err);
        res.status(500).json({ success: false, message: 'Server error fetching settings' });
    }
};

exports.updateSettings = async (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ success: false, message: 'Title is required' });
    }

    try {
        await db.query(
            `INSERT INTO iqac_settings (key, value) VALUES ($1, $2)
             ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
            ['title', title]
        );
        res.status(200).json({ success: true, message: 'Settings updated successfully' });
    } catch (err) {
        console.error('Error updating IQAC settings:', err);
        res.status(500).json({ success: false, message: 'Server error updating settings' });
    }
};
