(function(){
  if(window._v174GuideLoaded)return;window._v174GuideLoaded=true;
  var SIZES=[
    {k:'UK6/XS',b:32,w:24.5,h:34.5,sh:13.5,nk:3},{k:'UK8/S',b:34,w:26.5,h:36.5,sh:14,nk:3.2},
    {k:'UK10/M',b:36,w:28.5,h:38.5,sh:14.5,nk:3.3},{k:'UK12/L',b:38.8,w:31.3,h:41.5,sh:15,nk:3.5},
    {k:'UK14/XL',b:42.8,w:36,h:46,sh:15.5,nk:3.8},{k:'UK16/2XL',b:45.3,w:38.3,h:48.5,sh:16.5,nk:4},
    {k:'UK18/3XL',b:48,w:40,h:52,sh:17.5,nk:4.5}
  ];
  var NECKS=[
    'Round (5x10cm / 2x4")','Square (6x10cm / 2.4x4")','Sweetheart (6x12cm / 2.4x4.7")',
    'V-Neck (5x13cm / 2x5.1")','Deep V (5x13cm plunge)','Boat Neck (8x7cm / 3.1x2.8")',
    'Keyhole (3x13cm / 1.2x5.1")','Princess (4x13cm / 1.6x5.1")','Queen Anne (5x13cm+stand)',
    'Off-Shoulder / Bardot','Cold Shoulder','Cowl Drape (6cm)','Mandarin Collar (3x8cm)',
    'Halter (4x12cm)','Asymmetric 1-Shoulder','Petal (7x9cm)','Placket Tunic (4x8cm)'
  ];
  var BACKS=['Deep U + Dori Tie','Big Statement Bow','Keyhole Back','Criss-Cross Straps','Button-Loop Back','Sheer Lace Illusion'];
  var SLEEVES=['Organza Puff Sleeve','Flutter Ruffle','Long Fitted','3/4 Bell Sleeve','Sleeveless / Straps'];
  window._v174Data={SIZES:SIZES,NECKS:NECKS,BACKS:BACKS,SLEEVES:SLEEVES};
})();
(function(){
  var D=window._v174Data;
  window.angazaApplySize=function(idx){
    var s=D.SIZES[idx];if(!s)return;
    var u=(document.getElementById('cli-unit')||{}).value||'in';
    var f=function(v){return u==='cm'?(v*2.54).toFixed(1):String(v);};
    var set=function(i,v){var e=document.getElementById(i);if(e)e.value=v;};
    set('m-chest',f(s.b));set('m-waist',f(s.w));set('m-hips',f(s.h));
    set('m-shoulder',f(s.sh));set('m-neck',f(s.nk));
    var n=document.getElementById('cli-notes');
    if(n)n.value=(n.value?n.value+' | ':'')+'Preset '+s.k+' ('+u+')';
  };
  window.angazaPatternCalc=function(){
    var b=parseFloat((document.getElementById('m-chest')||{}).value)||36;
    var nk=parseFloat((document.getElementById('m-neck')||{}).value)||(b/6);
    var sh=parseFloat((document.getElementById('m-shoulder')||{}).value)||14.5;
    var r=function(x){return x.toFixed(2)+'"';};
    return '8-POINT PATTERN DRAFT (Bust '+b+'"):\n'+
      '1. Neck Width: '+r(nk/5)+' (or '+r(b/6)+')\n'+
      '2. Front Neck Depth: '+r(nk/6)+' | Back: 1.00"\n'+
      '3. Armhole Depth: '+r((b/6)+1.5)+' (Sh/2: '+r(sh/2)+')\n'+
      '4. Bust Point (Sh-Nipple): '+r((b/4)+1)+'\n'+
      '5. Half Bust Span: '+r((b/8)-1)+' (Full: '+r(((b/8)-1)*2)+')\n'+
      '6. Sleeve Cap Height: '+r((b/12)+1)+'\n'+
      '7. Across Front/Back: '+r(b/6)+'\n'+
      '8. Waist Dart Length: 3.50" down from bust pt';
  };
  window.angazaSendMeasureWA=function(){
    var msg='*ANGAZA TAILORING HUB - SIRENDE*\n*Self-Measurement Guide (Inches):*\n'+
      '1. Bust (fullest part)\n2. Underbust\n3. Natural Waist\n4. Hips (fullest part)\n'+
      '5. Neck & Shoulder\n6. Blouse / Full Length\n7. Bicep, Armhole & Wrist\n'+
      '8. Trouser: Crotch, Thigh, Knee, Calf, Ankle, Length\n'+
      '_Tip: Stand straight, keep tape level & snug over light clothes._';
    window.open('https://wa.me');
  };
})();
(function(){
  var D=window._v174Data;
  window.angazaAddSpecNote=function(txt){
    var n=document.getElementById('cli-notes');if(!n)return;
    n.value=(n.value?n.value+' | ':'')+txt;
  };
  window.angazaOpenTailorStudio=function(){
    var old=document.getElementById('v174-studio-modal');if(old)old.remove();
    var m=document.createElement('div');m.id='v174-studio-modal';
    m.style='position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px;';
    var nOpts=D.NECKS.map(function(x){return '<button type="button" onclick="angazaAddSpecNote(\'Neck: '+x+'\')" style="margin:2px;padding:4px 7px;font-size:11px;border-radius:6px;border:1px solid #ccc;background:#f8f9fa;">'+x+'</button>';}).join('');
    var bOpts=D.BACKS.concat(D.SLEEVES).map(function(x){return '<button type="button" onclick="angazaAddSpecNote(\''+x+'\')" style="margin:2px;padding:4px 7px;font-size:11px;border-radius:6px;border:1px solid #d4af37;background:#fffdf5;">'+x+'</button>';}).join('');
    m.innerHTML='<div style="background:#fff;color:#111;max-width:440px;width:100%;max-height:86vh;overflow-y:auto;border-radius:14px;padding:14px;font-family:sans-serif;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>📐 Tailor Studio & Cutting Guide</b><button onclick="document.getElementById(\'v174-studio-modal\').remove()" style="border:none;background:#eee;padding:4px 10px;border-radius:8px;font-weight:bold;">✕</button></div>'+
      '<pre style="background:#f1f5f9;padding:8px;border-radius:8px;font-size:11px;white-space:pre-wrap;">'+angazaPatternCalc()+'</pre>'+
      '<div style="font-size:12px;margin:8px 0;"><b>Bridal Satin / Kitenge Estimator:</b><br>UK 6-10: <b>3.0m</b> | UK 12-14: <b>3.5m</b> | UK 16+: <b>4.0m+</b> (+10% gathers/peplum)</div>'+
      '<div style="font-size:12px;margin:6px 0;"><b>Tap Neckline (adds to Notes):</b><br>'+nOpts+'</div>'+
      '<div style="font-size:12px;margin:6px 0;"><b>Tap Back / Sleeve (adds to Notes):</b><br>'+bOpts+'</div>'+
      '<button type="button" onclick="angazaSendMeasureWA()" style="width:100%;margin-top:8px;padding:9px;background:#16a34a;color:#fff;border:none;border-radius:8px;font-weight:bold;">📲 Send 15-Point Self-Measure Guide (WA)</button></div>';
    document.body.appendChild(m);
  };
  function mountBar(){
    var chest=document.getElementById('m-chest');
    if(!chest||document.getElementById('v174-size-bar'))return;
    var bar=document.createElement('div');bar.id='v174-size-bar';
    bar.style='margin:6px 0 8px;padding:8px;background:rgba(212,175,55,.12);border:1px solid rgba(212,175,55,.4);border-radius:10px;';
    var btns=D.SIZES.map(function(s,i){return '<button type="button" onclick="angazaApplySize('+i+')" style="margin:2px;padding:4px 6px;font-size:11px;border-radius:6px;border:1px solid #888;background:#fff;color:#111;font-weight:600;">'+s.k+'</button>';}).join('');
    bar.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-size:11px;font-weight:700;">1-Tap Size Preset (in/cm):</span><button type="button" onclick="angazaOpenTailorStudio()" style="padding:4px 8px;font-size:11px;border-radius:6px;border:none;background:#1e293b;color:#fff;font-weight:700;">📐 Studio & Necklines</button></div><div>'+btns+'</div>';
    chest.parentNode.insertBefore(bar,chest);
  }
  setInterval(mountBar,1200);
})();
