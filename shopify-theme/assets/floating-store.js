/* Floating Store theme script. Reads window.FS (set by sections/floating-store.liquid):
   FS = { products:[...], teams:{key:{tag,label}}, cats:[...], menu:[...], money:{format}, settings:{...}, ig:[...], initialHandle, forms:{join,contact} } */
(function(){
'use strict';
const FS=window.FS||{};const S=FS.settings||{};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=c=>{const f=(FS.money&&FS.money.format)||'${{amount}}';const a=(c/100).toFixed(2);return f.replace(/\{\{\s*amount[^}]*\}\}/,a).replace(/<[^>]+>/g,'')};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- products ---------- */
const P=(FS.products||[]).map(p=>{
 const sizeOpt=(p.options||[]).findIndex(o=>/size|amount/i.test(o));
 const colorOpt=(p.options||[]).findIndex(o=>/colou?r/i.test(o));
 const sizes=sizeOpt>-1?[...new Set(p.variants.map(v=>v.options[sizeOpt]))]:null;
 const colorName=colorOpt>-1?p.variants[0].options[colorOpt]:(p.tags.find(t=>/^colou?r:/i.test(t))||'').replace(/^colou?r:/i,'');
 const sw=(p.tags.find(t=>/^swatch:/i.test(t))||'').replace(/^swatch:/i,'')||guessSwatch(colorName);
 const team=Object.keys(FS.teams||{}).find(k=>{const t=FS.teams[k];return p.tags.some(x=>x.toLowerCase()===String(t.tag).toLowerCase())||(t.tag&&p.type&&p.type.toLowerCase()===t.tag.toLowerCase())});
 return Object.assign({},p,{sizes,sizeOpt,col:[colorName||'',sw],team,so:!p.available});
});
function guessSwatch(n){n=(n||'').toLowerCase();const m={black:'#141416',white:'#f3f2ef',navy:'#1c2740',blue:'#5b6f8c',red:'#c9473a',grey:'#c9c6c0',gray:'#c9c6c0',green:'#6c7f5a',cream:'#efe6d6',oat:'#e6dccb',brown:'#6b4f3a',pink:'#e7a6b8',purple:'#6f63a8',orange:'#e0783f',yellow:'#e9c35a',tan:'#cdb48e'};for(const k in m)if(n.includes(k))return m[k];return '#9a9a9a'}
const byId=h=>P.find(p=>p.handle===h);
const img=(p,i=0)=>p.images[i]||p.images[0]||'';
const CATS=['All'].concat(FS.cats||[]);
const inCat=(p,c)=>c==='All'||p.type===c||(FS.teams[c]&&p.team===c)||p.tags.includes(c);

/* ---------- optional white knockout for non transparent product photos ---------- */
const KO=new Map();
function knockout(src,el){
 if(!S.knockout||!src)return;
 if(KO.has(src)){const u=KO.get(src);if(u)el.src=u;return}
 KO.set(src,null);
 const im=new Image();im.crossOrigin='anonymous';
 im.onload=()=>{try{
  const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);
  const d=x.getImageData(0,0,W,H),p=d.data,seen=new Uint8Array(W*H),st=[];const th=250;
  const bg=i=>{const xx=i%W,yy=(i/W)|0;if(xx<3||yy<3||xx>=W-3||yy>=H-3)return true;return p[i*4]>=th&&p[i*4+1]>=th&&p[i*4+2]>=th};
  for(let i=0;i<W;i++){st.push(i,(H-1)*W+i)}for(let j=0;j<H;j++){st.push(j*W,j*W+W-1)}
  while(st.length){const i=st.pop();if(seen[i]||!bg(i))continue;seen[i]=1;const xx=i%W,yy=(i/W)|0;if(xx>0)st.push(i-1);if(xx<W-1)st.push(i+1);if(yy>0)st.push(i-W);if(yy<H-1)st.push(i+W)}
  let minx=W,miny=H,maxx=0,maxy=0;
  for(let i=0;i<W*H;i++){if(seen[i])p[i*4+3]=0;else{const xx=i%W,yy=(i/W)|0;if(xx<minx)minx=xx;if(xx>maxx)maxx=xx;if(yy<miny)miny=yy;if(yy>maxy)maxy=yy}}
  for(let i=0;i<W*H;i++){if(seen[i])continue;const xx=i%W,yy=(i/W)|0;if((xx>0&&seen[i-1])||(xx<W-1&&seen[i+1])||(yy>0&&seen[i-W])||(yy<H-1&&seen[i+W]))p[i*4+3]=150}
  x.putImageData(d,0,0);
  const bw=maxx-minx+1,bh=maxy-miny+1,side=Math.round(Math.max(bw,bh)*1.08),o=document.createElement('canvas'),size=760;o.width=o.height=size;const ox=o.getContext('2d'),s=size/side;
  ox.drawImage(c,minx,miny,bw,bh,(size-bw*s)/2,(size-bh*s)/2,bw*s,bh*s);
  o.toBlob(b=>{const u=URL.createObjectURL(b);KO.set(src,u);document.querySelectorAll('img[data-ko="'+CSS.escape(src)+'"]').forEach(e=>{e.src=u})},'image/webp',.86);
 }catch(e){}};
 im.src=src;
}
function koAll(root){if(!S.knockout)return;(root||document).querySelectorAll('img[data-ko]').forEach(e=>knockout(e.dataset.ko,e))}
const imgTag=(src,alt,extra)=>`<img src="${esc(src)}" data-ko="${esc(src)}" alt="${esc(alt||'')}" ${extra||''}>`;

