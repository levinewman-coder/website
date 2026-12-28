/* levirobertnewman.com: Licht, Klappe, Storyboard, Projektseiten */
(async()=>{
const $=i=>document.getElementById(i),A=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Alle Texte, Links und Bilder stehen in inhalt/*.json und werden über app.pagescms.org bearbeitet. */
const teile=['projekte','fotos','festivals','set','seite','grafiken','masse'];
/* Fehlt eine Datei oder ist sie kaputt, bleibt nur dieser Teil leer */
const hol=async(t,n=2)=>{try{const r=await fetch(`inhalt/${t}.json`,{cache:'no-cache'});if(!r.ok)throw 0;return await r.json()||{}}catch{return n>1?hol(t,n-1):{}}},arr=x=>(Array.isArray(x)?x:x?[x]:[]).filter(Boolean);
const I=window.INHALT||Object.fromEntries(await Promise.all(teile.map(async t=>[t,await hol(t)])));
if(window.JOBS)I.set={jobs:window.JOBS};
const pf=s=>(s||'').replace(/^\/+(?!\/)/,''),h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),url=s=>/^(https?:|mailto:|#)/i.test(s||'')?h(s):'#';
const yt=s=>(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(s||'')||[])[1]||'';
const l=(o,k)=>(lang==='en'&&o[k+'_en'])||o[k+'_de']||'';
const szenen=['','Kamera','Regie','Festivals','Weiteres','Kontakt'];
/* ================= SPRACHE: links Deutsch, rechts Englisch ================= */
const EN={'Kontakt':'Contact','Regie':'Directing','Kamera':'Camera','Szene':'Scene','Fotografie':'Photography','Weiteres':'More','Arbeiten am Set':'Work on set','DoP Work':'DoP work','Weitere Fotos':'More photos','Preise und Festivals':'Awards and festivals','Zurück':'Back','Weiter':'Next','Foto groß':'Photo, enlarged','Adresse kopieren':'Copy address','Adresse kopiert':'Address copied','Bitte von Hand markieren':'Please select it by hand','Impressum':'Legal notice','Datenschutz':'Privacy','Schließen':'Close','Nächstes Projekt':'Next project','Fläche':'Panel','Film ansehen':'Watch the film',
'Zur nächsten Szene':'Next scene','Lampe wechseln':'Change the lamp','Lampe wählen':'Choose a lamp','Lichtfarbe wechseln':'Change the light colour','Lichtfarbe wählen':'Choose a light colour','Licht bewegen, auch mit den Pfeiltasten':'Move the light, arrow keys work too','Rot':'Red','Rosa':'Pink','Blau':'Blue','Levi Robert Newman, nach oben':'Levi Robert Newman, back to top','Fotostrecke':'Photo series','Szenen':'Scenes','Dieses Gerät wird nicht mehr mitgezählt.':'This device is no longer counted.','Dieses Gerät wird wieder mitgezählt.':'This device is counted again.'};
let lang='de',sbs=[];try{lang=localStorage.getItem('lang')||((navigator.language||'de').startsWith('de')?'de':'en')}catch{}
const T=s=>lang==='en'?EN[s]??s:s,merk=new WeakMap();
const sprich=(w=document.body)=>{const t=document.createTreeWalker(w,4);let n;while(n=t.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName))continue;const o=merk.get(n)??n.data;if(!o.trim())continue;merk.set(n,o);const k=o.trim();n.data=o.replace(k,()=>T(k))}
  for(const e of w.querySelectorAll('[alt],[aria-label],[title]'))for(const a of['alt','aria-label','title']){const v=e.getAttribute(a);if(!v)continue;const d='_'+a;e[d]??=v;e.setAttribute(a,T(e[d]))}
};
/* ================= SEITE AUS DEN INHALTEN BAUEN ================= */
/* Bildmaße: damit nichts springt und Bilder erst laden, wenn man in ihre Nähe scrollt */
const ma=b=>(I.masse||{})[pf(b)],gr_=b=>{const m=ma(b);return m?` width="${m[0]}" height="${m[1]}" loading="lazy"`:''};
const lor=p=>arr(p.lorbeeren).filter(b=>b.bild).map(b=>`<img src="${h(pf(b.bild))}" alt="${h(b.beschreibung)}">`).join('');
const P={};for(const s of['kamera','regie'])arr(I.projekte[s]).filter(p=>p.titel||p.bild).sort((a,b)=>!!b.in_produktion-!!a.in_produktion).forEach((p,i)=>P[s+i]={...p,art:s==='kamera'?'nacht':''});
const nah=new IntersectionObserver(L=>L.forEach(x=>{if(!x.isIntersecting)return;nah.unobserve(x.target);x.target.nah?.()}),{rootMargin:'1100px 0px'});
const grund=()=>{for(const[s,id]of[['kamera'],['regie'],['festivals','festival'],['weiteres'],['kontakt']]){const e=$(id||s),b=(I.grafiken||{})['grund_'+s];if(!b||e.nah)continue;e.nah=()=>document.documentElement.style.setProperty('--g-'+s,`url("${new URL(pf(b),location.href)}")`);nah.observe(e)}};
const zeige=()=>{
  const G=I.grafiken||{};A('[data-g]').forEach(e=>{const k=e.dataset.g,s=pf(G[k+'_'+lang]||G[k+'_de']||G[k]);if(s&&e.getAttribute('src')!==s)e.src=s});
  grund();
  for(const s of['kamera','regie']){let n=0;$('p-'+s).innerHTML=Object.entries(P).filter(([id])=>id.startsWith(s)).map(([id,p])=>{const m=!!p.bild,d=n++%2;
    return`<div class="reihe${m?'':' nur'}${d?' dreh':''}${p.klein?' klein':''}"${ma(p.storyboard)||ma(p.bild)?` style="--ar:${(([a,b])=>(a/b).toFixed(4))(ma(p.storyboard)||ma(p.bild))}"`:''}>${m?`<button type="button" class="p" data-p="${id}" tabindex="-1" aria-hidden="true"><span class="sb" data-b="${h(pf(p.bild))}" data-s="${h(pf(p.storyboard))}" style="--op:${h(p.ausschnitt||'50% 50%').replace(/[^\d%. ]/g,'')}"><img src="${h(pf(p.bild))}" alt="${h(p.bild_beschreibung)}"${gr_(p.bild)}><span class="bl"></span>${p.lorbeeren_auf_titelbild?`<span class="lb${p.lorbeeren_position==='links'?' links':''}${arr(p.lorbeeren).length===1?' eins':''}">${lor(p)}</span>`:''}<span class="ro"></span></span><i class="tp a"></i><i class="tp b"></i><i class="tp c"></i><i class="tp e"></i></button>`:''}<div class="zt"><button type="button" class="ti" data-p="${id}"><h3 class="d">${h(p.titel)}</h3><span class="m">${h(l(p,'info'))}</span></button><i class="nadel"></i></div></div>`}).join('')}
  raster();
  $('fests').innerHTML=arr(I.festivals.festivals).filter(f=>f.name||arr(f.bilder).length).map(f=>`<div class="fz"><div class="fe"><h3 class="d">${f.link?`<a href="${url(f.link)}" target="_blank" rel="noopener" style="text-decoration:none">${h(f.name)}</a>`:h(f.name)}</h3><p class="m">${h(l(f,'info'))}</p>${f.fotograf&&arr(f.bilder).length?`<p class="fg">${lang==='en'?'Photos':'Fotos'}: ${h(f.fotograf)}</p>`:''}</div>${arr(f.bilder).length?`<div class="strip" tabindex="0" role="group" aria-label="${h(f.name)}">${arr(f.bilder).filter(b=>b.bild).map(b=>`<img src="${h(pf(b.bild))}" alt="${h(b.beschreibung)}"${gr_(b.bild)}>`).join('')}</div>`:''}</div>`).join('');
  $('jobs').innerHTML=arr(I.set.jobs).map((j,i)=>[j,i]).sort((a,b)=>(+b[0].jahr||0)-(+a[0].jahr||0)||a[1]-b[1]).map(([j])=>`<li><span>${h(j.jahr)}</span><span>${h(j.titel)}</span><span>${h(j[lang]||j.de)}</span></li>`).join('');
  const S=I.seite;$('unter').textContent=l(S,'untertitel');$('ln').textContent=l(S,'lampe_notiz');$('ln').parentNode.hidden=!l(S,'lampe_notiz');$('mail').textContent=S.email||'hallo@levirobertnewman.com';$('mail').href='mailto:'+$('mail').textContent;$('links').innerHTML=arr(S.links).map(x=>`<a href="${url(x.url)}" target="_blank" rel="noopener">${h(x.text)}</a>`).join('');$('fuss').textContent=S.fusszeile||'';$('impr').textContent=S.impressum||'';$('dats').textContent=S.datenschutz||'';
  sbs=A('.sb');sbs.forEach(e=>{if(!ma(e.dataset.s||e.dataset.b))return cover(e);e.nah=()=>cover(e);nah.observe(e)});A('.strip').forEach(ziehen)};
