/* Dentitive — post-hydratation : masquer avis + FAQ + Avantages + promo, nav FR. */
(function(){
  var HIDE=['Testimonial section','Review','Review with Name','FAQ ','FAQ section','Avantages'];
  function injectCSS(){
    if(document.getElementById('dentitive-fix-css')) return;
    var css=HIDE.map(function(n){return '[data-framer-name="'+n+'"]{display:none !important}';}).join('')
      +'[data-framer-name*="Testimonial"]{display:none !important}[data-framer-name*="Review"]{display:none !important}';
    var st=document.createElement('style'); st.id='dentitive-fix-css'; st.textContent=css;
    (document.head||document.documentElement).appendChild(st);
  }
  function setTxt(el,val){
    var walk=function(n){for(var i=0;i<n.childNodes.length;i++){var c=n.childNodes[i];
      if(c.nodeType===3&&c.nodeValue&&c.nodeValue.trim()){c.nodeValue=val;
        for(var j=i+1;j<n.childNodes.length;j++){var d=n.childNodes[j];if(d.nodeType===3&&d.nodeValue&&d.nodeValue.trim())d.nodeValue='';}
        return true;}
      if(c.nodeType===1&&walk(c))return true;}return false;};
    if(!walk(el)) el.textContent=val;
  }
  var NAV={'About':'À propos','Team':'Équipe'};
  function fixNav(){
    document.querySelectorAll('nav a, header a, [data-framer-name*="Nav"] a, [data-framer-name*="Menu"] a, [data-framer-name*="Header"] a').forEach(function(a){
      var t=(a.textContent||'').replace(/\s+/g,' ').trim(); var h=a.getAttribute('href')||'';
      if(t==='Avantages'||t==='Témoignages'||t==='Testimonials'||/#avantages|#testim|#avis/i.test(h)){ (a.closest('li')||a).style.display='none'; a.style.display='none'; return; }
      if(NAV[t]){ setTxt(a,NAV[t]); }
    });
  }
  function hide(){
    injectCSS(); fixNav();
    HIDE.forEach(function(n){
      document.querySelectorAll('[data-framer-name="'+n+'"]').forEach(function(el){ el.style.display='none'; });
    });
    document.querySelectorAll('a[href*="framer.com"],a[href*="framer.link"],a[href*="framer.website"]').forEach(function(a){
      (a.closest('li')||a).style.display='none'; a.style.display='none';
    });
    // badges promo « RaDe Creatives » / « Framer » / « Built in » (texte)
    document.querySelectorAll('p,span,a,div').forEach(function(el){
      if(el.children.length>0) return;
      var t=(el.textContent||'').trim();
      if(t==='Framer'||t==='RaDe Creatives'||t==='Built in'||t==='| Built in'||t==='Created by'){
        (el.closest('div')||el).style.display='none'; el.style.display='none';
      }
    });
  }
  // titres animés (SplitText) rendus depuis le .mjs -> FR (filet post-hydratation)
  var SPLIT={
    "Digitally-driven oral health and hygiene solution":"Une santé bucco-dentaire pilotée par le numérique",
    "Future-forward dental care by precision meets technology":"Des soins dentaires d'avant-garde : la précision au service de la technologie",
    "Functional smile restored by repair, rebuild and revive your teeth":"Un sourire fonctionnel retrouvé : réparer, reconstruire et redonner vie à vos dents",
    "Your first line of defense is to prevention today, protection tomorrow":"Votre première ligne de défense : prévenir aujourd'hui, protéger demain",
    "Preview your smile transformation digitally before treatment even begins":"Prévisualisez la transformation de votre sourire en numérique, avant même le début du traitement"
  };
  function norm(s){ return (s||'').replace(/\s+/g,' ').trim(); }
  function fixSplit(){
    document.querySelectorAll('h1,h2,h3,h4,p').forEach(function(el){
      if(el.getAttribute('data-frfix')==='1') return;
      var fr=SPLIT[norm(el.textContent)]; if(!fr) return;
      var ref=el.querySelector('span')||el, cs=window.getComputedStyle(ref);
      var sp=document.createElement('span'); sp.textContent=fr;
      sp.style.color=cs.color; sp.style.fontFamily=cs.fontFamily; sp.style.fontSize=cs.fontSize;
      sp.style.fontWeight=cs.fontWeight; sp.style.letterSpacing=cs.letterSpacing;
      el.innerHTML=''; el.appendChild(sp); el.setAttribute('data-frfix','1');
    });
  }
  var _hide=hide; hide=function(){ _hide(); fixSplit(); };
  var t=null; function schedule(){ if(t) return; t=setTimeout(function(){t=null;hide();},160); }
  function boot(){
    hide(); [250,700,1500,3000,5000].forEach(function(ms){setTimeout(hide,ms);});
    var obs=new MutationObserver(schedule);
    try{ obs.observe(document.body,{childList:true,subtree:true}); }catch(e){}
    setTimeout(function(){ try{obs.disconnect();}catch(e){} },13000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