/* ---------- grain ---------- */
(function(){
 const cv=$('#grain');if(!cv)return;const cx=cv.getContext('2d',{alpha:true});
 const T=256,tiles=[],dpr=Math.min(2,devicePixelRatio||1);
 for(let k=0;k<8;k++){const c=document.createElement('canvas');c.width=c.height=T;const g=c.getContext('2d'),im=g.createImageData(T,T),d=im.data;
  for(let i=0;i<d.length;i+=4){const v=128+(Math.random()*2-1)*(Math.random()<.06?100:52);d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}
  g.putImageData(im,0,0);tiles.push(cx.createPattern(c,'repeat'))}
 let last=0;function size(){cv.width=Math.ceil(innerWidth*dpr);cv.height=Math.ceil(innerHeight*dpr)}size();addEventListener('resize',size);
 const every=+S.grainSpeed||115;
 function tick(t){if(t-last>every){last=t;const p=tiles[(Math.random()*tiles.length)|0];cx.save();cx.globalAlpha=.62;cx.translate((Math.random()*T)|0,(Math.random()*T)|0);cx.fillStyle=p;cx.fillRect(-T,-T,cv.width+T,cv.height+T);cx.restore();cx.fillStyle='rgba(128,128,128,'+(Math.random()*.03).toFixed(3)+')';cx.fillRect(0,0,cv.width,cv.height)}if(!reduce)requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
})();

/* ---------- orbit ---------- */
const orbit=$('#orbit');if(!orbit)return;
const pts=[],N=P.length;
for(let i=0;i<N;i++){const y=1-(i+.5)/N*2,r=Math.sqrt(1-y*y),t=i*2.399963;pts.push({p:P[i],x:Math.cos(t)*r,y:y*.9,z:Math.sin(t)*r})}
orbit.innerHTML=pts.map((q,i)=>`<button class="it" data-id="${esc(q.p.handle)}" data-i="${i}" aria-label="${esc(q.p.title)}">${imgTag(img(q.p),'')}<span class="tag caps">${esc(q.p.title)}</span></button>`).join('');
orbit.insertAdjacentHTML('beforeend',`<button class="core" id="core" aria-label="Shop all"><img src="${esc(S.coreLogo||S.logo||'')}" alt="${esc(S.brand||'')}"></button>`);
koAll(orbit);
const core=$('#core'),sphere=$('.sphere');
const els=[...orbit.querySelectorAll('.it')];
let rot=0,tilt=-.12,vel=.0016,drag=null,moved=0,mx=0,my=0,zoom=1,zt=1,pinch=null,hover=null,hmx=0,hmy=0;const ptrs=new Map();
if(reduce)vel=0;
function frame(){
 if(!drag){if(hover){vel=0}else{vel+=((reduce?0:.0016)-vel)*.02;rot+=vel}}
 zoom+=(zt-zoom)*.09;
 if(hover){mx=hmx;my=hmy}
 const W=innerWidth,H=innerHeight,ph=W<700,cx=W/2+mx*20,cy=H*(ph?.5:.52)+my*14,rx=(ph?W*.5:W*.47)*zoom,ry=(ph?H*.45:H*.46)*zoom;
 if(sphere)sphere.style.transform=`translate(-50%,-50%) scale(${(.85+zoom*.15).toFixed(3)})`;
 const ct=Math.cos(tilt),st=Math.sin(tilt),cr=Math.cos(rot),sr=Math.sin(rot);
 pts.forEach((q,i)=>{
  const x=q.x*cr+q.z*sr,z0=-q.x*sr+q.z*cr,y=q.y*ct-z0*st,z=q.y*st+z0*ct;
  const s=2.2/(2.2-z*1.1),bl=Math.min(9,Math.max(0,(.12-z)*7.5)),e=els[i];
  e.style.transform=`translate(${cx+x*rx*s}px,${cy+y*ry*s}px) scale(${(s*.6*zoom).toFixed(3)})`;
  e.style.filter=`blur(${bl.toFixed(2)}px)`;e.style.zIndex=Math.round((z+2)*100);e.style.opacity=(1-Math.max(0,-z-.4)*.45).toFixed(3);
 });
 const tt=performance.now()/1000;
 core.style.transform=`translate(${cx}px,${cy+(reduce?0:Math.sin(tt*1.1)*6)}px) rotate(${reduce?0:Math.sin(tt*.7)*4}deg) scale(${Math.min(zoom,1.35).toFixed(3)})`;core.style.zIndex=1000;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function setHover(t){if(t&&!hover){hmx=mx;hmy=my}hover=t;const p=t?byId(t.dataset.id):null;if(p&&p.team)document.body.dataset.team=p.team;else delete document.body.dataset.team}
let holdT=null;function armHold(x,y){clearTimeout(holdT);holdT=setTimeout(()=>{if(!drag)return;const t=document.elementsFromPoint(x,y).find(n=>n.classList&&n.classList.contains('it'));if(t)setHover(t)},160)}
addEventListener('wheel',e=>{if(view!=='orbit'||pv.classList.contains('on')||$('#scrim').classList.contains('on'))return;e.preventDefault();zt=Math.max(.55,Math.min(1.9,zt*(1-e.deltaY*.0012)))},{passive:false});
const pd=()=>{const a=[...ptrs.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
orbit.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});orbit.setPointerCapture(e.pointerId);
 if(ptrs.size===2){pinch={d:pd(),z:zt};drag=null;return}
 drag={x:e.clientX,y:e.clientY,r:rot,t:tilt,lx:e.clientX,t0:performance.now()};moved=0;orbit.classList.add('drag');
 const it=e.target.closest('.it');if(it)setHover(it);else if(e.pointerType==='touch'){vel=0;armHold(e.clientX,e.clientY)}});
