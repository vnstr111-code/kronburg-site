// Additive interactions for the news section. Original language logic is preserved.
document.querySelectorAll('.news-filters button').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.news-filters button').forEach(item=>item.classList.remove('active'));
    button.classList.add('active');
    const filter=button.dataset.filter;
    document.querySelectorAll('.news-card').forEach(card=>card.classList.toggle('news-hidden',filter!=='all'&&!card.dataset.category.includes(filter)));
  });
});

const newsSubscribe=document.querySelector('#newsSubscribe');
newsSubscribe?.addEventListener('submit',event=>{
  event.preventDefault();
  const lang=document.documentElement.getAttribute('data-lang')||'en';
  event.currentTarget.querySelector('.subscribe-message').textContent=lang==='uk'?'Дякуємо. Підписку буде активовано після підключення поштового сервісу.':'Thank you. Subscription will be activated after the mailing service is connected.';
});

// Extend the existing language switcher to the added input placeholder.
const originalSetLang=window.setLang;
if(typeof originalSetLang==='function'){
  window.setLang=function(lang){
    originalSetLang(lang);
    document.querySelectorAll('[data-en-placeholder][data-uk-placeholder]').forEach(input=>input.placeholder=input.getAttribute(`data-${lang}-placeholder`));
  };
}

// High-tech motion layer. It adds no textual content and respects reduced-motion preferences.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('motion-ready');

