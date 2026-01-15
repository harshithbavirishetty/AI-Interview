const fs = require('fs');
const PDFDocument = require('pdfkit');
const pdf = require('pdf-extraction');

const testFile = 'test.pdf';

// 1. Create a PDF
const doc = new PDFDocument();
doc.pipe(fs.createWriteStream(testFile));
doc.text('Hello World! This is a test resume.', 100, 100);
doc.end();

console.log('PDF created.');

// Wait for file to be written
setTimeout(async () => {
    try {
        console.log('Reading PDF...');
        const dataBuffer = fs.readFileSync(testFile);
        console.log('Parsing PDF...');
        const data = await pdf(dataBuffer);
        console.log('Extracted Text:', data.text);
        if (data.text.includes('Hello World')) {
            console.log('SUCCESS: pdf-parse works!');
        } else {
            console.log('FAILURE: text not found.');
        }
    } catch (err) {
        console.error('FAILURE: Exception during parsing.');
        console.error(err);
    }
}, 2000);
