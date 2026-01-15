require('dotenv').config();

// Configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent`;

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_MODEL = "mistralai/mistral-7b-instruct:free"; // Or any other model you prefer

/**
 * Main Entry Point: Generate Assessment
 * Strategy: Gemini (Primary) -> OpenRouter (Fallback) -> Mock (Last Resort)
 */
const generateAssessment = async (resumeText) => {
    // 1. Try Gemini
    try {
        console.log("🚀 Attempting Primary AI: Gemini 1.0 Pro (v1 REST)...");
        const geminiResult = await callGemini(resumeText);
        console.log("✅ Gemini Success");
        return geminiResult;
    } catch (geminiError) {
        console.warn(`⚠️ Gemini Failed: ${geminiError.message}`);
    }

    // 2. Try OpenRouter Fallback
    try {
        console.log("🔄 Attempting Fallback AI: OpenRouter...");
        const orResult = await callOpenRouter(resumeText);
        console.log("✅ OpenRouter Success");
        return orResult;
    } catch (orError) {
        console.warn(`⚠️ OpenRouter Failed: ${orError.message}`);
    }

    // 3. Last Resort: Mock Data
    console.error("❌ All AI models failed. Falling back to Mock Data.");
    return getMockData();
};

/**
 * 🔹 Gemini Implementation (v1 REST)
 */
const callGemini = async (resumeText) => {
    if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY missing");

    const prompt = buildPrompt(resumeText.substring(0, 15000));

    const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                role: "user",
                parts: [{ text: prompt }]
            }]
        })
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Status ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error("Empty response from Gemini");

    return parseAndRepairJson(text);
};

/**
 * 🔹 OpenRouter Implementation
 */
const callOpenRouter = async (resumeText) => {
    if (!OPENROUTER_API_KEY) throw new Error("OPENROUTER_API_KEY missing");

    const prompt = buildPrompt(resumeText.substring(0, 4000)); // Limit context for smaller models

    const response = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://ai-interview-assistant.com', // Optional but recommended
            'X-Title': 'AI Interview Assistant'
        },
        body: JSON.stringify({
            model: OPENROUTER_MODEL,
            messages: [
                { role: "system", content: "You are a helpful assistant that outputs strictly JSON." },
                { role: "user", content: prompt }
            ]
        })
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Status ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;

    if (!text) throw new Error("Empty response from OpenRouter");

    return parseAndRepairJson(text);
};

// Shared Prompt Builder
const buildPrompt = (resume) => `
    You are an expert Technical Interviewer.
    Extract key skills from the resume and generate 10 MCQ questions.
    
    RESUME: """${resume}"""

    RULES:
    1. Output strictly JSON.
    2. No markdown formatting (no \`\`\`json).
    3. Structure:
    {
        "candidateSummary": { "extractedSkills": [], "experienceLevel": "", "domain": "" },
        "questions": [
            { "id": 1, "text": "...", "options": {"A":"", "B":"", "C":"", "D":""}, "correctAnswer": "A", "difficulty": "Easy", "relatedSkill": "" }
        ]
    }
`;

// Shared JSON Parser
const parseAndRepairJson = (text) => {
    try {
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');
        if (start === -1 || end === -1) throw new Error("No JSON found");

        let jsonStr = text.substring(start, end + 1)
            .replace(/```json/g, '')
            .replace(/```/g, '')
            .replace(/,(\s*[}\]])/g, '$1'); // Trailing commas

        return JSON.parse(jsonStr);
    } catch (e) {
        console.error("JSON Parse Error", e);
        throw e;
    }
};

const getMockData = () => {
    return {
        candidateSummary: {
            extractedSkills: ["React", "Express", "Mock Mode"],
            experienceLevel: "Fresher",
            domain: "Web Development"
        },
        questions: Array.from({ length: 10 }, (_, i) => ({
            id: i + 1,
            text: `[MOCK] Question ${i + 1}`,
            options: { A: "Opt A", B: "Opt B", C: "Opt C", D: "Opt D" },
            correctAnswer: "A",
            difficulty: "Easy",
            relatedSkill: "Mock"
        }))
    };
};

module.exports = { generateAssessment };
