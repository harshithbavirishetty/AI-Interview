const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;
console.log('Testing Gemini API with Key:', apiKey ? 'Present' : 'Missing');

const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName) {
    try {
        console.log(`\nTesting Model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const prompt = "Hello";
        const result = await model.generateContent(prompt);
        const response = await result.response;
        console.log(`SUCCESS: ${modelName} responded:`, response.text().substring(0, 20));
    } catch (error) {
        console.error(`FAILURE: ${modelName} failed.`);
        if (error.status) console.error(`Status: ${error.status} ${error.statusText}`);
        if (error.message) console.error(`Message: ${error.message}`);
    }
}

async function run() {
    await testModel("gemini-1.5-flash");
    await testModel("gemini-1.5-pro");
    await testModel("gemini-1.0-pro");
}

run();
