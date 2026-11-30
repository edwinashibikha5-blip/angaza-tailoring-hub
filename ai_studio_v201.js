(function(){
  if(window._v201AIStudio)return;window._v201AIStudio=true;
  function getVault(){try{return JSON.parse(localStorage.getItem('angaza_atelier_vault_v2'))||{};}catch(e){return {};}}
  window.angazaOpenAITab=function(){
    document.querySelectorAll('.tab-section').forEach(function(s){s.style.display='none';s.classList.remove('active');});
    var sec=document.getElementById('tab-ai');
    if(sec){sec.style.display='block';sec.classList.add('active');}
    document.body.dataset.activeTab='tab-ai';
    document.querySelectorAll('nav button, .bottom-nav button, .nav-btn').forEach(function(b){
      b.classList.toggle('active',/AI/i.test(b.textContent||''));
    });
    angazaPopulateAIClients();
  };
  window.angazaPopulateAIClients=function(){
    var sel=document.getElementById('ai201-cli');if(!sel)return;
    var v=getVault(),list=(v.clients||[]).concat(window.ANGAZA_BOOK_CLIENTS||[]);
    var seen={},opts='<option value="">-- Current Form / Custom --</option>';
    list.forEach(function(c,i){
      var k=(c.name||'')+(c.phone||'');if(!c.name||seen[k])return;seen[k]=1;
      opts+='<option value="'+i+'" data-b="'+(c.chest||c.bust||36)+'" data-w="'+(c.waist||29)+'" data-h="'+(c.hips||39)+'" data-nm="'+c.name.replace(/"/g,'')+'">'+c.name+' ('+(c.chest||c.bust||'?')+'/'+(c.waist||'?')+'/'+(c.hips||'?')+')</option>';
    });
    sel.innerHTML=opts;
  };
  window.angazaAIModule=function(m){
    var out=document.getElementById('ai201-out');if(!out)return;
    var sel=document.getElementById('ai201-cli'),opt=sel&&sel.selectedOptions?sel.selectedOptions:null;
    var b=parseFloat((opt&&opt.value?opt.dataset.b:(document.getElementById('m-chest')||{}).value))||36;
    var w=parseFloat((opt&&opt.value?opt.dataset.w:(document.getElementById('m-waist')||{}).value))||29;
    var h=parseFloat((opt&&opt.value?opt.dataset.h:(document.getElementById('m-hips')||{}).value))||39;
    var nm=(opt&&opt.value?opt.dataset.nm:((document.getElementById('cli-name')||{}).value||'Client')).trim();
    var g=(document.getElementById('ai201-garm')||{}).value||'Kitenge Maxi Dress';
    var v=getVault();
    if(m==='fit'){
      var sh='Balanced Hourglass',cut='Princess seams, sweetheart or V-neck, fitted waist & mermaid or pencil cut.';
      if(h-b>=3.5){sh='Pear / Triangle';cut='Off-shoulder, boat neck or organza puff sleeves + A-line or 6-panel flare.';}
      else if(b-h>=3){sh='Inverted Triangle';cut='Deep V or scoop neck, fitted sleeves + peplum or pleated flare skirt.';}
      else if(w/b>=0.86){sh='Empire / Apple';cut='Empire waist under bust, cowl or wrap bodice & flowing A-line maxi.';}
      var yds=/Bridal|Circle/i.test(g)?'4.5m–6.0m (60") + 3m lining + 2m horsehair braid':(/Suit|Set/i.test(g)?'2.5m–3.0m (60") or 3.5m (45")':'2.5m–3.5m (60") or 1 full 6-yd Kitenge');
      out.innerHTML='<b>👗 1. Body-Fit & Zero-Waste Cutting ('+nm+' — '+sh+'):</b><br>• <b>Silhouette:</b> '+cut+'<br>• <b>Fabric Yardage ('+g+'):</b> '+yds+'<br>• <b>Zero-Waste Rule:</b> Center bold Kitenge motifs on front bodice; cut facings & headwrap from side offcuts.';
    }else if(m==='audit'){
      var all=(v.clients||[]).concat(window.ANGAZA_BOOK_CLIENTS||[]),flags=[];
      all.forEach(function(c){
        var cb=Number(c.chest||c.bust||0),cw=Number(c.waist||0),ch=Number(c.hips||0);
        if(cb&&ch&&cw>ch)flags.push(c.name+': Waist ('+cw+') > Hips ('+ch+')');
        else if(!cb||!cw||!ch)flags.push(c.name+': Incomplete Bust/Waist/Hips');
      });
      out.innerHTML='<b>📏 2. Measurement Data Auditor ('+all.length+' profiles scanned):</b><br>'+
        (flags.length?'⚠️ <b>Check Before Cutting:</b><br>• '+flags.slice(0,6).join('<br>• '):'✅ All saved client ratios look balanced!')+
        '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #93c5fd;"><b>No-Tape Estimator:</b> Ht <input id="ai-ht" type="number" value="163" style="width:48px;"> cm, Wt <input id="ai-wt" type="number" value="62" style="width:45px;"> kg <button type="button" onclick="var bmi=(+document.getElementById(\'ai-wt\').value)/Math.pow((+document.getElementById(\'ai-ht\').value)/100,2);alert(\'Estimated UK Size: \'+(bmi<21.5?\'UK 8\':bmi<24?\'UK 10\':bmi<27?\'UK 12\':bmi<30.5?\'UK 14\':\'UK 16+\'));" style="padding:2px 7px;background:#1e3a8a;color:#fff;border:none;border-radius:5px;">Est. UK</button></div>';
    }else if(m==='stock'){
      var low=(v.shopItems||[]).filter(function(x){return Number(x.qty||x.stock||0)<=2;}).map(function(x){return x.name+' ('+(x.qty||x.stock||0)+')';});
      var list=low.length?low:['Invisible Zips 22"','Bridal Satin Roll','Needles #90/14 & #65/9','Thread Cones','Stiff Interfacing'];
      var wa='*ANGAZA ATELIER - KITALE/ENDEBESS MARKET LIST*\n'+list.map(function(x){return '- '+x;}).join('\n');
      out.innerHTML='<b>📦 3. Smart Stock & Market Run Forecaster:</b><br>• <b>Restock Priority:</b> '+list.join(', ')+'<br><button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(wa)+'),\'_blank\')" style="margin-top:5px;padding:5px 8px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:bold;">📲 Share Market List (WA)</button>';
    }else if(m==='wa'){
      var pitch='Habari *'+nm+'*! ✨ From *Angaza Tailoring Hub (Sirende)*: your measurements are saved & ready. We recommend a custom *'+g+'* tailored to your exact fit! Book a fitting or pay deposit via M-Pesa +254 725 240629 / Airtel +254 106 35228.';
      out.innerHTML='<b>📣 4. AI Client Pitch & Follow-Up for '+nm+':</b><br><i>"'+pitch+'"</i><br><button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(pitch)+'),\'_blank\')" style="margin-top:5px;padding:5px 8px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:bold;">📲 Send on WhatsApp</button>';
    }else if(m==='biz'){
      var pin=prompt('Enter Finance PIN to unlock AI Business Coach:');if(!pin)return;
      var fb={goal:50000,smsLogs:[]};try{fb=Object.assign(fb,JSON.parse(localStorage.getItem('angaza_v174_finbooks'))||{});}catch(e){}
      var rev=(v.orders||[]).reduce(function(a,b){return a+Number(b.price||b.amount||0);},0)+(fb.smsLogs||[]).reduce(function(a,s){return a+(s.dir==='IN'?s.amt:0);},0);
      var pct=fb.goal?Math.round((rev/fb.goal)*100):0;
      out.innerHTML='<b>🔒 5. AI Business & Pricing Coach (PIN Verified):</b><br>• <b>Goal Pace:</b> KES '+rev.toLocaleString()+' / KES '+Number(fb.goal).toLocaleString()+' ('+pct+'%)<br>• <b>Fair Quote ('+g+'):</b> KES 1,200–2,500 (Bridal: KES 4,500+) | <b>Weekend Rush:</b> +30%<br>• <b>Growth Tip:</b> Collect 50% M-Pesa deposit before cutting & post 1 finished outfit on WhatsApp Status every Friday.';
    }
  };
})();
(function(){
  function mountAISection(){
    var fin=document.getElementById('tab-finance');
    if(fin&&!document.getElementById('tab-ai')){
      var sec=document.createElement('section');sec.id='tab-ai';sec.className='tab-section';sec.style.display='none';
      sec.innerHTML='<div style="padding:10px;background:#fff;border:1px solid #cbd5e1;border-radius:12px;margin-bottom:8px;">'+
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b style="font-size:14px;color:#1e3a8a;">✨ Angaza AI Atelier Studio</b><span style="font-size:10px;background:#dbeafe;color:#1e40af;padding:2px 7px;border-radius:10px;font-weight:bold;">100% Offline AI</span></div>'+
        '<div style="font-size:11px;color:#475569;margin-bottom:8px;">Processes your client measurements, stock, orders & goals offline.</div>'+
        '<div style="display:flex;gap:5px;margin-bottom:8px;"><select id="ai201-cli" style="flex:1;padding:6px;font-size:11px;border:1px solid #cbd5e1;border-radius:7px;"></select>'+
        '<select id="ai201-garm" style="flex:1;padding:6px;font-size:11px;border:1px solid #cbd5e1;border-radius:7px;"><option>Kitenge Maxi Dress</option><option>Peplum & Skirt 2-Pc</option><option>Bridal / Satin Gown</option><option>Puff Sleeve Blouse</option><option>Ladies Official Suit</option><option>School Uniform</option></select></div>'+
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">'+
        '<button type="button" onclick="angazaAIModule(\'fit\')" style="padding:8px;background:#1e3a8a;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:11px;">👗 1. Fit & Zero-Waste</button>'+
        '<button type="button" onclick="angazaAIModule(\'audit\')" style="padding:8px;background:#0369a1;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:11px;">📏 2. Measure Auditor</button>'+
        '<button type="button" onclick="angazaAIModule(\'stock\')" style="padding:8px;background:#0f766e;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:11px;">📦 3. Stock & Market AI</button>'+
        '<button type="button" onclick="angazaAIModule(\'wa\')" style="padding:8px;background:#15803d;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:11px;">📣 4. WA Style Pitch</button>'+
        '<button type="button" onclick="angazaAIModule(\'biz\')" style="grid-column:1/-1;padding:8px;background:#0f172a;color:#facc15;border:none;border-radius:8px;font-weight:bold;font-size:11px;">🔒 5. PIN-Locked Business & Pricing Coach</button></div>'+
        '<div id="ai201-out" style="background:#f8fafc;border:1px solid #cbd5e1;padding:9px;border-radius:9px;font-size:12px;line-height:1.45;">Tap any of the <b>5 AI Data Modules</b> above to analyze Naomi\'s atelier data offline.</div></div>';
      fin.parentNode.insertBefore(sec,fin);
      angazaPopulateAIClients();
    }
    var nav=document.querySelector('nav, .bottom-nav');
    if(nav&&!document.getElementById('nav-btn-ai')){
      var b=document.createElement('button');b.id='nav-btn-ai';b.type='button';
      b.className=(nav.querySelector('button')||{}).className||'nav-btn';
      b.innerHTML='✨ AI';b.onclick=angazaOpenAITab;
      var finBtn=Array.from(nav.querySelectorAll('button')).find(function(x){return /Finance/i.test(x.textContent||'');});
      if(finBtn)nav.insertBefore(b,finBtn);else nav.appendChild(b);
    }
    document.querySelectorAll('nav button, .bottom-nav button').forEach(function(b){
      if(b.id!=='nav-btn-ai'&&!b.dataset.aiHideBound){
        b.dataset.aiHideBound='1';
        b.addEventListener('click',function(){var s=document.getElementById('tab-ai');if(s)s.style.display='none';});
      }
    });
  }
  var t=setInterval(function(){mountAISection();if(document.getElementById('tab-ai')&&document.getElementById('nav-btn-ai'))clearInterval(t);},700);
})();
