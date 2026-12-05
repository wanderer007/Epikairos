(function(){
var WA='918291080649';
var m=document.querySelector('.menu'),n=document.getElementById('nav');
if(m)m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
var inr=function(v){return '\u20B9'+Math.round(v).toLocaleString('en-IN')};
var val=function(f,k){return parseFloat(f.elements[k].value)||0};
function sipFV(p,r,y){var i=r/1200,k=y*12;return i?p*((Math.pow(1+i,k)-1)/i)*(1+i):p*k}
function show(f,rows,big){var o=f.parentNode.querySelector('.out');o.querySelector('.big').textContent=big;
o.querySelector('dl').innerHTML=rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')}
function bar(f,inv,tot){var o=f.parentNode.querySelector('.bar2 i');if(o)o.style.width=(tot?Math.min(100,inv/tot*100):0)+'%'}
var calcs={
sip:function(f){var p=val(f,'p'),r=val(f,'r'),y=val(f,'y'),fv=sipFV(p,r,y),inv=p*y*12;
show(f,[['Total invested',inr(inv)],['Estimated gains',inr(fv-inv)]],inr(fv));bar(f,inv,fv)},
lump:function(f){var p=val(f,'p'),r=val(f,'r'),y=val(f,'y'),fv=p*Math.pow(1+r/100,y);
show(f,[['Amount invested',inr(p)],['Estimated gains',inr(fv-p)]],inr(fv));bar(f,p,fv)},
goal:function(f){var c=val(f,'c'),inf=val(f,'f'),y=val(f,'y'),r=val(f,'r'),t=c*Math.pow(1+inf/100,y),u=sipFV(1,r,y);
var s=u?t/u:0;show(f,[['Goal cost in '+y+' years',inr(t)],['Total you would invest',inr(s*y*12)]],inr(s)+' / month')}};
document.querySelectorAll('form[data-calc]').forEach(function(f){var fn=calcs[f.dataset.calc];
f.addEventListener('input',function(){fn(f)});f.addEventListener('submit',function(e){e.preventDefault()});fn(f)});
var cf=document.getElementById('wa-form');
if(cf)cf.addEventListener('submit',function(e){e.preventDefault();var d=cf.elements;
var t='Hello Epikairos Wealth Management,\nName: '+d.name.value+'\nPhone: '+d.phone.value+'\nInterested in: '+d.topic.value+(d.msg.value?'\nMessage: '+d.msg.value:'');
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener')});
})();
