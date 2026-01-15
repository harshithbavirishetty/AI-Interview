const { generateAssessment } = require('./services/aiEngine');
require('dotenv').config();

async function runTest() {
    console.log("Testing OpenRouter AI Integration...");
    const sampleResume = "Experienced Full Stack Developer with skills in React, Node.js, MongoDB, and Express. Built several web applications.";

    try {
        const result = await generateAssessment(sampleResume);
        console.log("SUCCESS: Assessment Generated");
        console.log(JSON.stringify(result, null, 2));

        if (result.candidateSummary && result.questions && result.questions.length > 0) {
            console.log("Validation Passed: Structure is correct.");
        } else {
            console.error("Validation Failed: Incorrect structure.");
        }

    } catch (error) {
        console.error("FAILED:", error);
    }
}

runTest();