/* Fotos: am Handy 1, 2, 1, 2 pro Reihe, am Computer 3, 2, 3, 2. Die Höhe ergibt sich aus den Fotos. */
const breit=matchMedia('(min-width:701px)'),weg=new Set(),fl=()=>arr(I.fotos.fotos).filter(f=>f.bild&&!weg.has(f.bild)).sort((a,b)=>!!a.klein-!!b.klein),masse={};for(const f of fl()){const m=ma(f.bild);if(m)masse[f.bild]=(m[0]/m[1]).toFixed(4)}
/* Seitenverhältnis ohne den Namensstreifen, der in manchen Fotodateien unten angehängt ist */
const verh=(im,b)=>{const n=im.naturalWidth/im.naturalHeight||1,m=ma(b);return(m&&m[2]&&Math.abs(n-m[0]/(m[1]+m[2]))<.01?m[0]/m[1]:n).toFixed(4)},passt=(im,b)=>{const s=()=>{masse[b]=verh(im,b);im.parentNode?.style.setProperty('--a',masse[b])};im.complete&&im.naturalWidth?s():im.addEventListener('load',s)};
const raster=()=>{const F=fl().filter(f=>!f.klein),R=[],m=breit.matches?[3,2]:[1,2];for(let i=0,k=0;i<F.length;k++){let n=m[k%2];if(F.length-i-n===1&&n===2&&breit.matches)n=3;R.push(F.slice(i,i+n).map((f,j)=>[f,i+j]));i+=n}
  $('fotos').innerHTML=R.map(r=>`<div class="fr">${r.map(([f,i])=>`<button type="button" class="wz" data-f="${i}" style="--a:${masse[f.bild]||1}"><img src="${h(pf(f.bild))}" alt="${h(f.beschreibung)}"${gr_(f.bild)}></button>`).join('')}</div>`).join('');
  A('#fotos img').forEach((im,i)=>{passt(im,F[i].bild);im.addEventListener('error',()=>{weg.add(F[i].bild);raster()})});
  /* Weitere Fotos: kleine Abzüge in einer Reihe */
  const K=fl().filter(f=>f.klein);$('mehr').hidden=!K.length;$('mehr').innerHTML=K.map((f,i)=>`<button type="button" class="wz" data-f="${F.length+i}" style="--a:${masse[f.bild]||1}"><img src="${h(pf(f.bild))}" alt="${h(f.beschreibung)}"${gr_(f.bild)||' loading="lazy"'}></button>`).join('');A('#mehr img').forEach((im,i)=>{passt(im,K[i].bild);im.addEventListener('error',()=>{weg.add(K[i].bild);raster()})})};
