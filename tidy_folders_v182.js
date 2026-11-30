(function(){
  if(window._v195CssDrawers)return;window._v195CssDrawers=true;
  var st=document.createElement('style');
  st.textContent=
    'body[data-angaza-tab]:not([data-angaza-tab="home"]) #v143-home-strip{display:none!important;}'+
    '.v194-shut{display:none!important;}'+
    '.v194-bar{display:flex;justify-content:space-between;align-items:center;padding:9px 11px;margin:6px 0 2px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-weight:700;font-size:12px;color:#0f172a;cursor:pointer;user-select:none;box-shadow:0 1px 2px rgba(0,0,0,.04);}'+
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
      var target=document.querySelector('[data-v195-id="'+bar.dataset.target+'"]')||document.getElementById(bar.dataset.target);
      if(target){
        var shut=target.classList.toggle('v194-shut');
        bar.classList.toggle('open',!shut);
        var arr=bar.querySelector('.v194-arr');if(arr)arr.textContent=shut?'▼':'▲';
      }
    }
  });
  var seq=0;
  function attachEl(el,title,extraBtn,startShut){
    if(!el||el.dataset.v195Attached)return;
    el.dataset.v195Attached='1';
    var key=el.id||('v195-sec-'+(++seq));
    el.dataset.v195Id=key;
    var bar=document.createElement('div');bar.className='v194-bar'+(startShut?'':' open');
    bar.dataset.target=key;
    bar.innerHTML='<span>'+title+'</span><span>'+(extraBtn||'')+' <b class="v194-arr" style="margin-left:6px;">'+(startShut?'▼':'▲')+'</b></span>';
    el.parentNode.insertBefore(bar,el);
    if(startShut)el.classList.add('v194-shut');
  }
  function scanDrawers(){
    var homeTab=document.getElementById('tab-orders');
    if(homeTab){
      Array.from(homeTab.querySelectorAll('div,section,form')).forEach(function(blk){
        if(blk.dataset.v195Attached||blk.id==='v143-home-strip'||blk.id==='v208-home-live-summary'||blk.id==='shop-overview-card')return;
        if(/Tailor Measurement & Material Calculator/i.test(blk.textContent||'')&&blk.querySelector('button')&&blk.offsetHeight>160&&blk.offsetHeight<460){
          attachEl(blk,'📏 Quick Measurement & Material Calculator','',true);
        }
      });
    }

    ['tab-repairs','tab-finance'].forEach(function(tid){
      var sec=document.getElementById(tid);if(!sec)return;
      if(tid==='tab-finance'){
        var pwd=sec.querySelector('input[type="password"]');
        if(pwd&&pwd.offsetParent!==null)return;
      }
      Array.from(sec.children).forEach(function(blk,idx){
        if(blk.dataset.v195Attached||blk.classList.contains('v194-bar')||blk.tagName==='STYLE'||blk.tagName==='SCRIPT'||blk.tagName==='BUTTON')return;
        if(blk.querySelector('input[type="password"]'))return;
        var hd=blk.querySelector('h2,h3,h4,.card-title,.section-title,b,strong');
        var lbl=hd?(hd.textContent||'').trim().slice(0,38):((tid==='tab-repairs'?'Repairs Section #':'Finance Section #')+(idx+1));
        if(!lbl)lbl=(tid==='tab-repairs'?'Repairs Section #':'Finance Section #')+(idx+1);
        var openFirst=(tid==='tab-repairs'&&idx===0);
        attachEl(blk,'📂 '+lbl,'',!openFirst);
      });
    });

    var gal=document.getElementById('tab-gallery');
    if(gal){
      Array.from(gal.children).forEach(function(blk,idx){
        if(blk.dataset.v195Attached||blk.classList.contains('v194-bar')||blk.tagName==='STYLE'||blk.tagName==='SCRIPT')return;
        var hd=blk.querySelector('h2,h3,h4,.card-title,.section-title,b,strong');
        var lbl=hd?(hd.textContent||'').trim().slice(0,36):('Catalog Section #'+(idx+1));
        if(!lbl)lbl='Catalog Section #'+(idx+1);
        attachEl(blk,'📂 '+lbl,'',true);
      });
    }

    attachEl(document.getElementById('v200-ai-cli'),'✨ Angaza AI Tailor Companion','',true);attachEl(document.getElementById('v128-cli-dir'),'📒 Saved Clients Directory','',true);
    attachEl(document.getElementById('v174-size-bar'),'📏 Ruler Size Presets (W/M/K)','<button type="button" onclick="angazaOpenTailorStudio()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:bold;">📐 Manual</button>',true);
    attachEl(document.getElementById('v176-fit-box'),'📋 Extra Fit & Lower-Body','<button type="button" onclick="angazaOpenWorkflow()" style="padding:3px 8px;font-size:10px;border-radius:6px;border:none;background:#0369a1;color:#fff;font-weight:bold;">📋 Orders</button>',true);
    var chest=document.getElementById('m-chest');
    if(chest&&chest.parentElement&&chest.parentElement.parentElement){
      var grid=chest.closest('.grid, [style*="grid-template-columns"]')||chest.parentElement.parentElement;
      if(grid&&grid.querySelector('#m-neck'))attachEl(grid,'📐 Core Body Measurements (8 Points)','',false);
    }
    document.querySelectorAll('div,section,table,ul').forEach(function(el){
      if(el.dataset.v195Attached||el.id==='v143-home-strip'||el.closest('#v143-home-strip'))return;
      var tx=(el.textContent||'').trim();
      if(el.tagName==='DIV'&&el.offsetHeight>80&&el.offsetHeight<650){
        if(/^Unified Scan -> Transcribe/i.test(tx))attachEl(el,'📷 Unified Scan -> Transcribe','',true);
        else if(/^Pinterest Colour Palettes/i.test(tx))attachEl(el,'🎨 Pinterest Colour Palettes','',true);
        else if(/^Kenyan Market Prices/i.test(tx))attachEl(el,'🏷️ Kenyan Market Prices & Qualities','',true);
        else if(/^Active Orders & WhatsApp/i.test(tx)&&document.body.dataset.angazaTab&&document.body.dataset.angazaTab!=='home')attachEl(el,'🔔 Active Orders & WhatsApp Alerts','',true);
      }else if(el.tagName==='TABLE'&&el.rows.length>=5){
        if(/UK 6|Bust|Waist/i.test(tx))attachEl(el,'📏 UK 6–22 Size Chart Table','',true);
        else if(/Jane|Mary|Client/i.test(tx))attachEl(el,'📒 Notebook Client Table','',true);
      }else if(el.tagName==='UL'&&el.children.length>=4){
        attachEl(el,'📂 Saved Records ('+el.children.length+')','',true);
      }
    });
  }
  setInterval(scanDrawers,1100);
})();

