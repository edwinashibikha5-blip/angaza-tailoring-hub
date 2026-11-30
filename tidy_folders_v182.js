(function(){
  if(window._v194CssEngine)return;window._v194CssEngine=true;
  var st=document.createElement('style');
  st.textContent=
    'body[data-angaza-tab]:not([data-angaza-tab="home"]) #v143-home-strip{display:none!important;}'+
    '.v194-shut{display:none!important;}'+
    '.v194-bar{display:flex;justify-content:space-between;align-items:center;padding:9px 11px;margin:6px 0 2px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-weight:700;font-size:12px;color:#0f172a;cursor:pointer;user-select:none;}'+
    '.v194-bar.open{background:#eff6ff;color:#1e3a8a;border-color:#93c5fd;}';
  document.head.appendChild(st);
  document.addEventListener('click',function(e){
    var btn=e.target.closest('button, [data-tab]');
    if(btn){
      var tx=(btn.textContent||'').trim();
      if(/^(Home|Repairs|Clients|Catalog|Finance)/i.test(tx)){
        document.body.dataset.angazaTab=tx.toLowerCase().split(/\s+/);
      }
    }
    var bar=e.target.closest('.v194-bar');
    if(bar&&!e.target.closest('button')){
      var target=document.getElementById(bar.dataset.target);
      if(target){
        var shut=target.classList.toggle('v194-shut');
        bar.classList.toggle('open',!shut);
        var arr=bar.querySelector('.v194-arr');if(arr)arr.textContent=shut?'▼':'▲';
      }
    }
  });
  function attachBar(id,title,extraBtn,startShut){
    var el=document.getElementById(id);
    if(!el||document.querySelector('.v194-bar[data-target="'+id+'"]'))return;
    var bar=document.createElement('div');bar.className='v194-bar'+(startShut?'':' open');
    bar.dataset.target=id;
    bar.innerHTML='<span>'+title+'</span><span>'+(extraBtn||'')+' <b class="v194-arr" style="margin-left:6px;">'+(startShut?'▼':'▲')+'</b></span>';
    el.parentNode.insertBefore(bar,el);
    if(startShut)el.classList.add('v194-shut');
  }
  var init=setInterval(function(){
    attachBar('v128-cli-dir','📒 Saved Clients Directory','',true);
    attachBar('v174-size-bar','📏 Ruler Size Presets (W/M/K)','<button type="button" onclick="angazaOpenTailorStudio()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:bold;">📐 Manual</button>',true);
    attachBar('v176-fit-box','📋 Extra Fit & Lower-Body','<button type="button" onclick="angazaOpenWorkflow()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#0369a1;color:#fff;font-weight:bold;">📋 Orders</button>',true);
    if(document.getElementById('v128-cli-dir')&&document.getElementById('v174-size-bar')&&document.getElementById('v176-fit-box'))clearInterval(init);
  },600);
})();
