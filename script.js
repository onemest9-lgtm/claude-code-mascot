const pet=document.getElementById('pet'),img=pet.firstElementChild,sh=document.getElementById('shadow'),out=document.getElementById('count');
let n=0,ac,lang='ru',fast=[],got=new Set(),open=false,timer;
try{const d=JSON.parse(localStorage.getItem('pet'))||{};n=d.n||0;lang=d.lang==='en'?'en':'ru';got=new Set(d.got||[]);open=!!d.open}catch(e){}
const T={ru:{title:'Достижения',page:'Clowd',btn:'Сжать Clowd',new:'Новое достижение: '},
en:{title:'Achievements',page:'Clowd',btn:'Squish Clowd',new:'Achievement unlocked: '}};
const P={first:'M3 0h1v1h-1zM4 0h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM6 3h1v1h-1zM1 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM7 5h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1z',ten:'M3 0h1v1h-1zM4 0h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM0 2h1v1h-1zM1 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM5 2h1v1h-1zM6 2h1v1h-1zM7 2h1v1h-1zM1 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM6 3h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM0 7h1v1h-1zM1 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1z',fast:'M4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM5 1h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM1 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM6 3h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM1 7h1v1h-1zM2 7h1v1h-1z',fifty:'M3 0h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM1 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM1 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM0 5h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM7 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM1 7h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1z',hundred:'M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM7 0h1v1h-1zM0 1h1v1h-1zM2 1h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM5 1h1v1h-1zM7 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM5 2h1v1h-1zM7 2h1v1h-1zM1 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM6 3h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM1 7h1v1h-1zM2 7h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1z',k:'M0 1h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM7 1h1v1h-1zM0 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM7 2h1v1h-1zM0 3h1v1h-1zM1 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM7 3h1v1h-1zM0 4h1v1h-1zM1 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM0 5h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM7 5h1v1h-1zM0 7h1v1h-1zM1 7h1v1h-1zM2 7h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1z',lock:'M2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM1 1h1v1h-1zM2 1h1v1h-1zM5 1h1v1h-1zM6 1h1v1h-1zM1 2h1v1h-1zM6 2h1v1h-1zM0 3h1v1h-1zM1 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM6 3h1v1h-1zM7 3h1v1h-1zM0 4h1v1h-1zM1 4h1v1h-1zM2 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM0 5h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM7 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM0 7h1v1h-1zM1 7h1v1h-1zM2 7h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1z'};
const icon=k=>`<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${P[k]}"/></svg>`;
const A=[
['first',c=>c>=1,['Первый клик','Нажми 1 раз'],['First click','Click once']],
['ten',c=>c>=10,['Разминка','10 нажатий'],['Warm-up','10 clicks']],
['fast',()=>fast.length>=7,['Молния','7 нажатий за 2 секунды'],['Lightning','7 clicks in 2 seconds']],
['fifty',c=>c>=50,['Разогрелся','50 нажатий'],['On fire','50 clicks']],
['hundred',c=>c>=100,['Мастер сжатия','100 нажатий'],['Squish master','100 clicks']],
['k',c=>c>=1000,['Легенда','1000 нажатий'],['Legend','1000 clicks']],
['c250',c=>c>=250,['Упорный','250 нажатий'],['Persistent','250 clicks'],'fifty'],
['c500',c=>c>=500,['Неутомимый','500 нажатий'],['Tireless','500 clicks'],'hundred'],
['c5000',c=>c>=5000,['Титан','5000 нажатий'],['Titan','5000 clicks'],'k'],
['c10000',c=>c>=10000,['Бог тапа','10000 нажатий'],['Tap god','10000 clicks'],'k'],
['turbo',()=>fast.length>=14,['Турбо','14 нажатий за 2 секунды'],['Turbo','14 clicks in 2 seconds'],'fast'],
['buy1',()=>own()>=1,['Покупатель','Купи первый предмет'],['Shopper','Buy an item'],'first'],
['buy5',()=>own()>=5,['Модник','Купи 5 предметов'],['Fashionista','Buy 5 items'],'ten'],
['buyall',()=>window.PAID&&own()>=PAID,['Коллекционер','Купи всё'],['Collector','Buy everything'],'k'],
['nick',()=>!!me().nick,['Знакомство','Задай никнейм'],['Hello','Set a nickname'],'first'],
['photo',()=>!!me().ava,['Фото на память','Поставь аватарку'],['Say cheese','Set an avatar'],'ten'],
['decor',()=>!!me().bg,['Дизайнер','Смени фон'],['Designer','Change the background'],'fifty']];
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},own=()=>(read('shop').own||[]).length,me=()=>window.ME||read('me');
function check(){
const fresh=A.filter(a=>!got.has(a[0])&&a[1](n));fresh.forEach(a=>got.add(a[0]));
if(fresh.length){$('toast').textContent=T[lang].new+fresh.map(a=>text(a)[0]).join(', ');$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2500)}
save();draw();
}
const $=i=>document.getElementById(i),text=a=>a[lang==='ru'?2:3];
function save(){try{localStorage.setItem('pet',JSON.stringify({n,lang,got:[...got],open}))}catch(e){}}
function draw(){
$('ach').classList.toggle('open',open);$('toggle').setAttribute('aria-expanded',open);
document.documentElement.lang=lang;document.title=T[lang].page;pet.setAttribute('aria-label',T[lang].btn);
$('lang').textContent=lang==='ru'?'EN':'RU';out.textContent=n;
$('at').textContent=T[lang].title;$('ap').textContent=got.size+' / '+A.length;
$('list').innerHTML=A.map(a=>`<li class="${got.has(a[0])?'on':''}">${icon(got.has(a[0])?a[4]||a[0]:'lock')}<div>${text(a)[0]}<small>${text(a)[1]}</small></div></li>`).join('');
}
$('toggle').addEventListener('click',()=>{open=!open;save();draw()});
$('lang').addEventListener('click',()=>{lang=lang==='ru'?'en':'ru';$('toast').classList.remove('show');save();draw()});
draw();
function boing(){try{
ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(110,t+.12);o.frequency.exponentialRampToValueAtTime(330,t+.3);
g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);
o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.35);
}catch(e){}}
pet.addEventListener('click',()=>{
n++;boing();
const now=Date.now();fast=fast.filter(t=>now-t<2000);fast.push(now);
check();
const s=(x,y)=>({transform:`scale(${x},${y})`});
const opt={duration:600,easing:'ease-out'};
img.getAnimations().forEach(a=>a.cancel());sh.getAnimations().forEach(a=>a.cancel());
img.animate([s(1,1),s(1.35,.55),s(.8,1.25),s(1.15,.85),s(.94,1.07),s(1,1)],opt);
sh.animate([s(1,1),s(1.35,1),s(.8,1),s(1.15,1),s(.94,1),s(1,1)],opt);
});
