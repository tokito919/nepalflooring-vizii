// Общ код за трите визии: меню, продуктови карти, табове, количка.
// Категориите и марките са от менюто на nepalflooring.com към 10.12.2026.
window.MENU = [
  { key: 'laminat', title: 'Ламиниран паркет', img: 'room/294.jpg', cols: [
    { h: 'По марка', items: ['Quick-Step', 'Classen', 'Egger', 'Kaindl', 'Kronopol', 'Kronospan', 'Kronotex', 'Finsa', 'Krono Original'] },
    { h: 'По вид', items: ['Рибена кост и шеврон', 'Влагоустойчив ламинат', 'За подово отопление', 'Широка дъска'] },
    { h: 'По дебелина', items: ['7 мм', '8 мм', '8,5 мм', '9 мм', '10 мм', '12 мм'] } ] },
  { key: 'trisloen', title: 'Трислоен паркет', img: 'room/1121.jpg', cols: [
    { h: 'По марка', items: ['Barlinek', 'BOEN', 'Ter Hürne', 'Intasa', 'The Twelve', 'Floorart', 'Quick-Step'] },
    { h: 'По вид', items: ['Дъбов трислоен и многослоен', 'Рибена кост', 'Шеврон', 'Монтаж с лепене'] } ] },
  { key: 'spc', title: 'Винил LVT и SPC', img: 'room/2591.jpg', cols: [
    { h: 'SPC', items: ['Arbiton SPC', 'Kaindl SPC', 'Floor V', 'Ultimate SPC Floors', 'SPC Wood Silent'] },
    { h: 'VOX', items: ['Viterra', 'Rega рибена кост', 'Rigio by VOX'] },
    { h: 'Още', items: ['Quick-Step винил', 'LVT Aspecta', 'Vintra SPC рибена кост'] } ] },
  { key: 'ribena', title: 'Рибена кост и шеврон', img: 'room/1093.jpg', cols: [
    { h: 'Материал', items: ['Ламинат рибена кост', 'SPC рибена кост', 'Трислоен рибена кост', 'Шеврон'] } ] },
  { key: 'estestven', title: 'Естествен паркет', img: 'room/1106.jpg', cols: [
    { h: 'Видове', items: ['Масивен дъб', 'Лакиран паркет', 'Декинг'] } ] },
  { key: 'aksesoari', title: 'Аксесоари', img: 'p/3227.jpg', cols: [
    { h: 'Первази', items: ['МДФ', 'PVC', 'Cubu', 'Vilo PVC', 'Ktex1', 'VOX Espumo', 'Doellken', 'Barlinek дървени'] },
    { h: 'Монтаж', items: ['Лайсни и профили', 'Подложки за под', 'Лепила и силикони', 'Подложки за мебели'] } ] },
  { key: 'steni', title: 'Стенни декори', img: 'room/3428.jpg', cols: [
    { h: 'Панели', items: ['МДФ ламперия', 'PVC ламперия', 'SPC стенни панели', 'MPC модулни панели'] } ] },
  { key: 'uslugi', title: 'Монтаж', img: 'room/304.jpg', cols: [
    { h: 'Услуги', items: ['Монтаж на ламинат', 'Монтаж на винил', 'Монтаж на трислоен паркет', 'Саморазливна замазка', 'Безплатен монтаж'] } ] }
];

