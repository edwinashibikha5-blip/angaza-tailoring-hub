(function(){
  if(window._v200AI)return;window._v200AI=true;
  window.angazaRunAI=function(mode){
    var b=parseFloat((document.getElementById('m-chest')||{}).value)||36;
    var w=parseFloat((document.getElementById('m-waist')||{}).value)||29;
    var h=parseFloat((document.getElementById('m-hips')||{}).value)||39;
    var nm=((document.getElementById('cli-name')||{}).value||'Client').trim();
    var gType=(document.getElementById('ai-garment')||{}).value||'Kitenge Maxi Dress';
    var shape='Balanced Hourglass',cut='Princess seams, sweetheart or V-neck, fitted waist & mermaid or pencil skirt.';
    if(h-b>=3.5){shape='Pear / Triangle';cut='Off-shoulder, boat neck or organza puff sleeves to balance shoulders + A-line or 6-panel flare.';}
    else if(b-h>=3){shape='Inverted Triangle';cut='Deep V or scoop neck, clean fitted sleeves + peplum or pleated flare skirt.';}
    else if(w/b>=0.86){shape='Empire / Apple';cut='Empire waist just below bust, cowl or wrap bodice & flowing A-line maxi.';}
    var yds=/Bridal|Circle/i.test(gType)?'4.5m–6.0m (60") + 3m lining + 2m horsehair braid':(/Suit|Set/i.test(gType)?'2.5m–3.0m (60") or 3.5m (45")':'2.5m–3.5m (60") or 1 full 6-yd Kitenge');
    var rate=/Bridal/i.test(gType)?'KES 3,500–5,500':(/Suit|Set/i.test(gType)?'KES 1,600–2,500':(/Blouse/i.test(gType)?'KES 700–1,000':'KES 1,200–1,800'));
    var out=document.getElementById('v200-ai-out');if(!out)return;
    var html='';
    if(mode==='fit'){
      html='<b>👗 AI Fit & Yardage for '+nm+' ('+shape+'):</b><br>• <b>Recommended Cut:</b> '+cut+'<br>• <b>Fabric Needed ('+gType+'):</b> '+yds+'<br>• <b>Zero-Waste Tip:</b> Center bold Kitenge motifs on front bodice; use side scraps for neck facing & headwrap.';
    }else if(mode==='color'){
      html='<b>🎨 Kenyan Color & Print Pairing:</b><br>• <b>Wedding / Ruracio:</b> Emerald Green + Champagne Gold, Royal Blue + Silver, or Burgundy + Rose Gold.<br>• <b>Kitenge Contrast:</b> Pair busy wax prints with solid duchess satin collar/peplum trim and invisible 22" zip.';
    }else if(mode==='price'){
      html='<b>🏷️ Fair Kenyan Pricing ('+gType+'):</b><br>• <b>Standard Rate:</b> '+rate+'<br>• <b>Express / Weekend Rush (+30%):</b> Add +KES 400–1,000 for 48-hour delivery.<br>• <b>Deposit Rule:</b> Collect 50% upfront before cutting.';
    }
    var pitch='Habari *'+nm+'*! ✨ Based on your measurements at *Angaza Tailoring Hub (Sirende)*, our AI Style Companion recommends a *'+gType+'* with *'+cut+'* (tailored for a '+shape+' silhouette). Ready when you are! M-Pesa: +254 725 240629';
    html+='<div style="margin-top:6px;"><button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(pitch)+'),\'_blank\')" style="padding:5px 9px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:bold;">📲 Send AI Style Pitch on WhatsApp</button></div>';
    out.style.display='block';out.innerHTML=html;
  };
  function buildCard(id){
    var d=document.createElement('div');d.id=id;
    d.innerHTML='<div style="display:none;"><b>✨ Angaza AI Tailor Companion</b></div>'+
      '<div style="font-size:12px;">'+
      '<div style="margin-bottom:6px;"><b>Garment Idea:</b> <select id="ai-garment" style="padding:4px;font-size:11px;border-radius:6px;border:1px solid #cbd5e1;"><option>Kitenge Maxi Dress</option><option>Peplum & Skirt 2-Pc Set</option><option>Bridal / Satin Gown</option><option>Puff Sleeve Blouse</option><option>Ladies Official Suit</option><option>Men Vitenge Shirt</option></select></div>'+
      '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;">'+
      '<button type="button" onclick="angazaRunAI(\'fit\')" style="flex:1;padding:7px;background:#1e3a8a;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">👗 Fit & Yardage</button>'+
      '<button type="button" onclick="angazaRunAI(\'color\')" style="flex:1;padding:7px;background:#7e22ce;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">🎨 Color & Print</button>'+
      '<button type="button" onclick="angazaRunAI(\'price\')" style="flex:1;padding:7px;background:#0f766e;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">🏷️ Fair Price</button></div>'+
      '<div id="v200-ai-out" style="display:none;background:#eff6ff;border:1px solid #93c5fd;padding:8px;border-radius:8px;font-size:11px;"></div></div>';
    return d;
  }
  var t=setInterval(function(){
    var cli=document.getElementById('tab-clients');
    if(cli&&!document.getElementById('v200-ai-cli')){cli.insertBefore(buildCard('v200-ai-cli'),cli.firstChild);}
    var gal=document.getElementById('tab-gallery');
    if(gal&&!document.getElementById('v200-ai-gal')){gal.insertBefore(buildCard('v200-ai-gal'),gal.firstChild);}
    if(document.getElementById('v200-ai-cli')&&document.getElementById('v200-ai-gal'))clearInterval(t);
  },700);
})();
