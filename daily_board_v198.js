(function(){
  if(window._v198Board)return;window._v198Board=true;
  var KEY='angaza_v198_daily_board';
  function getToday(){return new Date().toISOString().slice(0,10);}
  function load(){
    var d={dt:getToday(),tCut:2,dCut:0,tSew:2,dSew:0,tRep:3,dRep:0,tFit:2,dFit:0,q1:'',q2:'',q3:''};
    try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.dt===getToday())return Object.assign(d,s);}catch(e){}
    return d;
  }
  function save(d){d.dt=getToday();localStorage.setItem(KEY,JSON.stringify(d));}
  window.angazaStepGoal=function(k,delta){var d=load();d[k]=Math.max(0,(Number(d[k])||0)+delta);save(d);renderBoard();};
  window.angazaSaveBoardMeta=function(){
    var d=load();
    ['tCut','tSew','tRep','tFit'].forEach(function(k){var el=document.getElementById('b-'+k);if(el)d[k]=Math.max(1,Number(el.value)||1);});
    ['q1','q2','q3'].forEach(function(k){var el=document.getElementById('b-'+k);if(el)d[k]=el.value;});
    save(d);renderBoard();
  };
  function renderBoard(){
    var host=document.getElementById('v198-daily-board');if(!host)return;
    var d=load(),tot=d.tCut+d.tSew+d.tRep+d.tFit;
    var done=Math.min(d.dCut,d.tCut)+Math.min(d.dSew,d.tSew)+Math.min(d.dRep,d.tRep)+Math.min(d.dFit,d.tFit);
    var pct=tot?Math.round((done/tot)*100):0;
    var row=function(lbl,tk,dk){
      return '<tr><td style="padding:5px;border-bottom:1px solid #e2e8f0;"><b>'+lbl+'</b></td>'+
        '<td style="padding:5px;border-bottom:1px solid #e2e8f0;text-align:center;"><input id="b-'+tk+'" type="number" value="'+d[tk]+'" onchange="angazaSaveBoardMeta()" style="width:42px;text-align:center;padding:2px;border:1px solid #cbd5e1;border-radius:4px;"></td>'+
        '<td style="padding:5px;border-bottom:1px solid #e2e8f0;text-align:center;"><b>'+d[dk]+'</b> <button type="button" onclick="angazaStepGoal(\''+dk+'\',1)" style="padding:2px 7px;background:#16a34a;color:#fff;border:none;border-radius:5px;font-weight:bold;">+1</button> <button type="button" onclick="angazaStepGoal(\''+dk+'\',-1)" style="padding:2px 6px;background:#e2e8f0;border:none;border-radius:5px;">-</button></td></tr>';
    };
    host.innerHTML='<div style="font-size:12px;">'+
      '<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span><b>Today Output ('+d.dt+')</b></span><span><b>'+pct+'% Done</b></span></div>'+
      '<div style="background:#e2e8f0;height:9px;border-radius:6px;margin-bottom:8px;"><div style="background:linear-gradient(90deg,#2563eb,#16a34a);height:9px;border-radius:6px;width:'+pct+'%;"></div></div>'+
      '<table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:8px;"><thead><tr style="background:#f1f5f9;"><th style="text-align:left;padding:5px;">Work Area</th><th style="padding:5px;">Target</th><th style="padding:5px;">Done</th></tr></thead><tbody>'+
      row('✂️ Cutting','tCut','dCut')+row('🧵 Sewing','tSew','dSew')+row('🪡 Repairs','tRep','dRep')+row('👗 Fittings/WA','tFit','dFit')+
      '</tbody></table>'+
      '<div style="background:#f8fafc;padding:7px;border-radius:8px;border:1px solid #e2e8f0;margin-bottom:8px;"><b>📌 Today Bench Focus:</b><br>'+
      '<input id="b-q1" value="'+d.q1.replace(/"/g,'&quot;')+'" onchange="angazaSaveBoardMeta()" placeholder="Morning: e.g. Cut Jane Kitenge Maxi" style="width:100%;box-sizing:border-box;margin:3px 0;padding:4px;font-size:11px;border:1px solid #cbd5e1;border-radius:5px;">'+
      '<input id="b-q2" value="'+d.q2.replace(/"/g,'&quot;')+'" onchange="angazaSaveBoardMeta()" placeholder="Afternoon: e.g. Stitch & Zip" style="width:100%;box-sizing:border-box;margin:3px 0;padding:4px;font-size:11px;border:1px solid #cbd5e1;border-radius:5px;">'+
      '<input id="b-q3" value="'+d.q3.replace(/"/g,'&quot;')+'" onchange="angazaSaveBoardMeta()" placeholder="Evening: e.g. Iron & Send WA Pickup" style="width:100%;box-sizing:border-box;margin:3px 0;padding:4px;font-size:11px;border:1px solid #cbd5e1;border-radius:5px;"></div>'+
      '<button type="button" onclick="var f=document.querySelector(\'[data-tab=tab-finance],button[onclick*=finance]\');if(f)f.click();" style="width:100%;padding:8px;background:#0f172a;color:#facc15;border:none;border-radius:8px;font-weight:bold;font-size:11px;">🔒 Open PIN-Locked Financial Targets (KES)</button></div>';
  }
  var t=setInterval(function(){
    var gal=document.getElementById('tab-gallery');if(!gal)return;
    if(!document.getElementById('v198-daily-board')){
      var box=document.createElement('div');box.id='v198-daily-board';
      var hd=document.createElement('div');hd.style='display:none;';hd.innerHTML='<b>🎯 Daily Targets & Work Planner</b>';
      box.appendChild(hd);gal.appendChild(box);renderBoard();
    }
    clearInterval(t);
  },800);
})();
