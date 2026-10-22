// Historical one-time migration. Audit scripts can be rerun; migrations must not overwrite existing evidence.
if (require('fs').existsSync('reports/quality/phase2/coloring-fixes.json')) throw Error('Migration already applied; retain before/after evidence and run audit scripts instead.');
const {load}=require('../load-project.cjs');const fs=require('fs'),ts=require('typescript');
const index=require('../../../reports/quality/phase2/visual/index.json'),assets=require('../../../reports/quality/assets.json');
const byPath=new Map(assets.records.map(r=>[r.url,r.sha256]));const rows=load('data/coloring-pages.ts').coloringPages;
const fixes=new Map(),changes=[];const sharedDescriptions=new Map();
for(const line of fs.readFileSync('reports/quality/phase2/confirmed-visual-fixes.tsv','utf8').trim().split('\n')){
 const [number,title,description]=line.split('\t');const evidence=index[Number(number)];if(!evidence||!description)throw Error('Malformed visual decision');
 const digest=byPath.get(evidence.imageUrl);const shared=sharedDescriptions.get(digest)||description;sharedDescriptions.set(digest,shared);
 fixes.set(evidence.url.split('/').at(-1),{title:title==='-'?undefined:title,description:shared,evidence:{sheet:evidence.sheet,index:Number(number),image:evidence.imageUrl,method:'实际原图联系表逐张查看；按可见构图作描述性命名，不声称猜出了原始被截断的完整标题'}});
}
// Formatting only: retain the placeholder status and do not pretend artwork exists.
for(const p of rows.filter(p=>p.imageUrl.endsWith('.svg'))){
 if(p.title.includes('-'))fixes.set(p.slug,{title:p.title.split(' ').map(word=>word.includes('-')?word.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '):word).join(' '),evidence:{method:'现有 SVG 标题文字与 metadata 的同一词组，仅规范连字符和大小写；不恢复插画'}});
}
let s=fs.readFileSync('data/coloring-pages.ts','utf8');const ast=ts.createSourceFile('data/coloring-pages.ts',s,ts.ScriptTarget.Latest,true);const edits=[];
function visit(n){if(ts.isObjectLiteralExpression(n)){const p=Object.fromEntries(n.properties.filter(ts.isPropertyAssignment).map(p=>[p.name.getText(ast),p]));const slug=p.slug?.initializer.text,fix=fixes.get(slug),before=rows.find(r=>r.slug===slug);if(fix&&before){
 const after=structuredClone(before);if(fix.title)after.title=fix.title;
 if(fix.description){after.description=fix.description;after.altText=fix.description;after.longDescription=fix.description+' The download is a WebP image. Use Fit to Page on US Letter or A4 paper, and check the preview before printing.';after.keywords=[after.title.replace(/ Coloring Page$/i,'').toLowerCase()+' coloring page','free printable coloring page','WebP download'];}
 const oldSubject=before.title.replace(/ Coloring Page(?: \d+)?$/i,''),newSubject=after.title.replace(/ Coloring Page(?: \d+)?$/i,'');
 after.tags=after.tags.map(t=>t.toLowerCase()===oldSubject.toLowerCase()?newSubject:t);
 if(slug==='cat-tea-room-with-pastries')after.tags=after.tags.map(t=>/^cats?$/i.test(t)?'bunny':t);
 if(slug==='pie-cooling-on-windowsill')after.tags=['bear','camping','tent','campfire','forest','Printable','WebP'];
 for(const [key,value] of Object.entries(after))if(JSON.stringify(value)!==JSON.stringify(before[key])){const v=p[key].initializer;edits.push({start:v.getStart(ast),end:v.getEnd(),value:JSON.stringify(value)})}
 changes.push({url:'/coloring/'+slug,before,after,evidence:fix.evidence});
 }}ts.forEachChild(n,visit)}visit(ast);for(const e of edits.sort((a,b)=>b.start-a.start))s=s.slice(0,e.start)+e.value+s.slice(e.end);fs.writeFileSync('data/coloring-pages.ts',s);fs.writeFileSync('reports/quality/phase2/coloring-fixes.json',JSON.stringify(changes,null,2)+'\n');console.log({records:changes.length,titles:changes.filter(c=>c.before.title!==c.after.title).length,visual:changes.filter(c=>c.evidence.sheet).length,formatOnly:changes.filter(c=>!c.evidence.sheet).length});
