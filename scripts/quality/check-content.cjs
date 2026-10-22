const { load, root }=require('./load-project.cjs');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const reportDir=process.env.QUALITY_REPORT_DIR?path.resolve(root,process.env.QUALITY_REPORT_DIR):path.join(root,'reports/quality');
fs.mkdirSync(reportDir,{recursive:true});
const { execFileSync }=require('node:child_process');
const ts=require('typescript');
const baselineCommit='25eceadb';
function baseline(file,name){const source=execFileSync('git',['show',baselineCommit+':'+file],{cwd:root,maxBuffer:20*1024*1024}).toString();const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;const m={exports:{}};new Function('exports','module',js)(m.exports,m);return m.exports[name]}
const coloring=load('data/coloring-pages.ts').coloringPages;
const puzzles=load('data/wordSearches.ts').wordSearches;
const catalog=load('lib/coloringCatalog.ts');const wsCatalog=load('lib/wordSearchCatalog.ts');
const {generateWordSearchGrid,normalizeWordSearchWords}=load('lib/wordSearchUtils.ts');
const errors=[],knownIssues=[],puzzleResults=[],review=[],changes=[];
function expect(value,message){if(!value)errors.push(message)}
for(const [type,rows] of [['coloring',coloring],['wordSearch',puzzles]]){
 const original=baseline(type==='coloring'?'data/coloring-pages.ts':'data/wordSearches.ts',type==='coloring'?'coloringPages':'wordSearches');
 expect(rows.length===original.length,type+': record count changed');
 expect(new Set(rows.map(p=>p.slug)).size===rows.length,type+': duplicate slugs');
 const duplicateIds=[...Map.groupBy(rows,p=>p.id)].filter(([,v])=>v.length>1).map(([id,v])=>({id,urls:v.map(p=>(type==='coloring'?'/coloring/':'/word-search/')+p.slug)}));
 if(duplicateIds.length)knownIssues.push({type,issue:'历史重复 ID：按用户要求保留，不擅自改 ID',records:duplicateIds});
 const old=new Map(original.map(p=>[p.slug,p]));
 for(const row of rows){const before=old.get(row.slug);expect(before&&row.id===before.id,type+': stable identity changed '+row.id);if(before){const fields=Object.keys(row).filter(k=>JSON.stringify(row[k])!==JSON.stringify(before[k]));if(fields.length)changes.push({type,slug:row.slug,fields,beforeTitle:before.title,afterTitle:row.title,...(type==='wordSearch'?{beforeTheme:before.theme,afterTheme:row.theme,beforeWords:before.wordList,afterWords:row.wordList}:{})})}if(type==='coloring')expect(row.imageUrl===before?.imageUrl,'image path changed '+row.slug);expect(row.title.trim()&&row.description.trim(),'empty metadata '+row.slug)}
}
for(const ws of puzzles){
 try{
  const first=generateWordSearchGrid(ws.wordList,ws.difficulty,ws.slug),second=generateWordSearchGrid(ws.wordList,ws.difficulty,ws.slug);
  expect(JSON.stringify(first)===JSON.stringify(second),'non-deterministic '+ws.slug);
  expect(first.words.length===ws.wordCount,'word count mismatch '+ws.slug);
  expect(first.placedWords.length===first.words.length,'missing placement '+ws.slug);
  expect(first.grid.length===first.size&&first.grid.every(r=>r.length===first.size&&r.every(c=>/^[A-Z]$/.test(c))),'invalid grid '+ws.slug);
  const allowed=ws.difficulty==='Easy'?[[0,1],[1,0]]:ws.difficulty==='Medium'?[[0,1],[1,0],[1,1]]:[[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
  for(const word of first.words){const matches=first.placedWords.filter(p=>p.word===word.word);expect(matches.length===1,'duplicate/missing answer '+ws.slug+': '+word.word);for(const p of matches){expect(allowed.some(([r,c])=>r===p.dr&&c===p.dc),'illegal direction '+ws.slug);let answer='';for(let i=0;i<p.word.length;i++) answer+=first.grid[p.row+i*p.dr]?.[p.col+i*p.dc]||'?';expect(answer===p.word,'wrong answer '+ws.slug+': '+p.word);}}
  const longest=Math.max(...first.words.map(w=>w.word.length));
  const topicTokens=ws.theme.toLowerCase().split(/[^a-z]+/).filter(t=>t.length>3&&!['animals','animal','vocabulary'].includes(t));
  const overlaps=topicTokens.filter(t=>ws.wordList.some(w=>w.toLowerCase().includes(t)));
  const reasons=[];
  if(!overlaps.length&&topicTokens.length)reasons.push('主题词与词表无直接文字重合；这是筛查线索，需人工判断语义');
  if(/^(4|5)/.test(ws.ageRange)&&(longest>8||ws.wordList.length>10))reasons.push('低龄建议与长词/词数需要人工阅读难度审核');
  if(ws.wordList.some(w=>/preensile|palemate/i.test(w)))reasons.push('可疑拼写：需核对后修正');
  if(reasons.length)review.push({url:'/word-search/'+ws.slug,id:ws.id,title:ws.title,theme:ws.theme,animal:ws.animal,ageRange:ws.ageRange,difficulty:ws.difficulty,words:ws.wordList,reasons});
  puzzleResults.push({id:ws.id,slug:ws.slug,words:first.words.length,size:first.size,longest,directions:[...new Set(first.placedWords.map(p=>p.direction))],sha256:crypto.createHash('sha256').update(JSON.stringify(first)).digest('hex'),gridSha256:crypto.createHash('sha256').update(first.grid.flat().join('')).digest('hex'),answers:first.placedWords.map(p=>({word:p.word,row:p.row,col:p.col,dr:p.dr,dc:p.dc})),status:'PASS'});
 }catch(e){errors.push(ws.slug+': '+e.message);puzzleResults.push({id:ws.id,slug:ws.slug,status:'FAIL',error:e.message})}
}
const dict=fs.existsSync('/usr/share/dict/words')?new Set(fs.readFileSync('/usr/share/dict/words','utf8').toLowerCase().split('\n')):null;
const known=new Set(['coloring','kawaii','cafe','cottagecore','café','treehouse','bookshop','bookstore','greenhouse','rainy','cozy','cupcake','squirrel','unicorn','bunny','otter','hedgehog']);
const titleReview=[];
for(const page of catalog.allColoringPages){
 const subject=page.title.replace(/\s+Coloring Page(?:\s+\d+)?$/i,'').trim(); const last=subject.split(/\s+/).at(-1).toLowerCase().replace(/[^a-z]/g,'');
 const reasons=[];
 if(/\b(?:and|with|a|an|the|in|on|beside|under|inside|of|at)$/i.test(subject))reasons.push('标题以未完成的介词/冠词/连词结束');
 if(dict&&last&&!dict.has(last)&&!known.has(last)&&!(last.endsWith('s')&&dict.has(last.slice(0,-1))))reasons.push('末尾词不在本机英语词典中；可能残缺，也可能是专有词或词形，需审核');
 if(/\b([a-z]+)\s+\1\b/i.test(page.title))reasons.push('重复词');
 if(reasons.length)titleReview.push({url:'/coloring/'+page.slug,title:page.title,imageUrl:page.imageUrl,reasons});
}
// Synthetic edge cases are explicitly separate from historical data acceptance.
const algorithmChecks=[];
for(const [name,fn] of [
 ['normalization and readable aliases',()=>{const w=normalizeWordSearchWords(['café','cafe','ice cream','ice-cream']);if(w.length!==2||w[0].word!=='CAFE'||w[1].labels.length!==2)throw Error('normalization mismatch')}],
 ['invalid vocabulary fails explicitly',()=>{let threw=false;try{generateWordSearchGrid(['123'],'Easy','test-invalid')}catch{threw=true}if(!threw)throw Error('silently accepted invalid input')}],
 ['oversized input fails explicitly',()=>{let threw=false;try{generateWordSearchGrid(['A'.repeat(41)],'Easy','test-too-long')}catch{threw=true}if(!threw)throw Error('silently accepted oversized input')}],
 ['duplicate words have one answer',()=>{if(generateWordSearchGrid(['CAT','cat'],'Easy','test-duplicate').placedWords.length!==1)throw Error('duplicate placement')}],
]){try{fn();algorithmChecks.push({name,status:'PASS'})}catch(e){errors.push(name+': '+e.message);algorithmChecks.push({name,status:'FAIL'})}}
const lists=new Map();for(const ws of puzzles){const key=normalizeWordSearchWords(ws.wordList).map(w=>w.word).sort().join('|');if(!lists.has(key))lists.set(key,[]);lists.get(key).push(ws.slug)}
const duplicates=[...lists.values()].filter(v=>v.length>1);
const inheritedNoindex=puzzles.filter(p=>!wsCatalog.isIndexableWordSearch(p.slug)).map(p=>({url:'/word-search/'+p.slug,reason:'整改前已存在的词表/意图筛选；本次冻结原集合，未扩大 noindex',wordListKey:wsCatalog.getWordSearchWordListKey(p),title:p.title,theme:p.theme}));
const summary={coloring:coloring.length,wordSearch:puzzles.length,blogs:load('data/blogPosts.ts').blogPosts.length,realPuzzlesPassed:puzzleResults.filter(r=>r.status==='PASS').length,wordPlacements:puzzleResults.reduce((s,r)=>s+(r.words||0),0),deterministicRuns:puzzles.length*2,inheritedWordSearchNoindex:inheritedNoindex.length,coloringIndexEligible:catalog.indexableColoringPages.length,wordSearchIndexEligible:wsCatalog.indexableWordSearches.length,duplicateWordListGroups:duplicates.length,semanticReviewCandidates:review.length,titleReviewCandidates:titleReview.length,changedColoringRecords:changes.filter(c=>c.type==='coloring').length,changedWordSearchRecords:changes.filter(c=>c.type==='wordSearch').length,changedColoringTitles:changes.filter(c=>c.type==='coloring'&&c.beforeTitle!==c.afterTitle).length,knownIssues:knownIssues.length,errors:errors.length};
for(const [name,value] of Object.entries({'content-validation':{summary,errors,knownIssues,puzzleResults,algorithmChecks,duplicates},'data-changes':changes,'word-search-review':review,'title-review':titleReview,'inherited-noindex-review':inheritedNoindex}))fs.writeFileSync(path.join(reportDir,name+'.json'),JSON.stringify(value,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));if(errors.length){console.error(errors.slice(0,25));process.exitCode=1}
