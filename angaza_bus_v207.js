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
  var subs=[];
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