orbit.addEventListener('pointermove',e=>{
 if(!hover){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
 if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&ptrs.size===2){zt=Math.max(.55,Math.min(1.9,pinch.z*pd()/pinch.d));moved=99;return}
 if(!drag)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));if(e.pointerType==='touch'&&!hover)armHold(e.clientX,e.clientY);
 rot=drag.r+dx*.006;tilt=Math.max(-.7,Math.min(.7,drag.t+dy*.004));vel=(e.clientX-drag.lx)*.006;drag.lx=e.clientX;
});
const endDrag=e=>{
 ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;clearTimeout(holdT);
 if(e.pointerType==='touch'&&hover)setHover(null);
 if(!drag)return;orbit.classList.remove('drag');
 const quick=e.pointerType!=='touch'||performance.now()-drag.t0<450;
 if(moved<6&&quick){const hit=document.elementsFromPoint(e.clientX,e.clientY),t=hit.find(n=>n.classList&&n.classList.contains('it'));
  if(t){const id=t.dataset.id;setHover(t);zt=Math.min(1.9,zoom*1.18);orbit.style.opacity=0;setTimeout(()=>{setHover(null);go(id);zoom=zt=1},reduce?0:240)}
  else if(hit.includes(core)){cat='All';location.hash='shop'}}
 drag=null;
};
orbit.addEventListener('pointerup',endDrag);orbit.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);pinch=null;drag=null;clearTimeout(holdT);if(hover)setHover(null);orbit.classList.remove('drag')});
orbit.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const t=e.target.closest('.it');if(t&&t!==hover)setHover(t)});
orbit.addEventListener('pointerout',e=>{if(e.pointerType==='touch')return;const t=e.target.closest('.it');if(t&&t===hover&&!(e.relatedTarget&&t.contains(e.relatedTarget)))setHover(null)});
orbit.addEventListener('focusin',e=>{const t=e.target.closest('.it');if(t&&t.matches(':focus-visible'))setHover(t)});
orbit.addEventListener('focusout',e=>{if(e.target.matches&&e.target.matches(':focus-visible'))setHover(null)});
orbit.addEventListener('contextmenu',e=>e.preventDefault());
orbit.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.id){e.preventDefault();go(e.target.dataset.id)}});

