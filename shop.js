(() => {
// [id, слот, цена, ru, en, значение]
// пиксельные рисунки: [x, y, строки]; клетка 10x10, буква = цвет
const C = {r:'#e5484d', d:'#a82c32', k:'#2b2b2b', p:'#4a3b5e', o:'#f2a93b', b:'#4a90f5', n:'#2f6fc9', w:'#fff', m:'#ff6fae', g:'#ffc93c'};
const px = (x, y, rows) => rows.map((row, j) => [...row].map((c, i) => C[c] ? `<rect x="${x+i*10}" y="${y+j*10}" width="10" height="10" fill="${C[c]}"/>` : '').join('')).join('');
const ART = {
wizard: px(40,0,['.....bb.....','.....bb.....','....bbbb....','....bgbb....','...bbbbbb...','...bbbbgb...','nnnnnnnnnnnn']),
halo: px(60,30,['.gggggg.','g......g','.gggggg.']),
horns: px(30,30,['w............w','ww..........ww','.ww........ww.','..dddddddddd..']),
party: px(70,20,['..gg..','..mm..','.bbbb.','.mmmm.','bbbbbb']),
shades: px(40,80,['kkkkk..kkkkk','kkkkkkkkkkkk','.kkk....kkk.']),
glasses: px(40,70,['kkkkk..kkkkk','k...kkkk...k','k...k..k...k','kkkkk..kkkkk']),
tie: px(70,140,['rr..rr','rrddrr','rr..rr']),
scarf: px(30,130,['ggggggggggggg','ooooooooooooo','.........gg..','.........oo..']),
cap: px(40,30,['...rrrr.....','.rrrrrrrr...','rrrrrrrrrr..','rrrrrrrrrrdddd']),
hat: px(40,10,['...pppppp...','...pppppp...','...pppppp...','...pppppp...','...oooooo...','pppppppppppp']),
beanie: px(40,20,['.....ww.....','..bbbbbbbb..','.bbbbbbbbbb.','bbbbbbbbbbbb','nnnnnnnnnnnn']),
bow: px(110,40,['mm...mm','mmmdmmm','mm.d.mm']),
crown: px(50,30,['g...gg...g','gg.gggg.gg','gggggggggg','ggrggggrgg']),
phones: px(20,50,['...kkkkkkkkkk...','..k..........k..','.kk..........kk.','rkk..........kkr','rkk..........kkr','rkk..........kkr','.kk..........kk.'])
};
const I = [
['orig','color',0,'Красный','Red','none'],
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
['phones','phones',200,'Наушники','Headphones',ART.phones],
['pink','color',120,'Розовый','Pink','hue-rotate(320deg) brightness(1.2)'],
['gold','color',400,'Золотой','Gold','sepia(1) saturate(4) brightness(1.1)'],
['gray','color',200,'Серый','Gray','grayscale(1)'],
['party','hat',90,'Колпак','Party hat',ART.party],
['horns','hat',350,'Рога викинга','Viking horns',ART.horns],
['halo','hat',700,'Нимб','Halo',ART.halo],
['wizard','hat',900,'Колпак мага','Wizard hat',ART.wizard],
['glasses','face',130,'Очки','Glasses',ART.glasses],
['shades','face',250,'Тёмные очки','Shades',ART.shades],
['tie','neck',100,'Бабочка','Bow tie',ART.tie],
['scarf','neck',160,'Шарф','Scarf',ART.scarf]
];
const BOX = {cap:'40 30 140 40', hat:'40 10 120 60', beanie:'40 20 120 50', bow:'110 40 70 30', crown:'50 30 100 40', wizard:'40 0 120 70', halo:'60 30 80 30', horns:'30 30 140 40', party:'70 20 60 50', shades:'40 80 120 30', glasses:'40 70 120 40', tie:'70 140 60 30', scarf:'30 130 130 40', phones:'20 50 160 70'};
const L = {ru:['Магазин','Очки: ','надето','надеть',{face:'На глаза',neck:'На шею',hat:'На голову',phones:'Наушники',color:'Цвет'}], en:['Shop','Points: ','on','wear',{face:'Glasses',neck:'Neck',hat:'Headwear',phones:'Headphones',color:'Color'}]};
let d = {spent:0, own:[], worn:{color:'orig'}, custom:90, hex:'#4a90f5', v:2};
try { const old = JSON.parse(localStorage.getItem('shop'));
  if (old) {
    Object.assign(d, old);
    if (old.v !== 2) { // глаз больше нет: возвращаем за них очки
      const back = {happy:80, stars:250};
      d.own = d.own.filter(id => { d.spent -= back[id] || 0; return !back[id]; });
      delete d.worn.eyes; d.worn.color = 'orig'; d.custom = 90; d.v = 2;
    }
  } } catch(e) {}
const paid = {c_cat:150, c_ghost:300, c_frog:450, c_slime:600, c_robot:800};
d.own = d.own.filter(id => { d.spent -= paid[id] || 0; return !paid[id]; });
delete d.worn.skin;
const keep = () => { try { localStorage.setItem('shop', JSON.stringify(d)); } catch(e) {} };
const has = i => !i[2] || d.own.includes(i[0]);
const find = id => I.find(i => i[0] === id);

const paint = id => id === 'custom' ? 'url(#tint)' : find(id)[5];
function look() {
  window.shopState = d;
  const v = [1,3,5].map(k => (parseInt(d.hex.slice(k, k+2), 16) / 242).toFixed(3));
  $('matrix').setAttribute('values', v.map(c => `${c} 0 0 0 0`).join(' ') + ' 0 0 0 1 0');
  $('body').style.filter = paint(d.worn.color);
  for (const g of ['hat','face','neck','phones']) $(g).innerHTML = d.worn[g] ? find(d.worn[g])[5] : '';
}
const wear = hex => { d.hex = hex; d.worn.color = 'custom'; keep(); look(); $('pick').value = hex; };
function palette() {
  const r = lang === 'ru';
  $('ptitle').textContent = r ? 'Выбери свой цвет' : 'Pick your color';
  $('pown').textContent = r ? 'Любой оттенок' : 'Any shade';
  $('pok').textContent = r ? 'Готово' : 'Done';
  $('swatches').textContent = '';
  for (const c of ['#f25b45','#ff3b6b','#ff6fae','#c45cff','#7b5cff','#4a90f5','#22c3e6','#2ec4a0','#4cc24a','#b5d63d','#ffd23c','#ff9a2e','#a8744f','#8a93a6','#e8e8ee','#55556a']) {
    const b = document.createElement('button');
    b.style.background = c; b.setAttribute('aria-label', c); b.onclick = () => wear(c);
    $('swatches').append(b);
  }
  wear(d.hex); $('pal').hidden = false; $('pok').focus();
}
const closePal = () => { $('pal').hidden = true; render(); };
$('pick').oninput = e => wear(e.target.value);
$('pok').onclick = closePal;
$('pal').onclick = e => { if (e.target === $('pal')) closePal(); };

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
    if (id === 'custom') palette();
  };
  $('modal').hidden = false; $('no').focus();
}
const closeBuy = () => { $('modal').hidden = true; };
$('no').onclick = closeBuy;
$('modal').onclick = e => { if (e.target === $('modal')) closeBuy(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBuy(); if (!$('pal').hidden) closePal(); } });