if(!reduceMotion){
  const hero=document.querySelector('.hero');
  if(hero){
    const canvas=document.createElement('canvas');
    canvas.className='energy-canvas';
    canvas.setAttribute('aria-hidden','true');
    hero.appendChild(canvas);
    const ctx=canvas.getContext('2d');
    let points=[],width=0,height=0,dpr=1;
    const resize=()=>{
      dpr=Math.min(window.devicePixelRatio||1,2); width=hero.clientWidth; height=hero.clientHeight;
      canvas.width=width*dpr; canvas.height=height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
      const amount=width<700?20:42;
      points=Array.from({length:amount},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,r:Math.random()*1.4+.5}));
    };
    const draw=()=>{
      ctx.clearRect(0,0,width,height);
      points.forEach((point,index)=>{
        point.x+=point.vx; point.y+=point.vy;
        if(point.x<0||point.x>width)point.vx*=-1;if(point.y<0||point.y>height)point.vy*=-1;
        for(let j=index+1;j<points.length;j++){
          const other=points[j],distance=Math.hypot(point.x-other.x,point.y-other.y);
          if(distance<155){ctx.strokeStyle=`rgba(36,186,126,${(1-distance/155)*.18})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(point.x,point.y);ctx.lineTo(other.x,other.y);ctx.stroke()}
        }
        ctx.fillStyle='rgba(99,220,174,.62)';ctx.beginPath();ctx.arc(point.x,point.y,point.r,0,Math.PI*2);ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    resize();draw();window.addEventListener('resize',resize,{passive:true});
    [[74,24],[84,53],[63,72]].forEach(([x,y])=>{const ring=document.createElement('i');ring.className='pulse-ring';ring.style.left=x+'%';ring.style.top=y+'%';hero.appendChild(ring)});
  }

  document.querySelectorAll('.services-grid .svc-card,.process-step,.cap-card,.news-card').forEach((card,index)=>card.style.transitionDelay=`${Math.min(index%4,3)*70}ms`);

  let ticking=false;
  const parallax=()=>{
    document.querySelectorAll('.visual-tile').forEach(tile=>{
      const rect=tile.getBoundingClientRect();
      const progress=(window.innerHeight-rect.top)/(window.innerHeight+rect.height);
      tile.style.setProperty('--photo-y',`${(progress-.5)*-36}px`);
    });
    ticking=false;
  };
  window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(parallax);ticking=true}},{passive:true});parallax();

  if(window.matchMedia('(pointer:fine)').matches){
    const glow=document.createElement('div');glow.className='energy-cursor';document.body.appendChild(glow);
    window.addEventListener('pointermove',event=>{glow.style.left=event.clientX+'px';glow.style.top=event.clientY+'px';glow.classList.add('active')},{passive:true});
    document.documentElement.addEventListener('mouseleave',()=>glow.classList.remove('active'));
  }
}

// Accessible people-at-work tabs.
document.querySelectorAll('[data-people-tab]').forEach(tab=>{
  tab.addEventListener('click',()=>{
    const target=tab.dataset.peopleTab;
    document.querySelectorAll('[data-people-tab]').forEach(item=>{const active=item===tab;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active))});
    document.querySelectorAll('[data-people-panel]').forEach(panel=>{const active=panel.dataset.peoplePanel===target;panel.hidden=!active;panel.classList.toggle('active',active)});
  });
});

// Archive year filters and instant search.
let archiveYear='all';
const archiveSearch=document.querySelector('#archiveSearch');
const filterArchive=()=>{
  const query=(archiveSearch?.value||'').trim().toLowerCase();
  document.querySelectorAll('[data-archive-year]').forEach(item=>{
    const yearMatch=archiveYear==='all'||item.dataset.archiveYear===archiveYear;
    const searchText=(item.dataset.archiveSearch+' '+item.textContent).toLowerCase();
    item.classList.toggle('archive-item-hidden',!yearMatch||(query&&!searchText.includes(query)));
  });
};
document.querySelectorAll('.archive-years button').forEach(button=>button.addEventListener('click',()=>{archiveYear=button.dataset.year;document.querySelectorAll('.archive-years button').forEach(item=>item.classList.toggle('active',item===button));filterArchive()}));
archiveSearch?.addEventListener('input',filterArchive);

/* ═══════════════════════════════════════════════════════════════
   KRONBURG LIVE ADDITIONS — interactive map · live news · mobile menu
   ═══════════════════════════════════════════════════════════════ */
(function(){
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Interactive Geography map ---- */
  (function(){
    var map=document.querySelector('.geo-map-live'); if(!map) return;
    var tip=map.querySelector('.geo-tip'), tipName=tip.querySelector('.geo-tip-name'), tipStatus=tip.querySelector('.geo-tip-status');
    var pins=[].slice.call(map.querySelectorAll('.geo-pin'));
    var cards=[].slice.call(document.querySelectorAll('.geo-card[data-key]'));
    var arcs=[].slice.call(map.querySelectorAll('.geo-arc'));
    arcs.forEach(function(a){ try{a.style.setProperty('--len', a.getTotalLength().toFixed(1));}catch(e){} });
    if(!reduce && 'IntersectionObserver' in window){
      new IntersectionObserver(function(en){ if(en[0].isIntersecting) map.classList.add('drawn'); }, {threshold:0.3}).observe(map);
    } else { map.classList.add('drawn'); }
    function lang(){ return document.documentElement.getAttribute('data-lang')==='uk'?'uk':'en'; }
    function highlight(key,on){
      pins.forEach(function(p){ if(p.getAttribute('data-key')===key) p.classList.toggle('hot',on); });
      cards.forEach(function(c){ if(c.getAttribute('data-key')===key) c.classList.toggle('hot',on); });
      var arc=map.querySelector('.geo-arc[data-key="'+key+'"]'); if(arc) arc.classList.toggle('hot',on);
      var ab=map.querySelector('.geo-abbr text[data-key="'+key+'"]'); if(ab) ab.classList.toggle('hot',on);
    }
    function showTip(pin){
      var l=lang();
      tipName.textContent=pin.getAttribute('data-'+l)||pin.getAttribute('data-en');
      tipStatus.textContent=pin.getAttribute('data-'+l+'-status')||pin.getAttribute('data-en-status');
      tip.hidden=false;
      var pr=pin.getBoundingClientRect(), mr=map.getBoundingClientRect();
      var cx=pr.left+pr.width/2-mr.left, cy=pr.top+pr.height/2-mr.top;
      tip.style.left=cx+'px'; tip.style.top=cy+'px';
      tip.classList.toggle('flip', cy<60);
      requestAnimationFrame(function(){ tip.classList.add('show'); });
    }
    function hideTip(){ tip.classList.remove('show'); }
    pins.forEach(function(pin){
      var key=pin.getAttribute('data-key');
      function enter(){ highlight(key,true); showTip(pin); }
      function leave(){ highlight(key,false); hideTip(); }
      pin.addEventListener('mouseenter',enter); pin.addEventListener('mouseleave',leave);
      pin.addEventListener('focus',enter); pin.addEventListener('blur',leave); pin.setAttribute('tabindex','0');
    });
    cards.forEach(function(card){
      var key=card.getAttribute('data-key');
      card.addEventListener('mouseenter',function(){ highlight(key,true); var pin=pins.filter(function(p){return p.getAttribute('data-key')===key;})[0]; if(pin) showTip(pin); });
      card.addEventListener('mouseleave',function(){ highlight(key,false); hideTip(); });
    });
  })();

  /* ---- Live news feed ---- */
  (function(){
    var section=document.getElementById('news'); if(!section) return;
    var data=window.KRON_NEWS||{items:[]};
    var grid=section.querySelector('.knews-grid'), filtersBox=section.querySelector('.knews-filters'), emptyEl=section.querySelector('.knews-empty');
    if(!grid) return;
    var items=(data.enabled===false?[]:(data.items||[])).slice();
    items.sort(function(a,b){ return (b.date||'').localeCompare(a.date||''); });
    if(!items.length){ if(emptyEl) emptyEl.hidden=false; if(filtersBox) filtersBox.style.display='none'; return; }
    if(emptyEl) emptyEl.hidden=true;
    var MONTHS={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],uk:['січ','лют','бер','кві','тра','чер','лип','сер','вер','жов','лис','гру']};
    function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function lang(){ return document.documentElement.getAttribute('data-lang')==='uk'?'uk':'en'; }
    function fmtDate(iso,l){ var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||''); if(!m) return esc(iso); return (+m[3])+' '+MONTHS[l][+m[2]-1]+' '+m[1]; }
    var tagSet={}; items.forEach(function(it){ (it.tags||[]).forEach(function(t){ tagSet[t]=(tagSet[t]||0)+1; }); });
    var tags=Object.keys(tagSet).sort(function(a,b){ return tagSet[b]-tagSet[a]; });
    var active='all';
    function makeChip(key,en,uk){
      var b=document.createElement('button');
      b.className='knews-chip'+(key===active?' active':'');
      b.setAttribute('data-key',key); b.setAttribute('data-en',en); b.setAttribute('data-uk',uk);
      b.textContent=lang()==='uk'?uk:en;
      b.addEventListener('click',function(){ active=key; filtersBox.querySelectorAll('.knews-chip').forEach(function(c){ c.classList.toggle('active',c.getAttribute('data-key')===key); }); render(); });
      return b;
    }
    if(filtersBox){ filtersBox.appendChild(makeChip('all','All','Всі')); tags.forEach(function(t){ filtersBox.appendChild(makeChip(t,t,t)); }); }
    function render(){
      var l=lang();
      var list=active==='all'?items:items.filter(function(it){ return (it.tags||[]).indexOf(active)>-1; });
      grid.innerHTML=list.map(function(it){
        var loc=it[l]||it.en||{};
        var tagsHtml=(it.tags||[]).map(function(t){ return '<span class="knews-tag">'+esc(t)+'</span>'; }).join('');
        var src=it.source||{}; var srcLabel=l==='uk'?'Джерело':'Source';
        var srcHtml=src.url?'<a class="knews-source" href="'+esc(src.url)+'" target="_blank" rel="noopener noreferrer">'+srcLabel+' · '+esc(src.name||'')+'</a>':'';
        return '<article class="knews-card"><div class="knews-date">'+fmtDate(it.date,l)+'</div>'
          +(tagsHtml?'<div class="knews-tags">'+tagsHtml+'</div>':'')
          +'<h3 class="knews-title">'+esc(loc.title)+'</h3>'
          +'<p class="knews-summary">'+esc(loc.summary)+'</p>'+srcHtml+'</article>';
      }).join('');
    }
    render();
    if(typeof window.setLang==='function'){
      var _sl=window.setLang;
      window.setLang=function(x){ _sl(x); if(filtersBox){ filtersBox.querySelectorAll('.knews-chip').forEach(function(c){ c.textContent=c.getAttribute('data-'+lang()); }); } render(); };
    }
  })();

  /* ---- Mobile menu ---- */
  (function(){
    var burger=document.querySelector('.nav-burger'), navEl=document.querySelector('nav');
    if(!burger||!navEl) return;
    function close(){ navEl.classList.remove('menu-open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; }
    burger.addEventListener('click',function(){ var open=navEl.classList.toggle('menu-open'); burger.setAttribute('aria-expanded',open?'true':'false'); document.body.style.overflow=open?'hidden':''; });
    navEl.querySelectorAll('.nav-links a').forEach(function(a){ a.addEventListener('click',close); });
    window.addEventListener('resize',function(){ if(window.innerWidth>900) close(); });
  })();
})();
