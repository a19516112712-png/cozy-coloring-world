const fs = require('fs');
const BASE_URL = 'https://tinyanimalworlds.com';

function slugToTitle(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim() + ' Coloring Page';
}

function cleanTitle(title, slug) {
  if (!title || title === slug || title.length < 10) return slugToTitle(slug);
  let t = title.trim();
  if (/ (Col|Co|Color|Colo|Colori|Colorin|C)$/i.test(t)) {
    t = t.replace(/ (Col|Co|Color|Colo|Colori|Colorin|C)$/i, '');
    if (!t.toLowerCase().includes('coloring page')) t += ' Coloring Page';
  }
  if (t.endsWith('C') && !t.endsWith(' Col')) t += 'oloring Page';
  else if (t.endsWith('Co')) t += 'loring Page';
  else if (t.endsWith('Col')) t += 'oring Page';
  else if (t.endsWith('Colo')) t += 'ring Page';
  else if (t.endsWith('Color')) t += 'ing Page';
  else if (t.endsWith('Colori')) t += 'ng Page';
  else if (t.endsWith('Colorin')) t += 'g Page';
  else if (t.endsWith(' Coloring') && !t.toLowerCase().endsWith('coloring page')) t += ' Page';
  else if (!t.toLowerCase().includes('coloring page') && !t.toLowerCase().includes('coloring pages')) t += ' Coloring Page';
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function extractField(block, field) {
  // Try double quotes
  let m = block.match(new RegExp(field + ':\\s*"([^"]+)"'));
  if (m) return m[1];
  // Try single quotes (match until the closing single quote before a comma or newline)
  m = block.match(new RegExp(field + ":\\s*'([^']+)'"));
  if (m) return m[1];
  return '';
}

function parseEntries(data) {
  const lines = data.split('\n');
  const entries = [];
  let block = '', capturing = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!capturing && line.trim().startsWith('{') && i > 20) { block = line + '\n'; capturing = true; }
    else if (capturing) {
      block += line + '\n';
      if (line.trim().startsWith('},') || line.trim() === '},') {
        const slug = extractField(block, 'slug');
        const title = extractField(block, 'title');
        const category = extractField(block, 'category');
        if (slug) entries.push({ slug, title, category });
        block = ''; capturing = false;
      }
    }
  }
  return entries;
}

const coloringPages = parseEntries(fs.readFileSync('data/coloring-pages.ts', 'utf8'));
const categories = parseEntries(fs.readFileSync('data/categories.ts', 'utf8'));
const blogPosts = parseEntries(fs.readFileSync('data/blogPosts.ts', 'utf8'));

console.log('CP:', coloringPages.length, 'Cat:', categories.length, 'Blog:', blogPosts.length);

// Fix titles
coloringPages.forEach(p => { p.title = cleanTitle(p.title, p.slug); });
categories.forEach(p => { p.title = cleanTitle(p.title, p.slug); if (!p.title.includes('Coloring')) p.title += ' Coloring Pages'; });
blogPosts.forEach(p => { p.title = cleanTitle(p.title, p.slug); });

const descTemplates = [
  'Free printable coloring page featuring {scene}. Download and print instantly at Tiny Animal Worlds.',
  'Cute coloring page of {scene}. Perfect for kids and adults — free image download!',
  'Adorable printable coloring page: {scene}. Relax and enjoy this cozy scene today.',
  'Download this free coloring page of {scene}. High-quality image for all ages.',
  'Cozy coloring page with {scene}. Print at home and start coloring for free!',
  '{scene} — a free printable coloring page from Tiny Animal Worlds. Download now!',
  'Free image coloring page: {scene}. Great for creative fun and relaxation.',
  'Printable coloring page featuring {scene}. Download, print, and color today!',
  'Free download: {scene} coloring page. Cute, cozy, and ready to print.',
  'Coloring page of {scene}. Free printable image — perfect for kids, teens, and adults.',
  'Relaxing coloring page: {scene}. Download this free printable at Tiny Animal Worlds.',
  'Free printable {scene}. A cozy coloring page for all ages. Download image now!',
];

function description(title, index) {
  const scene = title.replace(/ Coloring Page$/i, '').toLowerCase();
  return descTemplates[index % descTemplates.length].replace('{scene}', scene);
}

