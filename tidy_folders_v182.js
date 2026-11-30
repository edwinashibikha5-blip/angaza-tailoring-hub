(function(){
  if(window._v182Tidy)return;window._v182Tidy=true;
  var st=document.createElement('style');
  st.textContent='details.v182-fold{border:1px solid #cbd5e1;border-radius:9px;margin:6px 0;background:#fff;overflow:hidden;}details.v182-fold>summary{padding:8px 10px;font-weight:700;font-size:12px;background:#f1f5f9;color:#0f172a;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;}details.v182-fold>summary::-webkit-details-marker{display:none;}details.v182-fold>summary::after{content:"▼";font-size:10px;color:#475569;}details.v182-fold[open]>summary::after{content:"▲";}details.v182-fold>.v182-in{padding:8px;}';
  document.head.appendChild(st);
  function wrapBar(id,title,btnHtml){
    var el=document.getElementById(id);if(!el||el.dataset.v182)return;el.dataset.v182='1';
    var inner=el.innerHTML;
    el.innerHTML='<details class="v182-fold"><summary><span>'+title+'</span>'+btnHtml+'</summary><div class="v182-in">'+inner+'</div></details>';
  }
  function tidyLists(){
    wrapBar('v174-size-bar','📏 Standard Size Presets','<button type="button" onclick="event.stopPropagation();angazaOpenTailorStudio()" style="padding:3px 7px;font-size:10px;border-radius:5px;border:none;background:#1e293b;color:#fff;">📐 Manual</button>');
    wrapBar('v176-fit-box','📋 Extra Fit & Lower-Body','<button type="button" onclick="event.stopPropagation();angazaOpenWorkflow()" style="padding:3px 7px;font-size:10px;border-radius:5px;border:none;background:#0369a1;color:#fff;">📋 Orders</button>');
    ['#tab-repairs ul','#tab-catalog ul','[id*="repair" i] ul','[id*="catalog" i] ul'].forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(ul){
        if(ul.dataset.v182||ul.children.length<5)return;ul.dataset.v182='1';
        var d=document.createElement('details');d.className='v182-fold';
        d.innerHTML='<summary><span>📂 Saved Records ('+ul.children.length+')</span></summary><div class="v182-in"></div>';
        ul.parentNode.insertBefore(d,ul);d.querySelector('.v182-in').appendChild(ul);
      });
    });
  }
  setInterval(tidyLists,1200);
})();
