const { root, load } = require('./load-project.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reportDir=process.env.QUALITY_REPORT_DIR?path.resolve(root,process.env.QUALITY_REPORT_DIR):path.join(root,'reports/quality');
fs.mkdirSync(reportDir,{recursive:true});
const crypto = require('node:crypto');
const sharp = require('sharp');
const { execFileSync } = require('node:child_process');
const coloring = load('data/coloring-pages.ts').coloringPages;
const referenced = new Set(coloring.map(p => p.imageUrl));
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const files = walk(path.join(root, 'public')).filter(p => /\.(webp|jpe?g|png|svg|avif|gif|ico)$/i.test(p));
const records = [];
async function inspect(file) {
  const url = '/' + path.relative(path.join(root, 'public'), file).split(path.sep).join('/');
  const bytes = fs.readFileSync(file);
  const row = { url, bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex'), referenced: referenced.has(url) };
  try {
    let metadata;
    // Isolate SVG font rendering: Pango can abort the entire Node process.
    if (file.endsWith('.svg')) {
      metadata = JSON.parse(execFileSync(process.execPath, ['-e', `const s=require('sharp'); (async()=>{const m=await s(process.argv[1]).metadata();await s(process.argv[1]).raw().toBuffer();process.stdout.write(JSON.stringify(m))})().catch(e=>{console.error(e.message);process.exit(1)})`, file], { cwd: root, stdio: ['ignore','pipe','pipe'] }).toString());
    } else { metadata = await sharp(bytes).metadata(); await sharp(bytes).raw().toBuffer(); }
    Object.assign(row, { format: metadata.format, width: metadata.width, height: metadata.height, decoded: true });
    const ext = path.extname(file).slice(1).toLowerCase();
    row.extensionMatches = metadata.format === ({ jpg: 'jpeg', ico: 'magick' }[ext] || ext);
    if (metadata.format === 'svg') row.placeholder = /<!-- Emoji center -->/.test(bytes.toString()) && /Free Printable Coloring Page/.test(bytes.toString());
    if (metadata.width < 300 || metadata.height < 300) row.small = true;
  } catch (error) { row.error = error.message; }
  records.push(row);
}
(async () => {
  let cursor = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (cursor < files.length) await inspect(files[cursor++]); }));
  records.sort((a,b) => a.url.localeCompare(b.url));
  const found = new Set(records.map(r => r.url));
  const missing = [...referenced].filter(url => !found.has(url));
  const failures = records.filter(r => r.error && !r.url.endsWith('.ico'));
  const manifest = Object.fromEntries(records.filter(r => r.referenced).map(r => [r.url, { format: r.format || 'unknown', width: r.width || 0, height: r.height || 0, bytes: r.bytes, available: !!r.decoded && !r.placeholder, ...(r.placeholder ? { reason: 'Existing emoji placeholder; printable illustration unavailable.' } : {}) }]));
  const summary = { checked: records.length, referencedUnique: referenced.size, missing, decodeFailures: failures.length, extensionMismatches: records.filter(r => r.decoded && !r.extensionMatches).length, placeholders: records.filter(r => r.placeholder).length, referencedFormats: Object.fromEntries([...Map.groupBy(records.filter(r=>r.referenced),r=>r.format)].map(([k,v])=>[k,v.length])) };
  fs.writeFileSync(path.join(reportDir,'assets.json'), JSON.stringify({ summary, records },null,2)+'\n');
  if (process.argv.includes('--write')) fs.writeFileSync(path.join(root,'data/coloring-assets.json'),JSON.stringify(manifest,null,2)+'\n');
  else {
    const saved = JSON.parse(fs.readFileSync(path.join(root,'data/coloring-assets.json'),'utf8'));
    if (JSON.stringify(saved)!==JSON.stringify(manifest)) throw Error('Asset manifest is stale; run check-assets.cjs --write and review diff');
  }
  console.log(JSON.stringify(summary,null,2));
  if (missing.length || failures.length || records.some(r=>r.referenced && !r.extensionMatches)) process.exitCode=1;
})();
