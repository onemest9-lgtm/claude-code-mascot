(() => {
const R = {
ru:{title:'Рекорды',name:'Ваш ник',join:'Участвовать',country:'Страна',face:'Смайлик',empty:'Пока никого. Будьте первым!',off:'Рекорды ещё не подключены',err:'Нет связи с сервером',hint:'Считаются нажатия после участия'},
en:{title:'Leaderboard',name:'Nickname',join:'Join',country:'Country',face:'Emoji',empty:'Nobody yet. Be the first!',off:'Leaderboard is not connected yet',err:'Cannot reach the server',hint:'Taps count after you join'}};
const CODES='RU UA BY KZ UZ KG TJ TM AM AZ GE MD LV LT EE PL DE FR GB IT ES PT NL BE CH AT CZ SK HU RO BG RS GR SE NO FI DK IE TR IL AE SA EG IR IN PK CN JP KR VN TH ID PH MY AU NZ US CA MX BR AR CL CO PE ZA NG MA DZ'.split(' ');
const FACES=['😀','😎','🤩','🥳','😺','🤖','👻','🦀','🐸','🐼','🔥','⭐'];
const on = !!(SUPABASE_URL && SUPABASE_KEY);
const box = $('top');
let me = null, pending = 0, open = false, rows = [], busy = false, failed = false;
try { const d = JSON.parse(localStorage.getItem('rec')) || {}; me = d.me || null; pending = d.pending || 0; open = !!d.open; } catch(e) {}
const keep = () => { try { localStorage.setItem('rec', JSON.stringify({me, pending, open})); } catch(e) {} };
const uuid = () => '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
async function rpc(fn, body = {}) {
  const r = await fetch(SUPABASE_URL.replace(/\/+$/,'') + '/rest/v1/rpc/' + fn, {method:'POST', headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json'}, body:JSON.stringify(body)});
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
function list() {
  const ul = $('rlist'); ul.textContent = '';
  const t = R[lang];
  $('rmsg').textContent = !on ? t.off : failed ? t.err : !rows.length ? t.empty : '';
  rows.forEach((p, i) => {
    const li = document.createElement('li'), flag = new Image(), n = document.createElement('span'), s = document.createElement('b');
    flag.src = 'https://flagcdn.com/w40/' + encodeURIComponent(p.country.toLowerCase()) + '.png'; flag.alt = p.country;
    n.textContent = (i + 1) + '. ' + p.face + ' ' + p.name; s.textContent = p.taps;
    li.append(flag, n, s); ul.append(li);
  });
}
function draw() {
  const t = R[lang], names = new Intl.DisplayNames([lang], {type:'region'});
  box.classList.toggle('open', open); $('rtoggle').setAttribute('aria-expanded', open);
  $('rtitle').textContent = t.title; $('rname').placeholder = t.name; $('rjoin').textContent = t.join; $('rhint').textContent = t.hint;
  const cur = $('rcountry').value || (navigator.language.split('-')[1] || (lang === 'ru' ? 'RU' : 'US')).toUpperCase();
  $('rcountry').replaceChildren(...CODES.map(c => new Option(names.of(c), c)).sort((a, b) => a.text.localeCompare(b.text, lang)));
  $('rcountry').value = CODES.includes(cur) ? cur : 'US';
  $('rcountry').setAttribute('aria-label', t.country); $('rface').setAttribute('aria-label', t.face);
  $('rform').hidden = !!me || !on;
  list();
}
async function sync() {
  if (!on || busy) return;
  busy = true;
  try {
    if (me && pending > 0) {
      const res = await rpc('submit', {p_id:me.id, p_name:me.name, p_country:me.country, p_face:me.face, p_delta:Math.min(pending, 200)});
      pending = Math.max(0, pending - res.accepted); keep();
    }
    if (open) rows = await rpc('top_players');
    failed = false;
  } catch(e) { failed = true; }
  busy = false; list();
}
$('rface').replaceChildren(...FACES.map(f => new Option(f, f)));
$('rtoggle').addEventListener('click', () => { open = !open; keep(); draw(); sync(); });
$('rform').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('rname').value.trim();
  if (!name) return;
  me = {id:uuid(), name, country:$('rcountry').value, face:$('rface').value}; keep(); draw();
});
pet.addEventListener('click', () => { if (on && me) { pending++; keep(); } });
$('lang').addEventListener('click', draw);
setInterval(() => { if (!document.hidden) sync(); }, 4000);
draw(); sync();
})();
