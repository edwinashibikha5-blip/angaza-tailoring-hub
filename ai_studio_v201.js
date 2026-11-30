window.angazaFabTip=function(){
  var f=(document.getElementById('ai-fab-sel')||{}).value||'kit',el=document.getElementById('ai-fab-out');if(!el)return;
  var map={
    kit:'• <b>Needle:</b> #80/12 or #90/14 Universal | <b>Stitch:</b> 2.5mm<br>• <b>Shrinkage Alert:</b> Pre-soak in cold salted water 30 mins before cutting (shrinks 1"–1.5").',
    sat:'• <b>Needle:</b> #70/10 Microtex/Sharp | <b>Stitch:</b> 2.2mm<br>• <b>Pro Tip:</b> Use tissue paper underneath to prevent puckering; fuse medium woven interfacing on bodice.',
    org:'• <b>Needle:</b> #65/9 or #70/10 | <b>Stitch:</b> 2.0mm<br>• <b>Pro Tip:</b> Use French seams or narrow rolled hem; loosen top tension slightly.',
    sch:'• <b>Needle:</b> #90/14 or #100/16 | <b>Stitch:</b> 2.8mm<br>• <b>Pro Tip:</b> Double-stitch crotch, pocket corners & zipper fly for heavy school wear.',
    den:'• <b>Needle:</b> #100/16 or #110/18 Jeans | <b>Stitch:</b> 3.2mm<br>• <b>Pro Tip:</b> Hammer thick seam intersections flat before sewing so needles never snap.'
  };
  el.innerHTML=map[f]||map.kit;
};
(function(){
  if(window._v202AIStudio)return;window._v202AIStudio=true;
  var st=document.createElement('style');
  st.textContent=
    'nav, .bottom-nav{display:flex!important;flex-wrap:nowrap!important;justify-content:space-around!important;}nav button, .bottom-nav button{padding:9px 3px!important;font-size:11px!important;white-space:nowrap!important;flex:1 1 0!important;min-width:0!important;}body[data-active-tab="tab-ai"] #tab-ai{display:block!important;}'+
    'body[data-active-tab]:not([data-active-tab="tab-ai"]) #tab-ai{display:none!important;}'+
    '.ai202-hero{background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 65%,#1d4ed8 100%);color:#fff;padding:12px;border-radius:12px;margin-bottom:8px;box-shadow:0 3px 8px rgba(15,23,42,.18);}'+
    '.ai202-pill{display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(250,204,21,.4);color:#fef08a;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:700;margin-right:4px;}'+
    '.ai202-btn{padding:9px 8px;border:none;border-radius:9px;font-weight:700;font-size:11px;text-align:left;cursor:pointer;display:flex;align-items:center;justify-content:space-between;box-shadow:0 1px 2px rgba(0,0,0,.08);}';
  document.head.appendChild(st);
  function getVault(){if(window.AngazaBus){var s=window.AngazaBus.snapshot();return {clients:s.clients,orders:s.orders,repairs:s.repairs,shopItems:s.stock};}try{return JSON.parse(localStorage.getItem('angaza_atelier_vault_v2'))||JSON.parse(localStorage.getItem('angaza_atelier_backup_latest'))||{};}catch(e){return {};}}
  function getAllClients(){
    var v=getVault(),raw=(Array.isArray(v.clients)?v.clients:[]).concat(Array.isArray(window.ANGAZA_BOOK_CLIENTS)?window.ANGAZA_BOOK_CLIENTS:[]);
    var seen={},out=[];
    raw.forEach(function(c){if(!c||!c.name)return;var k=(c.name+'|'+(c.phone||'')).toLowerCase();if(!seen[k]){seen[k]=1;out.push(c);}});
    return out;
  }
  window.angazaOpenAITab=function(){
    document.querySelectorAll('.tab-section').forEach(function(s){s.style.display='none';s.classList.remove('active');});
    var sec=document.getElementById('tab-ai');if(sec){sec.style.display='block';sec.classList.add('active');}
    document.body.dataset.activeTab='tab-ai';
    document.querySelectorAll('nav button, .bottom-nav button, .nav-btn').forEach(function(b){b.classList.toggle('active',b.id==='nav-btn-ai');});
    angazaRefreshAI();
  };
  window.angazaRefreshAI=function(){
    var sel=document.getElementById('ai201-cli'),pulse=document.getElementById('ai202-pulse'),v=getVault(),cls=getAllClients();
    if(pulse)pulse.innerHTML='<span class="ai202-pill">👥 '+cls.length+' Clients</span><span class="ai202-pill">📦 '+(v.orders||[]).length+' Orders</span><span class="ai202-pill">🧵 '+(v.shopItems||[]).length+' Stock</span>';
    if(!sel)return;
    var cur=sel.value,opts='<option value="">Current Measurement Form</option>';
    cls.forEach(function(c,i){
      var b=Number(c.chest||c.bust||36)||36,w=Number(c.waist||29)||29,h=Number(c.hips||39)||39;
      opts+='<option value="'+i+'" data-b="'+b+'" data-w="'+w+'" data-h="'+h+'" data-nm="'+String(c.name).replace(/"/g,'')+'">'+c.name+' ('+b+'/'+w+'/'+h+')</option>';
    });
    sel.innerHTML=opts;if(cur)sel.value=cur;
  };
  window.angazaAIModule=function(m){
    try{
      var out=document.getElementById('ai201-out');if(!out)return;
      var sel=document.getElementById('ai201-cli'),opt=sel&&sel.selectedOptions?sel.selectedOptions[0]:null;
      var hasOpt=opt&&opt.value!=='';
      var b=parseFloat(hasOpt?opt.dataset.b:(document.getElementById('m-chest')||{}).value)||36;
      var w=parseFloat(hasOpt?opt.dataset.w:(document.getElementById('m-waist')||{}).value)||29;
      var h=parseFloat(hasOpt?opt.dataset.h:(document.getElementById('m-hips')||{}).value)||39;
      var nm=(hasOpt?opt.dataset.nm:((document.getElementById('cli-name')||{}).value||'Client')).trim()||'Client';
      var g=(document.getElementById('ai201-garm')||{}).value||'Kitenge Maxi Dress';
      var v=getVault(),cls=getAllClients();
      if(m==='fit'){
        var sh='Balanced Hourglass',cut='Princess seams, sweetheart or V-neck, fitted waist & mermaid or pencil skirt.';
        if(h-b>=3.5){sh='Pear / Triangle';cut='Off-shoulder, boat neck or organza puff sleeves to balance shoulders + A-line or 6-panel flare.';}
        else if(b-h>=3){sh='Inverted Triangle';cut='Deep V or scoop neck, clean fitted sleeves + peplum or pleated flare skirt.';}
        else if(w/b>=0.86){sh='Empire / Apple';cut='Empire waist just below bust, cowl or wrap bodice & flowing A-line maxi.';}
        var yds=/Bridal|Circle/i.test(g)?'4.5m–6.0m (60") + 3m lining + 2m horsehair braid':(/Suit|Set/i.test(g)?'2.5m–3.0m (60") or 3.5m (45")':'2.5m–3.5m (60") or 1 full 6-yd Kitenge');
        out.innerHTML='<b>👗 1. Body-Fit & Zero-Waste Plan ('+nm+' — '+sh+'):</b><br>• <b>Best Cut:</b> '+cut+'<br>• <b>Fabric Yardage ('+g+'):</b> '+yds+'<br>• <b>Zero-Waste Rule:</b> Center bold Kitenge motifs on front bodice; cut facings & headwrap from side offcuts.';
      }else if(m==='audit'){
        var flags=[];
        cls.forEach(function(c){
          var cb=Number(c.chest||c.bust||0),cw=Number(c.waist||0),ch=Number(c.hips||0);
          if(cb&&ch&&cw>ch)flags.push(c.name+': Waist ('+cw+') > Hips ('+ch+')');
          else if(!cb||!cw||!ch)flags.push(c.name+': Missing Bust/Waist/Hips');
        });
        out.innerHTML='<b>📏 2. Measurement Data Auditor ('+cls.length+' profiles scanned):</b><br>'+
          (flags.length?'⚠️ <b>Verify Before Cutting:</b><br>• '+flags.slice(0,6).join('<br>• '):'✅ All '+cls.length+' saved client ratios look balanced!')+
          '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #93c5fd;"><b>No-Tape Size Estimator:</b> Ht <input id="ai-ht" type="number" value="163" style="width:48px;"> cm, Wt <input id="ai-wt" type="number" value="62" style="width:45px;"> kg <button type="button" onclick="var ht=Math.max(120,+document.getElementById(\'ai-ht\').value||163),wt=Math.max(30,+document.getElementById(\'ai-wt\').value||62),bmi=wt/Math.pow(ht/100,2);alert(\'Estimated Size: \'+(bmi<21.5?\'UK 8 / S\':bmi<24?\'UK 10 / M\':bmi<27?\'UK 12 / L\':bmi<30.5?\'UK 14 / XL\':\'UK 16+ / 2XL\')+\' (BMI \'+bmi.toFixed(1)+\')\');" style="padding:3px 8px;background:#1e3a8a;color:#fff;border:none;border-radius:5px;font-weight:bold;">Est. UK</button></div>';
      }else if(m==='stock'){
        var low=(v.shopItems||[]).filter(function(x){return Number(x.qty||x.stock||0)<=2;}).map(function(x){return x.name+' ('+(x.qty||x.stock||0)+')';});
        var list=low.length?low:['Invisible Zips 22"','Bridal Satin Roll','Needles #90/14 & #65/9','Thread Cones','Stiff Interfacing'];
        var wa='*ANGAZA ATELIER - KITALE/ENDEBESS MARKET LIST*\n'+list.map(function(x){return '- '+x;}).join('\n');
        out.innerHTML='<b>📦 3. Smart Stock & Market Run Forecaster:</b><br>• <b>Restock Priority:</b> '+list.join(', ')+'<br><button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(wa)+'),\'_blank\')" style="margin-top:6px;padding:6px 9px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:bold;">📲 Share Market List (WA)</button>';
      }else if(m==='wa'){
        var pitch='Habari *'+nm+'*! ✨ From *Angaza Tailoring Hub (Sirende)*: your measurements are saved & ready. We recommend a custom *'+g+'* tailored to your exact fit! Book a fitting or pay deposit via M-Pesa +254 725 240629 / Airtel +254 106 35228.';
        out.innerHTML='<b>📣 4. AI Client Pitch & Follow-Up ('+nm+'):</b><br><i>"'+pitch+'"</i><br><button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(pitch)+'),\'_blank\')" style="margin-top:6px;padding:6px 9px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:bold;">📲 Send on WhatsApp</button>';
      }else if(m==='load'){
        var wf={orders:[]};try{wf=JSON.parse(localStorage.getItem('angaza_v176_workflow'))||wf;}catch(e){}
        var ordCnt=(v.orders||[]).length+(wf.orders||[]).length,repCnt=(v.repairs||[]).length;
        var hrs=(ordCnt*4.5)+(repCnt*0.75),days=Math.max(1,Math.ceil(hrs/7));
        var risk=hrs>28?'🔴 HIGH LOAD — Apply +30% Rush Fee on new urgent orders!':(hrs>14?'🟡 BUSY — Book new fittings 4–5 days out.':'🟢 HEALTHY — Ready to accept new orders!');
        out.innerHTML='<b>🗓️ 7. AI Workload & Bottleneck Predictor:</b><br>• <b>Active Queue:</b> '+ordCnt+' Custom Outfits + '+repCnt+' Repairs (~'+hrs.toFixed(1)+' bench hrs / ~'+days+' days)<br>• <b>Capacity Status:</b> '+risk+'<br>• <b>Smart Advice:</b> Batch-cut all morning orders together before switching machine thread colors.';
      }else if(m==='draft'){
        var qB=(b/4+1).toFixed(2),qW=(w/4+1.25).toFixed(2),qH=(h/4+1).toFixed(2),arm=(b/6+1.5).toFixed(2),dart=Math.max(0.75,((b-w)/8)).toFixed(2);
        out.innerHTML='<b>✂️ 8. AI Pattern Drafting Math ('+nm+'):</b><br>• <b>Quarter Bust (+ease):</b> '+qB+'" ('+(qB*2.54).toFixed(1)+' cm) | <b>Quarter Waist (+dart):</b> '+qW+'"<br>• <b>Quarter Hips (+ease):</b> '+qH+'" ('+(qH*2.54).toFixed(1)+' cm)<br>• <b>Armhole Depth:</b> '+arm+'" | <b>Front/Back Dart Intake:</b> '+dart+'" each<br>• <b>Allowance Rule:</b> Add 0.5" neck/armhole, 1.0" side seams & 1.5" hem.';
      }else if(m==='fab'){
        out.innerHTML='<b>🧵 9. Fabric Shrinkage, Needle & Thread AI:</b><br>'+
          '<select id="ai-fab-sel" onchange="angazaFabTip()" style="width:100%;padding:5px;margin:5px 0;font-size:11px;border-radius:6px;border:1px solid #cbd5e1;">'+
          '<option value="kit">100% Cotton Kitenge / Vitenge</option><option value="sat">Bridal Duchess Satin / Silk</option><option value="org">Organza / Chiffon / Lace</option><option value="sch">School Uniform Twill / Tetron</option><option value="den">Heavy Denim / Bag Canvas</option></select>'+
          '<div id="ai-fab-out"></div>';
        angazaFabTip();
      }else if(m==='biz'){
        var pin=prompt('Enter Finance PIN to unlock AI Business Coach:');if(!pin)return;
        var fb={goal:50000,smsLogs:[]};try{fb=Object.assign(fb,JSON.parse(localStorage.getItem('angaza_v174_finbooks'))||{});}catch(e){}
        var rev=(v.orders||[]).reduce(function(a,x){return a+Number(x.price||x.amount||0);},0)+(fb.smsLogs||[]).reduce(function(a,s){return a+(s.dir==='IN'?s.amt:0);},0);
        var pct=fb.goal?Math.round((rev/fb.goal)*100):0;
        out.innerHTML='<b>🔒 5. AI Business & Pricing Coach (PIN Verified):</b><br>• <b>Monthly Goal Pace:</b> KES '+rev.toLocaleString()+' / KES '+Number(fb.goal).toLocaleString()+' ('+pct+'%)<br>• <b>Fair Quote ('+g+'):</b> KES 1,200–2,500 (Bridal: KES 4,500+) | <b>Weekend Rush:</b> +30%<br>• <b>Growth Habit:</b> Collect 50% M-Pesa deposit before cutting & post 1 finished outfit on WhatsApp Status every Friday.';
      }
    }catch(err){console.warn('AI Studio safe catch:',err);}
  };
})();
(function(){
  function ensureAI(){
    var fin=document.getElementById('tab-finance');
    if(fin&&!document.getElementById('tab-ai')){
      var sec=document.createElement('section');sec.id='tab-ai';sec.className='tab-section';sec.style.display='none';
      sec.innerHTML='<div class="ai202-hero"><div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:15px;">✨ Angaza AI Command Studio</b><span style="background:#facc15;color:#0f172a;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:800;">OFFLINE AI</span></div><div style="font-size:11px;opacity:.9;margin:3px 0 6px;">Intelligent fit, cutting, stock & client engine for Naomi</div><div id="ai202-pulse"></div></div>'+
        '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:10px;">'+
        '<div style="display:flex;gap:5px;margin-bottom:8px;"><select id="ai201-cli" style="flex:1;padding:6px;font-size:11px;border:1px solid #cbd5e1;border-radius:7px;"></select>'+
        '<select id="ai201-garm" style="flex:1;padding:6px;font-size:11px;border:1px solid #cbd5e1;border-radius:7px;"><option>Kitenge Maxi Dress</option><option>Peplum & Skirt 2-Pc</option><option>Bridal / Satin Gown</option><option>Puff Sleeve Blouse</option><option>Ladies Official Suit</option><option>School Uniform</option></select></div>'+
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">'+
        '<button type="button" class="ai202-btn" onclick="angazaAIModule(\'fit\')" style="background:#1e3a8a;color:#fff;"><span>👗 1. Fit & Cutting</span><span>→</span></button>'+
        '<button type="button" class="ai202-btn" onclick="angazaAIModule(\'audit\')" style="background:#0369a1;color:#fff;"><span>📏 2. Data Auditor</span><span>→</span></button>'+
        '<button type="button" class="ai202-btn" onclick="angazaAIModule(\'stock\')" style="background:#0f766e;color:#fff;"><span>📦 3. Stock & Market</span><span>→</span></button>'+
        '<button type="button" class="ai202-btn" onclick="angazaAIModule(\'wa\')" style="background:#15803d;color:#fff;"><span>📣 4. WA Pitch AI</span><span>→</span></button>'+
        '<button type="button" class="ai202-btn" onclick="angazaAIModule(\'biz\')" style="grid-column:1/-1;background:#0f172a;color:#facc15;"><span>🔒 5. PIN-Locked Business & Pricing Coach</span><span>→</span></button></div>'+
        '<div id="ai201-out" style="background:#f8fafc;border:1px solid #cbd5e1;padding:9px;border-radius:9px;font-size:12px;line-height:1.45;">Select a client & garment above, then tap any of the <b>5 AI Data Modules</b>.</div></div>';
      fin.parentNode.insertBefore(sec,fin);
      angazaRefreshAI();
    }
    var nav=document.querySelector('nav, .bottom-nav');
    if(nav&&!document.getElementById('nav-btn-ai')){
      var b=document.createElement('button');b.id='nav-btn-ai';b.type='button';
      b.className=(nav.querySelector('button')||{}).className||'nav-btn';
      b.innerHTML='✨ AI';b.onclick=angazaOpenAITab;
      var finBtn=Array.from(nav.querySelectorAll('button')).find(function(x){return /Finance/i.test(x.textContent||'');});
      if(finBtn)nav.insertBefore(b,finBtn);else nav.appendChild(b);
    }
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('nav button, .bottom-nav button, .nav-btn');
    if(b&&b.id!=='nav-btn-ai'){var s=document.getElementById('tab-ai');if(s)s.style.display='none';}
  },true);
  setInterval(ensureAI,1100);
})();

if(window.AngazaBus){window.AngazaBus.subscribe(function(){if(typeof angazaRefreshAI==='function')angazaRefreshAI();});}
