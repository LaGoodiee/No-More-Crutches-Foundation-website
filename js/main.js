{
const progs=[
 ["Victim Support Fund","Sponsors corrective surgery, antibiotics, dressings and hospital stays for victims who cannot afford modern care.","now-bed-23|Recovery after surgery"],
 ["Awareness & Advocacy","Church talks, market outreaches, radio jingles and school visits on why fractures belong in the hospital.","then-bonesetter-indoor|The practice we campaign against"],
 ["Hospital Liaison & Referral","Builds partnerships with orthopaedic hospitals for fast, discounted referral — and urges bonesetters to refer early.","hospital-visitors|Care in a hospital ward"],
 ["Rehabilitation & Mobility","Physiotherapy, prosthetics and mobility aids, and a peer network of survivors who walked off their crutches.","now-crutches-ward|Walking again, step by step"]];
const $=id=>document.getElementById(id)||{};
$('progMini').innerHTML=progs.map(p=>`<div class="card"><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('');
$('progFull').innerHTML=progs.map(p=>{const[n,c]=p[2].split('|');return `<div class="card"><figure class="ph-fig" style="margin-bottom:14px"><button type="button" class="zoom" data-full="img/${n}.jpg" data-cap="${c}" aria-label="Enlarge photo: ${c}"><img src="img/${n}-sm.jpg" width="560" height="420" loading="lazy" decoding="async" alt="${c}"></button></figure><h3>${p[0]}</h3><p>${p[1]}</p></div>`}).join('');

const team=[["LO","Bro. Linus Ochube","Founder & Convener","Injured in a 2002 bus crash, then harmed in bonesetter homes, he fought chronic osteomyelitis for over two decades and kept his leg through repeated orthopaedic surgery. A Christian book merchant inspired by the Good Samaritan."],
 ["—","Board Chair","Position open","To be appointed. Ideally a respected community or church leader."],
 ["—","Medical Adviser","Position open","To be appointed. An orthopaedic surgeon to guide referrals and case reviews."],
 ["—","Trustee, Finance","Position open","To be appointed. A chartered accountant to oversee audits and donor reporting."]];
$('team').innerHTML=team.map(t=>`<div class="card">${t[0]==="LO"?'<img class="portrait" src="img/now-bed-23-sm.jpg" alt="Brother Linus Ochube" width="96" height="96">':`<div class="avatar">${t[0]}</div>`}<h3>${t[1]}</h3><span class="tag">${t[2]}</span><p>${t[3]}</p></div>`).join('');

const posts=[["Story","Why I started No More Crutches","Our founder shares the long road from bonesetter homes to the operating theatre at Igbobi."],
 ["Research","What Nigerian doctors say about bonesetter complications","A plain-language summary of published studies on non-union, mal-union and limb gangrene."],
 ["Guide","Broken bone? Five things to do in the first 24 hours","Simple, safe first steps for families before reaching a hospital."]];
$('posts').innerHTML=posts.map(p=>`<article class="card" style="margin-bottom:14px"><span class="tag">${p[0]}</span><h3>${p[1]}</h3><p>${p[2]}</p></article>`).join('');
const evs=[["JAN","17","Foundation launch & thanksgiving","Lagos · venue to be confirmed"],["FEB","21","Church awareness Sunday","Partner churches, Lagos"],["MAR","TBC","Walk Free Day","Community walk & free bone-health talks"]];
$('events').innerHTML=evs.map(e=>`<div class="ev"><div class="date"><b>${e[1]}</b>${e[0]}</div><div><h3 style="margin:0 0 4px">${e[2]}</h3><span class="note">${e[3]}</span></div></div>`).join('');

const states="Abia Adamawa Akwa-Ibom Anambra Bauchi Bayelsa Benue Borno Cross-River Delta Ebonyi Edo Ekiti Enugu FCT-Abuja Gombe Imo Jigawa Kaduna Kano Katsina Kebbi Kogi Kwara Lagos Nasarawa Niger Ogun Ondo Osun Oyo Plateau Rivers Sokoto Taraba Yobe Zamfara".split(' ');
$('states').innerHTML='<option value="">Select state</option>'+states.map(s=>`<option>${s.replace('-',' ')}</option>`).join('');

const amts=[[5000,"could buy wound dressings and antibiotics for a week"],[20000,"could cover an X-ray and specialist consultation"],[50000,"could fund a month of physiotherapy"],[250000,"could go a long way toward one corrective surgery"]];
if(document.getElementById('amts')){
const amtBox=document.getElementById('amts'),amt=document.getElementById('amt'),impact=document.getElementById('impact'),give=document.getElementById('giveBtn');
let freq='once';
const fmt=n=>'₦'+Number(n).toLocaleString('en-NG');
amtBox.innerHTML=amts.map(a=>`<button type="button" data-a="${a[0]}" aria-pressed="false">${fmt(a[0])}</button>`).join('');
const pick=v=>{amt.value=v;amtBox.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==v));const m=amts.find(a=>a[0]==v);impact.textContent=v?`${fmt(v)}${freq==='monthly'?' a month':''} ${m?m[1]:'helps a victim walk again'}.`:'';give.textContent=v?`Donate ${fmt(v)}${freq==='monthly'?' monthly':''}`:'Donate'};
amtBox.onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.a)};
amt.oninput=()=>pick(amt.value);
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{freq=b.dataset.f;document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));pick(amt.value)});
pick(20000);
}

document.querySelectorAll('form[data-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const ok=f.querySelector('.ok');ok.classList.add('show');ok.scrollIntoView({block:'nearest'})}));

const nav=document.getElementById('nav'),menu=document.getElementById('menu');
menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
const modeBtn=document.getElementById('mode'),root=document.documentElement;
const setMode=m=>{if(m==='dark')root.dataset.mode='dark';else delete root.dataset.mode;const d=m==='dark';modeBtn.setAttribute('aria-pressed',d);modeBtn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');try{localStorage.setItem('nmcf-mode',m)}catch(e){}};
setMode(root.dataset.mode==='dark'?'dark':'light');
modeBtn.onclick=()=>setMode(root.dataset.mode==='dark'?'light':'dark');
const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo viewer');
lb.innerHTML='<button class="x" type="button" aria-label="Close">✕</button><button class="pv" type="button" aria-label="Previous photo">‹</button><img alt=""><p></p><button class="nx" type="button" aria-label="Next photo">›</button>';
document.body.appendChild(lb);
let set=[],idx=0,last=null;
const showLb=i=>{idx=(i+set.length)%set.length;const b=set[idx];lb.querySelector('img').src=b.dataset.full;lb.querySelector('img').alt=b.dataset.cap;lb.querySelector('p').textContent=b.dataset.cap;lb.querySelector('.pv').hidden=lb.querySelector('.nx').hidden=set.length<2};
const closeLb=()=>{lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus()};
document.addEventListener('click',e=>{const b=e.target.closest('.zoom');if(!b)return;const g=b.closest('.gal,.graphic,section,main');set=[...(g||document).querySelectorAll('.zoom')].filter(z=>!z.closest('.graphic.hidden'));last=b;showLb(set.indexOf(b));lb.classList.add('open');document.body.style.overflow='hidden';lb.querySelector('.x').focus()});
lb.querySelector('.x').onclick=closeLb;lb.querySelector('.pv').onclick=()=>showLb(idx-1);lb.querySelector('.nx').onclick=()=>showLb(idx+1);
lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(idx-1);if(e.key==='ArrowRight')showLb(idx+1)});
document.querySelectorAll('[data-reveal]').forEach(b=>b.onclick=()=>{b.closest('.graphic').classList.remove('hidden');b.closest('.graphic').querySelector('.zoom').focus()});
}
