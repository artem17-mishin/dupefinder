const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r))+' '+r;
const art=t=>{const D='<defs><linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#1b3a5e"/><stop offset=".35" stop-color="#4f7fb5"/><stop offset=".55" stop-color="#cfe2f7"/><stop offset="1" stop-color="#1b3a5e"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#b9d3f1"/><stop offset=".3" stop-color="#f4f9ff"/><stop offset="1" stop-color="#8fb0d6"/></linearGradient><linearGradient id="pk" x1="0" x2="1"><stop offset="0" stop-color="#b94a6a"/><stop offset=".4" stop-color="#e57a98"/><stop offset="1" stop-color="#8e2f4d"/></linearGradient><radialGradient id="sh"><stop offset="0" stop-color="#23466e" stop-opacity=".35"/><stop offset="1" stop-color="#23466e" stop-opacity="0"/></radialGradient></defs>';
 const S={
 lip:`<svg viewBox="0 0 120 200">${D}<ellipse cx="60" cy="188" rx="44" ry="8" fill="url(#sh)"/><rect x="34" y="96" width="52" height="84" rx="8" fill="url(#m)"/><rect x="34" y="92" width="52" height="8" fill="#e8d9a8"/><rect x="38" y="60" width="44" height="36" rx="5" fill="url(#gl)" stroke="#8fa7c4"/><path d="M42 60 L42 34 Q60 10 78 30 L78 60Z" fill="url(#pk)"/><path d="M50 56 L50 34 Q56 24 62 20" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="40" y="110" width="4" height="60" rx="2" fill="#fff" opacity=".35"/><text x="60" y="148" text-anchor="middle" font-family="Cormorant,serif" font-size="11" fill="#e8d9a8" letter-spacing="2">LUXE</text></svg>`,
 cream:`<svg viewBox="0 0 160 140">${D}<ellipse cx="80" cy="128" rx="62" ry="9" fill="url(#sh)"/><path d="M22 60 v52 q0 14 58 14 t58 -14 v-52z" fill="url(#gl)" stroke="#8fa7c4" stroke-width="2"/><ellipse cx="80" cy="60" rx="58" ry="14" fill="#eaf3fc" stroke="#8fa7c4" stroke-width="2"/><path d="M20 38 v22 q0 14 60 14 t60 -14 v-22z" fill="url(#m)"/><ellipse cx="80" cy="38" rx="60" ry="14" fill="#5d8cc0"/><ellipse cx="80" cy="36" rx="48" ry="9" fill="#8fb0d6"/><rect x="44" y="82" width="72" height="30" rx="4" fill="#fff" opacity=".9" stroke="#bcd4f2"/><text x="80" y="94" text-anchor="middle" font-family="Cormorant,serif" font-size="11" font-weight="700" fill="#2f7fc1" letter-spacing="2">CRÈME</text><text x="80" y="107" text-anchor="middle" font-family="Nunito,sans-serif" font-size="7" fill="#8fa7c4" letter-spacing="2">PARIS · 50 ML</text><path d="M30 70 v40" stroke="#fff" stroke-width="5" stroke-opacity=".6" stroke-linecap="round"/></svg>`,
 serum:`<svg viewBox="0 0 120 210">${D}<ellipse cx="60" cy="200" rx="40" ry="7" fill="url(#sh)"/><path d="M52 40 q8-34 16 0z" fill="#23466e"/><rect x="46" y="38" width="28" height="44" rx="6" fill="url(#m)"/><rect x="44" y="78" width="32" height="8" rx="3" fill="#e8d9a8"/><path d="M30 104 q0-18 16-18 h28 q16 0 16 18 v80 q0 12-14 12 h-32 q-14 0-14-12z" fill="url(#gl)" stroke="#8fa7c4" stroke-width="2"/><path d="M32 128 h56 v56 q0 10-12 10 h-32 q-12 0-12-10z" fill="#9cc4f0" opacity=".75"/><rect x="40" y="132" width="40" height="42" rx="3" fill="#fff" stroke="#bcd4f2"/><text x="60" y="150" text-anchor="middle" font-family="Cormorant,serif" font-size="10" font-weight="700" fill="#2f7fc1" letter-spacing="1.5">SERUM</text><text x="60" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="5.5" fill="#8fa7c4" letter-spacing="1">NIGHT REPAIR</text><rect x="36" y="100" width="5" height="80" rx="2" fill="#fff" opacity=".6"/></svg>`,
 gloss:`<svg viewBox="0 0 120 210">${D}<ellipse cx="60" cy="200" rx="36" ry="7" fill="url(#sh)"/><rect x="40" y="12" width="40" height="70" rx="10" fill="url(#m)"/><rect x="38" y="78" width="44" height="8" rx="3" fill="#e8d9a8"/><rect x="36" y="86" width="48" height="108" rx="16" fill="url(#gl)" stroke="#8fa7c4" stroke-width="2"/><rect x="42" y="110" width="36" height="74" rx="12" fill="url(#pk)" opacity=".85"/><path d="M48 112 v66" stroke="#fff" stroke-width="4" stroke-opacity=".6" stroke-linecap="round"/><text x="60" y="56" text-anchor="middle" font-family="Cormorant,serif" font-size="10" fill="#e8d9a8" letter-spacing="2" transform="rotate(-90 60 50)">GLOSS</text></svg>`,
 blush:`<svg viewBox="0 0 160 160">${D}<ellipse cx="80" cy="148" rx="60" ry="8" fill="url(#sh)"/><circle cx="80" cy="82" r="64" fill="url(#m)"/><circle cx="80" cy="82" r="58" fill="#dbe9fb"/><circle cx="80" cy="82" r="46" fill="url(#pk)"/><circle cx="80" cy="82" r="46" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M52 62 q14-18 36-14" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/><text x="80" y="88" text-anchor="middle" font-family="Cormorant,serif" font-size="14" font-weight="700" fill="#fff" letter-spacing="3">BLUSH</text></svg>`};
 return S[t]||S.lip};