breit.addEventListener('change',()=>{raster();sprich($('fotos'))});
/* Zurück-Taste am Handy schließt Projekt oder Foto, statt die Website zu verlassen */
let eigen=0;const rein=()=>{try{if(!eigen&&!history.state?.auf)history.pushState({auf:1},'')}catch{}};try{if(history.state?.auf)history.replaceState(null,'')}catch{}
addEventListener('popstate',()=>{const o=A('dialog[open]');if(eigen){eigen--;if(o.length)rein();return}o.forEach(d=>d.close())});A('dialog').forEach(d=>d.addEventListener('close',()=>{try{if(history.state?.auf&&!eigen&&!A('dialog[open]').length){eigen++;history.back()}}catch{}}));
const gr=$('gross');let gi=0;const gz=i=>{const F=fl();if(!F.length)return;gi=(i+F.length)%F.length;const f=F[gi];gr.innerHTML=`<span class="rahmen"><span class="wz" style="--a:${masse[f.bild]||1}"><img src="${h(pf(f.bild))}" alt="${h(f.beschreibung)}"></span></span><div><button type="button" data-w="-1">Zurück</button><button type="button" data-zu>Schließen</button><button type="button" data-w="1">Weiter</button></div>`;passt(gr.querySelector('img'),f.bild);sprich(gr);if(!gr.open){gr.showModal();rein()}};
for(const k of['fotos','mehr'])$(k).addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)gz(+b.dataset.f)});
gr.addEventListener('click',e=>{const w=e.target.closest('[data-w]');if(w)gz(gi+ +w.dataset.w);else gr.close()});gr.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)gz(gi+d)});
/* Mit der Maus ziehen */
const ziehen=s=>{if(s.classList.contains('zieh'))return;s.classList.add('zieh');let x=null,l0=0,weit=false;s.onpointerdown=e=>{weit=false;if(e.pointerType==='mouse'&&e.button===0){x=e.clientX;l0=s.scrollLeft}};s.onpointermove=e=>{if(x===null)return;if(!weit&&Math.abs(e.clientX-x)>6){weit=true;s.setPointerCapture(e.pointerId);s.classList.add('zieht')}if(weit)s.scrollLeft=l0-(e.clientX-x)};s.onpointerup=s.onpointercancel=()=>{x=null;s.classList.remove('zieht')};s.addEventListener('click',e=>{if(weit){e.stopImmediatePropagation();e.preventDefault();weit=false}},true)};

/* ================= STORYBOARD =================
   Gibt es ein eigenes Storyboard-Bild, wird das genommen. Sonst zeichnet die Seite eins aus dem Filmbild. */
const bild=s=>new Promise((ja,nein)=>{const i=new Image();i.onload=()=>ja(i);i.onerror=nein;i.src=s});
const skizzen={};
const cover=async e=>{const bl=e.querySelector('.bl');let s=e.dataset.s;
  try{if(!s)s=await(skizzen[e.dataset.b]??=bild(e.dataset.b).then(zeichne));const i=await bild(s);e.closest('.reihe').style.setProperty('--ar',(i.naturalWidth/i.naturalHeight).toFixed(4));bl.innerHTML='';i.alt='';bl.append(i)}catch{const i=await bild(e.dataset.b).catch(()=>null);if(i)e.closest('.reihe').style.setProperty('--ar',i.naturalWidth/i.naturalHeight);bl.remove();e.querySelector('.ro')?.remove();if(!i){const r=e.closest('.reihe');r.classList.add('nur');r.querySelector('.p').remove()}}
  scroll()};
