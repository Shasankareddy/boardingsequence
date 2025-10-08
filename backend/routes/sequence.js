const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { parse } = require('csv-parse');
const { getBoardingSequenceFromRecords } = require('../utils/generator');

const router = express.Router();

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Multer setup for file uploads
const upload = multer({ dest: uploadsDir });

/**
 * POST /upload
 * Upload a CSV file and return boarding sequence
 */
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const filePath = req.file.path;
  const records = [];

  fs.createReadStream(filePath)
    .pipe(parse({ columns: true, trim: true }))
    .on('data', row => records.push(row))
    .on('end', () => {
      try {
        const seq = getBoardingSequenceFromRecords(records);
        res.json({ sequence: seq });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Processing error' });
      } finally {
        fs.unlink(filePath, () => {});
      }
    })
    .on('error', (err) => res.status(500).json({ error: err.message }));
});

/**
 * GET /sample
 * Return boarding sequence from sample CSV
 */
router.get('/sample', (req, res) => {
  const samplePath = path.join(__dirname, '..', 'sample_data', 'bookings.csv');

  if (!fs.existsSync(samplePath)) {
    return res.status(404).json({ error: 'Sample file not found' });
  }

  const records = [];

  fs.createReadStream(samplePath)
    .pipe(parse({ columns: true, trim: true }))
    .on('data', row => records.push(row))
    .on('end', () => {
      try {
        const seq = getBoardingSequenceFromRecords(records);
        res.json({ sequence: seq });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Processing error' });
      }
    })
    .on('error', (err) => res.status(500).json({ error: err.message }));
});

module.exports = router;
