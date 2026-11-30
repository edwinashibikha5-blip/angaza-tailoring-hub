(function(){
  if(window._v218NoteAvatar)return;window._v218NoteAvatar=true;
  var AKEY='angaza_v216_naomi_avatar',NKEY='angaza_v216_atelier_notes';
  function getNotes(){try{return JSON.parse(localStorage.getItem(NKEY))||[];}catch(e){return [];}}
  function saveNotes(n){localStorage.setItem(NKEY,JSON.stringify(n));if(window.AngazaBus)window.AngazaBus.emit('notes');}

  window.angazaPickNaomiPhoto=function(inp){
    if(!inp||!inp.files||!inp.files)return;
    var r=new FileReader();
    r.onload=function(e){
      var img=new Image();
      img.onload=function(){
        var c=document.createElement('canvas');c.width=180;c.height=180;
        var ctx=c.getContext('2d'),s=Math.min(img.width,img.height);
        ctx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,180,180);
        localStorage.setItem(AKEY,c.toDataURL('image/jpeg',0.72));
        renderAvatar();
      };
      img.src=e.target.result;
    };
    r.readAsDataURL(inp.files);
  };
  function renderAvatar(){
    var card=document.getElementById('naomi-welcome-card');if(!card)return;
    var box=document.getElementById('v216-avatar-wrap');
    if(!box){box=document.createElement('div');box.id='v216-avatar-wrap';box.style='display:flex;align-items:center;gap:10px;margin-bottom:6px;';card.insertBefore(box,card.firstChild);}
    var src=localStorage.getItem(AKEY)||'';
    box.innerHTML=(src?'<img src="'+src+'" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #facc15;">':'<div style="width:52px;height:52px;border-radius:50%;background:#1e3a8a;color:#facc15;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;border:2px solid #facc15;">N</div>')+
      '<div style="flex:1;"><div style="font-weight:800;font-size:13px;">Naomi — Master Designer</div><label style="display:inline-block;margin-top:3px;padding:3px 8px;background:#1e3a8a;color:#fff;border-radius:6px;font-size:10px;font-weight:bold;cursor:pointer;">📷 Set Photo<input type="file" accept="image/*" onchange="angazaPickNaomiPhoto(this)" style="display:none;"></label></div>';
  }

  window.angazaNoteChip=function(txt){var b=document.getElementById('nt216-body');if(b){b.value=(b.value?b.value+' ':'')+txt+' ';b.focus();}};
  window.angazaAddNote=function(){
    var ttl=((document.getElementById('nt216-ttl')||{}).value||'').trim();
    var tag=(document.getElementById('nt216-tag')||{}).value||'Fitting Note';
    var due=(document.getElementById('nt216-due')||{}).value||'';
    var cli=(document.getElementById('nt216-cli')||{}).value||'';
    var body=((document.getElementById('nt216-body')||{}).value||'').trim();
    if(!ttl&&!body)return;
    var now=new Date(),stamp=now.toLocaleDateString()+' '+now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    var list=getNotes();list.unshift({id:Date.now(),dt:stamp,due:due,cli:cli,pin:false,ttl:ttl||'Atelier Note',tag:tag,body:body});
    saveNotes(list);
    ['nt216-ttl','nt216-body','nt216-due'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='';});
    renderNotes();
  };
  window.angazaPinNote=function(id){var l=getNotes().map(function(x){if(x.id===id)x.pin=!x.pin;return x;});saveNotes(l);renderNotes();};
  window.angazaEditNote=function(id){var l=getNotes(),n=l.find(function(x){return x.id===id;});if(!n)return;var u=prompt('Edit Note:',n.body);if(u===null)return;n.body=u;n.dt=new Date().toLocaleDateString()+' (Edited)';saveNotes(l);renderNotes();};
  window.angazaDelNote=function(id){saveNotes(getNotes().filter(function(x){return x.id!==id;}));renderNotes();};
  window.angazaExportNotes=function(){var txt=getNotes().map(function(n){return '['+n.dt+(n.due?' | Due: '+n.due:'')+'] '+n.ttl+(n.cli?' ('+n.cli+')':'')+' ['+n.tag+']\n'+n.body+'\n---';}).join('\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt||'No notes'],{type:'text/plain'}));a.download='Angaza_Notebook_'+new Date().toISOString().slice(0,10)+'.txt';a.click();};
  function renderNotes(){
    var host=document.getElementById('v216-notes-list');if(!host)return;
    var q=((document.getElementById('nt216-srch')||{}).value||'').toLowerCase();
    var list=getNotes().filter(function(n){return !q||(n.ttl+' '+n.tag+' '+(n.cli||'')+' '+n.body).toLowerCase().indexOf(q)!==-1;});
    list.sort(function(a,b){return (b.pin?1:0)-(a.pin?1:0);});
    host.innerHTML=list.map(function(n){
      var wa='*ANGAZA NOTE - '+n.ttl+'* ('+n.dt+')\n'+(n.cli?'Client: '+n.cli+'\n':'')+(n.due?'Target Date: '+n.due+'\n':'')+n.body;
      return '<div style="background:'+(n.pin?'#fffbeb':'#fff')+';border:1px solid '+(n.pin?'#f59e0b':'#cbd5e1')+';border-radius:8px;padding:7px;margin-bottom:5px;font-size:11px;">'+
        '<div style="display:flex;justify-content:space-between;gap:4px;"><b>'+(n.pin?'📌 ':'')+n.ttl+(n.cli?' • 👤 '+n.cli:'')+'</b><span style="background:#dbeafe;color:#1e40af;padding:1px 6px;border-radius:6px;font-size:9px;font-weight:bold;">'+n.tag+'</span></div>'+
        '<div style="font-size:9.5px;color:#64748b;margin:2px 0;">🕒 '+n.dt+(n.due?' • 📅 Target: <b>'+n.due+'</b>':'')+'</div>'+
        '<div style="margin:4px 0;color:#1e293b;white-space:pre-wrap;">'+n.body+'</div>'+
        '<div style="display:flex;gap:4px;"><button type="button" onclick="angazaPinNote('+n.id+')" style="padding:3px 6px;background:#f59e0b;color:#fff;border:none;border-radius:5px;font-size:10px;">📌</button><button type="button" onclick="angazaEditNote('+n.id+')" style="padding:3px 7px;background:#334155;color:#fff;border:none;border-radius:5px;font-size:10px;">✏️ Edit</button><button type="button" onclick="window.open(\'https://wa.me\'+encodeURIComponent('+JSON.stringify(wa)+'),\'_blank\')" style="padding:3px 7px;background:#16a34a;color:#fff;border:none;border-radius:5px;font-size:10px;">📲 WA</button><button type="button" onclick="angazaDelNote('+n.id+')" style="padding:3px 7px;background:#ef4444;color:#fff;border:none;border-radius:5px;font-size:10px;">🗑️</button></div></div>';
    }).join('')||'<div style="font-size:11px;color:#64748b;padding:4px;">No saved notes yet — write your first dated note above!</div>';
  }
  window.renderNotes=renderNotes;
  setInterval(function(){
    renderAvatar();
    var home=document.getElementById('tab-orders');
    if(home&&!document.getElementById('v218-home-nb')){
      var cls=(window.AngazaBus?window.AngazaBus.snapshot().clients:(window.ANGAZA_BOOK_CLIENTS||[]));
      var cOpts='<option value="">👤 Link Client (Optional)</option>'+cls.map(function(c){return '<option value="'+String(c.name).replace(/"/g,'')+'">'+c.name+'</option>';}).join('');
      var d=document.createElement('details');d.id='v218-home-nb';
      d.style='border:1px solid #cbd5e1;border-radius:10px;margin:6px 0;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.05);overflow:hidden;';
      d.innerHTML='<summary style="padding:9px 11px;font-weight:700;font-size:12px;background:#f8fafc;color:#0f172a;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;"><span>📓 Atelier Notebook &amp; Dated Notes</span><span>▼</span></summary>'+
        '<div style="padding:8px;font-size:12px;">'+
        '<div style="display:flex;gap:4px;margin-bottom:4px;"><input id="nt216-ttl" placeholder="Note Title (e.g. Bridal Neckline)" style="flex:2;padding:5px;font-size:11px;border:1px solid #cbd5e1;border-radius:6px;"><select id="nt216-tag" style="flex:1;padding:5px;font-size:11px;border:1px solid #cbd5e1;border-radius:6px;"><option>Fitting Note</option><option>Design Idea</option><option>Supplier / Market</option><option>Urgent</option></select></div>'+
        '<div style="display:flex;gap:4px;margin-bottom:4px;"><select id="nt216-cli" style="flex:1;padding:5px;font-size:11px;border:1px solid #cbd5e1;border-radius:6px;">'+cOpts+'</select><input id="nt216-due" type="date" style="flex:1;padding:4px;font-size:11px;border:1px solid #cbd5e1;border-radius:6px;"></div>'+
        '<div style="display:flex;gap:3px;flex-wrap:wrap;margin-bottom:4px;">'+['✂️ Cut','🪡 Zip','👗 Lining','⚠️ Alteration','✅ Ready'].map(function(ch){return '<button type="button" onclick="angazaNoteChip(\''+ch+'\')" style="padding:2px 6px;background:#e2e8f0;border:none;border-radius:5px;font-size:10px;">+'+ch+'</button>';}).join('')+'</div>'+
        '<textarea id="nt216-body" rows="2" placeholder="Write fitting notes, measurements, or ideas..." style="width:100%;box-sizing:border-box;padding:5px;font-size:11px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:4px;"></textarea>'+
        '<div style="display:flex;gap:5px;margin-bottom:6px;"><button type="button" onclick="angazaAddNote()" style="flex:2;padding:7px;background:#1e3a8a;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">💾 Save Dated Note</button><button type="button" onclick="angazaExportNotes()" style="flex:1;padding:7px;background:#0f766e;color:#fff;border:none;border-radius:7px;font-weight:bold;font-size:11px;">📄 Export</button></div>'+
        '<input id="nt216-srch" oninput="renderNotes()" placeholder="🔍 Search saved notes..." style="width:100%;box-sizing:border-box;padding:5px;font-size:11px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:6px;">'+
        '<div id="v216-notes-list"></div></div>';
      home.appendChild(d);renderNotes();
    }
  },900);
})();

setInterval(function(){
  var ov=document.getElementById('shop-overview-card');
  if(ov){Array.from(ov.querySelectorAll('button')).forEach(function(b){if(/Scan List|Shop List|Add Item/i.test(b.textContent||''))b.style.setProperty('display','none','important');});}
  var home=document.getElementById('tab-orders');
  if(home&&!document.getElementById('v218-calc-wrap')){
    var calcCard=Array.from(home.children).find(function(el){return /Tailor Measurement & Material Calculator/i.test(el.textContent||'')&&el.id!=='v218-home-nb';});
    if(calcCard){
      var d=document.createElement('details');d.id='v218-calc-wrap';
      d.style='border:1px solid #cbd5e1;border-radius:10px;margin:6px 0;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.05);overflow:hidden;';
      d.innerHTML='<summary style="padding:9px 11px;font-weight:700;font-size:12px;background:#f8fafc;color:#0f172a;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;"><span>📏 Quick Measurement &amp; Material Calculator</span><span>▼</span></summary><div class="v218-cb" style="padding:6px;"></div>';
      calcCard.parentNode.insertBefore(d,calcCard);d.querySelector('.v218-cb').appendChild(calcCard);
      var nbEl=document.getElementById('v218-home-nb');if(nbEl)d.parentNode.insertBefore(nbEl,d.nextSibling);
    }
  }
},800);