const zeichne=async im=>{
  const W=1100,H=Math.round(W*im.naturalHeight/im.naturalWidth),N=W*H,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,W,H);const D=x.getImageData(0,0,W,H).data,g=new Float32Array(N);
  for(let i=0;i<N;i++)g[i]=(D[i*4]*.299+D[i*4+1]*.587+D[i*4+2]*.114)/255;
  const box=(a,r)=>{const b=new Float32Array(N),o=new Float32Array(N),k=1/(2*r+1);for(let y=0;y<H;y++){let s=0,q=y*W;for(let i=-r;i<=r;i++)s+=a[q+Math.min(W-1,Math.max(0,i))];for(let i=0;i<W;i++){b[q+i]=s*k;s+=a[q+Math.min(W-1,i+r+1)]-a[q+Math.max(0,i-r)]}}
    for(let i=0;i<W;i++){let s=0;for(let y=-r;y<=r;y++)s+=b[Math.min(H-1,Math.max(0,y))*W+i];for(let y=0;y<H;y++){o[y*W+i]=s*k;s+=b[Math.min(H-1,y+r+1)*W+i]-b[Math.max(0,y-r)*W+i]}}return o},weich=(a,r)=>box(box(a,r),r);
  /* Kontrast örtlich ausgleichen */
  const m=weich(g,70),q=box(g,1),sq=new Float32Array(N);for(let i=0;i<N;i++)sq[i]=(q[i]-m[i])**2;const v=weich(sq,70),e=new Float32Array(N);for(let i=0;i<N;i++)e[i]=Math.min(1,Math.max(0,.5+(q[i]-m[i])/(Math.sqrt(v[i])+.05)*.2+(m[i]-.5)*.45));
  /* Tuschelinien in zwei Stärken */
  const a1=box(e,1),b1=weich(e,2),a2=weich(e,2),b2=weich(e,4),li=new Float32Array(N);for(let i=0;i<N;i++)li[i]=Math.min(1,Math.max(0,(b1[i]*.985-a1[i]-.012)*15,(b2[i]*.985-a2[i]-.008)*16));
  const L2=box(li,1),t=weich(e,5),so=Float32Array.from(t).sort(),h1=so[N*.32|0],h2=so[N*.56|0],dk=weich(g,2),sd=Float32Array.from(dk).sort(),dm=Math.min(.16,sd[N*.2|0]);
  const zuf=s=>{const n=Math.sin(s*127.1)*43758.545;return n-Math.floor(n)},st=(i,y,w,s)=>{const p=(i*.85+y*.53)/w,k=Math.floor(p);return p-k<.1+zuf(k+s)*.12?1:0},O=x.createImageData(W,H),o=O.data,ss=(a,b,z)=>{z=Math.min(1,Math.max(0,(z-a)/(b-a)));return z*z*(3-2*z)};
  for(let y=0;y<H;y++)for(let i=0;i<W;i++){const n=y*W+i,k=zuf(n*.731+y);let w=.975;const w2=1-ss(h2-.012,h2+.012,t[n]),w1=1-ss(h1-.012,h1+.012,t[n]);w*=1-.2*w2*(1-st(i,y,26,3)*.7);w*=1-.33*w1*(1-st(i,y,21,9)*.7);
    const d=1-ss(dm-.02,dm+.015,dk[n]);if(d>.3){const p=(i*.86+y*.5)/7,f=p-Math.floor(p);if(f>.18+zuf(Math.floor(p))*.2&&k<.93)w*=1-.86*d}
    w*=1-ss(.24,.62,L2[n]+(k-.5)*.1)*.93;const z=w*255;o[n*4]=z;o[n*4+1]=z;o[n*4+2]=z*.99;o[n*4+3]=255}
  /* Rand aus Papier, Rahmen von Hand */
  const R=24,k=document.createElement('canvas');k.width=W+2*R;k.height=H+2*R;const y=k.getContext('2d');y.fillStyle='#f9f9f6';y.fillRect(0,0,k.width,k.height);y.putImageData(O,R,R);y.strokeStyle='#17181a';y.lineCap='round';y.lineWidth=7;
  const strich=(ax,ay,bx,by,s)=>{y.beginPath();for(let j=0;j<=9;j++){const f=j/9,dx=(zuf(s+j)-.5)*3,dy=(zuf(s+j+50)-.5)*3;y[j?'lineTo':'moveTo'](ax+(bx-ax)*f+dx,ay+(by-ay)*f+dy)}y.stroke()};
  strich(R-9,R,R+W+10,R,1);strich(R+W,R-10,R+W,R+H+8,2);strich(R+W+8,R+H,R-11,R+H,3);strich(R,R+H+10,R,R-8,4);
  return new Promise(z=>k.toBlob(b=>z(URL.createObjectURL(b)),'image/jpeg',.88))};
const setLang=l=>{const pos=scrollY;lang=l;document.documentElement.lang=l;zeige();sprich();scroll();A('[data-l2]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l2===l));A('[data-lang]').forEach(b=>{b.textContent=l==='de'?'EN':'DE';b.setAttribute('aria-label',l==='de'?'Switch to English':'Auf Deutsch umschalten')})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-l2],[data-lang]');if(!b)return;setLang(b.dataset.l2||(lang==='de'?'en':'de'));try{localStorage.setItem('lang',lang)}catch{}});

/* ================= LICHT ================= */
const lamps={spot:'Spot',flaeche:'Fläche',hmi:'HMI'};
/* Stifte: Name, Bild, Lichtfarbe */
const cols=[['2700 Kelvin','k1',[1,.60,.27]],['3600 Kelvin','k2',[1,.80,.56]],['5600 Kelvin','k3',[1,.97,.92]],['8000 Kelvin','k4',[.70,.86,1.10]],['Rot','rot',[1,.17,.12]],['Rosa','rosa',[1,.42,.74]],['Blau','blau',[.24,.40,1.15]]];
const L={typ:'spot',col:1};let key=[1,1,1];
$('lw').innerHTML=Object.entries(lamps).map(([k,n],i)=>`<button type="button" data-l="${k}" style="--i:${2-i};--r:${[-4,3,-2][i]}deg"><img src="img/l-${k}.webp" alt=""><span>${n}</span></button>`).join('');
$('fw').innerHTML=cols.map((c,i)=>`<button type="button" data-c="${i}" aria-label="${c[0]}" title="${c[0]}" style="--i:${i};--r:${[2,-3,1,-1,3,-2,2][i]}deg"><img src="img/k-${c[1]}.webp" alt=""></button>`).join('');
const setL=()=>{key=cols[L.col][2];$('lb').innerHTML=`<img src="img/l-${L.typ}.webp" alt="">`;$('fb').innerHTML=`<img src="img/k-${cols[L.col][1]}.webp" alt="">`;
  A('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L.typ));A('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===L.col));wake()};
