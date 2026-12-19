// Категориите и марките са от менюто на nepalflooring.com към 10.12.2026.
const IC={s:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',c:'<path d="M5 8h14l1 12H4z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/>',m:'<path d="M3 8h18M3 16h18"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const MENU=[
['Ламинат','room/294.jpg','laminat',{'Марка':['Quick-Step','Classen','Egger','Kaindl','Kronopol','Kronospan','Kronotex','Finsa','Krono Original'],'Вид':['Рибена кост и шеврон','Влагоустойчив','За подово отопление','Широка дъска'],'Дебелина':['7 мм','8 мм','8,5 мм','9 мм','10 мм','12 мм']}],
['Трислоен паркет','room/3730.jpg','trisloen',{'Марка':['Barlinek','BOEN','Ter Hürne','Intasa','The Twelve','Floorart','Quick-Step'],'Вид':['Дъбов трислоен и многослоен','Рибена кост','Шеврон','Монтаж с лепене']}],
['Винил и SPC','room/2591.jpg','spc',{'SPC':['Arbiton SPC','Kaindl SPC','Floor V','Ultimate SPC Floors','SPC Wood Silent'],'VOX':['Viterra','Rega рибена кост','Rigio by VOX'],'LVT':['Quick-Step винил','LVT Aspecta','Vintra SPC рибена кост']}],
['Рибена кост','room/310.jpg','ribena',{'Материал':['Ламинат рибена кост','SPC рибена кост','Трислоен рибена кост','Шеврон']}],
['Стенни декори','room/3428.jpg','',{'Панели':['МДФ ламперия','PVC ламперия','SPC стенни панели','MPC модулни панели']}],
['Аксесоари','p/3235.jpg','',{'Первази':['МДФ','PVC','Cubu','Vilo PVC','VOX Espumo','Doellken','Barlinek дървени'],'За монтажа':['Лайсни и профили','Подложки за под','Лепила и силикони']}],
['Монтаж','room/2593.jpg','',{'Услуги':['Монтаж на ламинат','Монтаж на винил','Монтаж на трислоен паркет','Саморазливна замазка']}]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Без продуктите, които нямат годна снимка (склад, повторена, реклама с хора)
const P=window.PRODUCTS.filter(p=>!['1674','4273','1606','2182'].includes(p.id)),by=id=>P.find(p=>p.id===id);
const num=n=>n.toFixed(2).replace('.',',');
const MAT={spc:'SPC винил',laminat:'Ламинат',trisloen:'Трислоен паркет',ribena:'Ламинат',aksesoari:'Аксесоари'};
const meta=p=>[p.brand,MAT[p.cat],...p.spec.split(' · ')].filter(Boolean).join(', ').replace(/ мм/g,'\u00a0мм');
const card=p=>`<article class="p"><div class="ph"><img loading="lazy" src="img/${p.img}" alt="${p.name}"><button class="add" data-add aria-label="Добави ${p.name} в количката">В количката</button></div><h3>${p.name}</h3><div class="mu">${meta(p)}</div><div class="pr${p.old?' sale':''}">${num(p.price)}\u00a0€${p.unit}${p.old?`<s>${num(p.old)}\u00a0€</s>`:''}</div></article>`;
const href=c=>c?`katalog.html?v=${c}`:'#';
$('header').innerHTML=`<div class="bar w"><a class="logo" href="index.html"><img src="img/logo.png" alt="">Непал Флоринг</a><nav class="nav" aria-label="Категории">${MENU.map(([t,im,c,g])=>`<div class="ni"><button aria-expanded="false">${t}</button><div class="mp"><div class="w">${Object.entries(g).map(([h,l])=>`<div><b>${h}</b><ul>${l.map(x=>`<li><a href="${href(c)}">${x}</a></li>`).join('')}</ul></div>`).join('')}<a class="all" href="${href(c)}"><img loading="lazy" src="img/${im}" alt=""><span class="lnk">${t==='Монтаж'?'Всичко за монтажа':'Виж всички'}</span></a></div></div></div>`).join('')}</nav>
<div class="ic"><a class="tel" href="tel:+359876665251" aria-label="Обади се: 087 666 5251"><span>087 666 5251</span><svg class="ph-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg></a><button id="sb" aria-label="Търсене" aria-expanded="false">${ic('s')}</button><button id="cart" aria-label="Количка">${ic('c')}<span>0</span></button><button class="burger" aria-label="Меню" aria-expanded="false">${ic('m')}</button></div></div>
<div class="find"><div class="w"><input type="search" placeholder="Декор, марка или дебелина" aria-label="Търсене"><ul></ul></div></div>`;
$('footer').innerHTML=`<div class="w"><div class="fg"><div><div class="logo"><img src="img/logo.png" alt="">Непал Флоринг</div></div><div><b>Продукти</b><ul>${MENU.slice(0,6).map(m=>`<li><a href="${href(m[2])}">${m[0]}</a></li>`).join('')}</ul></div><div><b>Помощ</b><ul>${['Доставка','Връщане','Монтаж','Общи условия'].map(x=>`<li><a href="#">${x}</a></li>`).join('')}</ul></div><div><b>Контакти</b><ul><li><a href="tel:+359876665251">087 666 5251</a></li><li><a href="mailto:nepalflooringshop@gmail.com">nepalflooringshop@gmail.com</a></li><li>ул. „Сребърна“ 15, София</li></ul></div></div><p class="fn">Макет. Продуктите и цените са от nepalflooring.com към 10.12.2026.</p></div>`;
const small=matchMedia('(max-width:1240px)'),nav=$('.nav'),find=$('.find');let tm;
const open=n=>$$('.ni').forEach(x=>{x.classList.toggle('on',x===n);x.firstChild.setAttribute('aria-expanded',x===n)});
$$('.ni').forEach(n=>{
 n.onpointerenter=e=>{if(!small.matches&&e.pointerType==='mouse'){clearTimeout(tm);tm=setTimeout(()=>open(n),110)}};
 n.onpointerleave=e=>{if(!small.matches&&e.pointerType==='mouse'){clearTimeout(tm);tm=setTimeout(()=>open(),200)}};
 n.firstChild.onclick=e=>{if(small.matches||e.pointerType!=='mouse')open(n.classList.contains('on')?null:n)};
});
const search=o=>{find.classList.toggle('on',o);$('#sb').setAttribute('aria-expanded',o);if(o)$('input',find).focus()};
$('#sb').onclick=()=>{nav.classList.remove('open');search(!find.classList.contains('on'))};
$('.burger').onclick=e=>{search(false);e.currentTarget.setAttribute('aria-expanded',nav.classList.toggle('open'))};
$('input',find).oninput=e=>{const q=e.target.value.trim().toLowerCase(),r=q.length<2?[]:P.filter(p=>(p.name+' '+meta(p)).toLowerCase().replace(/\u00a0/g,' ').includes(q)).slice(0,5);
 $('ul',find).innerHTML=q.length<2?'':r.length?r.map(p=>`<li><a href="${href(p.cat==='aksesoari'?'':p.cat)}"><img src="img/${p.img}" alt=""><span>${p.name}</span><span>${num(p.price)}\u00a0€</span></a></li>`).join(''):'<li class="mu">Няма такъв продукт в макета.</li>'};
addEventListener('keydown',e=>{if(e.key==='Escape'){open();nav.classList.remove('open');search(false)}});
let cart=0;
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');
 if(a){$('#cart span').textContent=++cart;a.textContent='Добавено';setTimeout(()=>a.textContent='В количката',1300)}
 if(e.target.closest('a[href="#"]'))e.preventDefault()});
