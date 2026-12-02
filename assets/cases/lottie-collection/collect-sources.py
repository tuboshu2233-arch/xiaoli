import re,json,subprocess,pathlib,concurrent.futures,urllib.parse,zipfile,io,hashlib,html
root=pathlib.Path(__file__).resolve().parent
items=[('ring','simple-loading-animation-Cg6Uhb5cw7'),('dots','simple-dots-loading-8sCChrlOrf'),('success','checkmark-success-fjBcuUTVNf'),('error','error-SuA0BGZV7m'),('empty','empty-state-kNTuoMjnXW'),('badge','badge-GzCvOz6w9y'),('bell','notification-bell-AFRATDqmHe'),('toggle','toggle-button-ia5VYsDEOP')]
def fetch(u):return subprocess.check_output(['curl','-L','--fail','-s',u])
def run(item):
 key,slug=item;u='https://lottiefiles.com/free-animation/'+slug;s=fetch(u).decode();assert 'Free to use under the Lottie Simple License' in s
 graph=json.loads(re.search('<script type="application/ld\\+json">(.*?)</script>',s).group(1))['@graph'];page=next(x for x in graph if x.get('@type')=='WebPage');entity=page['mainEntity'];author=entity['creator']['name']
 urls=[]
 for href in re.findall(r'href="([^"]+)"',s):
  if 'lottieUrl=' in href:urls.extend(urllib.parse.parse_qs(urllib.parse.urlparse(html.unescape(href)).query).get('lottieUrl',[]))
 if not urls:
  urls=re.findall(r'https://assets-v2\.lottiefiles\.com/a/[A-Za-z0-9/-]+/[A-Za-z0-9]+\.lottie',s)
 assert urls,(key,'no source')
 src=urls[0];raw=fetch(src);z=zipfile.ZipFile(io.BytesIO(raw));names=z.namelist();jname=next(n for n in names if n.endswith('.json') and n not in ['manifest.json'] and (n.startswith('animations/') or n.startswith('a/')));jraw=z.read(jname);anim=json.loads(jraw);assert len(anim.get('layers',[]))
 (root/'sources'/f'{key}.lottie').write_bytes(raw);(root/'sources'/f'{key}.json').write_bytes(jraw)
 record={'id':key,'title':entity['name'],'author':author,'sourceUrl':u,'assetUrl':src,'license':'Lottie Simple License (FL 9.13.21)','licenseUrl':'https://lottiefiles.com/page/license','verifiedOn':'2026-12-02','freeEvidence':'Free to use under the Lottie Simple License','sha256DotLottie':hashlib.sha256(raw).hexdigest(),'sha256OriginalJSON':hashlib.sha256(jraw).hexdigest(),'size':len(jraw),'composition':{k:anim[k] for k in ['v','fr','ip','op','w','h']},'archiveFiles':names}
 (root/'sources'/f'{key}-metadata.json').write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n')
 return record
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
 records=list(pool.map(run,items))
(root/'source-manifest.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(records,ensure_ascii=False,indent=2))
