const { generateAssessment } = require('./services/aiEngine');
require('dotenv').config();

async function runTest() {
    console.log("Starting Assessment Generation Test...");

    console.log("✅ Starting Gemini inference test...");

    const mockResume = `
    HARSH PATEL
    Full Stack Developer
    
    SKILLS:
    - JavaScript, Python, C++
    - React.js, Express.js, Node.js
    - MongoDB, SQL
    - Git, Docker
    
    EXPERIENCE:
    Software Engineer at Tech Corp (2022-Present)
    - Built scalable web applications using MERN stack.
    - Optimized database queries improving performance by 30%.
    - Led a team of 3 junio developers.
    
    EDUCATION:
    B.Tech in Computer Science
    `;

    try {
        console.log("Creating assessment for mock resume...");
        const result = await generateAssessment(mockResume);

        console.log("\n--- RESULT ---");
        console.log(JSON.stringify(result, null, 2));

        // Basic Validation
        if (result.candidateSummary && result.questions && result.questions.length === 10) {
            const firstQuestion = result.questions[0].text;
            if (firstQuestion.includes("[MOCK]")) {
                console.log("\n⚠️ Test passed but used MOCK DATA (API Failure Check Required).");
            } else {
                console.log("\n✅ Test PASSED: Generated GENUINE assessment from Gemini.");
            }
        } else {
            console.log("\n⚠️ Test WARNING: Structure might be incomplete.");
        }

    } catch (error) {
        console.error("\n❌ Test FAILED:", error);
    }
}

runTest();
