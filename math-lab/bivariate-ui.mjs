import {verifyBivariate,UnsupportedBivariate} from './experimental/bivariate.mjs';
const keys=['back','language','title','scope','privacy','equation','confirm','run','export','replay','unsupported','internal'];
const copies={
  "en": [
    "Math Lab",
    "Language",
    "Bivariate algebra beta",
    "Integer polynomial identities in x and y only. Explicit multiplication (*), ASCII powers 0–8, syntactic bidegree at most (8,8). No division, LaTeX, or general proof checking.",
    "Input stays on this device. Export contains the full equation; review before sharing. Not Lean verification.",
    "Equation",
    "I confirm the input and the restricted algebra scope.",
    "Check identity",
    "Download replay JSON",
    "The report preserves the legacy experimental schema, including website_integrated:false. This field refers to the original engine contract, not page availability. Independent Python replay is offline and separate.",
    "Unsupported input or resource limit. No mathematical verdict.",
    "Internal error. No mathematical verdict."
  ],
  "es": [
    "Math Lab",
    "Idioma",
    "Álgebra bivariada beta",
    "Solo identidades polinómicas enteras en x e y. Multiplicación explícita (*), potencias ASCII de 0 a 8 y bidegrado sintáctico máximo (8,8). Sin división, LaTeX ni comprobación general de pruebas.",
    "La entrada permanece en este dispositivo. La exportación contiene la ecuación completa; revísela antes de compartir. No es verificación Lean.",
    "Ecuación",
    "Confirmo la entrada y el alcance algebraico restringido.",
    "Comprobar identidad",
    "Descargar JSON de repetición",
    "El informe conserva el esquema experimental anterior, incluido website_integrated:false. Este campo se refiere al contrato original del motor, no a la disponibilidad de la página. La repetición independiente en Python es local y separada.",
    "Entrada no admitida o límite de recursos. Sin veredicto matemático.",
    "Error interno. Sin veredicto matemático."
  ],
  "pt-BR": [
    "Math Lab",
    "Idioma",
    "Álgebra bivariada beta",
    "Somente identidades polinomiais inteiras em x e y. Multiplicação explícita (*), potências ASCII de 0 a 8 e bigrau sintático máximo (8,8). Sem divisão, LaTeX ou verificação geral de provas.",
    "A entrada permanece neste dispositivo. A exportação contém a equação completa; revise antes de compartilhar. Não é verificação Lean.",
    "Equação",
    "Confirmo a entrada e o escopo algébrico restrito.",
    "Verificar identidade",
    "Baixar JSON para reprodução",
    "O relatório preserva o esquema experimental anterior, incluindo website_integrated:false. Esse campo se refere ao contrato original do motor, não à disponibilidade da página. A reprodução independente em Python é local e separada.",
    "Entrada não suportada ou limite de recursos. Sem veredito matemático.",
    "Erro interno. Sem veredito matemático."
  ],
  "zh-Hans": [
    "数学实验室",
    "语言",
    "二元代数测试版",
    "仅支持 x 和 y 的整数系数多项式恒等式。显式乘法 (*)、ASCII 指数 0–8，语法双次数不超过 (8,8)。不支持除法、LaTeX 或一般证明检查。",
    "输入保留在本设备。导出包含完整方程，分享前请检查。这不是 Lean 验证。",
    "方程",
    "我确认输入及受限的代数范围。",
    "检查恒等式",
    "下载重放 JSON",
    "报告保留原实验格式，包括 website_integrated:false。此字段指原引擎契约，而非网页是否可用。独立 Python 重放是单独的离线操作。",
    "不支持的输入或资源限制。无数学判定。",
    "内部错误。无数学判定。"
  ],
  "fr": [
    "Math Lab",
    "Langue",
    "Algèbre bivariée bêta",
    "Identités polynomiales à coefficients entiers en x et y uniquement. Multiplication explicite (*), puissances ASCII de 0 à 8, bidegré syntaxique maximal (8,8). Sans division, LaTeX ni vérification générale de preuves.",
    "La saisie reste sur cet appareil. Le fichier exporté contient l’équation complète ; vérifiez-le avant partage. Ce n’est pas une vérification Lean.",
    "Équation",
    "Je confirme la saisie et la portée algébrique restreinte.",
    "Vérifier l’identité",
    "Télécharger le JSON de rejeu",
    "Le rapport conserve l’ancien schéma expérimental, dont website_integrated:false. Ce champ concerne le contrat initial du moteur, pas la disponibilité de la page. Le rejeu Python indépendant est distinct et hors ligne.",
    "Entrée non prise en charge ou limite de ressources. Aucun verdict mathématique.",
    "Erreur interne. Aucun verdict mathématique."
  ],
  "de": [
    "Math Lab",
    "Sprache",
    "Bivariate Algebra (Beta)",
    "Nur ganzzahlige Polynomidentitäten in x und y. Explizite Multiplikation (*), ASCII-Potenzen 0–8, syntaktischer Bigrad höchstens (8,8). Keine Division, kein LaTeX und keine allgemeine Beweisprüfung.",
    "Die Eingabe bleibt auf diesem Gerät. Der Export enthält die vollständige Gleichung; vor dem Teilen prüfen. Keine Lean-Verifikation.",
    "Gleichung",
    "Ich bestätige die Eingabe und den eingeschränkten algebraischen Umfang.",
    "Identität prüfen",
    "JSON zur Wiederholung herunterladen",
    "Der Bericht behält das bisherige experimentelle Schema einschließlich website_integrated:false bei. Das Feld bezeichnet den ursprünglichen Motorvertrag, nicht die Verfügbarkeit der Seite. Die unabhängige Python-Wiederholung erfolgt separat offline.",
    "Nicht unterstützte Eingabe oder Ressourcenlimit. Kein mathematisches Urteil.",
    "Interner Fehler. Kein mathematisches Urteil."
  ]
};
const $=id=>document.getElementById(id);
let report=null,reason=null;
function render(){
 const lang=$('language').value;
 const c=Object.fromEntries(keys.map((k,i)=>[k,(copies[lang]||copies.en)[i]]));
 document.documentElement.lang=lang;
 document.title=c.title+' | Math Verification Lab';
 for(const el of document.querySelectorAll('[data-copy]'))el.textContent=c[el.dataset.copy];
 $('detail').textContent=reason?c[reason]:'';
}
function clear(){
 report=null;reason=null;$('report').hidden=true;$('report').textContent='';
 $('status').textContent='NOT_RUN';$('export').disabled=true;render();
}
$('equation').addEventListener('input',()=>{$('confirm').checked=false;$('run').disabled=true;clear();});
$('confirm').addEventListener('change',()=>{$('run').disabled=!$('confirm').checked;clear();});
$('language').addEventListener('change',render);
$('run').addEventListener('click',()=>{
 clear();if(!$('confirm').checked)return;
 try{
  report=verifyBivariate($('equation').value);
  $('status').textContent=report.status;
  $('report').textContent=JSON.stringify(report,null,2);
  $('report').hidden=false;$('export').disabled=false;
 }catch(e){
  reason=e instanceof UnsupportedBivariate?'unsupported':'internal';
  $('status').textContent=reason==='unsupported'?'UNSUPPORTED':'NOT_VERIFIED';
  render();
 }
});
$('export').addEventListener('click',()=>{
 if(!report||!$('confirm').checked||report.equation!==$('equation').value)return;
 const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='report.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0);
});
const requested=new URL(location.href).searchParams.get('lang');
if(Object.hasOwn(copies,requested))$('language').value=requested;
render();
