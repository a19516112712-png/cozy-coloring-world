"""Inspect real exported anchors and metadata; no request to a remote service."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse,unquote
import json,re,hashlib,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[3]; OUT=ROOT/'out'; REPORT=ROOT/'reports/quality/phase2'
def read(n):return json.loads((ROOT/'reports/quality'/f'{n}.json').read_text())
def write(n,v):(REPORT/f'{n}.json').write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
def route(f):
 s='/'+str(f.relative_to(OUT)).replace('\\','/');return '/' if s=='/index.html' else s[:-11] if s.endswith('/index.html') else s[:-5]
def target(url):
 p=unquote(urlparse(url).path).rstrip('/') or '/';return p
class Page(HTMLParser):
 def __init__(self,detail=False):
  super().__init__(convert_charrefs=True);self.links=[];self.meta={};self.canonical=[];self.skip=0;self.article=0;self.articleDepth=0;self.text=[];self.h1=[];self.headings=[];self.mode=None;self.buttons=[];self.button=None;self.detail=detail
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t in ['script','style']:self.skip+=1
  if t=='a' and a.get('href'):self.links.append(a['href'])
  if t=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content','')
  if t=='link' and a.get('rel')=='canonical':self.canonical.append(a.get('href'))
  if t=='article':self.article+=1
  if t in ['h1','h2']:self.mode=t;self.headings.append({'tag':t,'text':''})
  if t=='button':self.button=''
 def handle_endtag(self,t):
  if t in ['script','style']:self.skip=max(0,self.skip-1)
  if t=='article':self.article=max(0,self.article-1)
  if t in ['h1','h2']:self.mode=None
  if t=='button' and self.button is not None:self.buttons.append(self.button.strip());self.button=None
 def handle_data(self,s):
  if self.skip:return
  if self.mode:self.headings[-1]['text']+=s
  if self.button is not None:self.button+=s
  if self.article and self.detail:self.text.append(s)
urls=read('approval-urls');placeholders={p['url'] for p in urls['placeholderArtwork']};blogs={p['url'] for p in urls['unlistedBlogRoutes']};tracked=placeholders|blogs
incoming={u:[] for u in tracked};pages={};noindex=[];routes=[]
for f in sorted(OUT.rglob('*.html')):
 u=route(f);routes.append(u);html=f.read_text();p=Page(u in blogs);p.feed(html)
 if 'noindex' in p.meta.get('robots','').lower():noindex.append(u)
 for href in set(p.links):
  parsed=urlparse(href)
  if parsed.netloc and parsed.netloc not in ['tinyanimalworlds.com','www.tinyanimalworlds.com']:continue
  t=target(href)
  if t in incoming and t!=u:incoming[t].append(u)
 if u in tracked:pages[u]=(p,html)
locs={target(n.text) for n in ET.parse(OUT/'sitemap.xml').iter() if n.tag.endswith('loc')}
recovery={p['url']:p for p in read('phase2/artwork-recovery')['records']}
placeholderRows=[]
for u in sorted(placeholders):
 p,html=pages[u];refs=sorted(set(incoming[u]));r=recovery[u]
 placeholderRows.append({'url':u,'generated':True,'h1':[h['text'] for h in p.headings if h['tag']=='h1'],'artworkUnavailableVisible':any('Artwork Unavailable' in h['text'] for h in p.headings),'robots':p.meta.get('robots'),'indexAllowed':'noindex' not in p.meta.get('robots','').lower(),'canonical':p.canonical,'inSitemap':u in locs,'hasArtDownloadButton':any('download' in b.lower() for b in p.buttons),'adLoaderMarker':'tiny-animal-worlds-adsense' in html,'incomingHtmlPages':refs,'incomingCount':len(refs),'entryTypes':{'blog':[v for v in refs if v.startswith('/blog/')],'category':[v for v in refs if v.startswith('/category/')],'coloringDetailRelatedLinks':[v for v in refs if v.startswith('/coloring/')],'other':[v for v in refs if not v.startswith(('/blog/','/category/','/coloring/'))]},'recoveryStatus':r['status'],'recoveryPlan':r['recoveryPlan'],'proposedNoindexApplied':False,'remainingRisk':'当前仍允许索引；移出 sitemap 不会阻止从内部链接发现。建议仅审批当前29页的临时 noindex,follow。'})
write('placeholder-pages',{'summary':{'pages':len(placeholderRows),'unavailable':sum(r['artworkUnavailableVisible'] for r in placeholderRows),'indexAllowed':sum(r['indexAllowed'] for r in placeholderRows),'inSitemap':sum(r['inSitemap'] for r in placeholderRows),'downloadEnabled':sum(r['hasArtDownloadButton'] for r in placeholderRows),'adMarked':sum(r['adLoaderMarker'] for r in placeholderRows),'withIncomingLinks':sum(r['incomingCount']>0 for r in placeholderRows),'recoverySourceIdentified':sum(r['recoveryStatus']=='RECOVERY_SOURCE_IDENTIFIED_PENDING_APPROVAL' for r in placeholderRows)},'records':placeholderRows})
notes={
'adorable-rabbit-coloring-pages':['garden cottage 的胡萝卜/番茄/豆子、greenhouse 草帽、bedroom 与窗台阅读细节仍需对应原图核对；“最受欢迎”等断言无统计依据。'],
'autumn-fall-coloring-pages':['颜色建议可以是创作建议；不能把线稿自身描述为已有橙叶/金光。bookstore 的漂浮秋叶和收获节设定需原图证据。'],
'cozy-interior-coloring-pages':['已查看部分兔子阅读/冬日小屋线稿；正文 fairy lights、rolling ladders、hot cocoa 等具体道具并未逐项核实。'],
'cozy-shop-coloring-pages':['烘焙/花店/茶室总体主题可成立；正文每一种糕点、蜡烛陈列、玩具与阶梯蛋糕架需逐图核实。'],
'cute-squirrel-hedgehog-coloring-pages':['松鼠花园茶会的 acorn cups、蘑菇小屋内部居住、针织角落及刺猬秋叶书店需原图证据；不把想象场景当作已核实事实。'],
'duck-otter-coloring-pages':['已查看鸭子烘焙与部分水獭小屋图；正文 willow trees、reading lamp、chef hat 等细节仍需对应插画核对。'],
'spring-flower-garden-coloring-pages':['关联 cat-flower-market-bouque 原图中的动物待识别；正文 tulips/daisies、lavender、dancing forest creatures 等细节未被核实。'],
 'tiny-mouse-coloring-pages':['已查看 forest-train-statio 图，未能确认正文所称的到站蒸汽火车和乘客；因此保留 URL，但暂不建议未经插画核对就补入目录。'],
'woodland-animal-coloring-pages':['部分猫头鹰阅读/狐狸咖啡图已查看；正文巨树图书馆、树桩座椅、绳桥树屋与树洞书店需逐图对应确认。']}
visual={v['url']:v for v in read('phase2/visual/index')};blogRows=[]
def exists(href):
 q=urlparse(href)
 if q.scheme or q.netloc or not q.path:return True
 p=target(href)
 if p.startswith('/api/'):return True
 return any(x.is_file() for x in [OUT/p.lstrip('/'),OUT/(p.lstrip('/')+'.html'),OUT/p.lstrip('/')/'index.html'])
for u in sorted(blogs):
 p,html=pages[u];links=sorted(set(p.links));colorLinks=sorted({target(h) for h in links if target(h).startswith('/coloring/')});text=' '.join(' '.join(p.text).split());slug=u.split('/')[-1]
 blogRows.append({'url':u,'title':p.meta.get('og:title'),'canonical':p.canonical,'generated':True,'indexAllowed':'noindex' not in p.meta.get('robots','').lower(),'robots':p.meta.get('robots'),'inBlogCatalog':False,'inSitemap':u in locs,'incomingHtmlPages':sorted(set(incoming[u])),'incomingCount':len(set(incoming[u])),'outgoingLinks':links,'brokenInternalLinks':[h for h in links if not exists(h)],'relatedArtwork':[{'url':v,'visuallyViewed':v in visual,'evidence':visual.get(v)} for v in colorLinks],'headings':p.headings,'articleWordCount':len(text.split()),'articleVisibleText':text,'copiedBearFooterPresent':'Beyond bears' in text,'stale180CountPresent':'180+' in text,'remainingContentRisks':notes[slug],'appliedFix':'已移除错误 bear/180+/15 分类的共用尾段并修正 RelatedArticles currentSlug；保留其余未核实的正文用于审核。','recommendation':'编辑逐幅核对正文与关联插画后再审批加入目录/sitemap；目前不删除、不重定向、不改 noindex。'})
write('unlisted-blogs',{'summary':{'pages':len(blogRows),'generated':len(blogRows),'indexAllowed':sum(r['indexAllowed'] for r in blogRows),'inSitemap':sum(r['inSitemap'] for r in blogRows),'inCatalog':0,'brokenInternalLinks':sum(len(r['brokenInternalLinks']) for r in blogRows),'copiedBearFootersRemaining':sum(r['copiedBearFooterPresent'] for r in blogRows)},'records':blogRows})
routeDelta=read('phase2/route-inventory-delta');expectedHtml=read('export-validation')['summary']['htmlFiles']+len(routeDelta['added'])-len(routeDelta['removed']);previous=set(read('noindex-inventory'));current=set(noindex);coloringRetained=all((OUT/'coloring'/f"{p['slug']}.html").is_file() for p in read('phase2/catalog-snapshot')['coloring']);wordRetained=all((OUT/'word-search'/f"{p['slug']}.html").is_file() for p in read('phase2/catalog-snapshot')['wordSearch']);write('route-and-index-preservation',{'status':'PASS' if current==previous and coloringRetained and wordRetained and len(routes)==expectedHtml and routeDelta['status']=='PASS' else 'FAIL','exportedHtml':len(routes),'expectedHtml':expectedHtml,'newRoutes':routeDelta['added'],'removedRoutes':routeDelta['removed'],'noindexBefore':len(previous),'noindexAfter':len(current),'newNoindex':sorted(current-previous),'removedNoindex':sorted(previous-current),'allColoringUrlsRetained':coloringRetained,'allWordSearchUrlsRetained':wordRetained,'detailCounts':{'coloring':len(list((OUT/'coloring').glob('*.html'))),'wordSearch':len(list((OUT/'word-search').glob('*.html')))},'notes':'与第一阶段真实 noindex 集合逐 URL 对比。全部2026涂色和2099谜题 URL 按本轮开始快照检查，身份另由 content 验证；从 sitemap 移除不等于 noindex。'})
assert len(placeholderRows)==29 and all(r['artworkUnavailableVisible'] and not r['inSitemap'] and not r['hasArtDownloadButton'] and not r['adLoaderMarker'] for r in placeholderRows)
assert not current-previous and not previous-current
assert len(routes)==expectedHtml and routeDelta['status']=='PASS' and coloringRetained and wordRetained
assert all(not r['brokenInternalLinks'] for r in blogRows)
print(json.dumps({'placeholder':read('phase2/placeholder-pages')['summary'],'blog':read('phase2/unlisted-blogs')['summary'],'index':read('phase2/route-and-index-preservation')},ensure_ascii=False,indent=2))
