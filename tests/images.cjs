const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {IMAGE_FILES} = require('../script.js');
const root = path.resolve(__dirname, '..');
const names = new Set(fs.readdirSync(path.join(root, 'images')));
assert.equal(IMAGE_FILES.length, 48);
assert.equal(new Set(IMAGE_FILES).size, 48);
for (const file of IMAGE_FILES) {
  assert(names.has(path.basename(file)), `Casse incorrecte ou fichier absent : ${file}`);
  assert(fs.statSync(path.join(root, file)).size > 0, `Image vide : ${file}`);
}
for (const number of [5, 21, 26]) {
  assert.equal(IMAGE_FILES[number-1], `images/image-${String(number).padStart(2, '0')}.jpg`);
}
console.log('OK : 48 chemins avec casse exacte, dont les images 5, 21 et 26.');