const auf=(w,o)=>{for(const[b,x]of[['leuchte','lb'],['stift','fb']]){const an=b===w&&o;$(b).classList.toggle('auf',an);$(x).setAttribute('aria-expanded',an)}};
$('lb').onclick=()=>auf('leuchte',!$('leuchte').classList.contains('auf'));$('fb').onclick=()=>auf('stift',!$('stift').classList.contains('auf'));
$('lw').onclick=e=>{const b=e.target.closest('[data-l]');if(b){L.typ=b.dataset.l;setL();auf()}};
$('fw').onclick=e=>{const b=e.target.closest('[data-c]');if(b){L.col=+b.dataset.c;setL()}};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.leuchte,.stift'))auf()});document.addEventListener('keydown',e=>{if(e.key==='Escape')auf()});

const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const program=(c,fs)=>{const gl=c.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});if(!gl)return null;const P=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null}gl.attachShader(P,o)}
  gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);const U={};return{gl,u:n=>U[n]??=gl.getUniformLocation(P,n)}};
const hero=$('licht'),hc=hero.querySelector('canvas'),lamp=hero.querySelector('.ziel');
/* Handy: Klappt die Browserleiste beim Scrollen ein, bleibt alles gleich groß. Neu gemessen wird nur beim Drehen */
let VH=innerHeight;{const tast=matchMedia('(hover:none)').matches;let b=innerWidth;
  const fest=()=>{hero.style.height='';VH=innerHeight;if(tast){hero.style.height=hero.getBoundingClientRect().height+'px';document.documentElement.style.setProperty('--vh',VH/100+'px')}};
  fest();addEventListener('resize',()=>{if(!tast)VH=innerHeight;else if(innerWidth!==b){b=innerWidth;fest();setTimeout(fest,350)}})}
/* Geknittertes Papier (Höhenkarte W), Zeichnung I liegt darauf, Ausschnitte T stehen vor. Q = Quelle, L = Ziel des Lichts */
const FS=`#version 300 es
precision highp float;out vec4 o;uniform sampler2D T,W,I;uniform vec2 R,L,S;uniform vec3 K;uniform float D,Z;uniform int M;uniform vec3 B,E;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.54);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float wall(vec2 p){return texture(W,p/D/E.y).r;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),q=p/R;float A=max(min(R.x,R.y),sqrt(R.x*R.y)*.86),H=.030*min(R.x,R.y);
  vec2 l=L*R,s=S*R,ax=normalize(l-s),pr=vec2(-ax.y,ax.x);float dist=length(l-s);
  /* Lichtkegel */
  vec2 v=p-s;float al=dot(v,ax),ac=abs(dot(v,pr)),pool=1.,cone=0.,rad=.21*A;
  if(M==0){vec2 e=vec2(dot(p-l,ax),dot(p-l,pr))/vec2(rad*1.30,rad);float r=length(e);pool=smoothstep(1.03,.94,r)*(1.05-.28*r*r)+.05*exp(-r*r*.45);
    float w=mix(.028*A,rad,clamp(al/dist,0.,1.4));float in_=smoothstep(w*1.04+1.,w*.86,ac)*step(0.,al)*smoothstep(dist+rad*1.05,dist-rad*.2,al);
    float hz=.55+.75*n(p/A*3.2+vec2(Z*.05,-Z*.03))*n(p/A*7.+vec2(-Z*.04,Z*.02))*1.7;
    cone=in_*hz*(.10+.34*exp(-al/A*1.5))*(1.-.45*ac/(w+1.));cone+=.35*exp(-length(v)/A*11.);}
  if(M==1){float r=length(p-l)/A;pool=1.12/(1.+r*r*3.2+pow(r*1.35,6.));}
  if(M==2){vec2 e=vec2(dot(p-l,pr),dot(p-l,ax))/A;e.x+=e.y*.22;float b=smoothstep(.30,.285,abs(e.x))*smoothstep(1.02,.98,abs(e.y));float bar=smoothstep(.012,.020,abs(abs(e.x)-.0));pool=b*bar*1.05+.035;}
  /* Oberfläche */
  float t0=textureLod(T,q,0.).r;vec2 e1=1.4/R;vec2 g=vec2(textureLod(T,q+vec2(e1.x,0),.6).r-textureLod(T,q-vec2(e1.x,0),.6).r,textureLod(T,q+vec2(0,e1.y),.6).r-textureLod(T,q-vec2(0,e1.y),.6).r);
  float dd=1.6*D;vec2 gw=vec2(wall(p+vec2(dd,0))-wall(p-vec2(dd,0)),wall(p+vec2(0,dd))-wall(p-vec2(0,dd)));
  vec2 ld=M==1?normalize(l-p+vec2(0.,-.9*A)):-ax;
  float tilt=M==1?.55:M==2?1.25:.95;
  vec3 N=normalize(vec3(-gw*mix(E.x,E.x*.3,t0)-g*.9,1.)),V=normalize(vec3(ld*tilt,M==1?1.:.72));float lam=max(dot(N,V),0.);
  float len=H*(M==0?1.7:M==1?.9:2.7),sh=0.,j=h(gl_FragCoord.xy);
  for(int i=0;i<26;i++){float t=(float(i)+j)/26.;float lod=M==1?1.+t*3.6:.3+t*(M==0?1.6:.8);sh=max(sh,smoothstep(.02,.30,textureLod(T,(p+ld*len*t)/R,lod).r-t0-t*.9+.0));}
  float wv=wall(p);vec3 al_=B*(1.+E.z*(wv-.5))*pow(texture(I,q).rgb,vec3(1.75));
  float G=M==0?1.75:M==1?1.15:1.6;
  vec3 c=al_*(vec3(.015,.016,.020)+K*pool*lam*G*(1.-sh*.93));
  c+=K*cone*.30;
  c=c/(1.+c*.32);c=pow(max(c,0.),vec3(.52));c+=(h(gl_FragCoord.xy+fract(Z)*7.)-.5)*.028;o=vec4(c,1.);}`;let H=program(hc,FS);
