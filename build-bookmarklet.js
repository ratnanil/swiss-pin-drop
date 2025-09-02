const fs = require('fs');

// Read the development version
let code = fs.readFileSync('bookmarklet-dev.js', 'utf8');

// Remove the function wrapper (we'll add our own)
code = code.replace(/^function runBookmarklet\(\) \{/, '');
code = code.replace(/\}$/, '');

// Remove comments carefully - avoid breaking URLs
// Only remove comments that start at beginning of line or after whitespace
code = code.replace(/^\s*\/\/.*$/gm, ''); // Remove line comments at start of line
code = code.replace(/\s\/\/[^\/].*$/gm, ''); // Remove line comments after space (but not //)
code = code.replace(/\/\*[\s\S]*?\*\//g, ''); // Remove block comments

// Minification - collapse whitespace
code = code.replace(/\s+/g, ' '); // Collapse multiple spaces to single space
code = code.trim();

// Wrap in bookmarklet format
const bookmarklet = `javascript:(()=>{${code}})();`;

// Write to output file
fs.writeFileSync('bookmarklet.txt', bookmarklet);

console.log('Bookmarklet created in bookmarklet.txt');
console.log(`Length: ${bookmarklet.length} characters`);
console.log('\nFirst 100 characters:');
console.log(bookmarklet.substring(0, 100) + '...');