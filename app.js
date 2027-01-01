const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,'').replace(/[^a-zа-яё0-9]+/g,' ').trim();
const lbl=(b,n)=>norm(n).startsWith(norm(b))?n:b+' '+n;
const pct=(o,d)=>Math.round((1-d.price/o.price)*100);
const IMG='image/';
const PHOTOS={
 cream:{'la mer':IMG+'Crème de la Mer/Crème de la Mer.jpg',cerave:IMG+'CERA VE/cera ve.jpg',nivea:IMG+'NIVEA/NIVEA.jpg',ponds:IMG+'Ponds/ponds.jpg',simple:IMG+'Simple/Simple.jpg','the ordinary':IMG+'The Ordinary/the ordinary.jpg'},
 serum:{'estee lauder':IMG+'Estée Lauder/Estée Lauder.jpg','the ordinary':IMG+'The Ordinary/Hyaluronic Acid 2% + B5.jpg',garnier:IMG+'Hydra Bomb Serum.jpg','the inkey list':IMG+'The Inkey List/Hyaluronic Acid Serum.jpg','revolution skincare':IMG+'Revolution/Hydrating Serum.jpg'},
 lip:{dior:IMG+'Dior/dior lip glow.jpg',nyx:IMG+'NUX/NYX lip oil.jpg'},
 gloss:{'fenty beauty':IMG+'FENTY BEAUTY/Gloss Bomb Fenty beauty.jpg',nyx:IMG+'NUX/NYX lip oil.jpg'}};
const MOOD_EXTRA=[IMG+'GLOW ME/GLOW ME.jpg',IMG+'VIVIEN SABO/Vivienne sabo.jpg'];
function photoFor(item,type){const p=(PHOTOS[type]||{})[norm(item.brand)];if(!p)return '';
 if(norm(item.brand)==='nyx'&&type==='lip'&&!/oil|gloss/i.test(item.name))return '';return p}
window.imgFail=img=>{const d=document.createElement('div');d.className=(img.className||'')+' ph';d.textContent=img.dataset.brand||'';img.replaceWith(d)};
function media(item,type,cls=''){const p=photoFor(item,type),b=(item.brand||'').replace(/"/g,'');
 return p?`<img class="${cls}" src="${encodeURI(p)}" alt="${b} ${item.name}" data-brand="${b}" onerror="imgFail(this)">`:`<div class="${cls} ph">${b}</div>`}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}

let cur=null,sortKey='sim',maxP=999,page=null,turning=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- каталог ---- */
function renderCards(){if(!cur)return;const m=cur;
 const list=m.dupes.filter(d=>d.price<=maxP).sort((a,b)=>sortKey==='price'?a.price-b.price:sortKey==='rating'?b.rating-a.rating:b.sim-a.sim);
 $('#cards').innerHTML=list.length?list.map((d,i)=>`<article class="pc" tabindex="0" role="button" aria-label="Открыть ${d.name}" style="animation-delay:${i*.05}s">
  <div class="pc-media">${media(d,m.type,'pc-img')}<span class="badge">−${pct(m,d)}%</span></div>
  <div class="pc-b"><div class="pc-brand">${d.brand}</div><h3>${d.name}</h3>
  <div class="pc-row"><b>$${d.price}</b><s>$${m.price}</s><span>сходство ${d.sim}%</span></div>
  <div class="pc-sub"><i>${stars(d.rating)}</i> ${d.rating}</div></div></article>`).join(''):'<p class="none">В таком бюджете двойников нет — подвинь ползунок ✿</p>';
 $$('#cards .pc').forEach((el,i)=>{const open=()=>openProduct(m,list[i]);el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}})}
function show(m){cur=m;const mx=Math.max(...m.dupes.map(d=>d.price));const sl=$('#maxp');sl.max=mx;sl.value=mx;maxP=mx;$('#maxv').textContent='$'+mx;
 const best=Math.max(...m.dupes.map(d=>pct(m,d)));
 $('#lux').innerHTML=`<div class="lux-img">${media(m,m.type)}</div><div><small>твоя мечта · ${m.brand}</small><h2>${m.name}</h2><p>${m.cat} · ${m.dupes.length} двойников · экономия до ${best}%</p></div><div class="lux-p"><b>$${m.price}</b><span>цена мечты</span></div>`;
 $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.n===m.name));renderCards()}