const Ls={x:.42,y:.46,gx:.42,gy:.46,a:-.17,t:0,drag:false,held:-1e9,seen:true,raf:0};
const ort=()=>{const b=hero.clientWidth,t=hero.clientHeight;return b<700?[Math.min(.63,1-142/b),.088]:b<1000?[.74,.095]:[Math.min(.60,1-580/b),Math.max(.105,94/t)]};
const paint=z=>{{const[x,y]=ort(),w=hero.clientWidth,h=hero.clientHeight;$('leuchte').style.cssText=`--lx:${x*100}%;--ly:${y*100}%`;$('lb').style.setProperty('--rot',(Math.atan2((Ls.y-y)*h,(Ls.x-x)*w)*180/Math.PI-90).toFixed(2)+'deg')}
  lamp.style.left=Ls.x*100+'%';lamp.style.top=Ls.y*100+'%';
  if(!H){hero.style.background=`radial-gradient(circle 60vmin at ${Ls.x*100}% ${Ls.y*100}%,rgb(${key.map(v=>Math.min(255,v*165)|0).join()}),#0b0b0d)`;return}
  const{gl,u}=H,[sx,sy]=ort();
  gl.uniform2f(u('L'),Ls.x,Ls.y);gl.uniform2f(u('S'),sx,sy);gl.uniform3f(u('K'),...key);gl.uniform1f(u('Z'),z);gl.uniform1i(u('M'),{spot:0,flaeche:1,hmi:2}[L.typ]);gl.drawArrays(gl.TRIANGLES,0,3)};
const loop=now=>{Ls.raf=0;if(!Ls.seen||document.hidden||$('view').open)return;
  const dt=Math.min(50,now-(Ls.t||now));Ls.t=now;const ruhe=!still&&!Ls.drag&&now-Ls.held>6000;
  /* Von allein: langsamer Schwenk, startet dort, wo das Licht gerade steht */
  if(ruhe){Ls.a+=dt/5200;Ls.gx=.46+.24*Math.sin(Ls.a);Ls.gy=.48+.11*Math.sin(Ls.a*1.6+.5)}
  let q=1-Math.exp(-dt/(Ls.drag?40:190)),dx=(Ls.gx-Ls.x)*q,dy=(Ls.gy-Ls.y)*q;const v=Math.hypot(dx,dy),mx=dt*(ruhe?.00016:.0016);if(v>mx&&!Ls.drag){dx*=mx/v;dy*=mx/v}
  Ls.x+=dx;Ls.y+=dy;paint(still?0:now/1000);
  if(!still||Math.abs(Ls.gx-Ls.x)+Math.abs(Ls.gy-Ls.y)>.0005)Ls.raf=requestAnimationFrame(loop)};
const wake=()=>{if(!Ls.raf){Ls.t=0;Ls.raf=requestAnimationFrame(loop)}};
const put=e=>{const b=hero.getBoundingClientRect();Ls.gx=Math.min(.97,Math.max(.03,(e.clientX-b.left)/b.width));Ls.gy=Math.min(.95,Math.max(.24,(e.clientY-b.top)/b.height));Ls.held=performance.now();wake()};
hero.addEventListener('pointermove',e=>{if((e.pointerType==='mouse'&&!e.target.closest('.leuchte,.stift'))||Ls.drag)put(e)});
hc.addEventListener('pointerdown',put);
lamp.addEventListener('pointerdown',e=>{Ls.drag=true;lamp.setPointerCapture(e.pointerId);put(e)});
for(const n of['pointerup','pointercancel'])lamp.addEventListener(n,()=>{Ls.drag=false;Ls.held=performance.now()});
lamp.addEventListener('keydown',e=>{const d={ArrowLeft:[-.06,0],ArrowRight:[.06,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key];if(!d)return;e.preventDefault();Ls.gx=Math.min(.97,Math.max(.03,Ls.gx+d[0]));Ls.gy=Math.min(.95,Math.max(.24,Ls.gy+d[1]));Ls.held=performance.now();wake()});
{const io=new IntersectionObserver(e=>{Ls.seen=e[0].isIntersecting;if(Ls.seen)wake()});io.observe(hero)}
document.addEventListener('visibilitychange',wake);
const walls={},laden=n=>walls[n]??=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=n});
let look='1';
const tx=[],tex=(gl,n,c,rep)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,tx[n]??=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,rep?gl.REPEAT:gl.CLAMP_TO_EDGE)};
const build=async()=>{const k=look,b=hero.getBoundingClientRect(),wide=b.width/b.height>1.05,G=I.grafiken,n=pf(wide?G.name_breit:G.name_hoch),ns=pf(wide?G.name_breit_schatten:G.name_hoch_schatten);
  if(!H){hero.querySelector('.ersatz')?.remove();const e=new Image();e.className='ersatz';e.alt='';e.src=n;hc.after(e);return}
  const[wand,bild,rel]=await Promise.all([laden('img/papier-h.webp'),laden(n),ns?laden(ns):null]);if(k!==look||!bild)return;
  const{gl,u}=H,dp=Math.min(devicePixelRatio||1,1.75),w=hc.width=Math.round(b.width*dp),h=hc.height=Math.round(b.height*dp);
  const flach_=b.height<480,oben=dp*(flach_?74:wide?112:150),unten=dp*(flach_?58:wide?112:190),s=Math.min(w*(wide?.90:.93)/bild.width,(h-oben-unten)/bild.height),bw=bild.width*s,bh=bild.height*s,x0=(w-bw)*(wide?.42:.5),y0=oben+(h-oben-unten-bh)*(wide?.6:.4);
  const flach=(im,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=f;x.fillRect(0,0,w,h);if(im){x.imageSmoothingQuality='high';x.drawImage(im,x0,y0,bw,bh)}return c};
  gl.viewport(0,0,w,h);tex(gl,0,flach(rel,'#000'));tex(gl,1,wand,true);tex(gl,2,flach(bild,'#fff'));gl.uniform3f(u('B'),.80,.785,.755);gl.uniform3f(u('E'),7,720,.22);gl.uniform1i(u('T'),0);gl.uniform1i(u('W'),1);gl.uniform1i(u('I'),2);gl.uniform2f(u('R'),w,h);gl.uniform1f(u('D'),dp);paint(0);wake()};
