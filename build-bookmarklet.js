const fs = require('fs');

// Read the development version
let code = fs.readFileSync('bookmarklet-dev.js', 'utf8');

// Remove the function wrapper (we'll add our own)
code = code.replace(/^function runBookmarklet\(\) \{/, '');
code = code.replace(/\}$/, '');

// Don't remove comments that might break URLs - keep it simple

// Much simpler minification - just remove comments and some spacing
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