function go(q,open=true){q=(q||'').trim().toLowerCase();
 const m=q?PRODUCTS.find(p=>(p.name+' '+p.brand+' '+p.cat).toLowerCase().includes(q)):PRODUCTS[0];
 if(!m){toast('Пока не нашли такое ✿ попробуй Dior, La Mer или Fenty');return}
 show(m);if(open)nav('catalog')}
$('#tabs').innerHTML=PRODUCTS.map(p=>`<button role="tab" data-n="${p.name}"><b>${p.brand}</b><span>${p.name.replace(p.brand,'').trim()||p.name}</span></button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){const p=PRODUCTS.find(x=>x.name===b.dataset.n);$('#cards').classList.add('swap');setTimeout(()=>{show(p);$('#cards').classList.remove('swap')},180)}};
$('#sort').onchange=e=>{sortKey=e.target.value;renderCards()};
$('#maxp').oninput=e=>{maxP=+e.target.value;$('#maxv').textContent='$'+maxP;renderCards()};

/* ---- модалка ---- */
function openProduct(o,d){const save=pct(o,d),m=$('#product-modal');
 $('#modal-content').innerHTML=`<div class="pm-media">${media(d,o.type)}<img class="pm-daisy" src="assets/daisy.svg" alt=""></div>
 <div class="pm-info"><p class="pm-k">двойник для ${o.brand} ${o.name} ♡</p><h2>${d.name}</h2><p class="pm-brand">${d.brand}</p>
 <div class="pm-rate">${stars(d.rating)}<em>${d.rating} / 5</em></div>
 <div class="pm-price"><b>$${d.price}</b><s>$${o.price}</s><em>−${save}% · экономия $${o.price-d.price}</em></div>
 <div class="sim"><div><span>Сходство с оригиналом</span><b>${d.sim}%</b></div><div class="tr"><i style="--w:${d.sim}%"></i></div></div>
 <p class="pm-desc">${d.description||'Доступная альтернатива в той же категории.'}</p>
 <dl class="specs"><div><dt>Категория</dt><dd>${o.cat}</dd></div><div><dt>Объём</dt><dd>${d.size||'см. на упаковке'}</dd></div><div><dt>Ключевые компоненты</dt><dd>${d.ingredients||'см. состав производителя'}</dd></div><div><dt>Эффект</dt><dd>${d.benefit||'Повседневный уход'}</dd></div></dl>
 <a class="pm-buy" href="${d.shop}" target="_blank" rel="noopener">Где купить ↗</a>
 <p class="pm-fine">Сходство — ориентировочная оценка по назначению и эффекту, а не идентичность состава. Проверяйте актуальный состав и цену в магазине.</p></div>`;
 m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');$('#modal-close').focus()}
function closeProduct(){const m=$('#product-modal');m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
$('#modal-close').onclick=closeProduct;$('#product-modal').onclick=e=>{if(e.target.id==='product-modal')closeProduct()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProduct()});

/* ---- главная ---- */
$('#chips').innerHTML=[...new Set(PRODUCTS.map(p=>p.brand))].map(b=>`<span>${b}</span>`).join('');
$('#chips').onclick=e=>{if(e.target.tagName==='SPAN'){$('#q').value=e.target.textContent;go(e.target.textContent)}};
const nDupes=PRODUCTS.reduce((s,p)=>s+p.dupes.length,0),best=Math.max(...PRODUCTS.flatMap(p=>p.dupes.map(d=>pct(p,d))));
$('#stat').textContent=`✿ ${PRODUCTS.length} люксовых мечт · ${nDupes} бюджетных двойников · экономия до ${best}% ✿`;
$('#f').onsubmit=e=>{e.preventDefault();$('#sug').style.display='none';go($('#q').value)};
$('#q').oninput=e=>{const v=e.target.value.trim().toLowerCase(),s=$('#sug');const r=v?PRODUCTS.filter(p=>(p.name+' '+p.brand).toLowerCase().includes(v)).slice(0,5):[];
 s.innerHTML=r.map(p=>`<div data-n="${p.name}">${p.name}<small>${p.brand}</small></div>`).join('');s.style.display=r.length?'block':'none'};
$('#sug').onclick=e=>{const d=e.target.closest('div[data-n]');if(d){$('#q').value=d.dataset.n;$('#sug').style.display='none';go(d.dataset.n)}};
document.addEventListener('click',e=>{if(!e.target.closest('.search'))$('#sug').style.display='none'});
(function board(){const seen=new Set(),tiles=[];
 PRODUCTS.forEach(o=>{const all=[{it:o,lab:`${o.brand} ${o.name}`,sub:'от $'+Math.min(...o.dupes.map(d=>d.price))+' · аналоги'},...o.dupes.map(d=>({it:d,lab:lbl(d.brand,d.name),sub:'вместо '+o.brand+' · $'+d.price}))];
  all.forEach(x=>{const p=photoFor(x.it,o.type);if(p&&!seen.has(p)){seen.add(p);tiles.push({p,o,lab:x.lab,sub:x.sub})}})});
 MOOD_EXTRA.forEach(p=>tiles.push({p,o:null}));
 const order=[];const a=tiles.filter((_,i)=>i%2===0),b=tiles.filter((_,i)=>i%2===1);while(a.length||b.length){if(a.length)order.push(a.shift());if(b.length)order.push(b.shift())}
 $('#masonry').innerHTML=order.map((t,i)=>`<figure class="tile rv ${t.o?'':'plain'}" ${t.o?`data-o="${t.o.name}"`:''}><img src="${encodeURI(t.p)}" alt="${t.lab||'Косметика'}" onerror="this.closest('.tile').remove()">${t.o?`<figcaption><b>${t.lab}</b><span>${t.sub}</span></figcaption>`:''}</figure>`).join('');
 $('#masonry').onclick=e=>{const f=e.target.closest('.tile[data-o]');if(f)go(f.dataset.o)}})();

/* ---- лепестки (только в шапках страниц) ---- */
function petals(box,N){if(!box||reduce)return;const fh=(box.parentElement.offsetHeight||700)+70;box.style.setProperty('--fh',fh+'px');
 for(let i=0;i<N;i++){const f=Math.random()<.55?'petal-blue.svg':'petal-white.svg',w=13+Math.random()*13,dur=17+Math.random()*12;
  const im=document.createElement('img');im.src='assets/'+f;im.alt='';im.className='pt';
  im.style.cssText=`left:${Math.random()*100}%;width:${w}px;--fh:${fh}px;--dx:${(Math.random()*200-100)|0}px;--r0:${(Math.random()*360)|0}deg;--o:.8;animation-duration:${dur}s,${dur}s,${5+Math.random()*4}s,${dur*(.6+Math.random())}s;animation-delay:${-Math.random()*dur}s,${-Math.random()*dur}s,${-Math.random()*6}s,0s`;
  box.appendChild(im)}}
petals($('#petalsH'),innerWidth<600?6:11);
document.addEventListener('mousemove',e=>{if(reduce)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('.hero .dz,.hero .bow').forEach((d,i)=>d.style.translate=`${x*(10+i*6)}px ${y*(8+i*4)}px`)});

/* ---- объём: наклон карточек и фото за курсором ---- */
function tilt(e){const el=e.target.closest('.pc,.tile');if(!el||reduce)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 el.style.setProperty('--ry',((x-.5)*12).toFixed(1)+'deg');el.style.setProperty('--rx',((.5-y)*10).toFixed(1)+'deg')}
function untilt(e){const el=e.target.closest&&e.target.closest('.pc,.tile');if(el){el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')}}
document.addEventListener('mousemove',tilt);document.addEventListener('mouseout',untilt);
addEventListener('scroll',()=>{if(reduce)return;const y=scrollY;$$('.hero .bq-l,.hero .bq-r,.hero .cloud').forEach((d,i)=>d.style.translate=`0 ${(y*(.06+i*.02)).toFixed(1)}px`)},{passive:true});

/* ---- страницы + перелистывание ---- */
const PAGES=['home','catalog'];
function showPage(id){PAGES.forEach(p=>$('#p-'+p).classList.toggle('on',p===id));page=id;
 $$('.links a,.navbtn').forEach(a=>a.classList.toggle('cur',a.dataset.p===id));document.title=(id==='home'?'Dupe Finder — бюджетные аналоги люксовой косметики':'Каталог — Dupe Finder')}
const CN=(()=>{const x=-.36,y=-.93,L=Math.hypot(x,y);return [x/L,y/L]})();
function clipPoly(pts,f){const out=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],fa=f(a),fb=f(b);if(fa>=0)out.push(a);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
const polyCss=p=>p.length<3?'polygon(0 0,0 0,0 0)':'polygon('+p.map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join(',')+')';
function setCurl(c,t){const W=c.W,H=c.H,n=CN,u=p=>n[0]*(p[0]-W)+n[1]*(p[1]-H);
 const umax=Math.max(u([0,0]),u([W,0]),u([0,H])),s=umax*1.05*t,rect=[[0,0],[W,0],[W,H],[0,H]];
 const vis=clipPoly(rect,p=>u(p)-s),rem=clipPoly(rect,p=>s-u(p));
 const fl=rem.map(p=>{const d=2*(s-u(p));return [p[0]+d*n[0],p[1]+d*n[1]]});
 c.page.style.clipPath=polyCss(vis);c.flap.style.clipPath=polyCss(fl);
 const ang=Math.atan2(n[0],-n[1])*180/Math.PI,Lg=Math.abs(W*n[0])+Math.abs(H*n[1]);
 const st=[W/2-n[0]*Lg/2,H/2-n[1]*Lg/2],d=n[0]*(W-st[0])+n[1]*(H-st[1])+s;
 c.flap.style.background=`linear-gradient(${ang}deg,transparent ${d-2}px,#b7cbe3 ${d}px,#e6eff9 ${d+26}px,#fbfdff ${d+Math.max(90,s*.9)}px)`}
function makeCurl(el){const hb=$('.head').getBoundingClientRect().bottom,pr=el.getBoundingClientRect();
 const c=document.createElement('div');c.className='curl';c.style.top=Math.max(0,hb)+'px';
 c.innerHTML='<div class="cl-pw"><div class="cl-page"><div class="sheet-in"></div></div></div><div class="cl-fw"><div class="cl-flap"></div></div>';
 const cl=el.cloneNode(true);cl.classList.add('on');cl.removeAttribute('id');cl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));cl.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
 const si=c.querySelector('.sheet-in');si.appendChild(cl);si.style.transform=`translateY(${pr.top-Math.max(0,hb)}px)`;
 document.body.appendChild(c);c.page=c.querySelector('.cl-page');c.flap=c.querySelector('.cl-flap');c.W=c.clientWidth;c.H=c.clientHeight;return c}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function animateCurl(c,from,to,ms,done){const t0=performance.now();setCurl(c,from);
 (function f(now){const p=Math.min(1,(now-t0)/ms),t=from+(to-from)*ease(p);setCurl(c,t);if(p<1)requestAnimationFrame(f);else done()})(t0)}