window.angazaInternalCuttingSlip=function(){
  var card=document.getElementById('v214-calc-cli').closest('div').parentElement;
  var inps=card.querySelectorAll('input[type="number"]');
  var b=parseFloat(inps[0]&&inps[0].value)||36,w=parseFloat(inps[1]&&inps[1].value)||29,h=parseFloat(inps[2]&&inps[2].value)||39,len=parseFloat(inps[5]&&inps[5].value)||54;
  var sel=document.getElementById('v214-calc-cli');
  var nm=(sel&&sel.selectedIndex>0)?sel.options[sel.selectedIndex].text.split('(')[0].trim():'Walk-in Outfit';
  var stk=(window.AngazaBus?window.AngazaBus.snapshot().stock:[]);
  var low=stk.filter(function(x){return (Number(x.qty??x.count??x.quantity??x.stock??0)||0)<=2;}).map(function(x){return x.name;});
  var box=document.getElementById('v215-bench-out');
  if(!box){box=document.createElement('div');box.id='v215-bench-out';box.style='margin-top:6px;padding:7px;background:#eff6ff;border:1px solid #93c5fd;border-radius:7px;font-size:11px;';card.appendChild(box);}
  box.innerHTML='<b>✂️ Naomi Internal Cutting Slip ('+nm+'):</b><br>• <b>Chalk Marks:</b> 1/4 Bust <b>'+(b/4+1).toFixed(1)+'"</b> | 1/4 Waist <b>'+(w/4+1.25).toFixed(1)+'"</b> | 1/4 Hips <b>'+(h/4+1).toFixed(1)+'"</b> | Cut Len <b>'+(len+2)+'"</b><br>• <b>Bench Stock Check:</b> '+(low.length?'⚠️ Low on shelf: '+low.slice(0,3).join(', '):'✅ Zips, thread & lining ready on shelf')+'<br><button type="button" onclick="var d=JSON.parse(localStorage.getItem(\'angaza_v198_daily_board\')||\'{}\');d.dt=new Date().toISOString().slice(0,10);d.q1=\'Cut: '+nm.replace(/'/g,'')+' ('+b+'/'+w+'/'+h+')\';localStorage.setItem(\'angaza_v198_daily_board\',JSON.stringify(d));if(window.AngazaBus)window.AngazaBus.emit(\'daily\');this.textContent=\'✅ Sent to Morning Cutting Queue\';" style="margin-top:4px;padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:5px;font-size:10px;font-weight:bold;">📌 Pin to Morning Cutting Queue</button>';
};
