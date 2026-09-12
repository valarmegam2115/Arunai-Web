const db = require('../config/db');
const fs = require('fs');
const path = require('path');

exports.getAllGalleryItems = async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM gallery ORDER BY id DESC');
        res.status(200).json({ success: true, data: rows });
    } catch (err) {
        console.error('Error fetching gallery items:', err);
        res.status(500).json({ success: false, message: 'Server error fetching gallery items' });
    }
};

exports.createGalleryItem = async (req, res) => {
    const { category, media_type, media_url } = req.body;
    
    if (!category || !media_type || !media_url) {
        return res.status(400).json({ success: false, message: 'Category, media type, and media URL are required' });
    }

    try {
        const query = `
            INSERT INTO gallery (category, media_type, media_url)
            VALUES ($1, $2, $3)
            RETURNING *
        `;
        const { rows } = await db.query(query, [category, media_type, media_url]);
        res.status(201).json({ success: true, data: rows[0] });
    } catch (err) {
        console.error('Error creating gallery item:', err);
        res.status(500).json({ success: false, message: 'Server error creating gallery item' });
    }
};

exports.updateGalleryItem = async (req, res) => {
    const { id } = req.params;
    const { category, media_type, media_url } = req.body;

    if (!category || !media_type || !media_url) {
        return res.status(400).json({ success: false, message: 'Category, media type, and media URL are required' });
    }

    try {
        const query = `
            UPDATE gallery 
            SET category = $1, media_type = $2, media_url = $3
            WHERE id = $4
            RETURNING *
        `;
        const { rows } = await db.query(query, [category, media_type, media_url, id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Gallery item not found' });
        }
        res.status(200).json({ success: true, data: rows[0] });
    } catch (err) {
        console.error('Error updating gallery item:', err);
        res.status(500).json({ success: false, message: 'Server error updating gallery item' });
    }
};

exports.deleteGalleryItem = async (req, res) => {
    const { id } = req.params;

    try {
        const { rows } = await db.query('DELETE FROM gallery WHERE id = $1 RETURNING *', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Gallery item not found' });
        }

        const deletedItem = rows[0];
        // If it's a locally stored photo, delete the file from the uploads folder
        if (deletedItem.media_type === 'photo' && deletedItem.media_url.includes('/uploads/')) {
            try {
                const urlParts = deletedItem.media_url.split('/');
                const filename = urlParts[urlParts.length - 1];
                const filePath = path.join(__dirname, '..', 'uploads', filename);
                
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                    console.log(`Deleted file: ${filePath}`);
                }
            } catch (fileErr) {
                console.error('Error deleting gallery file:', fileErr);
            }
        }

        res.status(200).json({ success: true, message: 'Gallery item deleted successfully' });
    } catch (err) {
        console.error('Error deleting gallery item:', err);
        res.status(500).json({ success: false, message: 'Server error deleting gallery item' });
    }
};
