(function(){
  if(window.AngazaBus)return;
  var bc=null;try{if('BroadcastChannel'in window)bc=new BroadcastChannel('angaza_live_bus');}catch(e){}
  function readJSON(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v!==null?v:def;}catch(e){return def;}}
  function snapshot(){
    var v=readJSON('angaza_atelier_vault_v2',null)||readJSON('angaza_atelier_backup_latest',null)||{};
    var wf=readJSON('angaza_v176_workflow',{orders:[],rentals:[]});
    var fb=readJSON('angaza_v174_finbooks',{goal:50000,smsLogs:[]});
    var db=readJSON('angaza_v198_daily_board',{});
    var raw=(Array.isArray(v.clients)?v.clients:[]).concat(Array.isArray(window.ANGAZA_BOOK_CLIENTS)?window.ANGAZA_BOOK_CLIENTS:[]);
    var seen={},clients=[];
    raw.forEach(function(c){if(!c||!c.name)return;var id=(c.name+'|'+(c.phone||'')).toLowerCase();if(!seen[id]){seen[id]=1;clients.push(c);}});
    return {
      ts:Date.now(),
      clients:clients,
      orders:(Array.isArray(v.orders)?v.orders:[]).concat(Array.isArray(wf.orders)?wf.orders:[]),
      repairs:Array.isArray(v.repairs)?v.repairs:[],
      stock:Array.isArray(v.shopItems)?v.shopItems:[],
      rentals:Array.isArray(wf.rentals)?wf.rentals:[],
      fin:fb,
      daily:db
    };
  }
  var subs=[renderHomeSummary];
  function renderHomeSummary(snap){
    var strip=document.getElementById('v143-home-strip')||document.getElementById('shop-overview-card');
    if(!strip)return;
    var box=document.getElementById('v208-home-live-summary');
    if(!box){
      box=document.createElement('div');box.id='v208-home-live-summary';
      box.style='display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:6px 0;padding:7px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;text-align:center;font-size:10px;';
      strip.parentNode.insertBefore(box,strip.nextSibling);
    }
    var d=snap.daily||{},tot=(Number(d.tCut)||2)+(Number(d.tSew)||2)+(Number(d.tRep)||3)+(Number(d.tFit)||2);
    var done=Math.min(Number(d.dCut)||0,Number(d.tCut)||2)+Math.min(Number(d.dSew)||0,Number(d.tSew)||2)+Math.min(Number(d.dRep)||0,Number(d.tRep)||3)+Math.min(Number(d.dFit)||0,Number(d.tFit)||2);
    var pct=tot?Math.round((done/tot)*100):0;
    var low=(snap.stock||[]).filter(function(x){return Number(x.qty||x.stock||0)<=2;}).length;
    var cell=function(ico,val,lbl,bg,col){return '<div style="background:'+bg+';color:'+col+';padding:5px 3px;border-radius:7px;"><div style="font-weight:800;font-size:12px;">'+ico+' '+val+'</div><div style="font-size:9px;opacity:.85;">'+lbl+'</div></div>';};
    box.innerHTML=
      cell('👥',snap.clients.length,'Clients','#eff6ff','#1e3a8a')+
      cell('📦',snap.orders.length+snap.repairs.length,'Active Jobs','#f0fdf4','#166534')+
      cell('🎯',pct+'%','Today Goal','#fefce8','#854d0e')+
      cell('👰',snap.rentals.length+' / ⚠️'+low,'Hire / Low','#fdf4ff','#6b21a8');
  }
  window.addEventListener('DOMContentLoaded',function(){setTimeout(function(){renderHomeSummary(snapshot());},500);});

  function notify(topic){
    var snap=snapshot();
    window._angazaSnap=snap;
    subs.forEach(function(fn){try{fn(snap,topic);}catch(e){}});
    if(typeof window.angazaRefreshAI==='function')try{window.angazaRefreshAI();}catch(e){}
  }
  var origSet=localStorage.setItem.bind(localStorage);
  localStorage.setItem=function(k,val){
    origSet(k,val);
    if(/^angaza_/.test(k)){
      window.dispatchEvent(new CustomEvent('angaza:sync',{detail:{key:k}}));
      if(bc)try{bc.postMessage({key:k});}catch(e){}
    }
  };
  window.addEventListener('angaza:sync',function(e){notify((e.detail||{}).key||'sync');});
  window.addEventListener('storage',function(e){if(!e.key||/^angaza_/.test(e.key))notify(e.key||'storage');});
  if(bc)bc.onmessage=function(e){notify((e.data||{}).key||'bc');};
  window.AngazaBus={
    snapshot:snapshot,
    subscribe:function(fn){if(typeof fn==='function'){subs.push(fn);fn(snapshot(),'init');}},
    emit:notify
  };
  window._angazaSnap=snapshot();
})();
