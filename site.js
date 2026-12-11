{
const NUM='27660162287';
const root=document.documentElement;
const wa=t=>'https://wa.me/'+NUM+(t?'?text='+encodeURIComponent(t):'');
document.querySelectorAll('a[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa)});

/* header line on scroll */
const hdr=document.getElementById('hdr');
const onScroll=()=>hdr.classList.toggle('scrolled',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});
onScroll();

/* menu sheet */
const menu=document.getElementById('menu');
const opener=document.querySelector('[data-open-menu]');
const openMenu=()=>{
  if(typeof menu.showModal==='function')menu.showModal();else menu.setAttribute('open','');
  root.classList.add('lock');opener.setAttribute('aria-expanded','true');
};
const closeMenu=()=>{
  if(typeof menu.close==='function'&&menu.open)menu.close();else{menu.removeAttribute('open');root.classList.remove('lock');opener.setAttribute('aria-expanded','false')}
};
opener.addEventListener('click',openMenu);
document.querySelectorAll('[data-close-menu]').forEach(b=>b.addEventListener('click',closeMenu));
menu.addEventListener('close',()=>{root.classList.remove('lock');opener.setAttribute('aria-expanded','false')});
menu.addEventListener('click',e=>{if(e.target.closest('a')||e.target===menu)closeMenu()});

/* live opening status, South African time */
const HRS=[[9,14],[8,17],[8,17],[8,17],[8,17],[8,17],[8,16]];
const two=n=>String(n).padStart(2,'0');
const sast=()=>{
  try{
    const p=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Johannesburg',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());
    const g=t=>p.find(x=>x.type===t).value;
    return {d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:(+g('hour')%24)*60+(+g('minute'))};
  }catch(e){const n=new Date();return {d:n.getDay(),m:n.getHours()*60+n.getMinutes()}}
};
const status=()=>{
  const {d,m}=sast();
  if(d<0)return;
  const [o,c]=HRS[d];
  const open=m>=o*60&&m<c*60;
  const when=open?'until '+two(c)+':00 today':(m<o*60?'opens today at '+two(o)+':00':'opens tomorrow at '+two(HRS[(d+1)%7][0])+':00');
  document.querySelectorAll('[data-st]').forEach(el=>{
    el.classList.toggle('is-open',open);
    el.querySelector('b').textContent=open?'Open now':'Closed now';
    el.querySelector('.w').textContent=', '+when;
  });
  const sign=document.getElementById('sign');
  if(sign){
    sign.classList.toggle('closed',!open);
    document.getElementById('signA').textContent=open?'Come in, we’re open':'Sorry, we’re closed';
    document.getElementById('signB').textContent=when.charAt(0).toUpperCase()+when.slice(1);
  }
  document.querySelectorAll('.hours li').forEach(li=>li.classList.toggle('today',li.dataset.days.split(',').includes(String(d))));
};
status();
setInterval(status,60000);

/* booking message builder */
const form=document.getElementById('bk');
if(form){
  const msg=document.getElementById('bk-msg'),send=document.getElementById('bk-send');
  const STY={braids:'knotless braids (R330)',snoopy:'a Snoopy (R120)',fade:'a fresh fade (R70)',beads:'beads (R30)',other:'a visit'};
  const DAY={wk:'on a weekday',sat:'on a Saturday',sun:'on a Sunday'};
  const build=()=>{
    const name=document.getElementById('bk-name').value.trim().replace(/\s+/g,' ');
    const s=(form.querySelector('input[name=style]:checked')||{}).value||'other';
    const d=(form.querySelector('input[name=day]:checked')||{}).value||'sat';
    let t='Hi SM Kids Salon! I’d like to book '+STY[s]+' for '+(name||'my child')+' '+DAY[d]+'.';
    if(s==='other')t+=' We’re not sure which style yet.';
    if(document.getElementById('bk-first').checked)t+=' It’s their first visit.';
    t+=' What times do you have?';
    msg.textContent=t;
    send.href=wa(t);
  };
  form.addEventListener('input',build);
  form.addEventListener('change',build);
  form.addEventListener('submit',e=>{e.preventDefault();build()});
  build();
}

/* thumb-zone action bar: shows once the page's first call to action has scrolled away */
const bar=document.getElementById('abar');
const watch=document.querySelector('[data-watch]');
const seen=new Set();
let past=!watch;
const upd=()=>{bar.classList.toggle('on',past&&seen.size===0);root.classList.toggle('past',past)};
if(watch){
  const watchIO=new IntersectionObserver(([e])=>{past=!e.isIntersecting&&e.boundingClientRect.top<0;upd()});
  watchIO.observe(watch);
}
const hideIO=new IntersectionObserver(es=>{es.forEach(e=>{e.isIntersecting?seen.add(e.target):seen.delete(e.target)});upd()});
document.querySelectorAll('[data-hidebar]').forEach(el=>hideIO.observe(el));
upd();

/* services: highlight the category in view */
const chips=document.getElementById('chips');
if(chips){
  const links=[...chips.querySelectorAll('a')];
  const catIO=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(!e.isIntersecting)return;
      links.forEach(a=>{
        const on=a.getAttribute('href')==='#'+e.target.id;
        a.classList.toggle('on',on);
        if(on)chips.scrollTo({left:a.offsetLeft-20,behavior:'smooth'});
      });
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  document.querySelectorAll('.cat').forEach(s=>catIO.observe(s));
}

document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear()});
}
