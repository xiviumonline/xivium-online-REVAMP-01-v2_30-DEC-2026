
(function(){
var t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close navigation menu':'Open navigation menu');});}
if(location.hash){
 var map={'#services':'services/index.html','#industries':'use-cases/index.html','#case-studies':'use-cases/index.html','#contact':'contact/index.html'};
 if(map[location.hash])location.replace(map[location.hash]);
}
try{
 var s=localStorage.getItem('xiviumRoiSummary');
 var msg=document.getElementById('message');
 if(s&&msg&&!msg.value){msg.value='Our ROI calculator estimate: '+s+'\n\nWhat we would like to automate: ';
  var note=document.getElementById('roi-prefill-note');if(note)note.hidden=false;}
}catch(e){}
if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});}).catch(function(){});}
})();