function render() {
  const t = L[lang], money = n - d.spent;
  $('stitle').textContent = t[0];
  $('money').textContent = t[1] + money;
  $('items').textContent = '';
  for (const group of ['hat','face','neck','phones','color']) {
  const h = document.createElement('h3'); h.textContent = t[4][group]; $('items').append(h);
  for (const i of I.filter(i => i[1] === group)) {
    const [id, slot, price, ru, en] = i, on = d.worn[slot] === id;
    const b = document.createElement('button');
    b.textContent = (lang === 'ru' ? ru : en) + ' · ' + (on ? t[2] : has(i) ? t[3] : price);
    b.insertAdjacentHTML('afterbegin', slot === 'color'
      ? `<img src="pet.png" alt="" style="filter:${paint(id)}">`
      : `<svg viewBox="${BOX[id]}" shape-rendering="crispEdges" aria-hidden="true">${i[5]}</svg>`);
    b.className = on ? 'on' : '';
    b.disabled = !has(i) && money < price;
    b.onclick = () => {
      if (!has(i)) return confirmBuy(i, b);
      else d.worn[slot] = on && slot !== 'color' ? null : id;
      if (id === 'custom') { keep(); render(); return palette(); }
      keep(); look(); render();
    };
    $('items').append(b);
  }
  }
  $('donate').textContent = lang === 'ru' ? 'Поддержать автора на Boosty' : 'Support the author on Boosty';
}
function fold() {
  $('shop').classList.toggle('open', d.open !== false);
  $('stoggle').setAttribute('aria-expanded', d.open !== false);
}
$('stoggle').addEventListener('click', () => { d.open = d.open === false; keep(); fold(); });
fold();
pet.addEventListener('click', render);
$('lang').addEventListener('click', render);
keep(); look(); render(); check();
})();
