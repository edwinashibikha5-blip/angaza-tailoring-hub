(function(){
  if(window._v191Tidy)return;window._v191Tidy=true;
  var st=document.createElement('style');
  st.textContent='details.v188-d{border:1px solid #cbd5e1;border-radius:10px;margin:6px 0;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.05);overflow:hidden;}details.v188-d>summary{padding:9px 11px;font-weight:700;font-size:12px;background:#f8fafc;color:#0f172a;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;}details.v188-d>summary::-webkit-details-marker{display:none;}details.v188-d>summary::after{content:"▼";font-size:10px;color:#64748b;margin-left:6px;}details.v188-d[open]>summary{background:#eff6ff;color:#1e3a8a;border-bottom:1px solid #dbeafe;}details.v188-d[open]>summary::after{content:"▲";color:#1e3a8a;}details.v188-d>.v188-b{padding:8px;}';
  document.head.appendChild(st);
  function makeDrawer(el,title,extraBtn){
    if(!el||el.dataset.v188)return;el.dataset.v188='1';
    var d=document.createElement('details');d.className='v188-d';
    d.innerHTML='<summary><span>'+title+'</span>'+(extraBtn||'')+'</summary><div class="v188-b"></div>';
    el.parentNode.insertBefore(d,el);d.querySelector('.v188-b').appendChild(el);
  }
  function runTidy(){
    var onHome=!document.querySelector('[data-tab].active, .nav-btn.active')||/Home/i.test((document.querySelector('[data-tab].active, .nav-btn.active')||{}).textContent||'Home');
    document.querySelectorAll('div').forEach(function(el){
      if(el.children.length===2&&/Clients/.test(el.textContent)&&/Activity Trend/.test(el.textContent)&&el.offsetHeight<220){
        if(onHome){
          if(el.parentElement&&el.parentElement.classList.contains('v192-kpi-b')){
            var det=el.parentElement.parentElement;det.parentNode.insertBefore(el,det);det.remove();
          }
        }else if(!el.parentElement||!el.parentElement.classList.contains('v192-kpi-b')){
          var d=document.createElement('details');d.className='v188-d';
          d.innerHTML='<summary><span>📊 Live Shop KPIs & Activity Trend</span></summary><div class="v188-b v192-kpi-b"></div>';
          el.parentNode.insertBefore(d,el);d.querySelector('.v192-kpi-b').appendChild(el);
        }
      }
    });

    var dir=document.getElementById('v128-cli-dir');
    if(dir&&dir.firstElementChild&&!dir.firstElementChild.classList.contains('v188-dir')){
      var kids=Array.from(dir.children);
      if(kids.length){
        var d=document.createElement('details');d.className='v188-d v188-dir';if(window._v188DirOpen)d.open=true;
        d.ontoggle=function(){window._v188DirOpen=d.open;};
        d.innerHTML='<summary><span>📒 Saved Clients ('+kids.length+')</span></summary><div class="v188-b" style="max-height:50vh;overflow-y:auto;"></div>';
        var b=d.querySelector('.v188-b'),inp=document.createElement('input');
        inp.placeholder='🔍 Filter name or phone...';inp.style='width:100%;box-sizing:border-box;padding:7px;margin-bottom:6px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;';
        inp.oninput=function(){var q=this.value.toLowerCase();kids.forEach(function(k){k.style.display=(!q||k.textContent.toLowerCase().indexOf(q)!==-1)?'':'none';});};
        b.appendChild(inp);kids.forEach(function(k){b.appendChild(k);});dir.appendChild(d);
      }
    }
    var sz=document.getElementById('v174-size-bar');
    if(sz)makeDrawer(sz,'📏 Ruler Size Presets (W/M/K)','<button type="button" onclick="event.stopPropagation();angazaOpenTailorStudio()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:bold;">📐 Manual</button>');
    var fb=document.getElementById('v176-fit-box');
    if(fb)makeDrawer(fb,'📋 Extra Fit & Lower-Body','<button type="button" onclick="event.stopPropagation();angazaOpenWorkflow()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#0369a1;color:#fff;font-weight:bold;">📋 Orders</button>');
  }
  setInterval(runTidy,1200);
})();