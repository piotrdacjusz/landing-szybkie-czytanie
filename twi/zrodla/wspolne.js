/* TWI 2027: zgody, piksel, Clarity, linki do koszyka i licznik testu A/B (wzorzec: app-trzy.js z landingu SC) */
(function(){
  var d=document,H=d.documentElement,$=function(i){return d.getElementById(i)},LP=H.getAttribute('data-lp')||'-',PODGLAD=H.hasAttribute('data-podglad');
  var SKLEP='https://kursy.piecplus.pl/s/szybkieczytanieonline2025.html',PIXEL_ID='458793526185383',CLARITY_ID='vjr23eh9gx',CENA=297,NAZWA='pakiet-twi-2027';
  var KEY='sc_consent',consent=null,pending=[];try{consent=localStorage.getItem(KEY)}catch(e){}
  function loadPixel(){if(window.fbq)return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',PIXEL_ID);fbq('track','PageView')}
  function loadClarity(){if(!window.clarity)(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,d,'clarity','script',CLARITY_ID);
    window.clarity('set','wersja_landingu','twi-'+LP)}
  function send(n,p){if(window.fbq)try{fbq(/^(ViewContent|InitiateCheckout)$/.test(n)?'track':'trackCustom',n,p)}catch(e){}}
  function track(n,p){p=Object.assign({lp:LP},p||{});if(consent==='all')send(n,p);else if(consent===null)pending.push([n,p])}
  var q=new URLSearchParams(location.search),zrodlo=q.get('utm_content')||(q.get('utm_source')?q.get('utm_source'):(q.get('fbclid')?'fbclid':'-'));
  function licz(e){if(PODGLAD)return;var u='licz.php?e='+e+'&lp='+LP+'&s='+encodeURIComponent(zrodlo);try{if(!(navigator.sendBeacon&&navigator.sendBeacon(u)))fetch(u,{keepalive:true})}catch(x){}}
  function raz(k,f){try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){}f()}
  function zapiszZrodlo(){try{var h='',z=q.get('utm_source')?[q.get('utm_source'),q.get('utm_medium')||'-',q.get('utm_campaign')||'-'].join('/'):(q.get('fbclid')?'fbclid':'wprost');
    if(z==='wprost'){try{h=new URL(d.referrer).hostname}catch(e){}if(h&&h!==location.hostname&&h!=='kursy.piecplus.pl')z='ref:'+h}
    z=z.toLowerCase().replace(/[^a-z0-9.:\/_]+/g,'-').slice(0,70);var s=localStorage.getItem('sc_zrodlo'),t=s?s.split(' > '):[];if(z==='wprost'&&t.length)return;if(t[t.length-1]!==z)t.push(z);localStorage.setItem('sc_zrodlo',t.slice(-4).join(' > '))}catch(e){}}
  /* do koszyka: UTM z reklamy, wersja landingu w utm_id, wybór w sprawie ciasteczek */
  function linki(){var p=new URLSearchParams();q.forEach(function(v,k){if(/^utm_|^fbclid$/.test(k)&&k!=='utm_id')p.set(k,v)});p.set('utm_id','lp-'+LP);if(consent)p.set('zgoda',consent==='all'?'all':'none');
    d.querySelectorAll('a[data-cta]').forEach(function(a){a.href=SKLEP+'?'+p.toString()})}
  var b=$('cookies'),tlo=$('ckTlo');
  function okienko(on){b.hidden=tlo.hidden=!on;H.classList.toggle('ck-open',on)}
  function zgoda(v){consent=v;try{localStorage.setItem(KEY,v)}catch(e){}okienko(false);linki();if(v==='all'){loadPixel();loadClarity();zapiszZrodlo();pending.forEach(function(p){send(p[0],p[1])})}else{try{localStorage.removeItem('sc_zrodlo')}catch(e){}}pending=[]}
  b.querySelectorAll('[data-consent]').forEach(function(x){x.addEventListener('click',function(){zgoda(x.getAttribute('data-consent'))})});
  $('cookieSettings').addEventListener('click',function(){okienko(true)});
  if(consent==='all'){loadPixel();loadClarity();zapiszZrodlo()}else if(consent===null)okienko(true);
  linki();raz('twi_w',function(){licz('w')});track('ViewContent',{content_name:NAZWA,value:CENA,currency:'PLN'});
  d.querySelectorAll('a[data-cta]').forEach(function(a){a.addEventListener('click',function(){raz('twi_k',function(){licz('k')});track('InitiateCheckout',{content_name:NAZWA,value:CENA,currency:'PLN',cta_place:a.getAttribute('data-cta')})})});
})();