// ===== Фото товаров: точное совпадение бренд + тип, иначе красивый рисунок =====
const IMG='image/';
const PHOTOS={
 cream:{'la mer':IMG+'Crème de la Mer/Crème de la Mer.jpg',cerave:IMG+'CERA VE/cera ve.jpg',nivea:IMG+'NIVEA/NIVEA.jpg',ponds:IMG+'Ponds/ponds.jpg',simple:IMG+'Simple/Simple.jpg','the ordinary':IMG+'The Ordinary/the ordinary.jpg'},
 serum:{'estee lauder':IMG+'Estée Lauder/Estée Lauder.jpg','the ordinary':IMG+'The Ordinary/Hyaluronic Acid 2% + B5.jpg',garnier:IMG+'Hydra Bomb Serum.jpg','the inkey list':IMG+'The Inkey List/Hyaluronic Acid Serum.jpg','revolution skincare':IMG+'Revolution/Hydrating Serum.jpg'},
 lip:{dior:IMG+'Dior/dior lip glow.jpg',nyx:IMG+'NUX/NYX lip oil.jpg'},
 gloss:{'fenty beauty':IMG+'FENTY BEAUTY/Gloss Bomb Fenty beauty.jpg',nyx:IMG+'NUX/NYX lip oil.jpg'}
};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,'').replace(/[^a-zа-яё0-9]+/g,' ').trim();
function photoFor(item,type){
 const p=(PHOTOS[type]||{})[norm(item.brand)];if(!p)return '';
 if(norm(item.brand)==='nyx'&&type==='lip'&&!/oil|gloss/i.test(item.name))return '';
 return p}
window.imgFail=img=>{const d=document.createElement('div');d.className=img.className+' art';d.innerHTML=art(img.dataset.type);img.replaceWith(d)};
function media(item,type,cls=''){const p=photoFor(item,type);
 return p?`<img class="${cls}" src="${encodeURI(p)}" alt="${item.name}" data-type="${type}" onerror="imgFail(this)">`:`<div class="${cls} art">${art(type)}</div>`}
const pct=(o,d)=>Math.round((1-d.price/o.price)*100);

