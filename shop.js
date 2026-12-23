(() => {
// [id, слот, цена, ru, en, значение]
// пиксельные рисунки: [x, y, строки]; клетка 10x10, буква = цвет
const C = {r:'#e5484d', d:'#a82c32', k:'#2b2b2b', p:'#4a3b5e', o:'#f2a93b', b:'#4a90f5', n:'#2f6fc9', w:'#fff', m:'#ff6fae', g:'#ffc93c'};
const px = (x, y, rows) => rows.map((row, j) => [...row].map((c, i) => C[c] ? `<rect x="${x+i*10}" y="${y+j*10}" width="10" height="10" fill="${C[c]}"/>` : '').join('')).join('');
const ART = {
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
['phones','phones',200,'Наушники','Headphones',ART.phones]
];
const BOX = {cap:'40 30 140 40', hat:'40 10 120 60', beanie:'40 20 120 50', bow:'110 40 70 30', crown:'50 30 100 40', phones:'20 50 160 70'};
const L = {ru:['Магазин','Очки: ','надето','надеть',{hat:'На голову',phones:'Наушники',color:'Цвет'}], en:['Shop','Points: ','on','wear',{hat:'Headwear',phones:'Headphones',color:'Color'}]};
let d = {spent:0, own:[], worn:{color:'orig'}, custom:90, v:2};
try { const old = JSON.parse(localStorage.getItem('shop'));
  if (old) {
    Object.assign(d, old);
    if (old.v !== 2) { // глаз больше нет: возвращаем за них очки
      const back = {happy:80, stars:250};
      d.own = d.own.filter(id => { d.spent -= back[id] || 0; return !back[id]; });
      delete d.worn.eyes; d.worn.color = 'orig'; d.custom = 90; d.v = 2;
    }
  } } catch(e) {}
const keep = () => { try { localStorage.setItem('shop', JSON.stringify(d)); } catch(e) {} };
const has = i => !i[2] || d.own.includes(i[0]);
const find = id => I.find(i => i[0] === id);

function look() {
  $('body').style.filter = d.worn.color === 'custom' ? `hue-rotate(${d.custom}deg)` : find(d.worn.color)[5];
  $('hat').innerHTML = d.worn.hat ? find(d.worn.hat)[5] : '';
  $('phones').innerHTML = d.worn.phones ? find(d.worn.phones)[5] : '';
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
    keep(); look(); render();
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
  for (const group of ['hat','phones','color']) {
  const h = document.createElement('h3'); h.textContent = t[4][group]; $('items').append(h);
  for (const i of I.filter(i => i[1] === group)) {
    const [id, slot, price, ru, en] = i, on = d.worn[slot] === id;
    const b = document.createElement('button');
    b.textContent = (lang === 'ru' ? ru : en) + ' · ' + (on ? t[2] : has(i) ? t[3] : price);
    b.insertAdjacentHTML('afterbegin', slot === 'color'
      ? `<img src="pet.png" alt="" style="filter:${id === 'custom' ? `hue-rotate(${d.custom}deg)` : i[5]}">`
      : `<svg viewBox="${BOX[id]}" shape-rendering="crispEdges" aria-hidden="true">${i[5]}</svg>`);
    b.className = on ? 'on' : '';
    b.disabled = !has(i) && money < price;
    b.onclick = () => {
      if (!has(i)) return confirmBuy(i, b);
      else d.worn[slot] = on && (slot === 'hat' || slot === 'phones') ? null : id;
      keep(); look(); render();
    };
    $('items').append(b);
  }
  }
  if (d.own.includes('custom')) {
    // палитра своего цвета
    const c = document.createElement('input');
    c.type = 'range'; c.min = 0; c.max = 360; c.value = d.custom; c.setAttribute('aria-label', lang === 'ru' ? 'Свой цвет' : 'Custom color');
    c.oninput = () => { d.custom = c.value; d.worn.color = 'custom'; keep(); look(); };
    c.onchange = render;
    $('items').append(c);
  }
}
function fold() {
  $('shop').classList.toggle('open', d.open !== false);
  $('stoggle').setAttribute('aria-expanded', d.open !== false);
}
$('stoggle').addEventListener('click', () => { d.open = d.open === false; keep(); fold(); });
fold();
pet.addEventListener('click', render);
$('lang').addEventListener('click', render);
look(); render();
})();
