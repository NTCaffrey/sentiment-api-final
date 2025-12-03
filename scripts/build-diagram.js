// scripts/build-diagram.js
const { exec } = require('node:child_process');
const path = require('node:path');

const input = path.join(__dirname, '..', 'docs', 'architecture', 'sentiment-architecture.mmd');
const output = path.join(__dirname, '..', 'docs', 'architecture', 'sentiment-architecture.png');

const cmd = `mmdc -i "${input}" -o "${output}"`;

console.log('🧱 Generating architecture diagram PNG...');
exec(cmd, (error, stdout, stderr) => {
if (error) {
    console.error('❌ Error generating diagram:', error.message);
    return;
}
if (stderr) {
    console.log(stderr);
}
console.log('✅ Diagram generated at', output);
});
