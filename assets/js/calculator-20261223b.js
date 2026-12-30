
(function(){
var $=function(id){return document.getElementById(id)};
var fallback=['USD','EUR','GBP','PKR','AED','INR','AUD','CAD','CHF','CNY','JPY','SGD','HKD','NZD','ZAR','SAR','QAR','KWD','BDT','LKR','NPR','MYR','IDR','PHP','THB','VND','KRW','TRY','PLN','SEK','NOK','DKK','BRL','MXN','NGN','KES','EGP','MAD','ILS','RUB','UAH','CZK','HUF','RON','CLP','COP','PEN','ARS'];
var codes=fallback;
try{if(Intl.supportedValuesOf){var v=Intl.supportedValuesOf('currency');if(v&&v.length>50)codes=v;}}catch(e){}
var sel=$('currency'),names={};
try{var dn=new Intl.DisplayNames(['en'],{type:'currency'});codes.forEach(function(c){try{names[c]=dn.of(c)}catch(e){names[c]=c}});}catch(e){codes.forEach(function(c){names[c]=c});}
codes.slice().sort().forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c+' — '+(names[c]||c);sel.appendChild(o);});
sel.value='USD';
var rates={USD:35,EUR:32,GBP:28,PKR:2500,AED:120,INR:1500,AUD:52,CAD:47,SGD:46,SAR:130,QAR:127,ZAR:620,BDT:3800,LKR:10500,NPR:4600,KES:4500,NGN:52000,PHP:1950,IDR:540000,MYR:155,THB:1200};
var edited=false;
$('hourly').addEventListener('input',function(){edited=true;calc();});
function fmt(v,cur){try{return new Intl.NumberFormat('en',{style:'currency',currency:cur,maximumFractionDigits:Math.abs(v)>=100?0:2}).format(v);}catch(e){return cur+' '+Math.round(v).toLocaleString('en');}}
function num(v){return new Intl.NumberFormat('en',{maximumFractionDigits:1}).format(v);}
function setCurrency(c){
 sel.value=c;
 document.querySelectorAll('.chip').forEach(function(ch){ch.setAttribute('aria-pressed',ch.dataset.cur===c?'true':'false');});
 if(!edited&&rates[c]!==undefined)$('hourly').value=rates[c];
 calc();
}
document.querySelectorAll('.chip').forEach(function(ch){ch.addEventListener('click',function(){setCurrency(ch.dataset.cur);});});
sel.addEventListener('change',function(){setCurrency(sel.value);});
['people','hours','pct','impl'].forEach(function(id){$(id).addEventListener('input',calc);});
function calc(){
 var people=Math.max(0,parseFloat($('people').value)||0),hours=Math.max(0,parseFloat($('hours').value)||0),
 hourly=Math.max(0,parseFloat($('hourly').value)||0),pct=Math.min(100,Math.max(0,parseFloat($('pct').value)||0)),
 impl=Math.max(0,parseFloat($('impl').value)||0),cur=sel.value;
 $('pct-out').textContent=pct+'%';
 var wpm=52/12,hM=people*hours*wpm*pct/100,hY=hM*12,mM=hM*hourly,mY=hY*hourly,net=mY-impl;
 $('r-hours-month').textContent=num(hM)+' hrs';$('r-hours-year').textContent=num(hY)+' hrs';
 $('r-money-month').textContent=fmt(mM,cur);$('r-money-year').textContent=fmt(mY,cur);
 $('r-net').textContent=fmt(net,cur);
 $('r-payback').textContent=impl>0?(mM>0?num(impl/mM)+' months':'—'):'Add a cost to see payback';
 $('formula').textContent='Hours saved/month = '+people+' people × '+hours+' hrs/week × 4.33 weeks × '+pct+'% = '+num(hM)+' hrs. Money saved = hours × '+fmt(hourly,cur)+'/hr.';
 var summary=fmt(mY,cur)+' estimated gross saving per year ('+num(hY)+' hours) for '+people+' people spending '+hours+' hrs/week on repetitive work, assuming '+pct+'% can be automated at '+fmt(hourly,cur)+'/hour.';
 $('summary').textContent=summary;
 try{localStorage.setItem('xiviumRoiSummary',summary);}catch(e){}
}
calc();
})();
