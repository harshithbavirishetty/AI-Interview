const OpenAI = require("openai");
require('dotenv').config();

const apiKey = process.env.OPENROUTER_API_KEY;

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: apiKey,
    defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Test Script",
    }
});

async function main() {
    const models = ["google/gemini-2.0-flash-exp:free", "xiaomi/mimo-v2-flash:free"];

    for (const model of models) {
        console.log(`Trying ${model}...`);
        try {
            const completion = await openai.chat.completions.create({
                model: model,
                messages: [{ role: "user", content: "Hi" }],
            });
            console.log(`SUCCESS [${model}]:`, completion.choices[0].message.content);
            return;
        } catch (error) {
            console.log(`FAILED [${model}]: ${error.status || error.message}`);
        }
    }
}

main();
