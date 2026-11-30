(function(){
  if(window._v186Tidy)return;window._v186Tidy=true;
  var st=document.createElement('style');
  st.textContent='details.v186-acc{border:1px solid #cbd5e1;border-radius:10px;margin:6px 0;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.04);overflow:hidden;}details.v186-acc>summary{padding:9px 11px;font-weight:700;font-size:12px;background:#f8fafc;color:#0f172a;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;}details.v186-acc>summary::-webkit-details-marker{display:none;}details.v186-acc>summary::after{content:"▼";font-size:10px;color:#64748b;margin-left:6px;}details.v186-acc[open]>summary{background:#eff6ff;color:#1e3a8a;border-bottom:1px solid #dbeafe;}details.v186-acc[open]>summary::after{content:"▲";color:#1e3a8a;}details.v186-acc>.v186-body{padding:9px;}';
  document.head.appendChild(st);
  document.addEventListener('toggle',function(e){
    var d=e.target;if(!d||!d.classList||!d.classList.contains('v186-acc')||!d.open)return;
    var p=d.parentElement;if(!p)return;
    Array.from(p.children).forEach(function(sib){if(sib!==d&&sib.classList&&sib.classList.contains('v186-acc'))sib.open=false;});
  },true);
  function tidyAll(){
    ['#v174-size-bar','#v176-fit-box'].forEach(function(sel){
      var el=document.querySelector(sel);if(!el||el.dataset.v186)return;el.dataset.v186='1';
      el.style.padding='0';el.style.border='none';el.style.background='transparent';
      var isSize=sel==='#v174-size-bar';
      var title=isSize?'📏 Standard Size Presets (W/M/K)':'📋 Extra Fit & Lower-Body Sheet';
      var btn=isSize?'<button type="button" onclick="event.stopPropagation();angazaOpenTailorStudio()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:bold;">📐 Manual</button>':'<button type="button" onclick="event.stopPropagation();angazaOpenWorkflow()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#0369a1;color:#fff;font-weight:bold;">📋 Orders</button>';
      var inner=el.innerHTML;
      el.innerHTML='<details class="v186-acc"><summary><span>'+title+'</span>'+btn+'</summary><div class="v186-body">'+inner+'</div></details>';
    });
    ['#tab-repairs ul','#tab-catalog ul','[id*="repair" i] ul','[id*="catalog" i] ul'].forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(ul){
        if(ul.dataset.v186||ul.children.length<4)return;ul.dataset.v186='1';
        var d=document.createElement('details');d.className='v186-acc';
        d.innerHTML='<summary><span>📂 Saved Items ('+ul.children.length+')</span></summary><div class="v186-body"></div>';
        ul.parentNode.insertBefore(d,ul);d.querySelector('.v186-body').appendChild(ul);
      });
    });
  }
  setInterval(tidyAll,1000);
})();
