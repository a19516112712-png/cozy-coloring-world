"""Create a review-only derivative from the verified local original; never upload."""
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from PIL import Image
from io import BytesIO
import hashlib,json,re,math,numpy as np
import pypdfium2 as pdfium
ROOT=Path(__file__).resolve().parents[3]
SOURCE=ROOT.parent/'cozy-coloring-world-local-downloads/tiny-animal-worlds-100-free-coloring-pages.pdf'
OUT=ROOT/'output/pdf/taw-phase2-candidate'; OUT.mkdir(parents=True,exist_ok=True)
DEST=OUT/'tiny-animal-worlds-100-illustrations-candidate-q90.pdf'
REPORT=ROOT/'reports/quality/phase2/pdf-candidate-qa.json'
EXPECTED='82bdee58b3598d0637ccb4ef7f89fbab08d0986fa45e3c01b5d044a4fc9da6cc'
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
if not SOURCE.exists():raise SystemExit('FAIL: original PDF is missing')
if sha(SOURCE)!=EXPECTED:raise SystemExit('FAIL: local PDF does not match previously verified original')
if DEST.exists():raise SystemExit('FAIL: candidate exists; do not overwrite an existing artifact')
r=PdfReader(SOURCE,strict=True);src_render=pdfium.PdfDocument(str(SOURCE))
if len(r.pages)!=200:raise SystemExit('FAIL: unexpected original page count')
# Reconfirm all 100 removed pages are actually blank before selecting odd pages.
blank=[];nonblank=[]
for n in range(200):
 page=src_render[n];bitmap=page.render(scale=.2);im=bitmap.to_pil().convert('L')
 (blank if min(im.getdata())>250 else nonblank).append(n+1);bitmap.close();page.close()
if blank!=list(range(2,201,2)) or nonblank!=list(range(1,200,2)):raise SystemExit('FAIL: page content does not match the verified odd/even pattern')
w=PdfWriter()
for n in range(0,200,2):w.add_page(r.pages[n])
# Original pages share a resource dictionary containing the 100 genuine JPEGs.
# Replace unique image XObjects in place, retaining page streams and placement.
seen=set();image_results=[]
for page in w.pages:
 for name,ref in page['/Resources']['/XObject'].items():
  key=(ref.idnum,ref.generation)
  if key in seen:continue
  seen.add(key);obj=ref.get_object()
  if obj.get('/Subtype')!='/Image':raise SystemExit('FAIL: unexpected non-image XObject; manual handling required')
  image=page.images[name];original=image.image.copy().convert('RGB');size=original.size
  before=np.asarray(original,dtype=np.float32)
  image.replace(original,quality=90,subsampling=0,optimize=True)
  decoded=image.image.convert('RGB');after=np.asarray(decoded,dtype=np.float32)
  mse=float(((before-after)**2).mean());psnr=99.0 if mse==0 else 10*math.log10(255**2/mse)
  image_results.append(dict(resource=name,dimensions=list(size),candidateDimensions=list(decoded.size),psnrDb=psnr,sourceMode='RGB',candidateMode=decoded.mode,sourceDataBytes=len(r.pages[0].images[name].data),candidateDataBytes=len(image.data)))
  if decoded.size!=size or psnr<40:raise SystemExit('FAIL: resolution changed or image PSNR below 40 dB')
  if len(image_results)%20==0:print('Optimized real images:',len(image_results),flush=True)
if len(image_results)!=100:raise SystemExit('FAIL: expected exactly 100 unique original images')
w.add_metadata({'/Title':'Tiny Animal Worlds - 100 Illustrations - Review Candidate','/Subject':'Local approval candidate; 100 blank pages removed; original image resolution retained','/Creator':'Tiny Animal Worlds software-assisted PDF quality review'})
for p in w.pages:p.compress_content_streams()
w.compress_identical_objects(remove_identicals=True,remove_orphans=True)
with DEST.open('xb') as f:w.write(f)
cr=PdfReader(DEST,strict=True);candidate=pdfium.PdfDocument(str(DEST));page_results=[];errors=[]
if len(cr.pages)!=100:errors.append('Candidate does not contain exactly 100 pages')
for n in range(100):
 sp=src_render[2*n];cp=candidate[n];sb=sp.render(scale=150/72);cb=cp.render(scale=150/72);si=sb.to_pil().convert('RGB');ci=cb.to_pil().convert('RGB');a=np.asarray(si,dtype=np.float32);b=np.asarray(ci,dtype=np.float32)
 mse=float(((a-b)**2).mean());psnr=99.0 if mse==0 else 10*math.log10(255**2/mse)
 gray=np.asarray(ci.convert('L'));ink=gray<200;ys,xs=np.where(ink);bbox=[int(xs.min()),int(ys.min()),int(xs.max()+1),int(ys.max()+1)] if len(xs) else None
 oldbox=[float(x) for x in r.pages[2*n].mediabox];newbox=[float(x) for x in cr.pages[n].mediabox]
 row=dict(candidatePage=n+1,sourcePage=2*n+1,sourceMediaBox=oldbox,candidateMediaBox=newbox,renderDpi=150,renderPixels=list(ci.size),renderPsnrDb=psnr,inkPixels=int(ink.sum()),inkBoundingBox=bbox)
 if oldbox!=newbox or psnr<40 or bbox is None:errors.append('Page geometry/content/clarity failed: '+str(n+1))
 if n in [0,24,49,74,99]:
  ci.save(OUT/f'candidate-page-{n+1}.png');si.save(OUT/f'original-page-{2*n+1}.png')
  # Equal 100% crops for inspecting fine outlines without enlarging invented pixels.
  crop=(max(0,ci.width//2-220),max(0,ci.height//2-220),ci.width//2+220,ci.height//2+220)
  pair=Image.new('RGB',(880,440),'white');pair.paste(si.crop(crop),(0,0));pair.paste(ci.crop(crop),(440,0));pair.save(OUT/f'line-detail-page-{n+1}.png')
 page_results.append(row);sb.close();cb.close();sp.close();cp.close()
 if (n+1)%20==0:print('Compared source/candidate rendered pages:',n+1,flush=True)
source_hash=sha(SOURCE);candidate_hash=sha(DEST)
if source_hash!=EXPECTED:errors.append('Original file was modified')
if DEST.stat().st_size>=SOURCE.stat().st_size:errors.append('Candidate is not smaller than original')
report=dict(status='FAIL' if errors else 'PASS',source=str(SOURCE),candidate=str(DEST),sourceSha256=source_hash,candidateSha256=candidate_hash,sourceBytes=SOURCE.stat().st_size,candidateBytes=DEST.stat().st_size,reductionPercent=round((1-DEST.stat().st_size/SOURCE.stat().st_size)*100,2),sourcePages=200,candidatePages=len(cr.pages),removedBlankPages=blank,retainedSourcePages=nonblank,imageCount=100,imageOptimization='JPEG quality=90, RGB, 4:4:4, optimize=True; no resampling; original image placement and page content streams retained',imageResults=image_results,pageResults=page_results,errors=errors,printing={'digitalGeometry':'PASS' if not errors else 'FAIL','paper':'US Letter, 612 x 792 pt; original MediaBox preserved','sourceRasterDpi':300,'suggestedPrintSetting':'Fit to printable area; simplex. A4 requires fit-to-page.','physicalPrinterTest':'NOT RUN','approval':'Pending; candidate is not linked from the website, uploaded, or used to replace the remote PDF'})
REPORT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print({k:report[k] for k in ['status','candidatePages','candidateBytes','reductionPercent','candidateSha256','errors']},flush=True)
if errors:raise SystemExit(1)
