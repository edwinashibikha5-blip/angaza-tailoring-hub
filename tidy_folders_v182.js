(function(){
  if(window._v188Tidy)return;window._v188Tidy=true;
  var st=document.createElement('style');
  st.textContent='details.v188-d{border:1px solid #cbd5e1;border-radius:10px;margin:6px 0;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.05);overflow:hidden;}details.v188-d>summary{padding:9px 11px;font-weight:700;font-size:12px;background:#f8fafc;color:#0f172a;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;}details.v188-d>summary::-webkit-details-marker{display:none;}details.v188-d>summary::after{content:"▼";font-size:10px;color:#64748b;margin-left:6px;}details.v188-d[open]>summary{background:#eff6ff;color:#1e3a8a;border-bottom:1px solid #dbeafe;}details.v188-d[open]>summary::after{content:"▲";color:#1e3a8a;}details.v188-d>.v188-b{padding:8px;}';
  document.head.appendChild(st);
  function makeDrawer(el,title,extraBtn,openDef){
    if(!el||el.dataset.v188)return;el.dataset.v188='1';
    var d=document.createElement('details');d.className='v188-d';if(openDef)d.open=true;
    d.innerHTML='<summary><span>'+title+'</span>'+(extraBtn||'')+'</summary><div class="v188-b"></div>';
    el.parentNode.insertBefore(d,el);d.querySelector('.v188-b').appendChild(el);
  }
  function runTidy(){
    var onHome=document.querySelector('#tab-home.active, .tab-btn.active[data-tab="home"]')||document.getElementById('m-chest')===null||document.getElementById('m-chest').offsetParent===null;
    document.querySelectorAll('div,section,article').forEach(function(el){
      if(el.children.length>8||el.id==='v128-cli-dir')return;
      var h=el.querySelector(':scope > h2, :scope > h3, :scope > h4, :scope > .card-title, :scope > div > b');
      if(!h)return;var tx=(h.textContent||'').trim();
      if(/Activity Trend/i.test(tx)){el.style.display=onHome?'':'none';return;}
      if(/Active Orders & WhatsApp/i.test(tx)&&!onHome)makeDrawer(el,'🔔 Active Orders & WhatsApp Alerts','',false);
      else if(/Unified Scan/i.test(tx))makeDrawer(el,'📷 Unified Scan -> Transcribe','',false);
      else if(/Pinterest Colour/i.test(tx))makeDrawer(el,'🎨 Pinterest Colour Palettes','',false);
      else if(/Kenyan Market Prices/i.test(tx))makeDrawer(el,'🏷️ Kenyan Market Prices & Qualities','',false);
    });
    var dir=document.getElementById('v128-cli-dir');
    if(dir&&!dir.querySelector('.v188-dir')){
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
    if(sz)makeDrawer(sz,'📏 Ruler Size Presets (W/M/K)','<button type="button" onclick="event.stopPropagation();angazaOpenTailorStudio()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:bold;">📐 Manual</button>',false);
    var fb=document.getElementById('v176-fit-box');
    if(fb)makeDrawer(fb,'📋 Extra Fit & Lower-Body','<button type="button" onclick="event.stopPropagation();angazaOpenWorkflow()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#0369a1;color:#fff;font-weight:bold;">📋 Orders</button>',false);
    document.querySelectorAll('table').forEach(function(tb){
      if(tb.dataset.v188||tb.rows.length<5)return;
      var txt=tb.textContent||'';
      if(/UK 6|Bust|Waist/i.test(txt))makeDrawer(tb,'📏 UK 6–22 Size Chart Table','',false);
      else if(/Jane|Mary|Client/i.test(txt))makeDrawer(tb,'📒 Notebook Client Table','',false);
    });
  }
  setInterval(runTidy,900);
})();
