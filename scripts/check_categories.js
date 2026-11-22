const fs = require('fs');
const content = fs.readFileSync('src/data/products.ts', 'utf8');

const regex = /"id":\s*"([^"]+)",\s*"name":\s*"([^"]+)"[\s\S]*?"gallery":\s*\{[\s\S]*?"main":\s*\{[\s\S]*?"url":\s*"([^"]+)"[\s\S]*?"secondary":\s*\{[\s\S]*?"url":\s*"([^"]+)"/g;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log(`${match[1].padEnd(35)} | main: ${match[3]} | sec: ${match[4]}`);
}
