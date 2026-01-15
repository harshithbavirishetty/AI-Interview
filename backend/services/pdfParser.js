const fs = require('fs');
const pdf = require('pdf-extraction');

const parsePDF = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        return data.text;
    } catch (error) {
        console.error('Error parsing PDF detailed:', error);
        throw error; // Re-throw the original error to see it in server.js
    }
};

module.exports = { parsePDF };
