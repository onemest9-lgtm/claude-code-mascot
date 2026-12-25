(() => {
// [id, слот, цена, ru, en, значение]
// пиксельные рисунки: [x, y, строки]; клетка 10x10, буква = цвет
const C = {r:'#e5484d', d:'#a82c32', k:'#2b2b2b', p:'#4a3b5e', o:'#f2a93b', b:'#4a90f5', n:'#2f6fc9', w:'#fff', m:'#ff6fae', g:'#ffc93c', s:'#8fd3ff', a:'#f2902b', e:'#c96a14', q:'#5b5b70', c:'#f25b45'};
const px = (x, y, rows) => rows.map((row, j) => [...row].map((c, i) => C[c] ? `<rect x="${x+i*10}" y="${y+j*10}" width="10" height="10" fill="${C[c]}"/>` : '').join('')).join('');
const ART = {
cap: px(40,30,['...rrrr.....','.rrrrrrrr...','rrrrrrrrrr..','rrrrrrrrrrdddd']),
hat: px(40,10,['...pppppp...','...pppppp...','...pppppp...','...pppppp...','...oooooo...','pppppppppppp']),
beanie: px(40,20,['.....ww.....','..bbbbbbbb..','.bbbbbbbbbb.','bbbbbbbbbbbb','nnnnnnnnnnnn']),
bow: px(110,40,['mm...mm','mmmdmmm','mm.d.mm']),
crown: px(50,30,['g...gg...g','gg.gggg.gg','gggggggggg','ggrggggrgg']),
phones: px(20,50,['...kkkkkkkkkk...','..k..........k..','.kk..........kk.','rkk..........kkr','rkk..........kkr','rkk..........kkr','.kk..........kk.']),
wizard: px(40,0,['......pp....','.....pppp...','....pgppp...','....ppppp...','...ppppgpp..','...oooooo...','pppppppppppp']),
santa: px(40,20,['....rrrr..ww','..rrrrrrrrww','.rrrrrrrr...','rrrrrrrrrr..','wwwwwwwwwwww']),
chef: px(50,10,['..ww..ww..','.wwwwwwww.','wwwwwwwwww','.wwwwwwww.','..wwwwww..','..wwwwww..']),
halo: px(60,30,['.gggggg.','g......g','.gggggg.']),
horns: px(40,40,['r..........r','rr........rr','.rr......rr.']),
shades: px(40,80,['kkkkkkkkkkkk','.kkkk..kkkk.','.kkkk..kkkk.']),
glasses: px(40,70,['.kkkk..kkkk.','.k..k..k..k.','.k..kkkk..k.','.k..k..k..k.','.kkkk..kkkk.']),
tie: px(70,130,['mm..mm','mmmmmm','mm..mm']),
scarf: px(40,130,['rrrrrrrrrrrr','dddddddddddd','........rr..','........rr..'])
};
ART.crab = '<image href="pet.png" x="10" y="70" width="180" height="120" style="image-rendering:pixelated"/>';
ART.squish = px(10,10,['..oo..','oooooo','oooooo']);
ART.jump = px(10,10,['..bb..','.bbbb.','..bb..','..bb..','bbbbbb']);
ART.spin = px(10,10,['.mmmm.','m....m','m....m','m...mmm','.mmm.m']);
ART.wobble = px(10,10,['r....r','.r..r.','rr..rr','.r..r.','r....r']);
ART.hearts = px(10,10,['.rr.rr.','rrrrrrr','.rrrrr.','..rrr..','...r...']);
ART.stars = px(10,10,['...g...','..ggg..','ggggggg','.ggggg.','.g...g.']);
// звери-Clowd: [цвет по умолчанию, части в цвет тела, детали поверх]
const rect = (x,y,w,h,f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const ZOO = {
clowdcat: ['', px(40,40,['c..........c','cc........cc','ccc......ccc']) + px(160,140,['..c','..c','..c','ccc']),
  px(50,50,['m........m','m........m']) + px(90,110,['mm']) + '<path d="M45 112H75M45 126L75 120M155 112H125M155 126L125 120" stroke="#2b2b2b" stroke-width="3" fill="none"/>'],
clowdfrog: ['', rect(46,44,36,30,'#f25b45') + rect(118,44,36,30,'#f25b45') + rect(54,80,20,20,'#f25b45') + rect(126,80,22,20,'#f25b45'),
  rect(54,50,20,20,'#fff') + rect(126,50,20,20,'#fff') + rect(60,56,8,10,'#111') + rect(132,56,8,10,'#111') + '<path d="M62 116V124H138V116" fill="none" stroke="#1d3b16" stroke-width="6"/>' + rect(72,136,56,20,'#e9f7b5')],
clowddog: ['', '',
  rect(24,62,30,58,'#8a4b16') + rect(146,62,30,58,'#8a4b16') + rect(70,102,60,34,'#ffe3bd') + rect(88,104,24,14,'#222') + rect(92,128,16,18,'#ff6fae') + rect(188,82,12,30,'#8a4b16')]
};
const skin = (id, filter) => { const z = ZOO[id] || ['','','']; return `<g style="filter:${filter || 'none'}">${ART.crab}${z[1]}</g>${z[2]}`; };
for (const id in ZOO) ART[id] = skin(id);
const plain = skin('crab');
const I = [
['clowdfrog','skin',600,'Clowd-лягушка','Clowd frog',ART.clowdfrog],
['clowddog','skin',800,'Clowd-собака','Clowd dog',ART.clowddog],
['clowdcat','skin',500,'Clowd-кот','Clowd cat',ART.clowdcat],
['crab','skin',0,'Clowd','Clowd',plain],
['squish','anim',0,'Сжатие','Squish',ART.squish],
['jump','anim',100,'Прыжок','Jump',ART.jump],
['wobble','anim',150,'Тряска','Wobble',ART.wobble],
['spin','anim',250,'Вращение','Spin',ART.spin],
['hearts','anim',350,'Сердечки','Hearts',ART.hearts],
['stars','anim',450,'Звёздочки','Stars',ART.stars],
['pink','color',120,'Розовый','Pink','hue-rotate(320deg) brightness(1.2)'],
['gray','color',180,'Серый','Gray','grayscale(1)'],
['wizard','hat',800,'Колпак мага','Wizard hat',ART.wizard],
['santa','hat',250,'Шапка Санты','Santa hat',ART.santa],
['chef','hat',300,'Колпак повара','Chef hat',ART.chef],
['halo','hat',600,'Нимб','Halo',ART.halo],
['horns','hat',400,'Рожки','Horns',ART.horns],
['shades','face',150,'Тёмные очки','Sunglasses',ART.shades],
['glasses','face',90,'Очки','Glasses',ART.glasses],
['tie','neck',80,'Галстук-бабочка','Bow tie',ART.tie],
['scarf','neck',140,'Шарф','Scarf',ART.scarf],
['orig','color',0,'Оригинальный','Original','none'],
['mint','color',0,'Мятный','Mint','hue-rotate(140deg)'],
['violet','color',50,'Фиолетовый','Purple','hue-rotate(260deg)'],
['blue','color',100,'Синий','Blue','hue-rotate(210deg)'],
['yellow','color',150,'Жёлтый','Yellow','hue-rotate(40deg) brightness(1.4)'],
['custom','color',300,'Свой цвет','Custom color',''],
['cap','hat',60,'Кепка','Cap',ART.cap],
['hat','hat',120,'Шляпа','Hat',ART.hat],
['beanie','hat',180,'Шапка','Beanie',ART.beanie],
['bow','hat',220,'Бантик','Bow',ART.bow],
['crown','hat',500,'Корона','Crown',ART.crown],
['phones','phones',200,'Наушники','Headphones',ART.phones]
];
const BOX = {clowdfrog:'10 40 180 150', clowddog:'10 60 190 130', clowdcat:'10 40 180 150', crab:'10 70 180 120', squish:'10 10 60 30', jump:'10 10 60 50', spin:'10 10 70 50', wobble:'10 10 60 50', hearts:'10 10 70 50', stars:'10 10 70 50', wizard:'40 0 120 70', santa:'40 20 120 50', chef:'50 10 100 60', halo:'60 30 80 30', horns:'40 40 120 30', shades:'40 80 120 30', glasses:'40 70 120 50', tie:'70 130 60 30', scarf:'40 130 120 40', cap:'40 30 140 40', hat:'40 10 120 60', beanie:'40 20 120 50', bow:'110 40 70 30', crown:'50 30 100 40', phones:'20 50 160 70'};
const L = {ru:['Магазин','Очки: ','надето','надеть',{skin:'Персонажи',anim:'Анимации тапа',hat:'На голову',face:'На глаза',neck:'На шею',phones:'Наушники',color:'Цвет'}], en:['Shop','Points: ','on','wear',{skin:'Characters',anim:'Tap animations',hat:'Headwear',face:'Eyewear',neck:'Neck',phones:'Headphones',color:'Color'}]};
window.PAID = I.filter(i => i[2]).length;
let d = {spent:0, own:[], worn:{color:'orig'}, custom:90, v:2};
try { const old = JSON.parse(localStorage.getItem('shop'));
  if (old) {
    Object.assign(d, old);
    for (const [id, price] of [['ginger',400],['night',700],['clowdpanda',800]]) { // убранные коты: вернуть очки
      if (d.own?.includes(id)) { d.own = d.own.filter(x => x !== id); d.spent -= price; }
      if (d.worn?.skin === id) d.worn.skin = 'crab';
    }
    if (old.v !== 2) { // глаз больше нет: возвращаем за них очки
      const back = {happy:80, stars:250};
      d.own = d.own.filter(id => { d.spent -= back[id] || 0; return !back[id]; });
      delete d.worn.eyes; d.worn.color = 'orig'; d.custom = 90; d.v = 2;
    }
  } } catch(e) {}
if (!Array.isArray(d.own)) d.own = [];
d.spent = +d.spent || 0;
d.worn = Object.assign({}, d.worn);
for (const slot in d.worn) if (!I.some(i => i[0] === d.worn[slot] && i[1] === slot)) delete d.worn[slot];
d.worn.color = d.worn.color || 'orig';
const keep = () => { try { localStorage.setItem('shop', JSON.stringify(d)); } catch(e) {} };
const has = i => !i[2] || d.own.includes(i[0]);
const find = id => I.find(i => i[0] === id);

function look() {
  d.worn.skin ||= 'crab'; d.worn.anim ||= 'squish';
  if (!/^#/.test(d.custom)) d.custom = '#8a5cf6';
  // перекраска: тело в выбранный цвет, чёрные глаза остаются
  const rgb = [1,3,5].map(k => parseInt(d.custom.substr(k,2),16)/255);
  $('matrix').setAttribute('values', rgb.map(c => `${(c-.06)/.89} 0 0 0 ${.06-.06*(c-.06)/.89}`).join(' ') + ' 0 0 0 1 0');
  $('body').style.display = 'none';
  const color = d.worn.color === 'custom' ? 'url(#tint)' : d.worn.color === 'orig' ? '' : find(d.worn.color)[5];
  $('cat').innerHTML = skin(d.worn.skin, color);
  $('face').setAttribute('transform', d.worn.skin === 'clowdfrog' ? 'translate(0 -28)' : ''); // у лягушки глаза выше
  for (const slot of ['hat','phones','face','neck']) if ($(slot)) $(slot).innerHTML = d.worn[slot] ? find(d.worn[slot])[5] : '';
}

function confirmBuy(i, b) {
  const [id, slot, price, ru, en] = i, r = lang === 'ru';
  $('pic').innerHTML = b.firstElementChild.outerHTML;
  $('ask').textContent = r ? `Купить «${ru}» за ${price} очков?` : `Buy “${en}” for ${price} points?`;
  $('yes').textContent = r ? 'Купить' : 'Buy';
  $('no').textContent = r ? 'Отмена' : 'Cancel';
  $('yes').onclick = () => {
    closeBuy();
    if (has(i) || n - d.spent < price) return;
    d.spent += price; d.own.push(id); d.worn[slot] = id;
    keep(); look(); render(); check();
  };
  $('modal').hidden = false; $('no').focus();
}
const closeBuy = () => { $('modal').hidden = true; };
$('no').onclick = closeBuy;
$('modal').onclick = e => { if (e.target === $('modal')) closeBuy(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBuy(); });

function render() {
  const t = L[lang], money = n - d.spent;
  $('stitle').textContent = t[0];
  $('money').textContent = t[1] + money;
  $('items').textContent = '';
  for (const group of ['skin','anim','hat','face','neck','phones','color']) {
  const h = document.createElement('h3'); h.textContent = t[4][group]; $('items').append(h);
  for (const i of I.filter(i => i[1] === group).sort((a, b) => a[2] - b[2])) {
    const [id, slot, price, ru, en] = i, on = d.worn[slot] === id;
    const b = document.createElement('button');
    b.textContent = (lang === 'ru' ? ru : en) + ' · ' + (on ? t[2] : has(i) ? t[3] : price);
    b.insertAdjacentHTML('afterbegin', slot === 'color'
      ? `<img src="pet.png" alt="" style="filter:${id === 'custom' ? 'url(#tint)' : i[5]}">`
      : `<svg viewBox="${BOX[id]}" shape-rendering="crispEdges" aria-hidden="true">${i[5]}</svg>`);
    b.className = on ? 'on' : '';
    b.disabled = !has(i) && money < price;
    b.onclick = () => {
      if (!has(i)) return confirmBuy(i, b);
      if (id === 'custom') { d.worn.color = id; keep(); look(); render(); return palette(); }
      d.worn[slot] = on && !['color','skin','anim'].includes(slot) ? null : id;
      keep(); look(); render();
    };
    $('items').append(b);
  }
  }
}
// окно палитры
function palette() {
  const r = lang === 'ru', m = document.createElement('div'); m.className = 'modal';
  const colors = ['#f25b45','#e5484d','#ff6fae','#d946ef','#8a5cf6','#4f46e5','#4a90f5','#22b8cf','#14b88a','#5ed3a5','#65c33b','#c0d32f','#ffc93c','#f2902b','#a0673c','#9aa0a6','#e8e8e8','#8fd3ff'];
  m.innerHTML = `<div class="panel"><h3>${r?'Палитра':'Palette'}</h3><div class="sw">${colors.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="${c}"></button>`).join('')}</div><label>${r?'Любой цвет':'Any color'} <input type="color" value="${d.custom}"></label><button class="ok">${r?'Готово':'Done'}</button></div>`;
  const set = c => { d.custom = c; d.worn.color = 'custom'; keep(); look(); };
  m.onclick = e => { if (e.target.dataset.c) set(e.target.dataset.c); if (e.target === m || e.target.className === 'ok') { m.remove(); render(); } };
  m.querySelector('input').oninput = e => set(e.target.value);
  document.body.append(m);
}
function fold() {
  $('shop').classList.toggle('open', d.open !== false);
  $('stoggle').setAttribute('aria-expanded', d.open !== false);
}
$('stoggle').addEventListener('click', () => { d.open = d.open === false; keep(); fold(); });
fold();
// анимация тапа: заменяет обычное сжатие из script.js
function play() {
  const a = d.worn.anim, hero = $('hero'), o = '50% 60%';
  if (a === 'squish') return;
  hero.getAnimations().forEach(x => x.cancel());
  const k = {
    jump: ['translateY(0) scale(1.15,.85)','translateY(-70px)','translateY(0) scale(1.2,.8)','none'],
    wobble: ['none','rotate(-14deg)','rotate(12deg)','rotate(-7deg)','none'],
    spin: ['rotate(0deg)','rotate(360deg)']
  }[a];
  if (k) return hero.animate(k.map(transform => ({transform, transformOrigin: o})), {duration: 500, easing: 'ease-out'});
  hero.animate([{transform:'scale(1)'},{transform:'scale(1.1,.9)'},{transform:'scale(1)'}], 250);
  const box = pet.getBoundingClientRect();
  for (let j = 0; j < 6; j++) {
    const s = document.createElement('span');
    s.className = 'fx'; s.textContent = a === 'hearts' ? '♥' : '★';
    s.style.color = a === 'hearts' ? '#e5484d' : '#f2a900';
    s.style.left = box.left + box.width * (.2 + Math.random() * .6) + 'px';
    s.style.top = box.top + box.height * .5 + 'px';
    document.body.append(s);
    s.animate([{transform:'none', opacity:1}, {transform:`translate(${Math.random()*80-40}px,-${80+Math.random()*80}px)`, opacity:0}], 800).onfinish = () => s.remove();
  }
}
pet.addEventListener('click', play);
pet.addEventListener('click', render);
$('lang').addEventListener('click', render);
look(); render();
})();
