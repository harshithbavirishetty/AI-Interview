require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const { parsePDF } = require('./services/pdfParser');
const { generateAssessment, evaluateAssessment } = require('./services/aiEngine');
const Result = require('./models/Result');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Multer Setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ai-interview-assistant')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Routes

/**
 * @route POST /api/upload
 * @desc Upload resume and extract skills
 */
app.post('/api/upload', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const filePath = req.file.path;
        console.log('Processing file:', filePath);

        // Extract text from PDF
        const extractedText = await parsePDF(filePath);

        // Analyze resume to get skills (using AI or basic heuristic)
        // For now, we will just pass the text to the client or use AI to extract metadata
        // We'll trust the AI Engine to extract skills + level later or do it here.
        // Let's ask AI to extract skills immediately for better UX? 
        // Or just return the text and file info.

        res.json({
            message: 'Resume uploaded successfully',
            filePath,
            textPreview: extractedText.substring(0, 500), // Send first 500 chars for verification
            fullText: extractedText
        });

    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ error: 'Failed to process resume' });
    }
});

/**
 * @route POST /api/generate-assessment
 * @desc Generate MCQs based on resume text
 */
app.post('/api/generate-assessment', async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ error: 'No resume text provided' });

        const assessment = await generateAssessment(text);
        res.json(assessment);

    } catch (error) {
        console.error('Assessment Generation Error:', error);
        res.status(500).json({ error: 'Failed to generate assessment' });
    }
});

/**
 * @route POST /api/submit-result
 * @desc Save quiz result
 */
app.post('/api/submit-result', async (req, res) => {
    try {
        const resultData = req.body;
        const newResult = new Result(resultData);
        await newResult.save();
        res.status(201).json({ message: 'Result saved successfully', result: newResult });
    } catch (error) {
        console.error('Save Result Error:', error);
        res.status(500).json({ error: 'Failed to save result' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