function openProduct(o,d){
 const m=$('#product-modal'),save=pct(o,d);
 $('#modal-content').innerHTML=`
 <div class="pm-media">${media(d,o.type,'pm-img')}<span class="pm-badge">−${save}%</span></div>
 <div class="pm-info">
  <p class="pm-kicker">Бюджетный аналог · ${o.cat}</p>
  <h2>${d.name}</h2><p class="pm-brand">${d.brand}</p>
  <div class="pm-rate"><span>${'★'.repeat(Math.round(d.rating))}${'☆'.repeat(5-Math.round(d.rating))}</span> ${d.rating} / 5</div>
  <div class="pm-price"><b>$${d.price}</b><s>$${o.price}</s><em>экономия $${o.price-d.price}</em></div>
  <div class="pm-sim"><div><span>Сходство с оригиналом</span><b>${d.sim}%</b></div><div class="pm-bar"><i style="--w:${d.sim}%"></i></div></div>
  <p class="pm-desc">${d.description||'Доступная альтернатива в той же категории.'}</p>
  <div class="pm-specs">
   <div><span>Категория</span><b>${o.cat}</b></div>
   <div><span>Объём</span><b>${d.size||'На упаковке'}</b></div>
   <div class="wide"><span>Ключевые компоненты</span><b>${d.ingredients||'Смотрите состав производителя'}</b></div>
   <div class="wide"><span>Особенности</span><b>${d.benefit||'Повседневный уход'}</b></div>
  </div>
  <div class="pm-vs"><div class="pm-vs-img">${media(o,o.type,'pm-vs-i')}</div><div><span>Заменяет</span><b>${o.brand} ${o.name}</b><small>$${o.price} · ${'★'.repeat(Math.round(o.rating))} ${o.rating}</small></div></div>
  <div class="pm-actions"><a class="pm-buy" href="${d.shop}" target="_blank" rel="noopener">Где купить ↗</a><button type="button" class="pm-back" id="pm-back">Назад к аналогам</button></div>
  <p class="pm-fine">Сходство — ориентировочная оценка по назначению и эффекту, а не идентичность состава. Перед покупкой проверьте актуальный состав и подходит ли он вашей коже.</p>
 </div>`;
 m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
 $('#pm-back').onclick=closeProduct;$('#modal-content').querySelector('.pm-info').scrollTop=0;$('#modal-close').focus()}
function closeProduct(){const m=$('#product-modal');m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}

let cur=null,sortKey='sim',maxP=999;
// ===== результаты =====
function renderCards(){if(!cur)return;const m=cur;
 let list=m.dupes.filter(d=>d.price<=maxP).sort((a,b)=>sortKey==='price'?a.price-b.price:sortKey==='rating'?b.rating-a.rating:b.sim-a.sim);
 $('#count').textContent=`Показано ${list.length} из ${m.dupes.length}`;
 $('#cards').innerHTML=list.length?list.map((d,i)=>{return `<article class="pc" tabindex="0" role="button" aria-label="Открыть ${d.name}" style="animation-delay:${i*.07}s">
  <div class="pc-media">${media(d,m.type,'pc-img')}<span class="pc-badge">−${pct(m,d)}%</span><span class="pc-glare"></span></div>
  <div class="pc-body"><span class="pc-brand">${d.brand}</span><h3>${d.name}</h3>
  <div class="pc-meta"><span>${'★'.repeat(Math.round(d.rating))}${'☆'.repeat(5-Math.round(d.rating))}</span> ${d.rating}</div>
  <div class="pc-price"><b>$${d.price}</b><s>$${m.price}</s></div>
  <div class="pc-sim"><span>сходство ${d.sim}%</span><div class="pc-bar"><i style="--w:${d.sim}%"></i></div></div>
  <span class="pc-cta">Подробнее</span></div></article>`}).join(''):'<p class="none">Нет аналогов в таком бюджете — подвинь ползунок ✦</p>';
 $$('#cards .pc').forEach((el,i)=>{const d=list[i],open=()=>openProduct(m,d);
  el.addEventListener('click',open);el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target===el){e.preventDefault();open()}});
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--ry',((x-.5)*14)+'deg');el.style.setProperty('--rx',((.5-y)*12)+'deg');el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%')});
  el.addEventListener('mouseleave',()=>{el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')})})}
function show(m,scroll){cur=m;const mx=Math.max(...m.dupes.map(d=>d.price));const sl=$('#maxp');sl.max=mx;sl.value=mx;maxP=mx;$('#maxv').textContent='$'+mx;
 $('#lux').innerHTML=`<h2>${m.name}</h2><p class="meta">${m.brand} · ${m.cat} · ${stars(m.rating)}</p><p class="price">$${m.price}</p><p class="meta">Найдено аналогов: ${m.dupes.length} · экономия до ${Math.max(...m.dupes.map(d=>pct(m,d)))}%</p>`;
 $('#arch').innerHTML=media(m,m.type,'arch-img');
 $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.n===m.name));
 renderCards();$('#lux').classList.add('in');$('#arch').classList.add('in');
 if(scroll)nav('catalog')}
function go(q,scroll=true){q=(q||'').trim().toLowerCase();
 const m=q?PRODUCTS.find(p=>(p.name+' '+p.brand+' '+p.cat).toLowerCase().includes(q)):PRODUCTS[0];
 if(!m){$('#lux').innerHTML='<h2>Ничего не найдено</h2><p class="meta">Попробуйте Dior, La Mer, Fenty, YSL…</p>';$('#cards').innerHTML='';$('#arch').innerHTML='';$('#count').textContent='';return}
 show(m,scroll)}
