
const $=s=>document.querySelector(s), num=id=>parseFloat($('#'+id)?.value||0), f=(x,d=2)=>Number(x).toLocaleString(undefined,{maximumFractionDigits:d});
function out(main,note){$('#result strong').textContent=main;$('#result p').textContent=note}
function calculate(){let t=document.body.dataset.calc,main='',note='';
if(t==='paint'){let L=num('length'),W=num('width'),H=num('height'),c=num('coats')||2,o=num('openings'),cov=num('coverage')||350,a=Math.max(0,2*(L+W)*H-o),g=a*c/cov;main=f(g,1)+' gallons';note=`For about ${f(a,0)} sq ft of wall area and ${c} coat${c===1?'':'s'}.`}
else if(t==='tile'){let L=num('length'),W=num('width'),tl=num('tileL'),tw=num('tileW'),w=num('waste')||10,a=L*W,ta=tl*tw/144,c=Math.ceil(a/ta*(1+w/100));main=f(c,0)+' tiles';note=`Includes ${w}% waste for about ${f(a,1)} sq ft.`}
else if(t==='concrete'){let L=num('length'),W=num('width'),D=num('depth'),w=num('waste')||5,y=L*W*(D/12)/27*(1+w/100);main=f(y,2)+' yd³';note=`Includes ${w}% extra concrete.`}
else if(t==='flooring'){let L=num('length'),W=num('width'),w=num('waste')||10,b=num('box')||20,a=L*W*(1+w/100),boxes=Math.ceil(a/b);main=f(boxes,0)+' boxes';note=`Buy about ${f(a,1)} sq ft including ${w}% waste.`}
else if(t==='drywall'){let L=num('length'),W=num('width'),H=num('height'),sw=num('sheetW')||4,sh=num('sheetH')||8,w=num('waste')||10,a=2*(L+W)*H,s=Math.ceil(a/(sw*sh)*(1+w/100));main=f(s,0)+' sheets';note=`For about ${f(a,0)} sq ft of wall surface.`}
else if(t==='gravel'){let L=num('length'),W=num('width'),D=num('depth'),den=num('density')||1.4,y=L*W*(D/12)/27,tons=y*den;main=f(tons,2)+' tons';note=`Approximately ${f(y,2)} cubic yards.`}
else if(t==='mulch'){let L=num('length'),W=num('width'),D=num('depth'),y=L*W*(D/12)/27;main=f(y,2)+' yd³';note=`For ${f(L*W,0)} sq ft at ${D} inches deep.`}
else if(t==='fence'){let L=num('length'),p=num('panel')||8,s=num('spacing')||8,g=num('gates')||0,pan=Math.ceil(L/p),posts=Math.ceil(L/s)+1+g;main=f(pan,0)+' panels';note=`Estimated ${posts} posts for ${f(L,0)} linear ft.`}
else if(t==='roofing'){let L=num('length'),W=num('width'),p=num('pitch')||6,w=num('waste')||10,sf=Math.sqrt(1+(p/12)**2),a=L*W*sf*(1+w/100);main=f(a/100,1)+' squares';note=`About ${f(a,0)} sq ft including ${w}% waste.`}
else if(t==='deck'){let L=num('length'),W=num('width'),bw=num('boardW')||5.5,g=num('gap')||.125,w=num('waste')||10,a=L*W,lf=a/((bw+g)/12)*(1+w/100);main=f(lf,0)+' linear ft';note=`Estimated decking length including ${w}% waste.`}
else if(t==='insulation'){let L=num('length'),W=num('width'),H=num('height'),o=num('openings'),b=num('bag')||40,a=Math.max(0,2*(L+W)*H-o),bags=Math.ceil(a/b);main=f(bags,0)+' bags';note=`Approximately ${f(a,0)} sq ft to insulate.`}
else if(t==='electricity'){let watts=num('watts'),hours=num('hours'),days=num('days')||30,rate=num('rate')||.17,kwh=watts/1000*hours*days,c=kwh*rate;main='$'+f(c,2);note=`About ${f(kwh,1)} kWh over ${days} days at $${rate}/kWh.`}
out(main,note)}
document.addEventListener('DOMContentLoaded',()=>{let b=$('#calculate');if(b)b.addEventListener('click',calculate);document.querySelectorAll('.form input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();calculate()}}));let r=$('#reset');if(r)r.addEventListener('click',()=>{document.querySelectorAll('.form input').forEach(i=>i.value=i.dataset.default??'');out('Enter your measurements','Your estimate will appear here.')})});