if(!H)hero.classList.add('nogl');
/* Nimmt das Handy der Seite kurz die Grafik weg, wird das Startbild neu aufgebaut oder durch ein Bild ersetzt */
{let weg=0;hc.addEventListener('webglcontextlost',e=>{e.preventDefault();clearTimeout(weg);weg=setTimeout(()=>{H=null;hero.classList.add('nogl');build();wake()},2500)});
hc.addEventListener('webglcontextrestored',()=>{clearTimeout(weg);tx.length=0;H=program(hc,FS);hero.classList.toggle('nogl',!H);if(H){hero.querySelector('.ersatz')?.remove();hero.style.background=''}build()})}

/* ================= SCROLL: Skizze wird Film, Klappe ================= */
const kl=$('klappe'),secs=[hero,...A('main>section[data-n]')],takes=[0,0,0,0,0,0];let cur=-1,tm=0,tick=0;
const scroll=()=>{tick=0;const vh=VH;
  for(const s of sbs){const r=s.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)continue;const m=r.top+r.height/2,e=Math.max(vh*.30,r.height/2+vh*.07),t=Math.min(1,Math.max(0,(e+vh*.26-m)/(vh*.26)));{const w=still?+(t>.4):t*t*(3-2*t);s.style.setProperty('--w',w.toFixed(4));s.style.setProperty('--rv',w>.995?'hidden':'visible')}}
  let n=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.55)n=i});if(n===cur)return;const erst=cur<0;cur=n;document.body.dataset.s=n;if(!n)return;
  takes[n]++;kl.classList.remove('hit');void kl.offsetWidth;kl.classList.add('hit');clearTimeout(tm);tm=setTimeout(()=>{$('kn').textContent=n;$('kr').textContent=szenen[n];merk.delete($('kr').firstChild);sprich($('klappe'));$('kt').textContent=takes[n]},still||erst?0:200)};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(scroll)},{passive:true});addEventListener('resize',scroll);
kl.onclick=()=>secs[(cur+1)%secs.length].scrollIntoView();

/* ================= BESUCHER ZÄHLEN =================
   GoatCounter ohne fremdes Skript und ohne Cookies. Der Code steht in inhalt/seite.json (leer = aus).
   Eigenes Gerät nicht mitzählen: einmal levirobertnewman.com/#nicht-zaehlen öffnen, mit /#zaehlen wieder an. */
