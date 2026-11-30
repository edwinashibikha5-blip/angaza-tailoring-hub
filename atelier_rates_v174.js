(function(){
  if(window._v174RatesLoaded)return;window._v174RatesLoaded=true;
  var STITCH=[
    ['Plain Blouse',500],['Lined Blouse / Peplum',800],['Princess Cut / Bustier',1000],
    ['Puff Sleeve Blouse',900],['Kitenge Maxi Dress',1500],['Ankle Length Dress',1200],
    ['2-Piece Top & Skirt/Pant',1600],['Palazzo / Straight Pant',800],['Kids Frock',600],
    ['Bridal / Flared Gown',3500],['+ Custom Neck/Back Extra',200],['+ Can-Can Net Extra',500],
    ['+ Thread Piping Extra',150],['+ Beading / Embroidery',1000]
  ];
  var ALTER=[
    ['Women: Trouser/Skirt Hem',200],['Women: Waist In/Out',250],['Women: Invisible Zip',300],
    ['Men: Trouser Hem / Cuffs',200],['Men: Waist / Sides Adjust',300],['Men: Metal Zip Replace',300],
    ['Men: Shirt/Suit Sleeve',350],['Bridal: Bodice Take-In',1500],['Bridal: Layered Hem',1800],
    ['Bridal: Add Bra Cups',500],['Maids: Bodice/Zip Fix',600],['Bag/Jacket Heavy Zip',400]
  ];
  var NEEDLES=[
    '#9 (65/9): Chiffon, Organza, Net, Light Satin',
    '#11 (75/11): Fine Cotton, Lining, Poplin',
    '#14 (90/14): Kitenge, Bridal Satin, Light Denim',
    '#16 (100/16): School Uniforms, Khaki, Twill',
    '#18 (110/18): Heavy Jeans, Canvas, Jackets',
    '#21 (130/21): Leather, Rexine Bags & Tarps'
  ];
  var ZIPS=['Invisible 22" (Gowns)','Coil 8" (Skirts)','Metal 7" (Jeans)','Open-End (Jackets)','Chunky (School Bags)','Two-Way / Waterproof'];
  window._v174Rates={STITCH:STITCH,ALTER:ALTER,NEEDLES:NEEDLES,ZIPS:ZIPS,cart:[]};
})();
(function(){
  var R=window._v174Rates;
  window.angazaAddQuoteItem=function(name,price){
    R.cart.push({name:name,price:price});
    var el=document.getElementById('v174-quote-box');if(!el)return;
    var tot=R.cart.reduce(function(a,b){return a+b.price;},0);
    el.innerHTML=R.cart.map(function(x){return x.name+' (KES '+x.price+')';}).join(', ')+
      '<br><b>Total: KES '+tot.toLocaleString()+'</b>';
  };
  window.angazaClearQuote=function(){
    R.cart=[];var el=document.getElementById('v174-quote-box');if(el)el.textContent='Tap items below to build a KES quote...';
  };
  window.angazaSendQuoteWA=function(fullMenu){
    var txt='*ANGAZA TAILORING HUB - SIRENDE*\n';
    if(fullMenu){
      txt+='*Stitching & Alterations Rate Card:*\n'+
        R.STITCH.slice(0,10).map(function(x){return '- '+x[0]+': KES '+x[1];}).join('\n')+'\n'+
        '*Alterations:*\n'+R.ALTER.slice(0,6).map(function(x){return '- '+x[0]+': KES '+x[1];}).join('\n');
    }else if(R.cart.length){
      var tot=R.cart.reduce(function(a,b){return a+b.price;},0);
      txt+='*Order / Alteration Quote:*\n'+
        R.cart.map(function(x){return '- '+x.name+': KES '+x.price;}).join('\n')+
        '\n*TOTAL: KES '+tot.toLocaleString()+'*\n_Care: Gentle handwash, low iron inside-out._';
    }else{alert('Tap at least one item first, or share the full rate card.');return;}
    txt+='\n\n*Pay via:*\nPochi/M-Pesa: +254 725 240629\nAirtel Money: +254 106 35228';
    window.open('https://wa.me');
  };
})();
(function(){
  var R=window._v174Rates;
  window.angazaOpenRateGuide=function(){
    var old=document.getElementById('v174-rate-modal');if(old)old.remove();
    var m=document.createElement('div');m.id='v174-rate-modal';
    m.style='position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px;';
    var mk=function(arr,bg){return arr.map(function(x){return '<button type="button" onclick="angazaAddQuoteItem(\''+x[0]+'\','+x[1]+')" style="margin:2px;padding:4px 7px;font-size:11px;border-radius:6px;border:1px solid #cbd5e1;background:'+bg+';">'+x[0]+' <b>'+x[1]+'</b></button>';}).join('');};
    m.innerHTML='<div style="background:#fff;color:#111;max-width:450px;width:100%;max-height:86vh;overflow-y:auto;border-radius:14px;padding:14px;font-family:sans-serif;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>🏷️ Kenyan Rate Card, Needles & Zips</b><button onclick="document.getElementById(\'v174-rate-modal\').remove()" style="border:none;background:#eee;padding:4px 10px;border-radius:8px;font-weight:bold;">✕</button></div>'+
      '<div id="v174-quote-box" style="background:#f8fafc;border:1px dashed #94a3b8;padding:8px;border-radius:8px;font-size:12px;margin-bottom:6px;">Tap items below to build a KES quote...</div>'+
      '<div style="display:flex;gap:6px;margin-bottom:8px;"><button type="button" onclick="angazaSendQuoteWA(false)" style="flex:2;padding:7px;background:#16a34a;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📲 Send Quote (WA)</button><button type="button" onclick="angazaSendQuoteWA(true)" style="flex:2;padding:7px;background:#0284c7;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📋 Share Full Menu</button><button type="button" onclick="angazaClearQuote()" style="flex:1;padding:7px;background:#e2e8f0;border:none;border-radius:7px;font-size:11px;">Clear</button></div>'+
      '<div style="font-size:12px;margin:6px 0;"><b>Custom Stitching & Add-Ons (KES):</b><br>'+mk(R.STITCH,'#fff')+'</div>'+
      '<div style="font-size:12px;margin:6px 0;"><b>4-Category Alterations (KES):</b><br>'+mk(R.ALTER,'#fffbeb')+'</div>'+
      '<div style="font-size:11px;background:#f1f5f9;padding:8px;border-radius:8px;margin-top:6px;"><b>Needle & Fabric Guide:</b><br>'+R.NEEDLES.join('<br>')+'<br><b>Zippers:</b> '+R.ZIPS.join(' | ')+'</div></div>';
    document.body.appendChild(m);
  };
  function mountRateBtn(){
    var rep=document.querySelector('[id*="repair" i] form, [id*="rep" i] input');
    var host=rep?rep.parentNode:null;
    if(!host||document.getElementById('v174-rate-trigger'))return;
    var b=document.createElement('button');b.id='v174-rate-trigger';b.type='button';
    b.textContent='🏷️ Rate Card, Needles & Zips (KES)';
    b.style='width:100%;margin:6px 0;padding:8px;background:#1e293b;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:12px;';
    b.onclick=angazaOpenRateGuide;host.insertBefore(b,host.firstChild);
  }
  setInterval(mountRateBtn,1300);
})();