$('#tabs').innerHTML=PRODUCTS.map(p=>`<button data-n="${p.name}"><b>${p.brand}</b><span>${p.name}</span></button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){const p=PRODUCTS.find(x=>x.name===b.dataset.n);$('#q').value='';$('#cards').classList.add('swap');setTimeout(()=>{show(p,false);$('#cards').classList.remove('swap')},200)}};
$('#sort').onclick=e=>{const b=e.target.closest('button');if(!b)return;sortKey=b.dataset.s;$$('#sort button').forEach(x=>x.classList.toggle('on',x===b));renderCards()};
$('#maxp').oninput=e=>{maxP=+e.target.value;$('#maxv').textContent='$'+maxP;renderCards()};

// ===== пара дня =====
const pairs=PRODUCTS.flatMap(o=>o.dupes.map(d=>({o,d}))).sort((a,b)=>b.d.sim-a.d.sim).slice(0,6);let di=0;
function drawDuel(){const {o,d}=pairs[di],s=pct(o,d),st=$('#duelStage');
 st.innerHTML=`<div class="dl lux"><div class="dl-img">${media(o,o.type,'dl-i')}</div><span class="dl-tag">люкс</span><b>${o.brand}</b><em>${o.name}</em><div class="dl-price"><s>$${o.price}</s></div></div>
 <div class="dl-mid"><div class="dl-pct" data-n="${s}">0%</div><div class="dl-arrow">→</div><small>сходство ${d.sim}%</small></div>
 <div class="dl dup" data-go="${o.name}"><div class="dl-img">${media(d,o.type,'dl-i')}</div><span class="dl-tag on">аналог</span><b>${d.brand}</b><em>${d.name}</em><div class="dl-price"><b>$${d.price}</b></div></div>`;
 st.classList.remove('in');void st.offsetWidth;st.classList.add('in');
 const el=st.querySelector('.dl-pct');let t=0;const id=setInterval(()=>{t+=s/24;if(t>=s){t=s;clearInterval(id)}el.textContent='−'+Math.round(t)+'%'},28);
 $('#duelDots').innerHTML=pairs.map((_,i)=>`<i class="${i===di?'on':''}" data-i="${i}"></i>`).join('')}
let duelT=setInterval(()=>{di=(di+1)%pairs.length;drawDuel()},5200);
$('#duelDots').onclick=e=>{const i=e.target.dataset.i;if(i!=null){di=+i;drawDuel();clearInterval(duelT)}};
$('#duelStage').onclick=e=>{const c=e.target.closest('[data-go]');if(c)go(c.dataset.go)};
drawDuel();
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});

$('#chips').innerHTML=[...new Set(PRODUCTS.map(p=>p.brand))].map(b=>`<span>${b}</span>`).join('');
$('#chips').onclick=e=>{if(e.target.tagName=='SPAN'){$('#q').value=e.target.textContent;go(e.target.textContent)}};
$('#f').onsubmit=e=>{e.preventDefault();$('#sug').style.display='none';go($('#q').value)};
$('#q').oninput=e=>{const v=e.target.value.trim().toLowerCase(),s=$('#sug');
 const r=v?PRODUCTS.filter(p=>(p.name+' '+p.brand).toLowerCase().includes(v)).slice(0,5):[];
 s.innerHTML=r.map(p=>`<div data-n="${p.name}">${p.name}<small>${p.brand}</small></div>`).join('');s.style.display=r.length?'block':'none'};
$('#sug').onclick=e=>{const d=e.target.closest('div[data-n]');if(d){$('#q').value=d.dataset.n;$('#sug').style.display='none';go(d.dataset.n)}};
document.addEventListener('click',e=>{if(!e.target.closest('.search'))$('#sug').style.display='none'});
$('#mq').innerHTML=[...PRODUCTS,...PRODUCTS].map(p=>`<span>${p.brand}</span><span>✦</span>`).join('');
const rows=PRODUCTS.flatMap(p=>p.dupes.map(d=>({a:p.brand+' '+p.name,b:d.brand,s:Math.round((1-d.price/p.price)*100)}))).sort((a,b)=>b.s-a.s).slice(0,7);
$('#bars').innerHTML=rows.map(r=>`<div class="bar rv"><span>${r.a} → ${r.b}</span><div class="tr"><div class="fl" data-w="${r.s}"></div></div><b>−${r.s}%</b></div>`).join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.fl').forEach(f=>f.style.width=f.dataset.w+'%');
 if(e.target.classList.contains('stats'))count();io.unobserve(e.target)}}),{threshold:.15});
$$('.rv,.stats').forEach(el=>io.observe(el));
function count(){$$('.st b').forEach(b=>{const n=+b.dataset.n,d=+(b.dataset.d||0),s=b.dataset.s||'';let t=0;const id=setInterval(()=>{t+=n/50;if(t>=n){t=n;clearInterval(id)}b.textContent=t.toFixed(d)+s},30)})}
const pet=$('#petals');const H=()=>pet.parentElement.offsetHeight;
for(let i=0;i<16;i++){const p=document.createElement('i');p.className='pt';const s=.7+Math.random()*.9,dur=16+Math.random()*12;
 p.style.cssText=`left:${Math.random()*100}%;--dx:${(Math.random()*160-80)|0}px;--s:${s};--h:${H()}px;animation-duration:${dur}s,${dur}s,${5+Math.random()*3}s;animation-delay:${-Math.random()*dur}s,${-Math.random()*dur}s,${-Math.random()*5}s`;pet.appendChild(p)}
addEventListener('resize',()=>$$('.pt').forEach(p=>p.style.setProperty('--h',H()+'px')));
const st=$('#stamp');document.addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);st.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`;
 $$('.d').forEach((d,i)=>d.style.translate=`${x*(14+i*6)}px ${y*(10+i*5)}px`);
 if(Math.random()<.25){const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),900)}});
