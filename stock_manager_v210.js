(function(){
  if(window._v210StockMgr)return;window._v210StockMgr=true;
  var VKEY='angaza_atelier_vault_v2',LKEY='angaza_v210_stock_log',CKEY='angaza_v210_cmt';
  function getVault(){try{return JSON.parse(localStorage.getItem(VKEY))||{};}catch(e){return {};}}
  function saveVault(v){localStorage.setItem(VKEY,JSON.stringify(v));if(window.AngazaBus)window.AngazaBus.emit('stock');}
  function getLogs(){try{return JSON.parse(localStorage.getItem(LKEY))||[];}catch(e){return [];}}
  function addLog(msg){var l=getLogs();l.unshift({dt:new Date().toLocaleDateString()+' '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),msg:msg});localStorage.setItem(LKEY,JSON.stringify(l.slice(0,50)));}
  function getCMT(){try{return JSON.parse(localStorage.getItem(CKEY))||[];}catch(e){return [];}}

  window.angazaStockStep=function(idx,delta){
    var v=getVault();if(!Array.isArray(v.shopItems)||!v.shopItems[idx])return;
    var it=v.shopItems[idx],cur=Number(it.qty!=null?it.qty:(it.stock||0));
    var nxt=Math.max(0,cur+delta);it.qty=nxt;it.stock=nxt;it.count=nxt;it.quantity=nxt;
    addLog((delta>0?'+':'')+delta+' '+it.name+' (Now: '+nxt+')');
    saveVault(v);angazaOpenStockMgr(window._v210FinMode);
  };
  window.angazaStockAdd=function(presetNm,presetCat){
    var nm=presetNm||((document.getElementById('st210-nm')||{}).value||'').trim();
    var cat=presetCat||((document.getElementById('st210-cat')||{}).value||'Haberdashery');
    var qty=presetNm?1:Math.max(0,Number((document.getElementById('st210-qty')||{}).value)||0);
    var cost=presetNm?0:Math.max(0,Number((document.getElementById('st210-cost')||{}).value)||0);
    var price=presetNm?0:Math.max(0,Number((document.getElementById('st210-price')||{}).value)||0);
    if(!nm){alert('Enter item name');return;}
    var v=getVault();if(!Array.isArray(v.shopItems))v.shopItems=[];
    v.shopItems.unshift({name:nm,category:cat,qty:qty,stock:qty,count:qty,quantity:qty,cost:cost,price:price});
    addLog('Added '+nm+' ('+qty+' '+cat+')');
    saveVault(v);angazaOpenStockMgr(window._v210FinMode);
  };
  window.angazaAddCMT=function(){
    var cl=((document.getElementById('cmt-cl')||{}).value||'').trim();
    var fb=((document.getElementById('cmt-fb')||{}).value||'').trim();
    var st=(document.getElementById('cmt-st')||{}).value||'On Shelf';
    if(!cl||!fb)return;
    var list=getCMT();list.unshift({cl:cl,fb:fb,st:st});localStorage.setItem(CKEY,JSON.stringify(list));
    angazaOpenStockMgr(window._v210FinMode);
  };
  window.angazaExportStockCSV=function(withPrices){
    var items=getVault().shopItems||[];
    var rows=[withPrices?'Item,Category,Qty,Unit Cost (KES),Selling Price (KES),Total Value (KES)':'Item,Category,Qty,Status'];
    items.forEach(function(x){
      var q=Number(x.qty??x.count??x.quantity??x.stock??0)||0,c=Number(x.cost||0),p=Number(x.price||0);
      var nm='"'+String(x.name||'').replace(/"/g,'""')+'"';
      rows.push(withPrices?[nm,x.category||'General',q,c,p,q*c].join(','):[nm,x.category||'General',q,q<=2?'LOW STOCK':'OK'].join(','));
    });
    var blob=new Blob([rows.join('\n')],{type:'text/csv;charset=utf-8;'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='Angaza_Stock_Sheet_'+new Date().toISOString().slice(0,10)+'.csv';a.click();
  };
  window.angazaOpenStockMgr=function(finMode){
    window._v210FinMode=!!finMode;
    var old=document.getElementById('v210-stock-modal');if(old)old.remove();
    var items=getVault().shopItems||[],logs=getLogs(),cmt=getCMT(),low=[],totVal=0;
    var rows=items.map(function(x,i){
      var q=Number(x.qty??x.count??x.quantity??x.stock??0)||0,c=Number(x.cost||0),p=Number(x.price||0);
      if(q<=2)low.push(x.name+' ('+q+')');
      totVal+=q*c;
      return '<tr style="background:'+(q<=2?'#fef2f2':'#fff')+';"><td style="padding:5px;border-bottom:1px solid #e2e8f0;"><b>'+x.name+'</b><br><span style="font-size:10px;color:#64748b;">'+(x.category||'General')+(q<=2?' • ⚠️ LOW':'')+'</span></td>'+
        (finMode?'<td style="padding:5px;border-bottom:1px solid #e2e8f0;font-size:10px;">Buy: '+c+'<br>Sell: '+p+'</td>':'')+
        '<td style="padding:5px;border-bottom:1px solid #e2e8f0;text-align:center;white-space:nowrap;"><b>'+q+'</b> <button type="button" onclick="angazaStockStep('+i+',1)" style="padding:2px 6px;background:#16a34a;color:#fff;border:none;border-radius:4px;">+1</button> <button type="button" onclick="angazaStockStep('+i+',-1)" style="padding:2px 6px;background:#dc2626;color:#fff;border:none;border-radius:4px;">-1</button></td></tr>';
    }).join('')||'<tr><td colspan="3" style="padding:8px;text-align:center;">No stock items yet — add one above!</td></tr>';
    var waLow='*ANGAZA ATELIER - LOW STOCK MARKET LIST*\n'+(low.length?low.map(function(x){return '- '+x;}).join('\n'):'- All stock levels healthy!');
    var m=document.createElement('div');m.id='v210-stock-modal';
    m.style='position:fixed;inset:0;background:rgba(15,23,42,.72);z-index:99999;display:flex;align-items:flex-start;justify-content:center;padding:12px 10px 40px;overflow-y:auto;';
    m.innerHTML='<div style="background:#fff;width:100%;max-width:440px;border-radius:12px;padding:12px;font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>🏪 Stock, CMT & Growth Hub ('+items.length+')</b><button type="button" onclick="document.getElementById(\'v210-stock-modal\').remove()" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:4px 9px;font-weight:bold;">✕</button></div>'+
      (finMode?'<div style="background:#f0fdf4;border:1px solid #86efac;padding:7px;border-radius:8px;margin-bottom:8px;font-weight:bold;color:#166534;">💰 Total Stock Cost Valuation: KES '+totVal.toLocaleString()+'</div>':'')+
      '<div style="background:#f8fafc;border:1px solid #cbd5e1;padding:8px;border-radius:8px;margin-bottom:8px;"><b>➕ Add Shop Stock / Remnant / Machine Part:</b><div style="display:flex;gap:4px;margin-top:4px;"><input id="st210-nm" placeholder="Item (e.g. 22in Black Zip)" style="flex:2;padding:5px;font-size:11px;"><select id="st210-cat" style="flex:1;padding:5px;font-size:11px;"><option>Client CMT (On Shelf)</option><option>Client CMT (Cutting)</option><option>Fabrics</option><option>Zips & Buttons</option><option>Needles & Thread</option><option>Lining & Stiff</option><option>Remnants / Offcuts</option><option>Machine Care</option><option>Bridal & Rentals</option></select></div>'+
      '<div style="display:flex;gap:4px;margin-top:4px;"><input id="st210-qty" type="number" placeholder="Qty" style="width:24%;padding:5px;font-size:11px;">'+(finMode?'<input id="st210-cost" type="number" placeholder="Buy KES" style="width:26%;padding:5px;font-size:11px;"><input id="st210-price" type="number" placeholder="Sell KES" style="width:26%;padding:5px;font-size:11px;">':'')+
      '<button type="button" onclick="angazaStockAdd()" style="flex:1;padding:5px;background:#1e3a8a;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:11px;">Save Item</button></div></div>'+
      '<div style="display:flex;gap:5px;margin-bottom:8px;"><button type="button" onclick="angazaExportStockCSV('+finMode+')" style="flex:1;padding:7px;background:#0f766e;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📊 Excel Sheet (.CSV)</button>'+
      '<button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(waLow)+'),\'_blank\')" style="flex:1;padding:7px;background:#16a34a;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📲 WA Low Alerts ('+low.length+')</button></div>'+
      '<div style="max-height:36vh;overflow-y:auto;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:8px;"><table style="width:100%;border-collapse:collapse;font-size:11px;"><thead><tr style="background:#f1f5f9;"><th style="text-align:left;padding:5px;">Item & Category</th>'+(finMode?'<th style="padding:5px;">KES</th>':'')+'<th style="padding:5px;">Stock</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
      '<details style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;background:#eff6ff;margin-bottom:6px;"><summary style="font-weight:bold;font-size:11px;cursor:pointer;">🧵 Customer-Supplied Fabrics (CMT Custody: '+cmt.length+')</summary><div style="margin-top:5px;font-size:11px;"><div style="display:flex;gap:3px;margin-bottom:4px;"><input id="cmt-cl" placeholder="Client" style="width:32%;padding:4px;"><input id="cmt-fb" placeholder="Fabric (e.g. 6yd Kitenge)" style="width:42%;padding:4px;"><select id="cmt-st" style="width:26%;padding:4px;"><option>On Shelf</option><option>Cutting</option><option>Sewing</option></select></div><button type="button" onclick="angazaAddCMT()" style="width:100%;padding:4px;background:#1e3a8a;color:#fff;border:none;border-radius:5px;font-weight:bold;">+ Log Client Fabric</button><div style="margin-top:4px;">'+(cmt.map(function(x){return '<div>• <b>'+x.cl+':</b> '+x.fb+' ['+x.st+']</div>';}).join('')||'No customer fabrics logged.')+'</div></div></details>'+

      '<details style="border:1px solid #fcd34d;border-radius:8px;padding:6px;background:#fffbeb;margin-bottom:6px;"><summary style="font-weight:bold;font-size:11px;cursor:pointer;">🚀 Profitable Growth Roadmap (Tap +)</summary><div style="margin-top:4px;font-size:11px;"><b>Quick Cash:</b> <button type="button" onclick="angazaStockAdd(\'22in Invisible Zips\',\'Zips & Buttons\')">+Zips</button> <button type="button" onclick="angazaStockAdd(\'Satin Bonnets & Vitambaa\',\'Remnants\')">+Bonnets</button> <button type="button" onclick="angazaStockAdd(\'Corset Boning & Cups\',\'Lining & Stiff\')">+Corset</button><br><b>Bridal/Fabrics:</b> <button type="button" onclick="angazaStockAdd(\'Bridal Veil & Can-Can\',\'Bridal Hire\')">+Bridal Hire</button> <button type="button" onclick="angazaStockAdd(\'Duchess Satin Roll\',\'Fabrics\')">+Satin</button><br><b>Assets Path:</b> Overlock Serger → Heavy Steam Iron → Adjustable Mannequin → Industrial Machine.</div></details>'+
      '<details style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;"><summary style="font-weight:bold;font-size:11px;cursor:pointer;">🕒 Daily Activity Log ('+logs.length+')</summary><div style="font-size:10px;margin-top:4px;">'+(logs.map(function(l){return '<div>• '+l.dt+': '+l.msg+'</div>';}).join('')||'None yet.')+'</div></details></div>';
    document.body.appendChild(m);
  };
  setInterval(function(){
    var ov=document.getElementById('shop-overview-card');if(ov&&!document.getElementById('v212-unified-bar')){Array.from(ov.querySelectorAll('button')).forEach(function(btn){if(!/Hide|Show/i.test(btn.textContent||''))btn.style.display='none';});var bar=document.createElement('div');bar.id='v212-unified-bar';bar.style='display:flex;gap:6px;margin-top:6px;';bar.innerHTML='<button type="button" onclick="angazaOpenStockMgr(false)" style="flex:3;padding:9px;background:#1e3a8a;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:11px;">🏪 Unified Shop Stock, CMT & Growth Hub</button><button type="button" onclick="var sc=document.querySelector(\'[onclick*=scan i],[id*=scan i]\');if(sc)sc.click();else angazaOpenStockMgr(false);" style="flex:1;padding:9px;background:#facc15;color:#0f172a;border:none;border-radius:8px;font-weight:bold;font-size:11px;">📷 Scan</button>';ov.appendChild(bar);}
    var fin=document.getElementById('tab-finance');
    if(fin&&!document.getElementById('v210-fin-stock-btn')&&(!fin.querySelector('input[type="password"]')||fin.querySelector('input[type="password"]').offsetParent===null)){var fb=document.createElement('button');fb.id='v210-fin-stock-btn';fb.type='button';fb.textContent='💰 Stock Price List, KES Valuation & Excel';fb.style='width:100%;margin-bottom:6px;padding:9px;background:#0f766e;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:12px;';fb.onclick=function(){angazaOpenStockMgr(true);};fin.insertBefore(fb,fin.firstChild);}
  },1000);
})();
