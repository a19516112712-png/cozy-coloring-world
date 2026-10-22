from pathlib import Path
from urllib.request import Request,urlopen,build_opener,HTTPRedirectHandler
from urllib.error import HTTPError
import json,re,html,hashlib
ROOT=Path(__file__).resolve().parents[3];REPORT=ROOT/'reports/quality/phase2'
a=json.loads((ROOT/'reports/quality/approval-urls.json').read_text())
class NoRedirect(HTTPRedirectHandler):
 def redirect_request(self,*args,**kwargs):return None
opener=build_opener(NoRedirect)
cases=[(p['url'],'GET',200,'placeholder') for p in a['placeholderArtwork']]+[(p['url'],'GET',200,'blog') for p in a['unlistedBlogRoutes']]+[('/robots.txt','GET',200,'text'),('/sitemap.xml','GET',200,'xml'),('/stage2-no-such-page','GET',404,'404'),('/faq/faq-bunnies-coloring','GET',404,'function404'),('/faq/faq-foxes-coloring','GET',404,'function404'),('/privacy','GET',308,'redirect'),('/api/download/free-coloring-pack','POST',405,'methodGuard')]
rows=[]
for url,method,expected,kind in cases:
 try:r=opener.open(Request('http://localhost:8789'+url,method=method),timeout=30)
 except HTTPError as e:r=e
 body=r.read();text=body.decode('utf8',errors='replace');errors=[]
 if r.status!=expected:errors.append(f'status {r.status} != {expected}')
 if kind=='placeholder':
  if 'Artwork Unavailable' not in text:errors.append('missing artwork unavailable')
  if 'tiny-animal-worlds-adsense' in text:errors.append('unexpected ad marker')
  if 'noindex' in re.search(r'<meta name="robots" content="([^"]*)',text).group(1):errors.append('unexpected new noindex')
 if kind=='blog' and 'Beyond bears' in text:errors.append('copied bear footer remains')
 rows.append({'url':url,'method':method,'expectedStatus':expected,'actualStatus':r.status,'location':r.headers.get('Location'),'bytes':len(body),'sha256':hashlib.sha256(body).hexdigest(),'kind':kind,'status':'FAIL' if errors else 'PASS','errors':errors})
report={'scope':'本地 Wrangler Pages/workerd，fresh out，端口8789；没有执行远程部署或请求远程PDF。','summary':{'checks':len(rows),'pass':sum(r['status']=='PASS' for r in rows),'fail':sum(r['status']=='FAIL' for r in rows)},'records':rows,'remotePreview':'NOT RUN','remotePdfGetRange':'NOT RUN (本轮不请求/替换远程PDF；原阶段报告单独保留)'}
(REPORT/'local-http.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report['summary']));raise SystemExit(report['summary']['fail']!=0)