function navigate(id){if(!PAGES.includes(id))id='home';if(id===page)return;
 if(page===null||reduce){showPage(id);scrollTo(0,0);return}
 if(turning)return;turning=true;
 const from=page,fwd=PAGES.indexOf(id)>PAGES.indexOf(from);
 const shade=document.createElement('div');shade.className='sheet-shade '+(fwd?'fwd':'back');document.body.appendChild(shade);
 if(fwd){const c=makeCurl($('#p-'+from));setCurl(c,0);showPage(id);scrollTo(0,0);animateCurl(c,0,1,1250,()=>{c.remove();shade.remove();turning=false})}
 else{scrollTo(0,0);const c=makeCurl($('#p-'+id));setCurl(c,1);animateCurl(c,1,0,1250,()=>{showPage(id);scrollTo(0,0);c.remove();shade.remove();turning=false})}}
function nav(id){if(location.hash==='#/'+id)navigate(id);else location.hash='#/'+id}
addEventListener('hashchange',()=>navigate(location.hash.replace('#/','')||'home'));
document.addEventListener('click',e=>{const n=e.target.closest('[data-nav]');if(n){e.preventDefault();nav(n.dataset.nav)}});
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.classList.remove('rv','in'),1000)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
go('',false);showPage(location.hash.replace('#/','')==='catalog'?'catalog':'home');