/* ---------- grid ---------- */
let cat='All';
function renderGrid(){
 $('#chips').innerHTML=CATS.map(c=>`<button class="chip caps" data-cat="${esc(c)}" aria-pressed="${c===cat}">${esc((FS.teams[c]&&FS.teams[c].label)||c)}</button>`).join('');
 $('#cards').innerHTML=P.filter(p=>inCat(p,cat)).map(p=>`<button class="card" data-id="${esc(p.handle)}">${p.so?'<span class="so caps">Sold out</span>':''}<div class="im">${imgTag(img(p),p.title,'loading="lazy"')}</div><div class="nm caps">${esc(p.title)}</div><div class="pr">${p.priceVaries?'From '+money(p.price):money(p.price)}</div></button>`).join('');
 koAll($('#cards'));
}
let view='orbit';
function setView(v){view=v;document.body.dataset.view=v;if(v!=='orbit')setHover(null);
 $('#vOrbit').setAttribute('aria-pressed',v==='orbit');$('#vGrid').setAttribute('aria-pressed',v==='grid');
 orbit.style.display=v==='orbit'?'':'none';$('#hint').style.display=v==='orbit'?'':'none';$('#grid').classList.toggle('on',v==='grid');if(v==='grid')renderGrid();window.scrollTo(0,0)}