(function () {
  const P = window.PRODUCTS || [];
  const fmt = n => n.toFixed(2).replace('.', ',') + ' €';
  const pct = p => Math.round((1 - p.price / p.old) * 100);

  function card(p) {
    const sale = p.old ? `<span class="b-sale">-${pct(p)}%</span>` : '';
    const old = p.old ? `<s>${fmt(p.old)}</s>` : '';
    return `<article class="pc">
      <a class="pc-img" href="#"><img loading="lazy" src="../img/${p.img}" alt="${p.name}">${sale}</a>
      <button class="pc-fav" aria-label="Любими">♡</button>
      <div class="pc-body">
        <span class="pc-brand">${p.brand || '&nbsp;'}</span>
        <a class="pc-name" href="#">${p.name}</a>
        <span class="pc-spec">${p.spec || '&nbsp;'}</span>
        <div class="pc-price"><b>${fmt(p.price)}<small>${p.unit}</small></b>${old}</div>
        <button class="pc-add" data-add>В количката</button>
      </div></article>`;
  }

  const filters = {
    promo: p => p.old, laminat: p => p.cat === 'laminat', trisloen: p => p.cat === 'trisloen',
    spc: p => p.cat === 'spc', ribena: p => p.cat === 'ribena' || /рибена/i.test(p.name),
    aksesoari: p => p.cat === 'aksesoari', all: () => true,
    nov: p => ['2582', '2591', '2599', '3730', '3245', '1093', '1121', '3176', '2309', '310'].includes(p.id)
  };
  window.renderProducts = function (el, key, limit) {
    const list = P.filter(filters[key] || filters.all).slice(0, limit || 10);
    el.innerHTML = list.map(card).join('');
  };
  window.countCat = key => P.filter(filters[key] || filters.all).length;

  document.querySelectorAll('[data-products]').forEach(el =>
    renderProducts(el, el.dataset.products, +el.dataset.limit || 10));

  // Табове
  document.querySelectorAll('[data-tabs]').forEach(box => {
    const grid = box.querySelector('[data-tab-grid]');
    box.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
      box.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b === btn));
      renderProducts(grid, btn.dataset.tab, +grid.dataset.limit || 10);
      grid.scrollLeft = 0;
    }));
  });

  // Стрелки за плъзгане
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    const t = document.getElementById(btn.dataset.target);
    t.scrollBy({ left: (btn.dataset.scroll === 'next' ? 1 : -1) * t.clientWidth * 0.8, behavior: 'smooth' });
  }));

  // Мега меню
  const mega = document.getElementById('mega');
  if (mega) {
    const nav = document.querySelectorAll('[data-mega]');
    let timer;
    const show = key => {
      const m = MENU.find(x => x.key === key); if (!m) return;
      mega.innerHTML = `<div class="mega-in">${m.cols.map(c => `<div class="mega-col"><h4>${c.h}</h4>${c.items.map(i => `<a href="#">${i}</a>`).join('')}</div>`).join('')}
        <a class="mega-pic" href="#"><img src="../img/${m.img}" alt=""><span>Всички: ${m.title} →</span></a></div>`;
      mega.classList.add('open');
      nav.forEach(n => n.classList.toggle('act', n.dataset.mega === key));
    };
    const hide = () => { timer = setTimeout(() => { mega.classList.remove('open'); nav.forEach(n => n.classList.remove('act')); }, 150); };
    nav.forEach(n => {
      n.addEventListener('mouseenter', () => { clearTimeout(timer); show(n.dataset.mega); });
      n.addEventListener('mouseleave', hide);
    });
    mega.addEventListener('mouseenter', () => clearTimeout(timer));
    mega.addEventListener('mouseleave', hide);
  }

  // Количка (само за показване)
  let n = 0;
  document.addEventListener('click', e => {
    if (e.target.matches('[data-add]')) {
      n++; document.querySelectorAll('[data-cart]').forEach(c => c.textContent = n);
      e.target.textContent = 'Добавено ✓'; setTimeout(() => e.target.textContent = 'В количката', 1400);
    }
    if (e.target.matches('.pc-fav')) e.target.classList.toggle('on');
  });

  // Слайдер на банера
  document.querySelectorAll('[data-slider]').forEach(s => {
    const slides = s.querySelectorAll('.slide'), dots = s.querySelectorAll('.dot');
    let i = 0;
    const go = k => { i = (k + slides.length) % slides.length; slides.forEach((x, j) => x.classList.toggle('on', j === i)); dots.forEach((x, j) => x.classList.toggle('on', j === i)); };
    dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
    s.querySelectorAll('[data-slide]').forEach(b => b.addEventListener('click', () => go(i + (+b.dataset.slide))));
    setInterval(() => go(i + 1), 6000);
  });
})();
