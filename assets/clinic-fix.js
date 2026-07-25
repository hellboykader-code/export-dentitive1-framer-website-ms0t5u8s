/* Dentitive — post-hydratation : masquer avis + FAQ + promo (filet JS). */
(function(){
  var HIDE=['Testimonial section','Review','Review with Name','FAQ ','FAQ section'];
  function hide(){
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
  var t=null; function schedule(){ if(t) return; t=setTimeout(function(){t=null;hide();},160); }
  function boot(){
    hide(); [250,700,1500,3000,5000].forEach(function(ms){setTimeout(hide,ms);});
    var obs=new MutationObserver(schedule);
    try{ obs.observe(document.body,{childList:true,subtree:true}); }catch(e){}
    setTimeout(function(){ try{obs.disconnect();}catch(e){} },13000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
