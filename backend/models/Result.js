const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
    timestamp: { type: Date, default: Date.now },
    candidateSummary: {
        extractedSkills: [String],
        experienceLevel: String,
        domain: String
    },

    // We can store the full QA if needed, but for now just the score is fine
    // Or maybe store the questions and answers to review later
    questions: [
        {
            text: String,
            userAnswer: String, // option key (A, B, C, D)
            correctAnswer: String,
            isCorrect: Boolean
        }
    ],

    score: Number, // out of 10
    percentage: Number,
    isQualified: Boolean, // >= 70%

    feedback: {
        strengths: [String],
        improvements: [String]
    }
});

module.exports = mongoose.model('Result', ResultSchema);
