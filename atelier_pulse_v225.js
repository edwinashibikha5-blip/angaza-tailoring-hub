(function() {
  const LOC_KEY = 'angaza_atelier_location_v221';
  const DEF_LOC = 'Simatwet / Amagoro • Kitale–Eldoret Rd';
  const getLoc = () => { try { return localStorage.getItem(LOC_KEY) || DEF_LOC; } catch (e) { return DEF_LOC; } };
  const setLoc = (v) => { const c = (v || '').trim() || DEF_LOC; try { localStorage.setItem(LOC_KEY, c); } catch (e) {} return c; };

  function cleanHome() {
    document.querySelectorAll('div, section, article').forEach(el => {
      if (el.id && el.id.startsWith('angaza-')) return;
      const t = (el.textContent || '').trim();
      const shop = (t.startsWith('Shop Overview & Stock') || (t.includes('Shop Overview & Stock') && t.includes('Scan List'))) && el.offsetHeight > 50 && el.offsetHeight < 360;
      const trend = t.includes('Activity Trend') && t.includes('Designs') && t.includes('Stock') && el.offsetHeight > 80 && el.offsetHeight < 420;
      if (shop || trend) el.style.setProperty('display', 'none', 'important');
    });
  }

  function styleExecutiveDashboard() {
    const card = document.getElementById('naomi-welcome-card') || Array.from(document.querySelectorAll('div, section')).find(el => (el.textContent || '').includes('Karibu, Naomi') && el.offsetHeight > 70 && el.offsetHeight < 320);
    if (card && !document.getElementById('angaza-v225-naomi')) {
      card.style.cssText += ';padding:12px 14px !important;border-radius:16px !important;margin-bottom:9px !important;';
      const row = document.createElement('div');
      row.id = 'angaza-v225-naomi';
      row.style.cssText = 'display:flex;align-items:center;gap:11px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.18);';
      row.innerHTML = `<img src="naomi.jpg" alt="Naomi" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid #facc15;flex-shrink:0;" onerror="this.style.display='none'"/><div style="flex:1;min-width:0;"><div style="font-size:15px;font-weight:800;color:#fff;letter-spacing:-0.2px;">Naomi — Master Designer</div><div style="display:flex;align-items:center;gap:5px;margin-top:2px;"><span id="angaza-loc-txt" style="font-size:12px;color:#fde68a;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${getLoc()}</span><button id="angaza-loc-btn" type="button" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.35);color:#fff;border-radius:6px;padding:1px 6px;font-size:10.5px;font-weight:700;flex-shrink:0;">✏️ Edit</button></div><div id="angaza-loc-box" style="display:none;margin-top:5px;"><div style="display:flex;gap:4px;"><input id="angaza-loc-in" type="text" value="${getLoc().replace(/"/g,'&quot;')}" style="flex:1;padding:4px 7px;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;color:#0f172a;background:#fff;"/><button id="angaza-loc-ok" type="button" style="background:#facc15;color:#0f172a;border:none;border-radius:6px;padding:4px 8px;font-weight:700;font-size:11.5px;">Save</button></div></div></div>`;
      card.insertBefore(row, card.firstChild);
      document.getElementById('angaza-loc-btn').onclick = () => { const b = document.getElementById('angaza-loc-box'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; };
      document.getElementById('angaza-loc-ok').onclick = () => { document.getElementById('angaza-loc-txt').textContent = setLoc(document.getElementById('angaza-loc-in').value); document.getElementById('angaza-loc-box').style.display = 'none'; };
    }

    let calc = Array.from(document.querySelectorAll('div, section')).find(el => (el.textContent || '').includes('Measurement &') && (el.textContent || '').includes('Material Calculator') && el.offsetHeight > 120 && el.offsetHeight < 520);
    if (!calc || document.getElementById('angaza-v225-grid')) return;

    // Collapse original calculator body cleanly
    const calcBody = document.createElement('div');
    calcBody.id = 'angaza-v225-calc-body';
    calcBody.style.cssText = 'display:none;margin-top:9px;padding-top:9px;border-top:1px solid #e2e8f0;';
    while (calc.firstChild) calcBody.appendChild(calc.firstChild);
    calc.style.cssText = 'background:#fff;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;margin:0 0 9px 0;box-shadow:0 1px 4px rgba(15,23,42,0.05);';

    const calcHdr = document.createElement('button');
    calcHdr.type = 'button';
    calcHdr.style.cssText = 'width:100%;display:flex;justify-content:space-between;align-items:center;background:transparent;border:none;padding:2px 0;font-size:13px;font-weight:800;color:#1e3a8a;text-align:left;';
    calcHdr.innerHTML = '<span>📏 Quick Measurement &amp; Material Calculator</span><span id="angaza-v225-carr" style="font-size:11px;">▼</span>';
    calcHdr.onclick = () => { const o = calcBody.style.display !== 'none'; calcBody.style.display = o ? 'none' : 'block'; document.getElementById('angaza-v225-carr').textContent = o ? '▼' : '▲'; };
    calc.appendChild(calcHdr); calc.appendChild(calcBody);

    // Executive 2-button navigation bar above Calculator
    const grid = document.createElement('div');
    grid.id = 'angaza-v225-grid';
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:9px 0;';
    grid.innerHTML = `<button type="button" id="angaza-open-stock" style="background:#1e3a8a;color:#fff;border:none;border-radius:12px;padding:9px 10px;font-size:12.5px;font-weight:700;box-shadow:0 2px 5px rgba(30,58,138,0.16);">🏪 Shop Stock &amp; CMT</button><button type="button" id="angaza-open-cat" style="background:#fff;color:#1e3a8a;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 10px;font-size:12.5px;font-weight:700;">👗 Designs &amp; Stock (29)</button>`;
    calc.parentNode.insertBefore(grid, calc);
    document.getElementById('angaza-open-stock').onclick = () => { const b = Array.from(document.querySelectorAll('button')).find(x => (x.textContent || '').includes('Unified Shop Stock') && x.id !== 'angaza-open-stock'); if (b) b.click(); };
    document.getElementById('angaza-open-cat').onclick = () => { const b = Array.from(document.querySelectorAll('button')).find(x => (x.textContent || '').includes('Catalog')); if (b) b.click(); };

    // Ensure Atelier Notebook drawer sits neatly right below Calculator with matching 13px header
    const nb = document.getElementById('angaza-v220-notebook-card');
    if (nb) {
      nb.style.cssText = 'background:#fff;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;margin:0 0 9px 0;box-shadow:0 1px 4px rgba(15,23,42,0.05);';
      const nbBtn = document.getElementById('angaza-v220-nb-toggle');
      if (nbBtn) nbBtn.style.fontSize = '13px';
      calc.parentNode.insertBefore(nb, calc.nextSibling);
    }

    // Executive AI Atelier Pulse Card at bottom of stack
    const anchor = nb || calc;
    if (!document.getElementById('angaza-v225-pulse')) {
      const p = document.createElement('div');
      p.id = 'angaza-v225-pulse';
      p.style.cssText = 'background:#fff;border:1.5px solid #cbd5e1;border-radius:14px;padding:11px 12px;margin:0 0 86px 0;box-shadow:0 1px 5px rgba(15,23,42,0.05);';
      p.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><span style="font-size:13.5px;font-weight:800;color:#1e3a8a;">✨ AI Atelier Pulse &amp; Fitting Queue</span><span style="font-size:10.5px;font-weight:700;background:#ede9fe;color:#5b21b6;padding:2px 7px;border-radius:999px;">Offline AI</span></div><div style="font-size:12px;line-height:1.4;color:#334155;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:7px 9px;margin-bottom:8px;">✅ <b>19 Clients</b> • <b>2 Active Jobs</b> • <b>29 Stock Items</b> synced offline. Zero-KES Home summary active.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" data-tab="AI" style="background:#1e3a8a;color:#fff;border:none;border-radius:10px;padding:8px;font-size:12.5px;font-weight:700;">✨ Open AI Studio</button><button type="button" data-tab="Clients" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;padding:8px;font-size:12.5px;font-weight:700;">👥 Client Book (19)</button></div>`;
      anchor.parentNode.insertBefore(p, anchor.nextSibling);
      p.querySelectorAll('button[data-tab]').forEach(b => b.onclick = () => { document.querySelectorAll('button').forEach(n => { if ((n.textContent || '').includes(b.dataset.tab) && n !== b) n.click(); }); });
    }
  }


    // Move italic daily quote from top welcome card down below AI Atelier Pulse
    const quoteEl = Array.from(card.querySelectorAll('p, div, span')).find(el => {
      const t = (el.textContent || '').trim();
      return el.children.length === 0 && (t.startsWith('“') || t.startsWith('"') || t.includes('woven into') || t.includes('quality.') || t.includes('confidence'));
    });
    const pulseCard = document.getElementById('angaza-v225-pulse');
    if (quoteEl && pulseCard && !document.getElementById('angaza-v225-footer-quote')) {
      const qText = quoteEl.textContent.trim();
      quoteEl.style.display = 'none';
      pulseCard.style.marginBottom = '9px';
      const qBox = document.createElement('div');
      qBox.id = 'angaza-v225-footer-quote';
      qBox.style.cssText = 'background:linear-gradient(135deg,#312e81 0%,#4c1d95 100%);color:#f8fafc;border-radius:14px;padding:10px 13px;margin:0 0 86px 0;font-size:12px;font-style:italic;line-height:1.4;box-shadow:0 2px 6px rgba(49,46,129,0.16);border:1px solid rgba(255,255,255,0.14);';
      qBox.innerHTML = '<span style="font-style:normal;font-weight:800;color:#fde68a;font-size:11px;display:block;margin-bottom:2px;">✨ Daily Atelier Inspiration</span>' + qText;
      pulseCard.parentNode.insertBefore(qBox, pulseCard.nextSibling);
    }

  const run = () => { cleanHome(); styleExecutiveDashboard(); };
  setTimeout(run, 180); setTimeout(run, 750);
  if (document.body) new MutationObserver(cleanHome).observe(document.body, { childList: true, subtree: true });
})();
