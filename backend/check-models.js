require('dotenv').config();

async function checkModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    console.log("Checking models at:", url.replace(apiKey, "HIDDEN_KEY"));

    try {
        const response = await fetch(url);
        if (!response.ok) {
            console.error("Error:", response.status, response.statusText);
            console.error(await response.text());
            return;
        }

        const data = await response.json();
        const validModels = data.models.filter(m => m.name.includes('gemini'));
        const output = validModels.map(m => `- ${m.name} (${m.supportedGenerationMethods.join(', ')})`).join('\n');

        require('fs').writeFileSync('models.log', output);
        console.log("Wrote models to models.log");

    } catch (e) {
        console.error("Correction error:", e);
    }
}

checkModels();