const stumm=(()=>{try{if(location.hash==='#nicht-zaehlen')localStorage.setItem('stumm','1');if(location.hash==='#zaehlen')localStorage.removeItem('stumm');return localStorage.getItem('stumm')==='1'}catch{return false}})();
addEventListener('hashchange',()=>{if(/^#(nicht-)?zaehlen$/.test(location.hash))location.reload()});
if(/^#(nicht-)?zaehlen$/.test(location.hash))setTimeout(()=>alert(stumm?T('Dieses Gerät wird nicht mehr mitgezählt.'):T('Dieses Gerät wird wieder mitgezählt.')),400);
const zaehle=(was,klick)=>{const k=(I.seite.zaehler||'').trim();if(!/^[a-z0-9-]+$/.test(k)||stumm||location.hostname!=='levirobertnewman.com'||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
  const q=new URLSearchParams({p:was,t:klick?was:document.title,rnd:Math.random().toString(36).slice(2,7)});if(klick)q.set('e','true');else{if(document.referrer)q.set('r',document.referrer);if(location.search)q.set('q',location.search)}if(navigator.webdriver)q.set('b','153');
  const u=`https://${k}.goatcounter.com/count?${q}`;try{if(navigator.sendBeacon?.(u))return}catch{}new Image().src=u};
{const da=()=>{if(document.visibilityState!=='visible')return;document.removeEventListener('visibilitychange',da);zaehle('/')};document.addEventListener('visibilitychange',da);da()}
document.addEventListener('click',e=>{const f=e.target.closest('.film .pl');if(f&&offen)zaehle('Film: '+P[offen].titel,true);else if(e.target.closest('#mail,#copy'))zaehle('Kontakt: E-Mail',true)},true);

/* ================= PROJEKTSEITE ================= */
const v=$('view'),ids=Object.keys(P),live=location.protocol==='https:';let von=null,offen=null;
const film=p=>{const b=pf(p.kopfbild||p.bild),y=yt(p.video);if(!b&&!y)return'<div style="height:96px"></div>';
  return`<div class="film">${b?`<img src="${h(b)}" alt="${h(p.bild_beschreibung||p.titel)}"${/^[\d.]+% [\d.]+%$/.test(p.kopf_ausschnitt||'')?` style="object-position:${p.kopf_ausschnitt}"`:''}>`:'<div style="height:40vh"></div>'}${p.video?`<a class="pl" href="${url(p.video)}" data-yt="${y}" target="_blank" rel="noopener" style="text-decoration:none">${h(l(p,'video_text')||T('Film ansehen'))}</a>`:''}</div>`};
/* YouTube lädt erst nach dem Klick */
v.addEventListener('click',e=>{const a=e.target.closest('[data-yt]');if(!a||!live||!a.dataset.yt)return;e.preventDefault();a.parentNode.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.yt}?rel=0&autoplay=1" title="Film" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`});
const show=id=>{offen=id;zaehle('Projekt: '+P[id].titel,true);const p=P[id],nx=ids[(ids.indexOf(id)+1)%ids.length];v.className=p.art;
  v.innerHTML=`<div class="dt"><button type="button" data-x>Schließen</button></div>${film(p)}<div class="in"><h2 class="d" id="vt" tabindex="-1" autofocus style="outline:0">${h(p.titel)}</h2><div class="sp"><div>${l(p,'text').split(/\n\s*\n/).filter(Boolean).map(t=>`<p class="t">${h(t)}</p>`).join('')}${arr(p.links).length?`<div class="we">${arr(p.links).map(w=>`<a href="${url(w.url)}" target="_blank" rel="noopener">${h(l(w,'text'))}</a>`).join('')}</div>`:''}${arr(p.preise).length||arr(p.lorbeeren).length?`<section class="pk"><h3 class="d">Preise und Festivals</h3>${arr(p.lorbeeren).length?`<div class="lr">${lor(p)}</div>`:''}${arr(p.preise).map(x=>`<p><b>${h(x.wo)}</b><span>${h(l(x,'was'))}</span></p>`).join('')}</section>`:''}</div><dl>${arr(p.credits).map(c=>`<div><dt>${h(l(c,'rolle'))}</dt><dd>${h(c.name)}</dd></div>`).join('')}</dl></div></div>${arr(p.bilder).length?`<div class="bts${arr(p.bilder).length===4?' vier':arr(p.bilder).length===2?' zwei':''}">${arr(p.bilder).map(b=>`<img src="${h(pf(b))}" alt="${h(p.titel)}" loading="lazy">`).join('')}${p.bilder_fotograf?`<p class="fv">${lang==='en'?'Photos':'Fotos'}: ${h(p.bilder_fotograf)}</p>`:''}</div>`:''}<button type="button" class="nx" data-p="${nx}">Nächstes Projekt<span class="d">${h(P[nx].titel)}</span></button>`;
  /* Drei oder vier Bilder im Breitformat: ohne Beschnitt */
  const v1=v.querySelector('.bts:not(.zwei) img');if(v1){const k=()=>{if(v1.naturalWidth>v1.naturalHeight*2.2)v1.parentNode.className='bts kino'+(v1.parentNode.querySelectorAll('img').length%2?' ungerade':'')};v1.complete&&v1.naturalWidth?k():v1.addEventListener('load',k)}
  sprich(v);if(!v.open){v.showModal();rein()}v.scrollTop=0};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){if(!v.contains(b))von=b;show(b.dataset.p)}else if(e.target.closest('[data-x]'))v.close()});
v.addEventListener('close',()=>{von?.focus({preventScroll:true});wake()});
$('copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(I.seite.email);b.textContent=T('Adresse kopiert')}catch{b.textContent=T('Bitte von Hand markieren')}setTimeout(()=>{b.textContent='Adresse kopieren';sprich(b)},2200)};

/* ================= START ================= */
setL();setLang(lang);scroll();
const setK=()=>build();
setK(look).then(()=>{let lw=0,lh=0;const ro=new ResizeObserver(()=>{const b=hero.getBoundingClientRect();if(b.width!==lw||Math.abs(b.height-lh)>90){if(lw)build();lw=b.width;lh=b.height}scroll()});ro.observe(hero)});
{const o=new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('da',x.isIntersecting)),{threshold:.4});A('.z').forEach(z=>o.observe(z))}
/* Direkter Link zu einem Abschnitt: nachrücken, solange noch Bilder laden, bis jemand selbst scrollt */
{const z=/^#\w+$/.test(location.hash)&&$(location.hash.slice(1));if(z){const hin=()=>z.scrollIntoView({behavior:'instant'}),ro=new ResizeObserver(hin),aus=()=>ro.disconnect();ro.observe(document.body);hin();setTimeout(aus,5000);for(const n of['wheel','touchstart','pointerdown','keydown'])addEventListener(n,aus,{once:true,passive:true})}}
window.__t={Ls,L,setL,paint,scroll,setK};
})();
