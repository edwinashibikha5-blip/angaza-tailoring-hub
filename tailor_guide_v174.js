window.angazaEstimateFromHW=function(){
  var h=parseFloat((document.getElementById('v184-h')||{}).value)||163;
  var w=parseFloat((document.getElementById('v184-w')||{}).value)||62;
  var bmi=w/Math.pow(h/100,2),idx=2;
  if(bmi<19.5)idx=0;else if(bmi<21.5)idx=1;else if(bmi<24)idx=2;else if(bmi<27)idx=3;else if(bmi<30.5)idx=4;else if(bmi<34)idx=5;else idx=6;
  angazaApplySize(idx);
  alert('Estimated '+window._v174Data.SIZES[idx].k+' (BMI '+bmi.toFixed(1)+') — measurements filled!');
};
(function(){
  window._v175Guide=true;
  var SIZES=[
    {k:'W-UK6/XS',b:32,w:24.5,h:34.5,sh:13.5,nk:3,hl:15,bp:8.5,ub:27,ah:14.5},
    {k:'W-UK8/S',b:34,w:26.5,h:36.5,sh:14,nk:3.2,hl:15.2,bp:9,ub:29,ah:15.5},
    {k:'W-UK10/M',b:36,w:28.5,h:38.5,sh:14.5,nk:3.3,hl:15.5,bp:9.5,ub:31,ah:16.5},
    {k:'W-UK12/L',b:38.8,w:31.3,h:41.5,sh:15,nk:3.5,hl:15.8,bp:10,ub:33.5,ah:17.5},
    {k:'W-UK14/XL',b:42.8,w:36,h:46,sh:15.5,nk:3.8,hl:16,bp:10.5,ub:37,ah:18.5},
    {k:'W-UK16/2XL',b:45.3,w:38.3,h:48.5,sh:16.5,nk:4,hl:16.2,bp:11,ub:39.5,ah:20},
    {k:'W-UK18/3XL',b:48,w:40,h:52,sh:17.5,nk:4.5,hl:16.5,bp:11.5,ub:42,ah:21.5},
    {k:'Men-M',b:38,w:32,h:39,sh:17,nk:15.5,hl:17.5,bp:0,ub:0,ah:19},
    {k:'Men-L',b:41,w:35,h:42,sh:18,nk:16.5,hl:18,bp:0,ub:0,ah:20},
    {k:'Men-XL',b:44,w:38,h:45,sh:19,nk:17.5,hl:18.5,bp:0,ub:0,ah:21},
    {k:'Kid-6yr',b:25,w:22.5,h:26,sh:11,nk:11.5,hl:11,bp:0,ub:0,ah:12},
    {k:'Kid-10yr',b:28.5,w:25,h:30,sh:12.5,nk:12.5,hl:13,bp:0,ub:0,ah:14},
    {k:'Kid-14yr',b:33,w:27.5,h:35,sh:14,nk:14,hl:14.5,bp:0,ub:0,ah:16}
  ];
  var NECKS=['Round (5x10cm/2x4")','Square (6x10cm/2.4x4")','Sweetheart (6x12cm/2.4x4.7")','V-Neck (5x13cm/2x5.1")','Deep V Plunge','Boat (8x7cm/3.1x2.8")','Keyhole (3x13cm)','Princess (4x13cm)','Queen Anne + Stand','Off-Shoulder/Bardot','Cold Shoulder','Cowl Drape (6cm)','Mandarin Collar (3x8cm)','Halter (4x12cm)','Asymmetric 1-Shoulder','Petal (7x9cm)','Placket Tunic (4x8cm)','Shirt Collar','High Turtle Neck','U-Neck (3x12cm)'];
  var BACKS=['Deep U + Dori Tie','Big Statement Bow','Keyhole Back','Criss-Cross Straps','Pearl Button Back','Sheer Lace Illusion','Corset Lace-Up','Invisible Zip Back'];
  var SLEEVES=['Organza Puff','Flutter Ruffle','Long Fitted','3/4 Bell','Bishop Cuff','Cap Sleeve','Leg-of-Mutton','Sleeveless/Straps'];
  var BOTTOMS=['Pencil Skirt + Slit','A-Line Flare','6-Panel Mermaid','360 Circle Gown','Peplum + Wrapper','Palazzo Wide Pant','Official Straight Pant','Pleated School Skirt'];
  window._v174Data={SIZES:SIZES,NECKS:NECKS,BACKS:BACKS,SLEEVES:SLEEVES,BOTTOMS:BOTTOMS};
})();
(function(){
  var D=window._v174Data;
  window.angazaApplySize=function(idx){
    var s=D.SIZES[idx];if(!s)return;
    var u=(document.getElementById('cli-unit')||{}).value||'in';
    var f=function(v){return !v?'':(u==='cm'?(v*2.54).toFixed(1):String(v));};
    var set=function(i,v){var e=document.getElementById(i);if(e)e.value=v;};
    set('m-chest',f(s.b));set('m-waist',f(s.w));set('m-hips',f(s.h));
    set('m-shoulder',f(s.sh));set('m-neck',f(s.nk));
    var extra='Preset '+s.k+' ('+u+'): HL='+f(s.hl)+', AH='+f(s.ah)+(s.bp?', BP='+f(s.bp)+', UB='+f(s.ub):'');
    var n=document.getElementById('cli-notes');
    if(n)n.value=(n.value?n.value+' | ':'')+extra;
  };
  window.angazaPatternCalc=function(){
    var b=parseFloat((document.getElementById('m-chest')||{}).value)||36;
    var nk=parseFloat((document.getElementById('m-neck')||{}).value)||(b/6);
    var sh=parseFloat((document.getElementById('m-shoulder')||{}).value)||14.5;
    var r=function(x){return x.toFixed(2)+'"';};
    return '8-POINT PATTERN DRAFT (Bust '+b+'"):\n'+
      '1. Neck Width: '+r(nk/5)+' (or '+r(b/6)+') | Depth: '+r(nk/6)+' (Back 1")\n'+
      '2. Armhole Depth: '+r((b/6)+1.5)+' (Sh/2: '+r(sh/2)+')\n'+
      '3. Bust Point: '+r((b/4)+1)+' | Half Span: '+r((b/8)-1)+' (Full: '+r(((b/8)-1)*2)+')\n'+
      '4. Sleeve Cap: '+r((b/12)+1)+' | Across Front/Back: '+r(b/6)+'\n'+
      '5. Waist Dart: 3.5" below Bust Pt | Seam Allow: Side 1.5", Zip 1", Neck 0.5"\n'+
      '6. Ease: Corset/Satin +0.5", Kitenge +1.5", Derah/Kaftan +5"';
  };
  window.angazaSendMeasureWA=function(){
    var msg='*ANGAZA TAILORING HUB - SIRENDE*\n*Complete Self-Measurement Guide (Inches):*\n'+
      '1. Bust (fullest) & Underbust\n2. Natural Waist & Half-Length (shoulder to waist)\n'+
      '3. Hips (fullest part)\n4. Neck & Shoulder (tip to tip)\n5. Full Gown/Blouse Length\n'+
      '6. Bicep, Armhole, Sleeve Len & Wrist\n7. Trousers: Crotch, Thigh, Knee, Calf, Ankle, Outseam\n'+
      '_Stand straight, keep tape level & comfortably snug over light clothes._';
    window.open('https://wa.me');
  };
})();
(function(){
  var D=window._v174Data;
  window.angazaAddSpecNote=function(txt,el){
  var n=document.getElementById('cli-notes');
  if(n)n.value=(n.value?n.value+' | ':'')+txt;
  if(el){el.style.background='#dcfce7';el.style.borderColor='#16a34a';}
  var box=document.getElementById('v180-spec-detail');
  if(!box)return;
  var tip='Cut on fold with 0.5" (1.2cm) seam allowance. Stay-stitch curve immediately so fabric does not stretch.';
  if(/Sweetheart|Queen|Princess|Corset/i.test(txt))tip='Use medium-weight woven interfacing (stiff) on facing + boning/bra cups if strapless. Clip curves before turning.';
  else if(/Off-Shoulder|Bardot|Cowl|Halter/i.test(txt))tip='Cut bias strip or elastic casing along top edge (minus 1.5" ease) so shoulder sits firmly without slipping.';
  else if(/Mandarin|Collar|Placket/i.test(txt))tip='Interface both upper collar and collar stand; clip corners sharply and understitch seam allowance.';
  else if(/Puff|Organza|Flutter|Leg-of-Mutton/i.test(txt))tip='Add 4"-6" extra width at sleeve cap for gathering; run two basting rows at 1/4" & 1/2" before pulling bobbin thread.';
  else if(/Mermaid|Circle|Flare|Pleated/i.test(txt))tip='Allow fabric to hang 24 hrs before leveling hem; finish hem with horsehair braid or narrow rolled hem.';
  else if(/Palazzo|Pant/i.test(txt))tip='Check crotch depth + 1.5" ease; reinforce inner thigh & crotch seam with double stitching.';
  else if(/Zip|Button|Lace|Bow/i.test(txt))tip='Match 22" invisible zipper or covered pearl buttons; finish raw edges with overlock/French seam.';
  box.style.display='block';
  box.innerHTML='<b>✂️ Specifics — '+txt+':</b><br>'+tip+'<div style="color:#15803d;font-weight:bold;margin-top:3px;">✓ Added to Client Fit & Style Notes</div>';
  box.scrollIntoView({behavior:'smooth',block:'nearest'});
};
    var yds='<b>Kenyan Fabric Estimator (60" Wide / 45" Narrow):</b><br>'+
      '• Pencil Skirt / Peplum Top: <b>1.5m</b> (60") / <b>2.0m</b> (45")<br>'+
      '• A-Line Knee Dress: <b>2.5m</b> (60") / <b>3.0m</b> (45")<br>'+
      '• Bridal Satin / Maxi Gown: <b>3.5m</b> (60") / <b>4.5m</b> (45") + 3m lining<br>'+
      '• 360° Circle / Mermaid Gown: <b>5.0m–6.0m</b> + 2m horsehair braid<br>'+
      '• 1 Full Kitenge Piece (6 Yds = 5.48m): 1 Maxi + Headwrap OR 2-Pc Set<br>'+
      '• Men Vitenge Shirt: <b>1.8m</b> | School Uniform Tunic/Pant: <b>1.5m–2.0m</b>';
    m.innerHTML='<div style="background:#fff;color:#111;max-width:460px;width:100%;margin:auto 0;border-radius:14px;padding:14px;font-family:sans-serif;font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>📐 Tailor Studio & Cutting Manual</b><button onclick="document.getElementById(\'v174-studio-modal\').remove()" style="border:none;background:#eee;padding:4px 10px;border-radius:8px;font-weight:bold;">✕</button></div>'+
      '<pre style="background:#f1f5f9;padding:8px;border-radius:8px;font-size:11px;white-space:pre-wrap;margin:4px 0;">'+angazaPatternCalc()+'</pre>'+
      '<details class="v186-acc"><summary>🧵 Kenyan Fabric Yardage (45" / 60" / Kitenge)</summary><div class="v186-body" style="font-size:11px;">'+yds+'</div></details>'+
      '<div id="v180-spec-detail" style="display:none;background:#ecfdf5;border:1px solid #10b981;padding:8px;border-radius:8px;margin:6px 0;font-size:11px;"></div><div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>Front Necklines (tap for cutting specifics):</b><br>'+chip(D.NECKS,'Neck: ','#f8fafc')+'</div>'+
      '<div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>Back & Sleeves:</b><br>'+chip(D.BACKS.concat(D.SLEEVES),'','#fefce8')+'</div>'+
      '<div style="margin:6px 0;padding:6px;border:1px solid #e2e8f0;border-radius:8px;"><b>Skirt / Bottom Cut:</b><br>'+chip(D.BOTTOMS,'Cut: ','#f0fdf4')+'</div>'+
      '<button type="button" onclick="angazaSendMeasureWA()" style="width:100%;margin-top:8px;padding:9px;background:#16a34a;color:#fff;border:none;border-radius:8px;font-weight:bold;">📲 Send 15-Point Self-Measure Guide (WA)</button></div>';
    document.body.appendChild(m);
  function mountBar(){
    var chest=document.getElementById('m-chest');if(!chest||document.getElementById('v174-size-bar'))return;
    var bar=document.createElement('div');bar.id='v174-size-bar';
    bar.style='margin:6px 0 8px;padding:8px;background:rgba(212,175,55,.12);border:1px solid rgba(212,175,55,.4);border-radius:10px;';
    var btns=D.SIZES.map(function(s,i){return '<button type="button" onclick="angazaApplySize('+i+')" style="margin:2px;padding:3px 6px;font-size:10px;border-radius:5px;border:1px solid #888;background:#fff;color:#111;font-weight:600;">'+s.k+'</button>';}).join('');
    bar.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-size:11px;font-weight:700;">Presets (Women / Men / Kids):</span><button type="button" onclick="angazaOpenTailorStudio()" style="padding:4px 8px;font-size:11px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:700;">📐 Manual & Styles</button></div><div>'+btns+'</div><div style="margin-top:5px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:11px;"><b>No Tape? Estimate Size:</b> <input id="v184-h" type="number" placeholder="Ht cm (163)" style="width:27%;padding:3px;"> <input id="v184-w" type="number" placeholder="Wt kg (62)" style="width:27%;padding:3px;"> <button type="button" onclick="angazaEstimateFromHW()" style="padding:3px 7px;background:#0f172a;color:#facc15;border:none;border-radius:5px;font-weight:bold;">Estimate</button></div>';
    chest.parentNode.insertBefore(bar,chest);
  }
  var _t=setInterval(function(){mountBar();if(document.querySelector("[id^=v174-],[id^=v176-]"))clearInterval(_t);},1200);
})();
