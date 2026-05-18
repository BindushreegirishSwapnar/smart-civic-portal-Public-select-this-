/**
 * Script to add chatbot to all HTML pages
 * Run: node add-chatbot-to-all-pages.js
 */

const fs = require('fs');
const path = require('path');

const htmlFiles = [
    'public/index.html',
    'public/login.html',
    'public/register.html',
    'public/track-complaint.html',
    'public/admin.html'
];

const cssLink = '<link rel="stylesheet" href="css/chatbot.css">';
const jsScript = '<script src="js/chatbot.js"></script>';

htmlFiles.forEach(filePath => {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Add CSS if not already present
        if (!content.includes('chatbot.css')) {
            content = content.replace('</head>', `    ${cssLink}\n</head>`);
        }
        
        // Add JS if not already present
        if (!content.includes('chatbot.js')) {
            content = content.replace('</body>', `    ${jsScript}\n</body>`);
        }
        
        fs.writeFileSync(filePath, content);
        console.log(`✅ Updated: ${filePath}`);
    } catch (error) {
        console.log(`❌ Error updating ${filePath}:`, error.message);
    }
});

console.log('\n🎉 Chatbot added to all pages!');
console.log('Refresh your browser to see the chat icon in the bottom-right corner.');
