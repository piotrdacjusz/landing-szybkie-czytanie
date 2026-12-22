/* Twoja Własna Inteligencja — PODGLĄD v1. Wyciąg z app-trzy.js: nawigacja, trasa, krawędzie.
   Celowo BEZ piksela Meta, Clarity, GTM, okna zgody i licznika BF (podgląd nie brudzi danych). */
(function(){
  'use strict';
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var $ = function(id){ return document.getElementById(id); };
  /* ---------- nav ---------- */
  var nav = $('topnav'), burger = $('navBurger');
  function onScroll(){ nav.classList.toggle('scrolled', scrollY > 40); }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  burger.addEventListener('click', function(){ var on = nav.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', on); });
  document.querySelectorAll('.nav-links a').forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('menu-open'); burger.setAttribute('aria-expanded','false'); }); });

  /* ---------- trasa: przystanki zapalają się przy przewijaniu ---------- */
  (function(){
    var route = $('route'), fill = $('routeFill'); if (!route) return;
    var kroki = Array.prototype.slice.call(route.querySelectorAll('.krok'));
    function onScroll(){
      var r = route.getBoundingClientRect(), anchor = innerHeight*0.6;
      var p = Math.max(0, Math.min(1, (anchor - r.top) / r.height));
      fill.style.height = (p*100).toFixed(1) + '%';
      kroki.forEach(function(k){ if (k.getBoundingClientRect().top < anchor) k.classList.add('reached'); });
    }
    addEventListener('scroll', onScroll, {passive:true}); onScroll();
  })();

  /* ---------- trasa: falista linia zamiast prostej kreski ---------- */
  (function(){
    var route = $('route'), box = route && route.querySelector('.route-line'); if (!box) return;
    var svg = document.createElementNS(SVGNS,'svg'), tlo = document.createElementNS(SVGNS,'path'), post = document.createElementNS(SVGNS,'path'), kropka = document.createElementNS(SVGNS,'circle');
    tlo.setAttribute('class','fala'); post.setAttribute('class','fala-postep'); kropka.setAttribute('class','fala-kropka'); kropka.setAttribute('r','6');
    svg.appendChild(tlo); svg.appendChild(post); svg.appendChild(kropka); box.appendChild(svg);
    var dl = 0;
    function buduj(){
      var hgt = box.getBoundingClientRect().height, d = 'M21 0', y = 0, strona = 1, krok = 70;
      while (y < hgt) { var ny = Math.min(hgt, y + krok); d += ' Q ' + (21 + strona*13) + ' ' + ((y+ny)/2).toFixed(1) + ' 21 ' + ny.toFixed(1); y = ny; strona = -strona; }
      tlo.setAttribute('d', d); post.setAttribute('d', d); dl = post.getTotalLength();
      post.style.strokeDasharray = dl + ' ' + dl; rysuj();
    }
    function rysuj(){
      var r = route.getBoundingClientRect(), anchor = innerHeight*0.6, p = Math.max(0, Math.min(1, (anchor - r.top) / r.height));
      post.style.strokeDashoffset = (dl*(1-p)).toFixed(1);
      var pt = post.getPointAtLength(dl*p); kropka.setAttribute('cx', pt.x.toFixed(1)); kropka.setAttribute('cy', pt.y.toFixed(1));
      if (p >= 0.995 && !koniec) { koniec = true; fajerwerki(pt.x, pt.y, 46); setTimeout(function(){ fajerwerki(pt.x, pt.y, 78); }, 260); }
      if (p < 0.9) koniec = false;
    }
    var koniec = false, KOLORY = ['#FEAC32','#3D8BD9','#2F6B4C','#C62828','#FEAC32','#073462'];
    function fajerwerki(x, y, zasieg){ /* krótki błysk na końcu trasy pokazujemy zawsze, także przy ograniczonym ruchu (decyzja Piotra 14.11.2026) */
      for (var i = 0; i < 18; i++) { var s = document.createElement('i'); s.className = 'iskra'; var kat = i/18*Math.PI*2 + Math.random()*.3, r = zasieg*(.6 + Math.random()*.6);
        s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = KOLORY[i % KOLORY.length];
        s.style.setProperty('--dx', (Math.cos(kat)*r).toFixed(1) + 'px'); s.style.setProperty('--dy', (Math.sin(kat)*r).toFixed(1) + 'px');
        box.appendChild(s); (function(n){ setTimeout(function(){ n.remove(); }, 1150); })(s); }
    }
    buduj(); addEventListener('scroll', rysuj, {passive:true}); addEventListener('resize', buduj); addEventListener('load', buduj);
    route.addEventListener('toggle', function(){ setTimeout(buduj, 60); }, true);
  })();

  /* ---------- krawędzie: półka z książkami (zamiast kopert i equalizera) + park ---------- */
  (function buildEdges(){
    var COL = { las:'#124429', las2:'#195237', krem:'#FFFFFF', krem2:'#DBE9F4', cegla:'#FEAC32', zloto:'#FEAC32', grafit:'#1F2336' };
    var OBJ = COL.grafit;
    function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return((t^t>>>14)>>>0)/4294967296; }; }
    function E(t,a){ var e=document.createElementNS(SVGNS,t); for(var k in a) e.setAttribute(k,a[k]); return e; }
    function svgBox(H){ var s=E('svg',{viewBox:'0 0 1200 '+H, preserveAspectRatio:'none'}); s.style.width='100%'; s.style.height=H+'px'; s.style.display='block'; return s; }
    function quadFrom1(pts){ var d=''; for(var i=1;i<pts.length;i++){ var a=pts[i-1], b=pts[i]; d+=' Q '+a[0]+' '+a[1]+' '+((a[0]+b[0])/2)+' '+((a[1]+b[1])/2); } var l=pts[pts.length-1]; d+=' L '+l[0]+' '+l[1]; return d; }
    function anim(el,name,dur,phase){ if(REDUCED) return; el.style.animation = name+' '+(+dur).toFixed(2)+'s ease-in-out '+(-phase).toFixed(2)+'s infinite'; }
    var PALETA = ['#124429','#073462','#FEAC32','#2F6B4C','#DBE9F4','#0E4379','#FFFFFF'];
    function drawBooks(H, gora, dol){
      var s = svgBox(H), r = mulberry32(11), x = 6, SHELF = H - 10;
      s.appendChild(E('rect',{x:-2,y:-2,width:1204,height:H+4,fill:gora}));
      s.appendChild(E('rect',{x:-2,y:SHELF,width:1204,height:H-SHELF+2,fill:dol}));
      while (x < 1196){
        var w = 16 + Math.round(r()*22), h = 46 + Math.round(r()*(H-70)), col = PALETA[Math.floor(r()*PALETA.length)];
        if (col === gora) col = '#FEAC32';
        var y = SHELF - h, g = E('g',{});
        g.appendChild(E('rect',{x:x,y:y,width:w,height:h,rx:2,fill:col,stroke:'rgba(0,0,0,.18)','stroke-width':1}));
        var c2 = (col==='#FFFFFF'||col==='#DBE9F4'||col==='#FEAC32') ? 'rgba(31,35,54,.35)' : 'rgba(255,255,255,.45)';
        g.appendChild(E('rect',{x:x+3,y:y+10,width:w-6,height:3,fill:c2}));
        g.appendChild(E('rect',{x:x+3,y:y+h-16,width:w-6,height:3,fill:c2}));
        if (r() < .08 && x < 1100){ g.setAttribute('transform','rotate(-12 '+(x+w)+' '+SHELF+')'); x += 10; }
        s.appendChild(g); x += w + 2 + Math.round(r()*3);
      }
      return s;
    }
    document.querySelectorAll('.ksiazki-edge').forEach(function(el){ el.appendChild(drawBooks(innerWidth <= 700 ? 96 : 120, el.getAttribute('data-gora'), el.getAttribute('data-dol'))); });
  })();

  /* przyciski kupna: oferta pakietu w WTL jeszcze nie istnieje (data-todo) — prowadzą do #cena */
})();