/* ---------- product ---------- */
const pv=$('#pv');
function showProduct(p){
 const rel=P.filter(x=>x.handle!==p.handle&&x.team===p.team&&x.type===p.type).concat(P.filter(x=>x.handle!==p.handle&&x.team===p.team)).concat(P.filter(x=>x.handle!==p.handle)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,4);
 const imgs=p.images.slice(0,6);
 const arrows=imgs.length>1?`<button class="rb arr l" id="prevImg" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button class="rb arr r" id="nextImg" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>`:'';
 const variantFor=size=>p.variants.find(v=>p.sizeOpt<0||v.options[p.sizeOpt]===size);
 pv.innerHTML=`<div class="stage" id="stage">${arrows}${imgTag(imgs[0],p.title,'id="stageImg"')}</div>
 ${imgs.length>1?`<div class="thumbs" id="thumbs">${imgs.map((m,i)=>`<button data-i="${i}" aria-pressed="${i===0}" aria-label="Photo ${i+1}">${imgTag(m,'')}</button>`).join('')}</div>`:''}
 <div class="pc glass">
  <div class="row1"><h1>${esc(p.title)}</h1><span class="pr" id="price">${money(p.price)}</span></div>
  <div class="pills">
   <button class="pill mono" id="infoBtn" aria-expanded="false"><span>Info</span><span>+</span></button>
   ${p.sizes?`<label class="pill mono"><span>${esc(p.options[p.sizeOpt])}</span><select id="size" aria-label="${esc(p.options[p.sizeOpt])}"><option value="">Choose</option>${p.sizes.map(s=>{const v=variantFor(s);return `<option value="${esc(s)}" ${v&&!v.available?'disabled':''}>${esc(s)}${v&&!v.available?' · sold out':''}</option>`}).join('')}</select></label>`:`<div class="pill mono"><span>Size</span><span>One size</span></div>`}
  </div>
  <div class="info" id="info">${p.descriptionHtml||'<p style="margin:0">'+esc(p.description)+'</p>'}</div>
  ${p.col[0]?`<div class="pill mono" style="margin-top:10px"><span><span class="sw" style="background:${esc(p.col[1])}"></span>${esc(p.col[0])}</span><span>${esc((FS.teams[p.team]&&FS.teams[p.team].label)||p.type||'')}</span></div>`:''}
  ${p.so?`<button class="add caps" id="addBtn" data-open="join">Sold out · Notify me</button><p class="pre">${esc(S.soldOutNote||'Join the list and we will email you when this restocks.')}</p>`:`<button class="add caps" id="addBtn">Add to bag</button><p class="pre">${esc(S.shipNote||'')}</p>`}
 </div>
 <div class="more glass"><button class="caps" id="moreBtn" aria-expanded="false"><span>More like this</span><span>+</span></button>
  <div class="mlist" id="mlist">${rel.map(r=>`<button data-id="${esc(r.handle)}">${imgTag(img(r),'')}<div class="caps" style="font-size:10.5px">${esc(r.title)}</div></button>`).join('')}</div></div>`;
 koAll(pv);
 pv.classList.add('on');pv.scrollTop=0;document.body.dataset.view='pv';delete document.body.dataset.team;
 orbit.style.display='none';$('#hint').style.display='none';$('#grid').classList.remove('on');$('#vOrbit').parentElement.style.display='none';
 $('#menuIco').setAttribute('d','M6 6l12 12M18 6L6 18');$('#menuBtn').setAttribute('aria-label','Close product');
 document.title=p.title+' · '+(S.brand||'');
 $('#infoBtn').onclick=e=>{const o=$('#info').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.lastElementChild.textContent=o?'−':'+'};
 $('#moreBtn').onclick=e=>{const o=$('#mlist').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.lastElementChild.textContent=o?'−':'+'};
 $('#mlist').onclick=e=>{const b=e.target.closest('[data-id]');if(b)go(b.dataset.id)};
 const th=$('#thumbs');let cur=0;
 const show=i=>{cur=(i+imgs.length)%imgs.length;const im=$('#stageImg');im.classList.remove('flip');void im.offsetWidth;im.src=KO.get(imgs[cur])||imgs[cur];im.dataset.ko=imgs[cur];im.classList.add('flip');if(th)th.querySelectorAll('button').forEach((x,k)=>x.setAttribute('aria-pressed',k===cur))};
 if(th){th.onclick=e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)};$('#prevImg').onclick=()=>show(cur-1);$('#nextImg').onclick=()=>show(cur+1);
  let sx=null;const st=$('#stage');st.addEventListener('pointerdown',e=>{sx=e.clientX});st.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)show(e.clientX<sx?cur+1:cur-1);sx=null});
  pv.onkeydown=e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)}}else pv.onkeydown=null;
 const sel=$('#size');if(sel)sel.onchange=()=>{const v=variantFor(sel.value);if(v)$('#price').textContent=money(v.price)};
 if(!p.so)$('#addBtn').onclick=async()=>{
  if(sel&&!sel.value){sel.focus();sel.parentElement.style.boxShadow='0 0 0 2px var(--ink) inset';return}
  const v=variantFor(sel?sel.value:null)||p.variants[0];
  const b=$('#addBtn');b.disabled=true;b.textContent='Adding…';
  try{await fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({items:[{id:v.id,quantity:1}]})});await openBag()}catch(e){alert('Could not add to bag. Please try again.')}
  b.disabled=false;b.textContent='Add to bag';
 };
}
function closeProduct(){pv.classList.remove('on');pv.innerHTML='';$('#vOrbit').parentElement.style.display='';$('#menuIco').setAttribute('d','M12 5v14M5 12h14');$('#menuBtn').setAttribute('aria-label','Menu');document.title=S.brand||document.title;zoom=zt=1;delete document.body.dataset.team;setView(view);requestAnimationFrame(()=>{orbit.style.opacity=1})}

/* ---------- routing ---------- */
function go(id){location.hash=id}
function route(){const h=decodeURIComponent(location.hash.slice(1)),p=byId(h);closeAll();if(p){showProduct(p);return}if(pv.classList.contains('on'))closeProduct();setView(h==='shop'?'grid':(h===''?'orbit':view))}
addEventListener('hashchange',route);

/* ---------- menu ---------- */
const MENU=[['Shop all','shop']].concat(CATS.slice(1).map(c=>[(FS.teams[c]&&FS.teams[c].label)||c,'cat:'+c,FS.teams[c]?0:1])).concat([['hr']],(FS.menu||[]).map(m=>[m.label,m.go]),[['Bag','bag']]);
$('#menu').innerHTML=MENU.map(m=>m[0]==='hr'?'<hr>':`<button class="${m[2]?'sub':'caps'}" data-go="${esc(m[1])}">${esc(m[0])}</button>`).join('');
$('#menu').onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;const g=b.dataset.go;closeAll();
 if(g.startsWith('cat:')){cat=g.slice(4);view='grid';if(location.hash==='#shop')route();else location.hash='shop';renderGrid()}
 else if(g.startsWith('m:'))openModal(g.slice(2));else if(g.startsWith('url:'))location.href=g.slice(4);else if(g==='bag')openBag();
 else if(g==='shop'){cat='All';if(location.hash==='#shop')route();else location.hash='shop'}else go(g)};
