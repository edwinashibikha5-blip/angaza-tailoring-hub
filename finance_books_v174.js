(function(){
  if(window._v174FinLoaded)return;window._v174FinLoaded=true;
  var KEY='angaza_v174_finbooks';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{goal:50000,float:0,notes:'',margins:[]};}catch(e){return {goal:50000,float:0,notes:'',margins:[]};}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  function vault(){try{return JSON.parse(localStorage.getItem('angaza_atelier_vault_v2'))||{};}catch(e){return {};}}
  window.angazaOpenFinBooks=function(){
    var old=document.getElementById('v174-fin-modal');if(old)old.remove();
    var d=load(),v=vault(),orders=v.orders||[],reps=v.repairs||[],exps=v.expenses||[];
    var sales=0;orders.forEach(function(o){sales+=Number(o.paid||o.total||o.price||0);});
    reps.forEach(function(r){sales+=Number(r.paid||r.price||0);});
    var spent=0;exps.forEach(function(e){spent+=Number(e.amount||e.cost||0);});(d.smsLogs||[]).forEach(function(s){if(s.dir==='IN')sales+=s.amt;else spent+=s.amt;});
    var pct=d.goal>0?Math.min(100,Math.round((sales/d.goal)*100)):0;
    var rem=Math.max(0,d.goal-sales);
    var bal=(Number(d.float)||0)+sales-spent;
    var m=document.createElement('div');m.id='v174-fin-modal';
    m.style='position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:12px 10px 40px;overflow-y:auto;-webkit-overflow-scrolling:touch;';
    m.innerHTML='<div style="background:#fff;color:#111;max-width:460px;width:100%;margin:auto 0;border-radius:14px;padding:14px;font-family:sans-serif;font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>📒 Angaza Business Books (KES)</b><button onclick="document.getElementById(\'v174-fin-modal\').remove()" style="border:none;background:#eee;padding:4px 10px;border-radius:8px;font-weight:bold;">✕</button></div>'+
      '<div style="background:#f0fdf4;border:1px solid #86efac;padding:8px;border-radius:8px;margin-bottom:8px;">'+
      '<b>1. Monthly Sales Goal & Progress</b><br>Target: KES <input id="v174-goal" type="number" value="'+d.goal+'" style="width:90px;padding:2px;"> '+
      '<button onclick="angazaSaveFinMeta()" style="padding:3px 8px;background:#16a34a;color:#fff;border:none;border-radius:5px;">Save</button>'+
      '<div style="background:#dcfce7;height:10px;border-radius:6px;margin:6px 0;"><div style="background:#16a34a;height:10px;border-radius:6px;width:'+pct+'%;"></div></div>'+
      'Recorded In: <b>KES '+sales.toLocaleString()+'</b> ('+pct+'%) | Remaining: <b>KES '+rem.toLocaleString()+'</b></div>'+
      '<div style="background:#eff6ff;border:1px solid #93c5fd;padding:8px;border-radius:8px;margin-bottom:8px;">'+
      '<b>2. Daily Cash Flow & Float Book</b><br>Opening Float: KES <input id="v174-float" type="number" value="'+d.float+'" style="width:85px;padding:2px;"><br>'+
      'Cash In: <b>KES '+sales.toLocaleString()+'</b> | Cash Out: <b>KES '+spent.toLocaleString()+'</b><br>'+
      'Closing Balance (M-Pesa + Airtel + Cash): <b>KES '+bal.toLocaleString()+'</b></div>'+
      '<div style="background:#fffbeb;border:1px solid #fcd34d;padding:8px;border-radius:8px;">'+
      '<b>3. Purchase vs Sale Margin Log</b><br>'+
      '<input id="v174-m-item" placeholder="Item (e.g. Satin 1m)" style="width:38%;padding:3px;"> '+
      '<input id="v174-m-buy" type="number" placeholder="Buy KES" style="width:23%;padding:3px;"> '+
      '<input id="v174-m-sell" type="number" placeholder="Sell KES" style="width:23%;padding:3px;"> '+
      '<button onclick="angazaAddMarginRow()" style="padding:3px 6px;background:#d97706;color:#fff;border:none;border-radius:5px;">+</button>'+
      '<div id="v174-margin-list" style="margin-top:6px;"></div></div></div>';
    document.body.appendChild(m);angazaRenderMargins();
  };
  window.angazaSaveFinMeta=function(){var d=load();d.goal=Number((document.getElementById('v174-goal')||{}).value)||0;d.float=Number((document.getElementById('v174-float')||{}).value)||0;save(d);angazaOpenFinBooks();};
  window.angazaAddMarginRow=function(){var d=load(),it=(document.getElementById('v174-m-item')||{}).value,b=Number((document.getElementById('v174-m-buy')||{}).value)||0,s=Number((document.getElementById('v174-m-sell')||{}).value)||0;if(!it)return;d.margins.unshift({it:it,b:b,s:s,p:s-b});save(d);angazaRenderMargins();};
  window.angazaRenderMargins=function(){var d=load(),el=document.getElementById('v174-margin-list');if(!el)return;el.innerHTML=d.margins.slice(0,12).map(function(x){return '<div style="border-bottom:1px solid #fde68a;padding:2px 0;">'+x.it+': Buy <b>'+x.b+'</b> → Sell <b>'+x.s+'</b> = Profit <b>KES '+x.p+'</b></div>';}).join('')||'No margin entries yet.';};
})();
(function(){
  function mountFinBtn(){
    var fin=document.getElementById('tab-finance')||document.querySelector('[id*="finance" i]');
    if(!fin||fin.offsetParent===null)return;
    var locked=fin.querySelector('input[type="password"]');
    if(locked&&locked.offsetParent!==null)return;
    if(document.getElementById('v174-fin-trigger'))return;
    var b=document.createElement('button');b.id='v174-fin-trigger';b.type='button';
    b.textContent='📒 Open Sales Goal, Cashbook & Margin Logs';
    b.style='width:100%;margin:8px 0;padding:10px;background:#0f172a;color:#facc15;border:1px solid #facc15;border-radius:10px;font-weight:bold;font-size:12px;';
    b.onclick=angazaOpenFinBooks;
    var fBtn=document.createElement('button');fBtn.type='button';fBtn.textContent='🧵 Log Assistant Tailor (Fundi) Piece-Work';fBtn.style='width:100%;margin-bottom:6px;padding:8px;background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;font-weight:bold;font-size:11px;';fBtn.onclick=angazaAddFundi;fin.insertBefore(fBtn,fin.firstChild);var mBtn=document.createElement('button');mBtn.type='button';mBtn.textContent='📲 Paste M-Pesa / Airtel SMS (Auto-Log)';mBtn.style='width:100%;margin-bottom:6px;padding:9px;background:#15803d;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:12px;';mBtn.onclick=angazaLogSmsPrompt;fin.insertBefore(mBtn,fin.firstChild);fin.insertBefore(b,fin.firstChild);
  }
  setInterval(mountFinBtn,1100);
})();

