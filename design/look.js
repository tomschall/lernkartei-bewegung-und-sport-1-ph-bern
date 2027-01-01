/* Farbwelt, Hell/Dunkel und Hintergrund. Läuft im <head>, damit nichts in der falschen Farbe aufblitzt. */
(()=>{
const NAME='Bärbel';
const KEY='lernmaterial-look',root=document.documentElement,sys=matchMedia('(prefers-color-scheme: dark)');
const LOOKS={neon:'Neon',sonne:'Sonne',himmel:'Himmel',lagune:'Lagune',wiese:'Wiese',beere:'Beere',flieder:'Flieder'};
let L={color:'neon',mode:'auto',ground:'vivid',own:null};
function read(){try{const x=JSON.parse(localStorage.getItem(KEY))||{};
  if(/^#[0-9a-f]{6}$/i.test(x.own))L.own=x.own;
  if(Object.hasOwn(LOOKS,x.color)||x.color==='eigen'&&L.own)L.color=x.color;
  if(['auto','light','dark'].includes(x.mode))L.mode=x.mode;
  if(['vivid','calm'].includes(x.ground))L.ground=x.ground}catch(e){}}
/* Farbton und Sättigung einer Farbe in OKLCH */
function toneOf(hex){
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  const A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;
  return [(Math.atan2(B,A)*180/Math.PI+360)%360,Math.min(.15,Math.hypot(A,B))];
}
function show(){
  root.dataset.look=L.color;root.dataset.ground=L.ground;
  root.dataset.mode=L.mode==='auto'?(sys.matches?'dark':'light'):L.mode;
  if(L.own){const [h,c]=toneOf(L.own);root.style.setProperty('--own-h',h.toFixed(1));root.style.setProperty('--own-c',c.toFixed(3))}
  const panel=document.querySelector('.looks');if(!panel)return;
  panel.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',L[b.dataset.set]===b.dataset.value));
  const own=panel.querySelector('.own');if(L.own){own.dataset.look='eigen';own.querySelector('input').value=L.own}
  /* Browserleiste auf dem iPhone in der Farbe der Leiste */
  const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.fillStyle=getComputedStyle(document.querySelector('.toolbar')).getPropertyValue('--card');c.fillRect(0,0,1,1);
  let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.append(m)}
  m.content='rgb('+[...c.getImageData(0,0,1,1).data].slice(0,3)+')';
}
const set=x=>{Object.assign(L,x);try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}show()};

/* Pixel-Bot: ein Buchstabe pro Farbe, Punkt ist leer */
const COLORS={b:'var(--bot)',B:'var(--bot-deep)',k:'#1f2a47',i:'#8ff5e6',a:'#f2603c'};
const pixels=(rows,x,y,cls)=>`<g class="${cls||''}">`+rows.flatMap((r,l)=>[...r.matchAll(/([^.])\1*/g)].map(m=>`<rect x="${x+m.index}" y="${y+l}" width="${m[0].length}" height="1" fill="${COLORS[m[1]]}"/>`)).join('')+'</g>';
window.botSvg=()=>`<svg class="bot-svg" viewBox="0 -1 11 13" shape-rendering="crispEdges" aria-hidden="true"><g class="bot">`+pixels(['a','B'],4,0,'antenna')+pixels(['.bbbbbbb.','.bkkkkkb.','.bkkkkkb.','.bkkkkkb.','.bkkkkkb.','.bbbbbbb.','..BbbbB..','.bBbabB..','..BbbbB..','...B.B...'],0,2)+pixels(['i.i','i.i'],3,3,'eyes')+pixels(['.i.'],3,6)+pixels(['..b','.b.','b..'],7,7,'arm')+'</g></svg>';
window.greeting=()=>{const h=new Date().getHours();return h<5?`Noch wach, ${NAME}?`:(h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend')+`, ${NAME}!`};

read();show();
sys.addEventListener('change',show);
addEventListener('storage',e=>{if(e.key===KEY){read();show()}});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card--alive');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')},{passive:true});
document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.querySelector('.toolbar');
  document.querySelectorAll('[data-bot]').forEach(e=>{e.outerHTML=botSvg()});
  const seg=(key,o)=>`<div class="segments">${Object.entries(o).map(([v,n])=>`<button type="button" data-set="${key}" data-value="${v}">${n}</button>`).join('')}</div>`;
  bar.insertAdjacentHTML('beforeend',`<button type="button" class="dot" aria-label="Farben wählen" aria-expanded="false"><i></i></button><div class="looks" hidden><b>Deine Farbwelt</b><div class="swatches">${Object.entries(LOOKS).map(([v,n])=>`<button type="button" data-set="color" data-value="${v}"><i data-look="${v}"></i>${n}</button>`).join('')}<label class="own" data-set="color" data-value="eigen"><i></i>Eigene<input type="color" value="#e8762b" aria-label="Eigene Farbe"></label></div><b>Helligkeit</b>${seg('mode',{light:'Hell',dark:'Dunkel',auto:'Automatisch'})}<b>Hintergrund</b>${seg('ground',{vivid:'Kräftig',calm:'Ruhig'})}</div>`);
  const dot=bar.querySelector('.dot'),panel=bar.querySelector('.looks');
  const open=o=>{panel.hidden=!o;dot.setAttribute('aria-expanded',o)};
  dot.onclick=()=>open(panel.hidden);
  panel.addEventListener('click',e=>{const b=e.target.closest('button[data-set]');if(b)set({[b.dataset.set]:b.dataset.value})});
  const own=panel.querySelector('input');own.addEventListener('input',()=>set({color:'eigen',own:own.value}));own.addEventListener('click',()=>{if(L.own)set({color:'eigen'})});
  document.addEventListener('click',e=>{if(!bar.contains(e.target))open(false)});
  /* Tasten in der Leiste sollen keine Karten umdrehen */
  bar.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'&&!panel.hidden){open(false);dot.focus()}});
  show();
});
})();
