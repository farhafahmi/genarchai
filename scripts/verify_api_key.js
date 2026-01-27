import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '../.env');

// Read .env manually
try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/VITE_GOOGLE_AI_API_KEY=(.+)/);

    if (!match || !match[1]) {
        console.error('❌ Could not find VITE_GOOGLE_AI_API_KEY in .env file');
        process.exit(1);
    }

    const apiKey = match[1].trim();
    console.log(`Found API key: ${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)} (length: ${apiKey.length})`);

    // Basic format validation
    if (!apiKey.startsWith('AIza')) {
        console.warn('⚠️  WARNING: Google API keys usually start with "AIza". Your key does not.');
    }
    if (apiKey.length < 39) {
        console.warn('⚠️  WARNING: Your key is ' + apiKey.length + ' characters long. Google API keys are typically 39 characters.');
        console.warn('    You might have missed some characters when copying.');
    }

    // List available models first to debug access
    console.log('\nChecking available models...');
    try {
        const listResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const listData = await listResponse.json();

        if (listData.models) {
            console.log('✅ Available models:');
            const modelNames = listData.models.map(m => m.name.replace('models/', ''));
            console.log(modelNames.join(', '));

            if (modelNames.includes('gemini-2.0-flash-exp')) {
                console.log('\n✅ gemini-2.0-flash-exp is available!');
            } else {
                console.warn('\n⚠️ gemini-2.0-flash-exp is NOT in the list of available models.');
            }
        } else {
            console.warn('Could not list models. Response:', JSON.stringify(listData));
        }
    } catch (e) {
        console.error('Failed to list models:', e.message);
    }

    // Test with the app's specific model
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;

    console.log('\nTesting key with gemini-2.0-flash-exp (App Model)...');

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Hello" }] }]
            })
        });

        if (response.ok) {
            console.log('✅ API method successful (200 OK)');
            console.log('Key is VALID and has access to the required model.');
        } else {
            console.error(`❌ API request failed with status: ${response.status}`);
            const data = await response.json();
            console.error('Error details:', JSON.stringify(data, null, 2));
        }

    } catch (e) {
        console.error('❌ Network or fetch error:', e.message);
    }

} catch (err) {
    console.error('❌ Error reading .env file:', err.message);
}
