// Keep every real validation result while avoiding huge whitespace-only diffs.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.resolve(__dirname, '../../reports/quality');
const array = rows => '[\n' + rows.map(row => JSON.stringify(row)).join(',\n') + '\n]';
for (const name of fs.readdirSync(dir).filter(name => name.endsWith('.json'))) {
  const file = path.join(dir, name);
  const original = JSON.parse(fs.readFileSync(file, 'utf8'));
  let output;
  if (Array.isArray(original) && original.length > 50) output = array(original);
  else if (original && typeof original === 'object' && (original.records || original.puzzleResults)) {
    output = '{\n' + Object.entries(original).map(([key, value]) => '  ' + JSON.stringify(key) + ': ' + (Array.isArray(value) && value.length > 50 ? array(value) : JSON.stringify(value, null, 2))).join(',\n') + '\n}';
  } else continue;
  if (JSON.stringify(JSON.parse(output)) !== JSON.stringify(original)) throw Error('Evidence changed: ' + name);
  fs.writeFileSync(file, output + '\n');
}
console.log('Evidence formatting verified: all values and real records preserved.');
