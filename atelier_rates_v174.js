(function(){
  window._v175Rates=true;
  var STITCH=[
    ['Plain Blouse',500],['Lined Blouse / Peplum',800],['Princess / Bustier Corset',1200],
    ['Puff Sleeve Blouse',900],['Derah / Kaftan Dress',700],['Kitenge Ankle Dress',1200],
    ['Kitenge Maxi Dress',1500],['2-Pc Skirt & Peplum Set',1600],['Palazzo / Official Pant',800],
    ['Ladies 2-Pc Office Suit',2500],['Bridesmaid Satin Gown',2500],['Bridal Wedding Gown',4500],
    ['Men Vitenge Shirt',900],['Men Kaunda Suit',2200],['Men Tailored Trouser',900],
    ['School Primary Tunic',600],['School Skirt / Trouser',700],['Kids Party Frock',700],
    ['+ Custom Neck/Back',200],['+ Can-Can Net Volume',500],['+ Thread Piping',150],['+ Beading/Embroidery',1000],['⚡ Express Urgent (+30% avg)',450]
  ];
  var ALTER=[
    ['Women: Skirt/Dress Hem',200],['Women: Waist In/Out',250],['Women: Invisible Zip',300],
    ['Women: Sides Take-In',250],['Men: Trouser Hem/Cuffs',200],['Men: Waist/Seat Adjust',300],
    ['Men: Metal Zip Replace',300],['Men: Convert to Shorts',150],['Men: Suit/Shirt Sleeve',350],
    ['Bridal: Corset Take-In',1500],['Bridal: Layered Hem',1800],['Bridal: Add Bra Cups',500],
    ['Bridal: Bustle / Veil',600],['Maids: Bodice/Zip Fix',600],['Maids: Strap Shorten',250],
    ['School Sweater Open Zip',350],['Backpack Chunky Zip',400],['Overlock / Button Fix',100]
  ];
  var NEEDLES=[
    '#9 (65/9): Chiffon, Organza, Net, Light Satin (use tissue paper if puckering)',
    '#11 (75/11): Fine Cotton, Lining, Poplin, Light Silk',
    '#14 (90/14): Kitenge, Bridal Satin, Crepe, Light Denim (all-purpose)',
    '#16 (100/16): School Uniforms, Khaki, Twill, Curtains',
    '#18 (110/18): Heavy Jeans, Canvas, Jackets, Upholstery',
    '#21 (130/21): Thick Leather, Rexine Bags, Belts & Boda Seats (use bonded thread)'
  ];
  var ZIPS=['Invisible 22" (Gowns)','Invisible 9" (Skirts)','Coil 8" (Trousers)','Metal 7" (Jeans)','Open-End 24" (Sweaters/Jackets)','Chunky 20" (School Bags)','Lapped 14" (Dresses)','Two-Way (Coats)','Waterproof (Boda Jackets)','Brass Vintage'];
  var FIXES='Machine Quick-Fix: Skipped stitches on satin -> fit fresh #9/#11 needle | Thread snapping -> check bobbin tension & needle eye burr | Fabric gathering -> reduce top tension & lengthen stitch.';
  window._v174Rates={STITCH:STITCH,ALTER:ALTER,NEEDLES:NEEDLES,ZIPS:ZIPS,FIXES:FIXES,cart:[]};
})();
(function(){
  var R=window._v174Rates;
  window.angazaAddQuoteItem=function(name,price){
    R.cart.push({name:name,price:price});
    var el=document.getElementById('v174-quote-box');if(!el)return;
    var tot=R.cart.reduce(function(a,b){return a+b.price;},0);
    el.innerHTML=R.cart.map(function(x){return x.name+' ('+x.price+')';}).join(', ')+'<br><b>Total: KES '+tot.toLocaleString()+'</b>';
  };
  window.angazaClearQuote=function(){R.cart=[];var el=document.getElementById('v174-quote-box');if(el)el.textContent='Tap items below to build a KES quote...';};
  window.angazaSendQuoteWA=function(fullMenu){
    var txt='*ANGAZA TAILORING HUB - SIRENDE*\n';
    if(fullMenu){
      txt+='*Custom Stitching Menu:*\n'+R.STITCH.slice(0,15).map(function(x){return '- '+x+': KES '+x;}).join('\n')+
        '\n*Alterations & Repairs:*\n'+R.ALTER.slice(0,10).map(function(x){return '- '+x+': KES '+x;}).join('\n');
    }else if(R.cart.length){
      var tot=R.cart.reduce(function(a,b){return a+b.price;},0);
      txt+='*Itemized Quote:*\n'+R.cart.map(function(x){return '- '+x.name+': KES '+x.price;}).join('\n')+
        '\n*TOTAL: KES '+tot.toLocaleString()+'*\n_Care: Cold gentle handwash, low iron inside-out._';
    }else{alert('Tap items first or share full menu.');return;}
    txt+='\n\n*Pay via:*\nPochi/M-Pesa: +254 725 240629\nAirtel Money: +254 106 35228';
    window.open('https://wa.me');
  };
  window.angazaOpenRateGuide=function(){
    var old=document.getElementById('v174-rate-modal');if(old)old.remove();
    var m=document.createElement('div');m.id='v174-rate-modal';
    m.style='position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:12px 10px 40px;overflow-y:auto;-webkit-overflow-scrolling:touch;';
    var mk=function(arr,bg){return arr.map(function(x){return '<button type="button" onclick="angazaAddQuoteItem(\''+x+'\','+x+')" style="margin:2px;padding:3px 6px;font-size:11px;border-radius:5px;border:1px solid #cbd5e1;background:'+bg+';">'+x+' <b>'+x+'</b></button>';}).join('');};
    m.innerHTML='<div style="background:#fff;color:#111;max-width:460px;width:100%;margin:auto 0;border-radius:14px;padding:14px;font-family:sans-serif;font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>🏷️ Kenyan Rate Card, Needles & Zips</b><button onclick="document.getElementById(\'v174-rate-modal\').remove()" style="border:none;background:#eee;padding:4px 10px;border-radius:8px;font-weight:bold;">✕</button></div>'+
      '<div id="v174-quote-box" style="background:#f8fafc;border:1px dashed #94a3b8;padding:8px;border-radius:8px;margin-bottom:6px;">Tap items below to build a KES quote...</div>'+
      '<div style="display:flex;gap:6px;margin-bottom:8px;"><button type="button" onclick="angazaSendQuoteWA(false)" style="flex:2;padding:7px;background:#16a34a;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📲 Send Quote (WA)</button><button type="button" onclick="angazaSendQuoteWA(true)" style="flex:2;padding:7px;background:#0284c7;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📋 Full Menu (WA)</button><button type="button" onclick="angazaClearQuote()" style="flex:1;padding:7px;background:#e2e8f0;border:none;border-radius:7px;font-size:11px;">Clear</button></div>'+
      '<div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>Custom Stitching & Add-Ons (KES):</b><br>'+mk(R.STITCH,'#fff')+'</div>'+
      '<div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>4-Category Alterations & Repairs (KES):</b><br>'+mk(R.ALTER,'#fffbeb')+'</div>'+
      '<div style="font-size:11px;background:#f1f5f9;padding:8px;border-radius:8px;margin-top:6px;"><b>Needles:</b><br>'+R.NEEDLES.join('<br>')+'<br><b>10 Zippers:</b> '+R.ZIPS.join(' | ')+'<br><b>'+R.FIXES+'</b></div></div>';
    document.body.appendChild(m);
  };
  function mountRateBtn(){
    var rep=document.querySelector('[id*="repair" i] form, [id*="rep" i] input');var host=rep?rep.parentNode:null;
    if(!host||document.getElementById('v174-rate-trigger'))return;
    var b=document.createElement('button');b.id='v174-rate-trigger';b.type='button';
    b.textContent='🏷️ Rate Card, 10 Zips & Machine Guide (KES)';
    b.style='width:100%;margin:6px 0;padding:8px;background:#1e293b;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:12px;';
    b.onclick=angazaOpenRateGuide;host.insertBefore(b,host.firstChild);
  }
  var _t=setInterval(function(){mountRateBtn();if(document.querySelector("[id^=v174-],[id^=v176-]"))clearInterval(_t);},1300);
})();