let k=0;const sl=$$('.slide'),dt=$$('.dots i');setInterval(()=>{sl[k].classList.remove('on');dt[k].classList.remove('on');k=(k+1)%sl.length;sl[k].classList.add('on');dt[k].classList.add('on')},4000);

const PAGES=['home','catalog','saving','reviews'];
let page=null,turning=false;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function showPage(id){PAGES.forEach(p=>$('#p-'+p).classList.toggle('on',p===id));page=id;
 document.querySelectorAll('.pg.on .rv').forEach(e=>e.classList.add('in'))}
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
showPage(PAGES.includes(location.hash.slice(2))?location.hash.slice(2):'home');

go('',false);

$('#modal-close').addEventListener('click',closeProduct);
$('#product-modal').addEventListener('click',e=>{if(e.target.id==='product-modal')closeProduct()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeProduct()}});

const guide=document.querySelector('#guide');let helpFocus=null;
function openGuide(){helpFocus=document.activeElement;guide.classList.add('open');guide.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');document.querySelector('.guide-paper').scrollTop=0;document.querySelector('#guide-close').focus()}
function closeGuide(){guide.classList.remove('open');guide.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');if(helpFocus)helpFocus.focus()}
document.querySelector('#help-open').onclick=openGuide;document.querySelector('#guide-close').onclick=closeGuide;
guide.addEventListener('click',e=>{if(e.target===guide)closeGuide()});
document.querySelector('#guide-go').onclick=()=>{closeGuide();nav('home');setTimeout(()=>{document.querySelector('#q').focus();document.querySelector('#q').scrollIntoView({block:'center',behavior:'smooth'})},1400)};
document.addEventListener('keydown',e=>{if(!guide.classList.contains('open'))return;if(e.key==='Escape')closeGuide();if(e.key==='Tab'){const els=[...guide.querySelectorAll('button,a,input')],first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});

// Mobile: subtle tap feedback and staggered cards, no desktop redesign.
(function mobileEdition(){const mq=matchMedia('(max-width:820px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 document.addEventListener('pointerup',e=>{if(!mq.matches||reduced.matches)return;const t=e.target.closest('button,.pc,.tabs a');if(!t)return;t.classList.remove('mobile-press');void t.offsetWidth;t.classList.add('mobile-press');setTimeout(()=>t.classList.remove('mobile-press'),350)});
 const cards=document.querySelector('#cards');const animate=()=>{if(!mq.matches||reduced.matches)return;cards.querySelectorAll('.pc').forEach((el,i)=>{el.style.setProperty('--mi',Math.min(i,5)*55+'ms');el.classList.add('mobile-in');setTimeout(()=>el.classList.remove('mobile-in'),1000)})};
 new MutationObserver(animate).observe(cards,{childList:true});animate();
 function current(){const hash=location.hash||'#/home';document.querySelectorAll('.nav .links a').forEach(a=>a.classList.toggle('mobile-current',a.getAttribute('href')===hash))}addEventListener('hashchange',current);current();
 const updatePetals=()=>{document.querySelectorAll('#petals .pt').forEach((el,i)=>{if(mq.matches&&i>=6)el.style.display='none'})};updatePetals();
})();
