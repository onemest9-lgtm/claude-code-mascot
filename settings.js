(() => {
const TH = {def:['','',''], night:['#10142b','#eef','#252c52'], sunset:['linear-gradient(#ff9a6b,#7b4397)','#fff','#0004'], forest:['linear-gradient(#1f4d36,#0d2418)','#efe','#ffffff22'], ocean:['linear-gradient(#2193b0,#0b3954)','#fff','#0004'], candy:['linear-gradient(#ffd1e8,#cfe3ff)','#33213a','#ffffffaa']};
window.ME = {theme:'def', bg:'', nick:'', bio:'', ava:'', btn:'round'};
const BT = {round:['Мягкие','Soft'], pill:['Овальные','Pill'], square:['Квадратные','Square'], pixel:['Пиксельные','Pixel'], line:['Контурные','Outline']};
try { Object.assign(ME, JSON.parse(localStorage.getItem('me')) || {}); } catch(e) {}
const keep = () => { try { localStorage.setItem('me', JSON.stringify(ME)); } catch(e) { alert(lang === 'ru' ? 'Картинка не сохранилась: мало места' : 'Image not saved: storage is full'); } };
function apply() {
  document.body.dataset.btn = ME.btn;
  const photo = ME.theme === 'photo';
  const [bg, fg, sh] = photo ? [`linear-gradient(#0006,#0006), url(${ME.photo}) center/cover fixed`, '#fff', '#0007'] : TH[ME.theme] || TH.def;
  document.body.style.background = bg;
  document.documentElement.style.setProperty('--sh', sh);
  document.body.style.color = fg;
  if (ME.ava) $('ava').src = ME.ava;
  $('ava').hidden = !ME.ava;
  $('nick').textContent = ME.nick; $('bio').textContent = ME.bio;
}
// уменьшаем картинку из галереи, чтобы влезла в память браузера
function load(file, max, done) {
  if (!file) return;
  const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    done(c.toDataURL('image/jpeg', .8));
  }; im.src = r.result; };
  r.readAsDataURL(file);
}
const save = () => { keep(); apply(); check(); };
$('gear').onclick = () => {
  const r = lang === 'ru', m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="panel"><h3>${r?'Настройки':'Settings'}</h3>
<b>${r?'Фон':'Background'}</b><div class="sw">${Object.keys(TH).map(k=>`<button data-t="${k}" aria-label="${k}" style="background:${TH[k][0]||'var(--bg)'}"></button>`).join('')}</div>
<label class="file">${r?'Выбрать фон из галереи':'Choose background'}<input type="file" accept="image/*" id="fbg"></label>
<b>${r?'Стиль кнопок':'Button style'}</b><div class="styles">${Object.keys(BT).map(k=>`<button data-b="${k}" data-btn="${k}" aria-pressed="${k===ME.btn}">${BT[k][r?0:1]}</button>`).join('')}</div>
<label class="file">${r?'Выбрать аватарку':'Choose avatar'}<input type="file" accept="image/*" id="fava"></label>
<label>${r?'Никнейм':'Nickname'}<input id="fnick" maxlength="20"></label>
<label>${r?'Описание':'About'}<textarea id="fbio" maxlength="150" rows="3"></textarea></label>
<a id="donate" href="https://boosty.to/1mmst1bosty" target="_blank" rel="noopener">${r?'♥ Поддержать на Boosty':'♥ Support on Boosty'}</a>
<button class="ok">${r?'Готово':'Done'}</button></div>`;
  document.body.append(m);
  const q = s => m.querySelector(s);
  q('#fnick').value = ME.nick; q('#fbio').value = ME.bio;
  q('#fnick').onchange = e => { ME.nick = e.target.value.trim(); save(); };
  q('#fbio').onchange = e => { ME.bio = e.target.value.trim(); save(); };
  q('#fbg').onchange = e => load(e.target.files[0], 1280, u => { ME.photo = u; ME.theme = 'photo'; ME.bg = 1; save(); });
  q('#fava').onchange = e => load(e.target.files[0], 160, u => { ME.ava = u; save(); });
  m.onclick = e => {
    const t = e.target.dataset.t;
    const b = e.target.dataset.b;
    if (b) { ME.btn = b; save(); m.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', x.dataset.b === b)); }
    if (t) { ME.theme = t; ME.bg = t === 'def' ? '' : 1; save(); }
    if (e.target === m || e.target.className === 'ok') m.remove();
  };
};
apply();
})();
