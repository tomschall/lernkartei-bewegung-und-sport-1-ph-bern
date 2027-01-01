/* Farbwelt, Hell/Dunkel und Hintergrund. Läuft im <head>, damit nichts in der falschen Farbe aufblitzt. */
(()=>{
const NAME='Bärbel';
const KEY='lernmaterial-look',root=document.documentElement,sys=matchMedia('(prefers-color-scheme: dark)');
const LOOKS={lagune:'Lagune',neon:'Neon',sonne:'Sonne',himmel:'Himmel',wiese:'Wiese',beere:'Beere',flieder:'Flieder'};
let L={color:'lagune',mode:'light',ground:'vivid',own:null};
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

/* Paul, der Langhaardackelbot: ein Buchstabe pro Farbe, Punkt ist leer */
const COLORS={d:'var(--fur)',D:'var(--fur-deep)',l:'var(--fur-light)',t:'#c98a4e',T:'#a86d39',e:'#fff',k:'#120c0b',n:'#120c0b',c:'var(--collar)',C:'#ffd35c',a:'#f2603c',B:'#8fa3ad'};
const pixels=(rows,x,y,cls)=>`<g class="${cls||''}">`+rows.flatMap((r,l)=>[...r.matchAll(/([^.])\1*/g)].map(m=>`<rect x="${x+m.index}" y="${y+l}" width="${m[0].length}" height="1" fill="${COLORS[m[1]]}"/>`)).join('')+'</g>';
const TAIL=['ll.....','ldd....','Dddd...','.Dddd..','..DDddd','....Ddd'];
const HEAD=['....llldd....','...lddddtd...','..DDddddddd..','.DDDDddddddtn','.DDdDDdtttttt','.DdDDDttTTTT.','.DDDdDcctt...'];
/* Die erste Zeile ist der Hals hinter dem Kopf, damit beim Nicken keine Lücke entsteht */
const BODY=['..............DDDdDcctt...','....lllddllddddDDDcCcd....','...lddddddddddddDDdddd....','...dddlddddldddddDdtdd....','...ddddddddddddddddttd....','...DdDddDdddDddDdddtt.....','...DDdDDdDdDDdDDDd.dd.....','....DDdD.D...DDDDd.dd.....','....ttt......tttt..ttt....'];
/* head: nur der Kopf, für die schmale Leiste */
window.paulSvg=head=>`<svg class="paul-svg" viewBox="${head?'13 -1 13 12':'0 -1 26 18'}" shape-rendering="crispEdges" ${head?'aria-hidden="true"':'role="img" aria-label="Paul, der Langhaardackelbot"'}>`+(head?'':pixels(TAIL,0,4,'tail'))+pixels(BODY,0,8)+'<g class="nod">'+pixels(['a','B'],19,0,'antenna')+pixels(HEAD,13,2)+pixels(['ek'],19,4,'eyes')+'</g></svg>';
window.greeting=()=>{const h=new Date().getHours();return h<5?`Noch wach, ${NAME}?`:(h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend')+`, ${NAME}!`};

read();show();
sys.addEventListener('change',show);
addEventListener('storage',e=>{if(e.key===KEY){read();show()}});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card--alive');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')},{passive:true});
document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.querySelector('.toolbar');
  document.querySelectorAll('[data-paul]').forEach(e=>{e.outerHTML=paulSvg(e.dataset.paul==='head')});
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
