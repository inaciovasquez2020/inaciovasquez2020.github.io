#!/usr/bin/env python3
"""Offline browser integration and actual exported-report replay."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import html,json,re,shutil,subprocess,tempfile,threading,sys
from urllib.parse import urlsplit,parse_qs

ROOT=Path(__file__).resolve().parents[1]
CHROME=next((p for n in ('google-chrome','google-chrome-stable','chromium','chromium-browser') if (p:=shutil.which(n))),None)
if not CHROME:raise SystemExit('BIVARIATE_BROWSER := INCOMPLETE_NO_CHROME')
SCRIPT=r"""
window.addEventListener('load',async()=>{
 const out=document.createElement('pre');out.id='ci-bivariate';document.body.append(out);
 const $=id=>document.getElementById(id);
 const check=(ok,msg)=>{if(!ok)throw Error(msg);};
 const run=eq=>{
  $('equation').value=eq;$('equation').dispatchEvent(new Event('input'));
  check($('run').disabled&&$('export').disabled&&!$('confirm').checked,'stale evidence or consent');
  $('confirm').click();$('run').click();
 };
 const capture=async()=>{
  let blob;const old=URL.createObjectURL,click=HTMLAnchorElement.prototype.click,revoke=URL.revokeObjectURL;
  try{URL.createObjectURL=b=>{blob=b;return 'blob:ci';};URL.revokeObjectURL=()=>{};HTMLAnchorElement.prototype.click=function(){};$('export').click();}
  finally{URL.createObjectURL=old;URL.revokeObjectURL=revoke;HTMLAnchorElement.prototype.click=click;}
  check(blob,'export missing');return blob.text();
 };
 try{
  check($('run').disabled&&$('export').disabled,'initial gate');
  run('(x+y)^2=x^2+2*x*y+y^2');check($('status').textContent==='EXACT_CERTIFICATE_PASS','identity');
  const proof=await capture(),title=document.querySelector('h1').textContent;
  for(const lang of ['es','pt-BR','zh-Hans','fr','de','en']){
   $('language').value=lang;$('language').dispatchEvent(new Event('change'));
   check(document.documentElement.lang===lang,'locale');
   check(lang==='en'||document.querySelector('h1').textContent!==title,'untranslated title');
   check(await capture()===proof,'locale changed report');
  }
  run('(x+y)^2=x^2+y^2');check($('status').textContent==='REFUTED','refutation');
  const falseReport=await capture();check(JSON.parse(falseReport).counterexample.x===1,'witness');
  run('x^9=x^9');check($('status').textContent==='UNSUPPORTED'&&$('export').disabled&&$('report').hidden,'unsupported export');
  check(document.documentElement.scrollWidth<=innerWidth+1,'mobile overflow');
  out.textContent=JSON.stringify({status:'PASS',reports:[JSON.parse(proof),JSON.parse(falseReport)]});
 }catch(e){out.textContent=JSON.stringify({status:'FAIL',error:String(e.stack||e)});}
});
"""
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
 def log_message(self,*a):pass
 def do_GET(self):
  url=urlsplit(self.path)
  if url.path!='/math-lab/bivariate.html' or 'ci' not in parse_qs(url.query):return super().do_GET()
  data=(ROOT/'math-lab/bivariate.html').read_text(encoding='utf-8').replace('</body>','<script>'+SCRIPT+'</script></body>').encode()
  self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)

with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 try:
  with tempfile.TemporaryDirectory(prefix='bivariate-ci-') as tmp:
   url=f'http://127.0.0.1:{server.server_port}/math-lab/bivariate.html?ci=1'
   cmd=[CHROME,'--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--virtual-time-budget=5000','--dump-dom','--window-size=390,844',f'--user-data-dir={tmp}/chrome',url]
   p=subprocess.run(cmd,capture_output=True,text=True,timeout=45,check=True)
   match=re.search(r'<pre id="ci-bivariate">(.*?)</pre>',p.stdout,re.S)
   if not match:raise SystemExit('BIVARIATE_BROWSER := INCOMPLETE_NO_RESULT')
   result=json.loads(html.unescape(match.group(1)))
   if result['status']!='PASS':raise SystemExit(str(result))
   for report in result['reports']:
    path=Path(tmp)/'report.json';path.write_text(json.dumps(report),encoding='utf-8')
    subprocess.run([sys.executable,str(ROOT/'math-lab/experimental/replay_bivariate.py'),str(path)],check=True,timeout=10)
   print('BIVARIATE_BROWSER := PASS (six locales; two exported reports replayed)')
 finally:server.shutdown()
