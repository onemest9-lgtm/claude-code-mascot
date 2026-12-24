(() => {
// [id, слот, цена, ru, en, значение]
// пиксельные рисунки: [x, y, строки]; клетка 10x10, буква = цвет
const C = {r:'#e5484d', d:'#a82c32', k:'#2b2b2b', p:'#4a3b5e', o:'#f2a93b', b:'#4a90f5', n:'#2f6fc9', w:'#fff', m:'#ff6fae', g:'#ffc93c', s:'#8fd3ff'};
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
const I = [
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
const BOX = {wizard:'40 0 120 70', santa:'40 20 120 50', chef:'50 10 100 60', halo:'60 30 80 30', horns:'40 40 120 30', shades:'40 80 120 30', glasses:'40 70 120 50', tie:'70 130 60 30', scarf:'40 130 120 40', cap:'40 30 140 40', hat:'40 10 120 60', beanie:'40 20 120 50', bow:'110 40 70 30', crown:'50 30 100 40', phones:'20 50 160 70'};
const L = {ru:['Магазин','Очки: ','надето','надеть',{hat:'На голову',face:'На глаза',neck:'На шею',phones:'Наушники',color:'Цвет'}], en:['Shop','Points: ','on','wear',{hat:'Headwear',face:'Eyewear',neck:'Neck',phones:'Headphones',color:'Color'}]};
window.PAID = I.filter(i => i[2]).length;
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
  if (!/^#/.test(d.custom)) d.custom = '#8a5cf6';
  // перекраска: тело в выбранный цвет, чёрные глаза остаются
  const rgb = [1,3,5].map(k => parseInt(d.custom.substr(k,2),16)/255);
  $('matrix').setAttribute('values', rgb.map(c => `${(c-.06)/.89} 0 0 0 ${.06-.06*(c-.06)/.89}`).join(' ') + ' 0 0 0 1 0');
  $('body').style.filter = d.worn.color === 'custom' ? 'url(#tint)' : find(d.worn.color)[5];
  for (const slot of ['hat','phones','face','neck']) $(slot).innerHTML = d.worn[slot] ? find(d.worn[slot])[5] : '';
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
  for (const group of ['hat','face','neck','phones','color']) {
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
      d.worn[slot] = on && slot !== 'color' ? null : id;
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
pet.addEventListener('click', render);
$('lang').addEventListener('click', render);
look(); render();
})();