$('#menuBtn').onclick=()=>{if(pv.classList.contains('on')){location.hash=view==='grid'?'shop':'';return}const o=!$('#menu').classList.contains('on');closeAll();if(o){$('#menu').classList.add('on');$('#menuIco').setAttribute('d','M5 12h14');$('#menuBtn').setAttribute('aria-expanded','true')}};

/* ---------- bag (Shopify cart) ---------- */
let cart={items:[],item_count:0,total_price:0};
async function loadCart(){try{cart=await (await fetch('/cart.js',{headers:{'Accept':'application/json'}})).json()}catch(e){}renderBag()}
function renderBag(){
 $('#bagN').textContent=cart.item_count||'';
 $('#lines').innerHTML=cart.items.length?cart.items.map((l,i)=>`<div class="ln"><img src="${esc(l.featured_image&&l.featured_image.url||l.image||'')}" alt=""><div><div class="caps" style="font-size:11.5px">${esc(l.product_title)}</div><div class="small">${esc(l.variant_title&&l.variant_title!=='Default Title'?l.variant_title:'')}</div><div class="q"><button data-q="${i+1}" data-d="${l.quantity-1}" aria-label="Fewer">−</button><span>${l.quantity}</span><button data-q="${i+1}" data-d="${l.quantity+1}" aria-label="More">+</button></div></div><strong>${money(l.final_line_price)}</strong></div>`).join(''):`<div class="empty"><p class="caps">Your bag is empty</p><p class="small">${esc(S.emptyBag||'')}</p></div>`;
 $('#bagFoot').style.display=cart.items.length?'':'none';$('#sub').textContent=money(cart.total_price)+' '+(cart.currency||'');
}
$('#lines').onclick=async e=>{const b=e.target.closest('[data-q]');if(!b)return;try{cart=await (await fetch('/cart/change.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({line:+b.dataset.q,quantity:+b.dataset.d})})).json()}catch(e){}renderBag()};
async function openBag(){closeAll();await loadCart();$('#bag').classList.add('on');$('#scrim').classList.add('on')}
$('#bagBtn').onclick=openBag;

/* ---------- popups ---------- */
function openModal(k){closeAll();const tpl=document.getElementById('m-'+k);if(!tpl)return;const m=$('#modal');
 m.innerHTML=`<div style="display:flex;justify-content:flex-end;margin:-6px -6px 0 0"><button class="x" data-close aria-label="Close">×</button></div>`+tpl.innerHTML;
 m.classList.add('on');$('#scrim').classList.add('on');const first=m.querySelector('input');if(first)first.focus()}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target.id==='scrim')closeAll();const o=e.target.closest('[data-open]');if(o)openModal(o.dataset.open);if(!e.target.closest('#menu')&&!e.target.closest('#menuBtn'))closeMenu()});
function closeMenu(){$('#menu').classList.remove('on');$('#menuBtn').setAttribute('aria-expanded','false');if(!pv.classList.contains('on'))$('#menuIco').setAttribute('d','M12 5v14M5 12h14')}
function closeAll(){closeMenu();['#bag','#modal','#scrim'].forEach(s=>$(s).classList.remove('on'))}
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#scrim').classList.contains('on')||$('#menu').classList.contains('on'))closeAll();else if(pv.classList.contains('on'))location.hash=view==='grid'?'shop':''}});
$('#chips').onclick=e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;renderGrid()}};
$('#cards').onclick=e=>{const b=e.target.closest('[data-id]');if(b)go(b.dataset.id)};
$('#vOrbit').onclick=()=>{location.hash='';setView('orbit')};
$('#vGrid').onclick=()=>{if(location.hash==='#shop')setView('grid');else location.hash='shop'};
$('#home').onclick=()=>{cat='All';location.hash='';setView('orbit')};

/* ---------- instagram carousel ---------- */
(function(){const t=$('#track');if(!t)return;const one=(FS.ig||[]).map(x=>`<a href="${esc(x.url||'#')}" target="_blank" rel="noopener"><img src="${esc(x.src)}" alt="${esc(x.alt||'')}" loading="lazy"></a>`).join('');t.innerHTML=one+one})();

if(/\/cart\/?$/.test(location.pathname))openBag();else loadCart();
if(/contact_posted=true/.test(location.search))setTimeout(()=>openModal('contact'),50);if(/customer_posted=true/.test(location.search))setTimeout(()=>openModal('join'),50);
if(FS.initialHandle&&byId(FS.initialHandle)&&!location.hash)location.hash=FS.initialHandle;else route();
})();
