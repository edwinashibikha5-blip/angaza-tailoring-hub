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

  function restoreNaomi() {
    const card = document.getElementById('naomi-welcome-card') || Array.from(document.querySelectorAll('div, section')).find(el => (el.textContent || '').includes('Karibu, Naomi') && el.offsetHeight > 70 && el.offsetHeight < 320);
    if (!card || document.getElementById('angaza-v226-naomi-top')) return;
    const row = document.createElement('div');
    row.id = 'angaza-v226-naomi-top';
    row.style.cssText = 'display:flex;align-items:center;gap:11px;margin-bottom:9px;padding-bottom:9px;border-bottom:1px solid rgba(255,255,255,0.2);';
    row.innerHTML = `<img src="naomi.jpg" alt="Naomi" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #facc15;flex-shrink:0;" onerror="this.style.display='none'"/><div style="flex:1;min-width:0;"><div style="font-size:15px;font-weight:800;color:#fff;">Naomi — Master Designer</div><div style="display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin-top:2px;"><span id="angaza-loc-txt" style="font-size:12px;color:#fde68a;font-weight:600;">${getLoc()}</span><button id="angaza-loc-btn" type="button" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.35);color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;">✏️ Edit</button></div><div id="angaza-loc-box" style="display:none;margin-top:5px;"><div style="display:flex;gap:4px;"><input id="angaza-loc-in" type="text" value="${getLoc().replace(/"/g,'&quot;')}" style="flex:1;padding:4px 7px;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;color:#0f172a;background:#fff;"/><button id="angaza-loc-ok" type="button" style="background:#facc15;color:#0f172a;border:none;border-radius:6px;padding:4px 8px;font-weight:700;font-size:12px;">Save</button></div></div></div>`;
    card.insertBefore(row, card.firstChild);
    document.getElementById('angaza-loc-btn').onclick = () => { const b = document.getElementById('angaza-loc-box'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; };
    document.getElementById('angaza-loc-ok').onclick = () => { document.getElementById('angaza-loc-txt').textContent = setLoc(document.getElementById('angaza-loc-in').value); document.getElementById('angaza-loc-box').style.display = 'none'; };
  }

  function enhanceHomeStack() {
    let calc = Array.from(document.querySelectorAll('div, section')).find(el => (el.textContent || '').includes('Measurement &') && (el.textContent || '').includes('Material Calculator') && el.offsetHeight > 130 && el.offsetHeight < 520);
    if (!calc || document.getElementById('angaza-v226-calc-btn')) return;

    // 1. Add scanner-free Quick Atelier Shortcuts right above Calculator
    const bar = document.createElement('div');
    bar.id = 'angaza-v226-shortcuts';
    bar.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0;';
    bar.innerHTML = `<button type="button" id="angaza-open-stock" style="background:#1e3a8a;color:#fff;border:none;border-radius:12px;padding:10px 8px;font-size:12px;font-weight:700;box-shadow:0 2px 5px rgba(30,58,138,0.18);">🏪 Shop Stock &amp; CMT</button><button type="button" id="angaza-open-cat" style="background:#f8fafc;color:#1e3a8a;border:1.5px solid #cbd5e1;border-radius:12px;padding:10px 8px;font-size:12px;font-weight:700;">👗 Designs &amp; Stock (29)</button>`;
    calc.parentNode.insertBefore(bar, calc);
    document.getElementById('angaza-open-stock').onclick = () => { const b = Array.from(document.querySelectorAll('button')).find(x => (x.textContent || '').includes('Unified Shop Stock') && x.id !== 'angaza-open-stock'); if (b) b.click(); };
    document.getElementById('angaza-open-cat').onclick = () => { const b = Array.from(document.querySelectorAll('button')).find(x => (x.textContent || '').includes('Catalog')); if (b) b.click(); };

    // 2. Collapse Calculator into a clean toggle bar
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:none;margin-top:10px;';
    while (calc.firstChild) wrap.appendChild(calc.firstChild);
    const hdr = document.createElement('button');
    hdr.id = 'angaza-v226-calc-btn';
    hdr.type = 'button';
    hdr.style.cssText = 'width:100%;display:flex;justify-content:space-between;align-items:center;background:transparent;border:none;padding:3px 2px;font-size:14px;font-weight:800;color:#1e3a8a;text-align:left;';
    hdr.innerHTML = '<span>📏 Quick Measurement &amp; Material Calculator</span><span id="angaza-v226-arr">▼</span>';
    hdr.onclick = () => { const o = wrap.style.display !== 'none'; wrap.style.display = o ? 'none' : 'block'; document.getElementById('angaza-v226-arr').textContent = o ? '▼' : '▲'; };
    calc.appendChild(hdr); calc.appendChild(wrap);

    // 3. Add AI Atelier Pulse & Fitting Queue below Atelier Notebook
    const nb = document.getElementById('angaza-v220-notebook-card') || calc;
    nb.style.marginBottom = '10px';
    if (!document.getElementById('angaza-v226-ai-pulse')) {
      const p = document.createElement('div');
      p.id = 'angaza-v226-ai-pulse';
      p.style.cssText = 'background:#fff;border:1.5px solid #cbd5e1;border-radius:16px;padding:12px 14px;margin:10px 0 90px 0;box-shadow:0 2px 6px rgba(15,23,42,0.06);';
      p.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><span style="font-size:14px;font-weight:800;color:#1e3a8a;">✨ AI Atelier Pulse &amp; Fitting Queue</span><span style="font-size:11px;font-weight:700;background:#ede9fe;color:#5b21b6;padding:2px 8px;border-radius:999px;">Offline AI</span></div><div style="font-size:12px;color:#334155;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin-bottom:8px;">✅ <b>19 Clients</b> • <b>2 Active Jobs</b> • <b>29 Stock Items</b> synced offline. Zero-KES Home summary active.</div><div style="display:flex;gap:6px;"><button type="button" data-tab="AI" style="flex:1;background:#1e3a8a;color:#fff;border:none;border-radius:9px;padding:8px;font-size:12px;font-weight:700;">✨ Open AI Studio</button><button type="button" data-tab="Clients" style="flex:1;background:#e2e8f0;color:#0f172a;border:none;border-radius:9px;padding:8px;font-size:12px;font-weight:700;">👥 Client Book (19)</button></div>`;
      nb.parentNode.insertBefore(p, nb.nextSibling);
      p.querySelectorAll('button[data-tab]').forEach(b => b.onclick = () => { document.querySelectorAll('button').forEach(n => { if ((n.textContent || '').includes(b.dataset.tab) && n !== b) n.click(); }); });
    }
  }

  const run = () => { cleanHome(); restoreNaomi(); enhanceHomeStack(); };
  setTimeout(run, 200); setTimeout(run, 800);
  if (document.body) new MutationObserver(cleanHome).observe(document.body, { childList: true, subtree: true });
})();
