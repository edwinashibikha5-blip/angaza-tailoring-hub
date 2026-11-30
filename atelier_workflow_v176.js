(function(){
  if(window._v176Loaded)return;window._v176Loaded=true;
  var KEY='angaza_v176_workflow';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{orders:[],rentals:[],market:['Invisible Zips 22"','Bridal Satin Roll','Thread Cones','Needles #90/14 & #65/9','Interfacing (Stiff)']};}catch(e){return {orders:[],rentals:[],market:[]};}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  var COLORS=[
    ['Emerald Green + Champagne Gold','#047857','#f3e5ab'],['Royal Blue + Silver','#1d4ed8','#e2e8f0'],
    ['Burnt Orange + Chocolate','#c2410c','#451a03'],['Burgundy + Rose Gold','#881337','#fbcfe8'],
    ['Mustard + Navy Blue','#ca8a04','#1e3a8a'],['Lilac + Deep Plum','#a855f7','#581c87']
  ];
  var STATUS_ADS=[
    '✨ *ANGAZA TAILORING HUB - SIRENDE* ✨\nCustom Bridal & Maids Gowns, Kitenge Sets & Official Suits tailored to your exact fit! Book your fitting today. M-Pesa: +254 725 240629',
    '👗 *KITENGE & VITENGE SPECIALS* 👗\nBring your 6-yard Kitenge or pick from our satin rolls! Peplum sets, maxi gowns & couples outfits ready on time. DM or WhatsApp to book!',
    '🎒 *SCHOOL UNIFORMS & EXPRESS REPAIRS* 🎒\nQuality school tunics, trousers, shirts & heavy bag/jacket zip replacements in Sirende. Fast turnaround!',
    '👰 *BRIDAL GOWN & CAN-CAN RENTALS* 👰\nNeed a wedding gown, veil or can-can petticoat for your big day? Affordable weekend hire available at Angaza Atelier!'
  ];
  window._v176={load:load,save:save,COLORS:COLORS,STATUS_ADS:STATUS_ADS};
})();
(function(){
  var W=window._v176;
  window.angazaApplyFitSheet=function(){
    var ids=['bicep','wrist','armhole','w2h','thigh','knee','calf','crotch','inseam'];
    var parts=[];ids.forEach(function(k){var v=(document.getElementById('fs-'+k)||{}).value;if(v)parts.push(k.toUpperCase()+':'+v);});
    ['fit','fab','pay'].forEach(function(k){var v=(document.getElementById('fs-'+k)||{}).value;if(v)parts.push(v);});
    var n=document.getElementById('cli-notes');
    if(n&&parts.length)n.value=(n.value?n.value+' | ':'')+parts.join(', ');
  };
  window.angazaOpenWorkflow=function(){
    var old=document.getElementById('v176-wf-modal');if(old)old.remove();
    var d=W.load(),m=document.createElement('div');m.id='v176-wf-modal';
    m.style='position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:12px 10px 40px;overflow-y:auto;-webkit-overflow-scrolling:touch;';
    var ordH=d.orders.map(function(o,i){return '<div style="border-bottom:1px solid #e2e8f0;padding:4px 0;"><span style="background:#e0f2fe;color:#0369a1;padding:1px 5px;border-radius:4px;font-weight:bold;font-size:10px;">'+(o.oid||'#ANG-'+(101+i))+'</span> <b>'+o.c+'</b> ('+o.st+') — <b>'+o.stg+'</b> ['+(o.del||'Pickup')+' | '+o.due+'] <button onclick="angazaNextStage('+i+')" style="padding:2px 6px;font-size:10px;">Next</button> <button onclick="angazaWAStage('+i+')" style="padding:2px 6px;font-size:10px;background:#16a34a;color:#fff;border:none;border-radius:4px;">WA</button></div>';}).join('')||'No active tracked orders.';
    var renH=d.rentals.map(function(r,i){return '<div style="border-bottom:1px solid #fde68a;padding:4px 0;"><b>'+r.item+'</b> → '+r.c+' (Return: '+r.ret+') <button onclick="angazaDelRental('+i+')" style="padding:2px 5px;font-size:10px;">Returned</button></div>';}).join('')||'No items out on hire.';
    var colH=W.COLORS.map(function(c){return '<span style="display:inline-flex;align-items:center;margin:2px;padding:3px 6px;border:1px solid #cbd5e1;border-radius:6px;font-size:10px;"><i style="width:10px;height:10px;background:'+c+';display:inline-block;margin-right:3px;"></i><i style="width:10px;height:10px;background:'+c+';display:inline-block;margin-right:4px;"></i>'+c+'</span>';}).join('');
    var adsH=W.STATUS_ADS.map(function(a,i){return '<button onclick="window.open(\'https://wa.me\'+encodeURIComponent(window._v176.STATUS_ADS['+i+']),\'_blank\')" style="margin:2px;padding:4px 7px;font-size:10px;border-radius:6px;border:1px solid #16a34a;background:#f0fdf4;">📲 Post Ad #'+(i+1)+'</button>';}).join('');
    m.innerHTML='<div style="background:#fff;color:#111;max-width:460px;width:100%;margin:auto 0;border-radius:14px;padding:14px;font-family:sans-serif;font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>📋 Orders, Rentals, Colors & WA Ads</b><button onclick="document.getElementById(\'v176-wf-modal\').remove()" style="border:none;background:#eee;padding:4px 10px;border-radius:8px;font-weight:bold;">✕</button></div>'+
      '<div style="background:#f8fafc;padding:8px;border-radius:8px;margin-bottom:6px;"><b>1. Order Stage & Fitting Tracker:</b><br>'+
      '<input id="wf-oc" placeholder="Client" style="width:30%;padding:3px;"> <input id="wf-ost" placeholder="Style" style="width:32%;padding:3px;"> <input id="wf-odue" type="date" style="width:25%;padding:2px;"> <select id="wf-odel" style="padding:3px;font-size:10px;margin-top:3px;"><option>Shop Pickup</option><option>Boda-Boda</option><option>Matatu Parcel</option></select> <button onclick="angazaAddOrder()" style="padding:3px 6px;background:#0284c7;color:#fff;border:none;border-radius:4px;">+</button>'+
      '<div style="margin-top:4px;">'+ordH+'</div></div>'+
      '<div style="background:#fffbeb;padding:8px;border-radius:8px;margin-bottom:6px;"><b>2. Bridal Gown & Can-Can Rentals:</b><br>'+
      '<input id="wf-rit" placeholder="Gown/Can-Can" style="width:34%;padding:3px;"> <input id="wf-rc" placeholder="Client" style="width:28%;padding:3px;"> <input id="wf-rret" type="date" style="width:26%;padding:2px;"> <button onclick="angazaAddRental()" style="padding:3px 6px;background:#d97706;color:#fff;border:none;border-radius:4px;">+</button>'+
      '<div style="margin-top:4px;">'+renH+'</div></div>'+
      '<div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>3. Kenyan Wedding & Kitenge Color Pairs:</b><br>'+colH+'</div>'+
      '<div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>4. 1-Tap WhatsApp Status Marketing:</b><br>'+adsH+'</div></div>';
    document.body.appendChild(m);
  };
})();
(function(){
  var W=window._v176,STAGES=['1.Fabric','2.Cutting','3.Sewing','4.Fitting','5.Ready/Boda'];
  window.angazaAddOrder=function(){var d=W.load(),c=(document.getElementById('wf-oc')||{}).value,st=(document.getElementById('wf-ost')||{}).value,due=(document.getElementById('wf-odue')||{}).value||'Soon';if(!c)return;var del=(document.getElementById('wf-odel')||{}).value||'Shop Pickup';var oid='#ANG-'+(101+d.orders.length);d.orders.unshift({oid:oid,c:c,st:st||'Outfit',due:due,del:del,stg:STAGES[0]});W.save(d);angazaOpenWorkflow();};
  window.angazaNextStage=function(i){var d=W.load(),o=d.orders[i];if(!o)return;var idx=STAGES.indexOf(o.stg);o.stg=STAGES[(idx+1)%STAGES.length];W.save(d);angazaOpenWorkflow();};
  window.angazaWAStage=function(i){var o=W.load().orders[i];if(!o)return;var msg='Habari *'+o.c+'*, update from *Angaza Tailoring Hub (Sirende)*: Order *'+(o.oid||'#ANG')+'* (*'+o.st+'*) is at stage *'+o.stg+'* via *'+(o.del||'Shop Pickup')+'* (Target: '+o.due+'). Pay via M-Pesa +254 725 240629 or Airtel +254 106 35228.';window.open('https://wa.me');};
  window.angazaAddRental=function(){var d=W.load(),it=(document.getElementById('wf-rit')||{}).value,c=(document.getElementById('wf-rc')||{}).value,ret=(document.getElementById('wf-rret')||{}).value||'Monday';if(!it||!c)return;d.rentals.unshift({item:it,c:c,ret:ret});W.save(d);angazaOpenWorkflow();};
  window.angazaDelRental=function(i){var d=W.load();d.rentals.splice(i,1);W.save(d);angazaOpenWorkflow();};
  function mountFitSheet(){
    var notes=document.getElementById('cli-notes');if(!notes||document.getElementById('v176-fit-box'))return;
    var box=document.createElement('div');box.id='v176-fit-box';
    box.style='margin:6px 0;padding:8px;background:rgba(14,165,233,.1);border:1px solid rgba(14,165,233,.35);border-radius:10px;font-size:11px;';
    var flds=['bicep','wrist','armhole','w2h','thigh','knee','calf','crotch','inseam'].map(function(k){return '<input id="fs-'+k+'" placeholder="'+k+'" style="width:30%;margin:2px;padding:3px;font-size:11px;border-radius:4px;border:1px solid #94a3b8;">';}).join('');
    box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><b>📋 Extra Fit & Lower-Body Sheet:</b><button type="button" onclick="angazaOpenWorkflow()" style="padding:3px 7px;background:#0369a1;color:#fff;border:none;border-radius:6px;font-size:10px;font-weight:bold;">📋 Orders & Rentals</button></div>'+
      '<div>'+flds+'</div><div style="margin-top:4px;"><select id="fs-fit" style="padding:3px;font-size:11px;"><option value="">Fit...</option><option>Snug Fit</option><option>Regular Fit</option><option>Loose Derah</option></select> '+
      '<select id="fs-fab" style="padding:3px;font-size:11px;"><option value="">Fabric...</option><option>Kitenge</option><option>Bridal Satin</option><option>School Twill</option><option>Linen/Cotton</option></select> '+
      '<select id="fs-pay" style="padding:3px;font-size:11px;"><option value="">Deposit...</option><option>50% Deposit Paid</option><option>Full Paid</option><option>Pay on Pickup</option></select> '+
      '<button type="button" onclick="angazaApplyFitSheet()" style="padding:3px 8px;background:#0f172a;color:#fff;border:none;border-radius:5px;font-weight:bold;">Add to Notes</button></div>';
    notes.parentNode.insertBefore(box,notes);
  }
  var _t=setInterval(function(){mountFitSheet();if(document.querySelector("[id^=v174-],[id^=v176-]"))clearInterval(_t);},1250);
})();
