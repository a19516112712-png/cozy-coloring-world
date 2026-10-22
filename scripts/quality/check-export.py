"""Inspect actual fresh static export, never synthetic route fixtures."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import json, hashlib, re, os, xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]; OUT=ROOT/'out'; REPORT=ROOT/os.environ.get('QUALITY_REPORT_DIR','reports/quality')
REPORT.mkdir(parents=True,exist_ok=True)
BASE='https://tinyanimalworlds.com'
class Page(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True); self.canonical=[]; self.links=[]; self.images=[];self.scripts=[];self.jsonld=[];self.title=''; self.h1=[];self.text=[]; self.meta={};self.grid=[];self.grid_size=None;self.grid_depth=0;self.answers=[];self.mode=None;self.buffer='';self.json_mode=False
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='link' and a.get('rel')=='canonical':self.canonical.append(a.get('href',''))
  if tag=='a' and a.get('href'):self.links.append(a['href'])
  if tag=='img' and a.get('src'):self.images.append(a['src'])
  if tag=='script':
   self.scripts.append(a.get('src','')); self.json_mode=a.get('type')=='application/ld+json';self.buffer=''
  if tag=='title':self.mode='title'
  if tag=='h1':self.mode='h1';self.h1.append('')
  if tag=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content','')
  if tag=='div' and self.grid_depth:self.grid_depth+=1
  if 'data-word-search-grid' in a:self.grid_size=int(a['data-word-search-grid']);self.grid_depth=1
  if 'data-word' in a:self.answers.append(dict(word=a['data-word'],**{k:int(a['data-'+k]) for k in ['row','col','dr','dc']}))
 def handle_endtag(self,tag):
  if tag=='script':
   if self.json_mode:
    try:self.jsonld.append(json.loads(self.buffer))
    except Exception as e:self.jsonld.append({'parseError':str(e)})
   self.json_mode=False
  if tag in ['title','h1']:self.mode=None
  if tag=='div' and self.grid_depth:self.grid_depth-=1
 def handle_data(self,text):
  if self.mode=='title':self.title+=text
  if self.mode=='h1':self.h1[-1]+=text
  if self.json_mode:self.buffer+=text
  if self.grid_depth and re.fullmatch('[A-Z]',text.strip()):self.grid.append(text.strip())
  self.text.append(text)
def route(file):
 value='/'+str(file.relative_to(OUT)).replace('index.html','').removesuffix('.html')
 return value.rstrip('/') or '/'
def target(url):
 p=unquote(urlparse(url).path).rstrip('/') or '/'
 if p=='/':return OUT/'index.html'
 for f in [OUT/p.lstrip('/'),OUT/(p.lstrip('/')+'.html'),OUT/p.lstrip('/')/'index.html']:
  if f.is_file():return f
 return None
def norm(value):return re.sub(r'\s+',' ',value).strip()
expected=json.loads((REPORT/'content-validation.json').read_text())['puzzleResults']; expected={r['slug']:r for r in expected}
redirects=[]
for line in (OUT/'_redirects').read_text().splitlines():
 if not line.strip() or line.startswith('#'):continue
 source,dest,status=line.split(); pattern=re.escape(source).replace(r'\*','.*');pattern=re.sub(r':[a-zA-Z_]+','[^/]+',pattern);redirects.append((re.compile('^'+pattern+'$'),dest,int(status),source))
functions={ '/'+str(p.relative_to(ROOT/'functions')).removesuffix('.ts') for p in (ROOT/'functions').rglob('*.ts') }
pages={};broken={};bad_images={};metadata=[];schema_issues=[];puzzle_errors=[];ad_routes=[];forbidden_ads=[]
files=list(OUT.rglob('*.html'))
for file in files:
 url=route(file);raw=file.read_text();p=Page();p.feed(raw);
 if re.fullmatch(r'/google[a-z0-9]+',url) and raw.startswith('google-site-verification:'):continue
 pages[url]=p
 if 'tiny-animal-worlds-adsense' in raw:ad_routes.append(url)
 noindex='noindex' in p.meta.get('robots','').lower()
 if 'tiny-animal-worlds-adsense' in raw and (noindex or url=='/404' or url in ['/about','/privacy-policy','/cookie-policy','/terms','/terms-of-service','/contact']):forbidden_ads.append(url)
 if not p.title or not p.meta.get('description') or (len(p.h1)!=1 and url!='/admin/pinterest'):metadata.append({'url':url,'issue':'missing title/description or h1 count','h1Count':len(p.h1)})
 if p.title.count('Tiny Animal Worlds')>1:metadata.append({'url':url,'issue':'duplicate brand in title','title':p.title})
 if url not in ['/404','/_not-found'] and not (noindex and not p.canonical) and (len(p.canonical)!=1 or p.canonical[0].rstrip('/')!=(BASE+('' if url=='/' else url)).rstrip('/')):metadata.append({'url':url,'issue':'canonical mismatch','canonical':p.canonical})
 for link in set(p.links):
  parsed=urlparse(link)
  if parsed.scheme in ['mailto','tel','javascript','data'] or link.startswith('#') or (parsed.netloc and parsed.netloc not in ['tinyanimalworlds.com','www.tinyanimalworlds.com']):continue
  if not parsed.path.startswith('/') and not parsed.netloc:continue
  path=unquote(parsed.path)
  redirect=next(((dest,status) for regex,dest,status,source in redirects if regex.match(path) and status in [301,302,303,307,308]),None)
  if not target(link) and path not in functions and not redirect:broken.setdefault(path,[]).append(url)
 for image in set(p.images):
  parsed=urlparse(image)
  if parsed.netloc and parsed.netloc not in ['tinyanimalworlds.com','www.tinyanimalworlds.com']:continue
  if parsed.path.startswith('/') and not target(image):bad_images.setdefault(parsed.path,[]).append(url)
 for schema in p.jsonld:
  if 'parseError' in schema:schema_issues.append({'url':url,'issue':schema['parseError']})
  if schema.get('@type')=='FAQPage':
   visible=norm(' '.join(p.text))
   for question in schema.get('mainEntity',[]):
    if norm(question.get('name','')) not in visible or norm(question.get('acceptedAnswer',{}).get('text','')) not in visible:schema_issues.append({'url':url,'issue':'FAQ text differs from visible text','question':question.get('name')})
 if p.grid_size:
  slug=url.rsplit('/',1)[-1];row=expected.get(slug)
  if not row or p.grid_size!=row['size'] or len(p.grid)!=p.grid_size**2 or hashlib.sha256(''.join(p.grid).encode()).hexdigest()!=row['gridSha256'] or p.answers!=row['answers']:puzzle_errors.append({'url':url,'issue':'built grid or answers differ from verified actual data'})
root=ET.parse(OUT/'sitemap.xml').getroot();ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'};locs=[n.text for n in root.findall('.//s:loc',ns)];sitemap_issues=[]
for loc in locs:
 if not loc.startswith(BASE+'/') and loc!=BASE:sitemap_issues.append({'url':loc,'issue':'wrong host'})
 f=target(loc);p=pages.get(urlparse(loc).path.rstrip('/') or '/')
 if not f:sitemap_issues.append({'url':loc,'issue':'missing output'})
 if p and 'noindex' in p.meta.get('robots',''):sitemap_issues.append({'url':loc,'issue':'noindex in sitemap'})
 if p and p.canonical and p.canonical[0].rstrip('/')!=loc.rstrip('/'):sitemap_issues.append({'url':loc,'issue':'canonical mismatch'})
 if urlparse(loc).path in functions:sitemap_issues.append({'url':loc,'issue':'Function overrides static URL; must check runtime status'})
if len(set(locs))!=len(locs):sitemap_issues.append({'issue':'duplicate sitemap URLs'})
robots=(OUT/'robots.txt').read_text();robots_ok='Sitemap: '+BASE+'/sitemap.xml' in robots and 'Disallow: /_next/' not in robots
summary={'htmlFiles':len(files),'indexAllowedHtml':sum('noindex' not in p.meta.get('robots','') and u not in ['/404','/_not-found'] for u,p in pages.items()),'sitemapUrls':len(locs),'coloringHtml':sum(u.startswith('/coloring/') for u in pages),'wordSearchDetailHtml':sum(p.grid_size is not None for p in pages.values()),'verifiedBuiltPuzzles':sum(p.grid_size is not None for p in pages.values())-len(puzzle_errors),'brokenInternalTargets':len(broken),'missingImageTargets':len(bad_images),'metadataIssues':len(metadata),'schemaIssues':len(schema_issues),'sitemapIssues':len(sitemap_issues),'adMarkedHtml':len(ad_routes),'forbiddenAdHtml':len(forbidden_ads),'robotsValid':robots_ok,'assetFiles':sum(f.is_file() for f in OUT.rglob('*')),'largestFileBytes':max(f.stat().st_size for f in OUT.rglob('*') if f.is_file())}
report={'summary':summary,'brokenInternalTargets':broken,'missingImageTargets':bad_images,'metadataIssues':metadata,'schemaIssues':schema_issues,'sitemapIssues':sitemap_issues,'puzzleErrors':puzzle_errors,'adRoutes':ad_routes,'forbiddenAds':forbidden_ads,'functions':sorted(functions),'redirectRules':[(src,dest,status) for _,dest,status,src in redirects]}
(REPORT/'export-validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(summary,ensure_ascii=False,indent=2))
if broken or bad_images or metadata or schema_issues or sitemap_issues or puzzle_errors or forbidden_ads or not robots_ok:raise SystemExit(1)
