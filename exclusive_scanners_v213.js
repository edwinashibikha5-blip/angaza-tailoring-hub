(function(){
  if(window._v213ExScanners)return;window._v213ExScanners=true;
  window.angazaOpenExclusiveScanner=function(mode){
    var old=document.getElementById('v213-scan-modal');if(old)old.remove();
    var cfg={
      client:{title:'📒 Exclusive Client Notebook Scanner',badge:'CLIENTS ONLY',col:'#1e3a8a',hint:'Snap or paste handwritten measurements (Name, 07xx Phone, Bust/Waist/Hips). Rejects stock receipts.'},
      stock:{title:'📦 Exclusive Stock & Receipt Scanner',badge:'STOCK HUB ONLY',col:'#0f766e',hint:'Snap or paste supplier list / stock items (e.g. "12 Black Zips 22in, 5 Thread Cones"). Routes strictly to Stock.'},
      swatch:{title:'🎨 Exclusive Fabric & Style Swatch Scanner',badge:'CATALOG ONLY',col:'#7e22ce',hint:'Snap any Kitenge, satin, or dress photo to extract its Top 3 Fabric Colors offline for your Catalog.'}
    }[mode||'client'];
    var m=document.createElement('div');m.id='v213-scan-modal';
    m.style='position:fixed;inset:0;background:rgba(15,23,42,.75);z-index:99999;display:flex;align-items:flex-start;justify-content:center;padding:14px 10px;overflow-y:auto;';
    m.innerHTML='<div style="background:#fff;width:100%;max-width:430px;border-radius:12px;padding:12px;font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>'+cfg.title+'</b><button type="button" onclick="document.getElementById(\'v213-scan-modal\').remove()" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:4px 9px;">✕</button></div>'+
      '<div style="display:inline-block;background:'+cfg.col+';color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:bold;margin-bottom:6px;">🔒 '+cfg.badge+'</div>'+
      '<div style="font-size:11px;color:#475569;margin-bottom:8px;">'+cfg.hint+'</div>'+
      '<input id="v213-file" type="file" accept="image/*" capture="environment" onchange="angazaProcessScanFile(\''+mode+'\')" style="width:100%;margin-bottom:8px;font-size:11px;">'+
      (mode!=='swatch'?'<textarea id="v213-txt" rows="3" placeholder="'+(mode==='client'?'Or paste notebook line: Mary Wanjiku 0712345678 36 29 40 15 23 54':'Or paste stock lines: 10 Invisible Zips 22in\n6 Thread Cones')+'" style="width:100%;box-sizing:border-box;padding:6px;border:1px solid #cbd5e1;border-radius:7px;font-size:11px;margin-bottom:6px;"></textarea><button type="button" onclick="angazaParseExclusiveText(\''+mode+'\')" style="width:100%;padding:8px;background:'+cfg.col+';color:#fff;border:none;border-radius:7px;font-weight:bold;">Process Exclusively into '+cfg.badge+'</button>':'')+
      '<div id="v213-scan-res" style="margin-top:8px;"></div></div>';
    document.body.appendChild(m);
  };
  window.angazaProcessScanFile=function(mode){
    var inp=document.getElementById('v213-file'),res=document.getElementById('v213-scan-res');
    if(!inp||!inp.files||!inp.files||!res)return;
    var r=new FileReader();
    r.onload=function(e){
      var img=new Image();
      img.onload=function(){
        var c=document.createElement('canvas');c.width=40;c.height=40;
        var ctx=c.getContext('2d');ctx.drawImage(img,0,0,40,40);
        var d=ctx.getImageData(0,0,40,40).data,buckets={};
        for(var i=0;i<d.length;i+=16){
          var hex='#'+[d[i],d[i+1],d[i+2]].map(function(v){return (Math.round(v/32)*32).toString(16).padStart(2,'0');}).join('');
          buckets[hex]=(buckets[hex]||0)+1;
        }
        var top=Object.keys(buckets).sort(function(a,b){return buckets[b]-buckets[a];}).slice(0,3);
        if(mode==='swatch'){
          res.innerHTML='<div style="background:#f8fafc;border:1px solid #cbd5e1;padding:8px;border-radius:8px;"><b>🎨 Extracted Fabric Color DNA:</b><div style="display:flex;gap:6px;margin:6px 0;">'+
            top.map(function(h){return '<div style="flex:1;background:'+h+';height:34px;border-radius:6px;border:1px solid #94a3b8;display:flex;align-items:flex-end;justify-content:center;font-size:9px;color:#fff;text-shadow:0 1px 2px #000;">'+h+'</div>';}).join('')+
            '</div><div style="font-size:11px;">• Ready for Catalog Lookbook & Client Palette Match!</div></div>';
        }else{
          res.innerHTML='<div style="background:#eff6ff;border:1px solid #93c5fd;padding:7px;border-radius:7px;font-size:11px;">📸 Photo captured! Type or paste the lines from the photo in the box above so this <b>'+mode.toUpperCase()+'</b> scanner validates and routes them exclusively.</div>';
        }
      };
      img.src=e.target.result;
    };
    r.readAsDataURL(inp.files);
  };
  window.angazaParseExclusiveText=function(mode){
    var raw=((document.getElementById('v213-txt')||{}).value||'').trim(),res=document.getElementById('v213-scan-res');
    if(!raw||!res)return;
    if(mode==='client'){
      if(/zip|needle|cone|roll|thread|kes\s*\d+/i.test(raw)&&!/bust|waist|hips/i.test(raw)){
        res.innerHTML='<div style="color:#b91c1c;background:#fef2f2;padding:7px;border-radius:7px;">⛔ <b>Blocked:</b> That looks like a Stock/Receipt item, not client measurements. Use the Stock Scanner instead.</div>';return;
      }
      var ph=(raw.match(/(?:\+?254|0)[17]\d{8}/)||[''])[0];
      var nums=(raw.replace(ph,'').match(/\b\d{2}(?:\.\d)?\b/g)||[]).map(Number);
      var nm=raw.replace(ph,'').replace(/\b\d{2}(?:\.\d)?\b/g,'').replace(/[^a-zA-Z\s'-]/g,'').trim()||'Scanned Client';
      var ids=['m-chest','m-waist','m-hips','m-shoulder','m-sleeve','m-length'];
      if(document.getElementById('cli-name'))document.getElementById('cli-name').value=nm;
      if(document.getElementById('cli-phone')&&ph)document.getElementById('cli-phone').value=ph;
      ids.forEach(function(id,i){var el=document.getElementById(id);if(el&&nums[i])el.value=nums[i];});
      res.innerHTML='<div style="color:#166534;background:#f0fdf4;padding:7px;border-radius:7px;">✅ Loaded <b>'+nm+'</b> ('+nums.slice(0,6).join('/')+') exclusively into the <b>Clients Form</b>!</div>';
    }else if(mode==='stock'){
      var v={};try{v=JSON.parse(localStorage.getItem('angaza_atelier_vault_v2'))||{};}catch(e){}
      if(!Array.isArray(v.shopItems))v.shopItems=[];
      var lines=raw.split(/\n|,/).map(function(s){return s.trim();}).filter(Boolean),added=0;
      lines.forEach(function(ln){
        var m=ln.match(/^(\d+)\s+(.+)$/);var q=m?Number(m[1]):1;var it=m?m[2]:ln;
        v.shopItems.unshift({name:it,category:'Scanned Stock',qty:q,stock:q,count:q,quantity:q});added++;
      });
      localStorage.setItem('angaza_atelier_vault_v2',JSON.stringify(v));
      if(window.AngazaBus)window.AngazaBus.emit('stock');
      res.innerHTML='<div style="color:#166534;background:#f0fdf4;padding:7px;border-radius:7px;">✅ Added <b>'+added+'</b> items exclusively to the <b>Unified Stock Hub</b>!</div>';
    }
  };
  setInterval(function(){
    var v212=document.getElementById('v212-unified-bar');
    if(v212&&!v212.dataset.exScan){v212.dataset.exScan='1';var sb=v212.querySelectorAll('button')[1];if(sb)sb.onclick=function(){angazaOpenExclusiveScanner('stock');};}
    var gal=document.getElementById('tab-gallery');
    if(gal&&!document.getElementById('v213-gal-scan')){
      var b=document.createElement('button');b.id='v213-gal-scan';b.type='button';
      b.textContent='🎨 Exclusive Fabric Swatch & Color Scanner';
      b.style='width:100%;margin-bottom:6px;padding:9px;background:#7e22ce;color:#fff;border:none;border-radius:9px;font-weight:bold;font-size:12px;';
      b.onclick=function(){angazaOpenExclusiveScanner('swatch');};
      gal.insertBefore(b,gal.firstChild);
    }
    var cli=document.getElementById('tab-clients');
    if(cli&&!document.getElementById('v213-cli-scan')){
      var cb=document.createElement('button');cb.id='v213-cli-scan';cb.type='button';
      cb.textContent='📒 Exclusive Client Notebook Scanner';
      cb.style='width:100%;margin-bottom:6px;padding:9px;background:#1e3a8a;color:#fff;border:none;border-radius:9px;font-weight:bold;font-size:12px;';
      cb.onclick=function(){angazaOpenExclusiveScanner('client');};
      cli.insertBefore(cb,cli.firstChild);
    }
  },1000);
})();