function assignBoard(slug, category) {
  const s = slug.toLowerCase();
  if (s.includes('bakery') || s.includes('baking') || s.includes('bread') || s.includes('cupcake') || s.includes('cookie'))
    return 'Bakery Coloring Pages';
  if (s.includes('bookstore') || s.includes('library') || s.includes('reading') || s.includes('book'))
    return 'Bookstore Coloring Pages';
  if (s.includes('tea'))
    return 'Tea Party Coloring Pages';
  if (s.includes('fantasy') || s.includes('dragon') || s.includes('unicorn') || s.includes('magic') || s.includes('wizard') || s.includes('crystal') || s.includes('potion'))
    return 'Fantasy Coloring Pages';
  if (s.includes('rain'))
    return 'Rainy Day Coloring Pages';
  if (s.includes('christmas') || s.includes('snow'))
    return 'Christmas Coloring Pages';
  if (s.includes('halloween'))
    return 'Halloween Coloring Pages';
  if (s.includes('coffee') || s.includes('cafe'))
    return 'Coffee Shop Coloring Pages';
  if (s.includes('tiny') || s.includes('village') || s.includes('mini'))
    return 'Tiny Animal Worlds';
  if (s.includes('garden') || s.includes('flower') || s.includes('greenhouse') || s.includes('herb'))
    return 'Garden Coloring Pages';
  if (s.includes('cottage') || s.includes('cottagecore') || s.includes('cabin'))
    return 'Cottagecore Coloring';
  if (s.includes('cozy') || s.includes('bedroom') || s.includes('nook'))
    return 'Cozy Coloring Pages';
  if (s.includes('kawaii') || s.includes('cute'))
    return 'Kawaii Coloring Pages';
  if (s.includes('seasonal') || s.includes('spring') || s.includes('summer') || s.includes('autumn') || s.includes('winter'))
    return 'Seasonal Coloring Pages';
  if (s.includes('market') || s.includes('shop'))
    return 'Cozy Coloring Pages';
  return 'Cute Animal Coloring Pages';
}

function pinterestKeywords(title) {
  const base = title.replace(/ Coloring Page$/i, '').toLowerCase();
  return base.split(' ').join(', ') + ', coloring page, free printable, cute coloring, image download, Tiny Animal Worlds';
}

function altText(title) {
  return 'Free printable coloring page: ' + title.toLowerCase() + '. Cute image download for kids and adults from Tiny Animal Worlds.';
}

// Build
const pins = [];

coloringPages.forEach((p, i) => {
  pins.push({
    title: p.title,
    description: description(p.title, i),
    link: BASE_URL + '/coloring/' + p.slug,
    board: assignBoard(p.slug, p.category),
    keywords: pinterestKeywords(p.title),
    altText: altText(p.title),
    slug: p.slug,
  });
});

categories.forEach(c => {
  pins.push({
    title: c.title,
    description: 'Browse our ' + c.title.toLowerCase() + ' collection! Free printable image downloads for kids and adults.',
    link: BASE_URL + '/category/' + c.slug,
    board: assignBoard(c.slug, c.category || ''),
    keywords: c.title.toLowerCase() + ', coloring pages, free printable, category',
    altText: c.title + ' category page with free printable coloring pages from Tiny Animal Worlds.',
    slug: c.slug,
  });
});

blogPosts.slice(0, 10).forEach(b => {
  pins.push({
    title: b.title,
    description: b.title + ' — read our complete guide with tips, ideas, and free downloads!',
    link: BASE_URL + '/blog/' + b.slug,
    board: assignBoard(b.slug, b.category || ''),
    keywords: b.title.toLowerCase() + ', coloring blog, free printable, coloring tips',
    altText: 'Blog post: ' + b.title + ' on Tiny Animal Worlds coloring blog.',
    slug: b.slug,
  });
});

// CSV
let csv = 'Title,Description,Link,Board,Keywords,"Alt Text"\n';
pins.forEach(p => {
  csv += '"' + p.title.replace(/"/g, '""') + '","' + p.description.replace(/"/g, '""') + '","' + p.link + '","' + p.board + '","' + p.keywords + '","' + p.altText.replace(/"/g, '""') + '"\n';
});
fs.writeFileSync('pins.csv', csv);

// Stats
const boardStats = {};
pins.forEach(p => { boardStats[p.board] = (boardStats[p.board] || 0) + 1; });

console.log('\n=== Total Pins:', pins.length, '===');
console.log('\nBoard Distribution:');
Object.entries(boardStats).sort((a,b) => b[1] - a[1]).forEach(([k,v]) => console.log('  ' + k + ': ' + v));

console.log('\n=== First 20 Preview ===');
pins.slice(0, 20).forEach((p, i) => {
  console.log((i+1) + '. [' + p.board + '] ' + p.title);
  console.log('   ' + p.description.substring(0, 95) + '...');
});