window.angazaAddFundi=function(){var n=prompt('Assistant Tailor (Fundi) Name:');if(!n)return;var amt=Number(prompt('Piece-Work Pay (KES):'))||0;var k='angaza_v176_fundi';var a=JSON.parse(localStorage.getItem(k)||'[]');a.unshift({n:n,amt:amt,dt:new Date().toLocaleDateString()});localStorage.setItem(k,JSON.stringify(a));alert('Saved: '+n+' - KES '+amt);};
(function(){
  var KEY='angaza_v174_finbooks';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{goal:50000,float:0,notes:'',margins:[],smsLogs:[]};}catch(e){return {goal:50000,float:0,notes:'',margins:[],smsLogs:[]};}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  window.angazaParseMpesaSMS=function(raw){
    var txt=(raw||'').trim();if(!txt)return null;
    var code=(txt.match(/^([A-Z0-9]{8,12})\s+Confirmed/i)||txt.match(/Ref[:\s]+([A-Z0-9]{8,12})/i)||['','SMS'])[1].toUpperCase();
    var amtM=txt.match(/Ksh\s*([\d,]+(?:\.\d{1,2})?)/i)||txt.match(/KES\s*([\d,]+(?:\.\d{1,2})?)/i);
    var amt=amtM?Math.round(parseFloat(amtM[1].replace(/,/g,''))):0;
    if(!amt)return null;
    var isIn=/received\s+Ksh|received\s+KES|credited/i.test(txt);
    var partyM=txt.match(/(?:from|to)\s+([A-Z\s]{3,28}?)(?:\s+0\d{9}|\s+254\d{9}|\s+on\s+|\s+New|\.)/i);
    var party=partyM?partyM[1].trim():(isIn?'Client Payment':'Shop Expense');
    var ch=/airtel/i.test(txt)?'Airtel Money':'Pochi/M-Pesa';
    return {code:code,amt:amt,dir:isIn?'IN':'OUT',party:party,ch:ch,dt:new Date().toLocaleDateString()};
  };
  window.angazaLogSmsPrompt=function(){
    var raw=prompt('Paste M-Pesa / Pochi / Airtel confirmation SMS here:');
    if(!raw)return;
    var p=angazaParseMpesaSMS(raw);
    if(!p){alert('Could not find a valid Ksh/KES amount in that message.');return;}
    var d=load();if(!d.smsLogs)d.smsLogs=[];
    if(p.code!=='SMS'&&d.smsLogs.some(function(x){return x.code===p.code;})){alert('Ref '+p.code+' is already logged!');return;}
    d.smsLogs.unshift(p);save(d);
    alert('Logged '+p.dir+' ('+p.ch+'): KES '+p.amt.toLocaleString()+' — '+p.party+' ['+p.code+']');
    if(document.getElementById('v174-fin-modal'))angazaOpenFinBooks();
  };
})();
(function(){
  var KEY='angaza_v174_finbooks';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{goal:50000,float:0,notes:'',margins:[],smsLogs:[]};}catch(e){return {goal:50000,float:0,notes:'',margins:[],smsLogs:[]};}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  window.angazaParseMpesaSMS=function(raw){
    var txt=(raw||'').trim();if(!txt)return null;
    var code=(txt.match(/^([A-Z0-9]{8,12})\s+Confirmed/i)||txt.match(/Ref[:\s]+([A-Z0-9]{8,12})/i)||['','SMS'])[1].toUpperCase();
    var amtM=txt.match(/Ksh\s*([\d,]+(?:\.\d{1,2})?)/i)||txt.match(/KES\s*([\d,]+(?:\.\d{1,2})?)/i);
    var amt=amtM?Math.round(parseFloat(amtM[1].replace(/,/g,''))):0;
    if(!amt)return null;
    var isIn=/received\s+Ksh|received\s+KES|credited/i.test(txt);
    var partyM=txt.match(/(?:from|to)\s+([A-Z\s]{3,28}?)(?:\s+0\d{9}|\s+254\d{9}|\s+on\s+|\s+New|\.)/i);
    var party=partyM?partyM[1].trim():(isIn?'Client Payment':'Shop Expense');
    var ch=/airtel/i.test(txt)?'Airtel Money':'Pochi/M-Pesa';
    return {code:code,amt:amt,dir:isIn?'IN':'OUT',party:party,ch:ch,dt:new Date().toLocaleDateString()};
  };
  window.angazaLogSmsPrompt=function(){
    var raw=prompt('Paste M-Pesa / Pochi / Airtel confirmation SMS here:');
    if(!raw)return;
    var p=angazaParseMpesaSMS(raw);
    if(!p){alert('Could not find a valid Ksh/KES amount in that message.');return;}
    var d=load();if(!d.smsLogs)d.smsLogs=[];
    if(p.code!=='SMS'&&d.smsLogs.some(function(x){return x.code===p.code;})){alert('Ref '+p.code+' is already logged!');return;}
    d.smsLogs.unshift(p);save(d);
    alert('Logged '+p.dir+' ('+p.ch+'): KES '+p.amt.toLocaleString()+' — '+p.party+' ['+p.code+']');
    if(document.getElementById('v174-fin-modal'))angazaOpenFinBooks();
  };
})();
