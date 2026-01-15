
const OLLAMA_BASE_URL = 'http://127.0.0.1:11434';

async function testOllama() {
    try {
        // 1. Check tags
        console.log("Checking tags...");
        const tagsRes = await fetch(`${OLLAMA_BASE_URL}/api/tags`);
        const tags = await tagsRes.json();
        console.log("Models:", tags.models.map(m => m.name));

        const model = tags.models[0].name;
        console.log(`Using model: ${model}`);

        // 2. Simple Chat
        console.log("Sending simple chat request...");
        const chatRes = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: model,
                messages: [{ role: 'user', content: 'Say hello' }],
                stream: false
            })
        });

        if (!chatRes.ok) {
            console.error("Simple Chat Failed:", chatRes.status, await chatRes.text());
        } else {
            console.log("Simple Chat Response:", (await chatRes.json()).message.content);
        }

        /*
        // 3. JSON Mode Chat
        console.log("Sending JSON mode request...");
        const jsonRes = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: model,
                messages: [{ role: 'user', content: 'Output a JSON object with key "greeting"' }],
                format: 'json',
                stream: false
            })
        });

        if (!jsonRes.ok) {
            console.error("JSON Only Chat Failed:", jsonRes.status, await jsonRes.text());
        } else {
            console.log("JSON Chat Response:", (await jsonRes.json()).message.content);
        }
        */

    } catch (error) {
        console.error("Test Error:", error);
    }
}

testOllama();
