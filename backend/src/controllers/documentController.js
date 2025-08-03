const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./documents.db');

// Upload document
exports.uploadDocument = (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: 'No file uploaded' });

  const filepath = file.path;
  const filename = file.originalname;

  db.run(
    `INSERT INTO documents (filename, filepath) VALUES (?, ?)`,
    [filename, filepath],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, filename, filepath });
    }
  );
};

// Get all documents
exports.getDocuments = (req, res) => {
  db.all(`SELECT * FROM documents ORDER BY uploaded_at DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

// Download document
exports.downloadDocument = (req, res) => {
  const id = req.params.id;

  db.get(`SELECT * FROM documents WHERE id = ?`, [id], (err, row) => {
    if (err || !row) return res.status(404).json({ error: 'Document not found' });

    const absolutePath = path.resolve(row.filepath);
    res.download(absolutePath, row.filename, (downloadErr) => {
      if (downloadErr) return res.status(500).json({ error: 'Download failed' });
    });
  });
};

// Delete document
exports.deleteDocument = (req, res) => {
  const id = req.params.id;

  db.get(`SELECT * FROM documents WHERE id = ?`, [id], (err, row) => {
    if (err || !row) return res.status(404).json({ error: 'Document not found' });

    fs.unlink(row.filepath, (unlinkErr) => {
      if (unlinkErr) console.error('Failed to delete file:', unlinkErr);

      db.run(`DELETE FROM documents WHERE id = ?`, [id], (dbErr) => {
        if (dbErr) return res.status(500).json({ error: dbErr.message });
        res.json({ success: true });
      });
    });
  });
};
