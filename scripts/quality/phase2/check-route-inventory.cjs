// Re-evaluate only route generators affected by metadata/tags, using the preserved start snapshot.
const {load,root}=require('../load-project.cjs'),fs=require('fs'),path=require('path'),cp=require('child_process');
if(process.argv.includes('--snapshot')){
 const {tagCategories,getTagPages}=load('data/tagCategories.ts'),{collections,getCollectionPages}=load('data/collections.ts'),{categories}=load('data/categories.ts'),{getCategoryPages}=load('lib/categoryTaxonomy.ts');
 const routes=[],counts=[];
 for(const [kind,rows,get,size]of [['tag',tagCategories,getTagPages,24],['collections',collections,getCollectionPages,24],['category',categories,c=>c.slug==='word-search'?load('lib/wordSearchCatalog.ts').indexableWordSearches:getCategoryPages(c.slug),50]]){
  for(const row of rows){const n=get(row).length;counts.push({kind,slug:row.slug,records:n,pages:Math.ceil(n/size)});for(let p=1;p<=Math.ceil(n/size);p++)routes.push('/'+kind+'/'+row.slug+(p===1?'':'/page/'+p))}
 }
 process.stdout.write(JSON.stringify({routes,counts}));
}else{
 const run=baseline=>{
  const pre=baseline?`const m=require('module'),old=m._load,fs=require('fs');const snapshot=JSON.parse(fs.readFileSync('reports/quality/phase2/catalog-snapshot.json'));m._load=function(request,parent,...rest){const file=m._resolveFilename(request,parent);if(file.endsWith('/data/coloring-pages.ts'))return {coloringPages:snapshot.coloring};return old.call(this,request,parent,...rest)};`:'';
  return JSON.parse(cp.execFileSync(process.execPath,['-e',`require('./scripts/quality/load-project.cjs');${pre}process.argv.push('--snapshot');require('./scripts/quality/phase2/check-route-inventory.cjs');`],{cwd:root,maxBuffer:10*1024*1024}).toString());
 };
 const before=run(true),after=run(false),previous=new Set(before.routes),current=new Set(after.routes),added=after.routes.filter(r=>!previous.has(r)),removed=before.routes.filter(r=>!current.has(r));const missing=before.routes.filter(r=>!fs.existsSync(path.join(root,'out',r+'.html'))&&!fs.existsSync(path.join(root,'out',r,'index.html')));const report={status:removed.length||missing.length?'FAIL':'PASS',scope:'标签/collections/分类的全部受影响分页生成器，以本轮开始快照与当前真实模块分别计算；未重新构建旧站。',beforeRoutes:before.routes.length,afterRoutes:after.routes.length,added,removed,missingFromCurrentExport:missing,countChanges:after.counts.filter(c=>before.counts.find(p=>p.kind===c.kind&&p.slug===c.slug)?.records!==c.records).map(c=>({before:before.counts.find(p=>p.kind===c.kind&&p.slug===c.slug),after:c}))};fs.writeFileSync('reports/quality/phase2/route-inventory-delta.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));process.exitCode=report.status==='FAIL'?1:0;
}
