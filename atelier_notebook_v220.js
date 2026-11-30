/* Angaza Tailoring Hub v221 - Clean Home + Collapsible Calc + Atelier Notebook */
(function() {
  const NOTE_KEY = 'angaza_atelier_notes_v221';

  function loadNotes() {
    try {
      const raw = localStorage.getItem(NOTE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      {
        id: 'seed-1',
        date: '2026-11-30',
        tag: 'Atelier Log',
        title: 'Simatwet / Amagoro • Kitale–Eldoret Rd Fitting Queue',
        body: 'Check lining yardage before cutting kitenge orders. Confirm weekend fitting slots.'
      }
    ];
  }

  function saveNotes(notes) {
    try { localStorage.setItem(NOTE_KEY, JSON.stringify(notes)); } catch (e) {}
  }

  function cleanHomeCards() {
    // Hide duplicate top summary/trend card & Shop Overview card on Home
    document.querySelectorAll('div, section').forEach(el => {
      if (el.children.length > 8) return;
      const txt = (el.textContent || '').trim();
      const isTopTrendCard = txt.includes('Activity Trend') && txt.includes('Designs') && txt.includes('Stock');
      const isShopOverviewCard = txt.startsWith('Shop Overview & Stock') || (txt.includes('Shop Overview & Stock') && txt.includes('Scan List'));
      if ((isTopTrendCard || isShopOverviewCard) && el.offsetHeight > 60 && el.offsetHeight < 420) {
        el.style.display = 'none';
      }
    });
  }

  function setupCollapsibleCalcAndNotebook() {
    // Locate the Tailor Measurement & Material Calculator card
    let calcCard = null;
    document.querySelectorAll('div, section').forEach(el => {
      const txt = (el.textContent || '');
      if (txt.includes('Tailor') && txt.includes('Measurement &') && txt.includes('Material Calculator') && el.offsetHeight > 140 && el.offsetHeight < 500) {
        if (!calcCard || el.innerHTML.length < calcCard.innerHTML.length) {
          calcCard = el;
        }
      }
    });

    if (!calcCard || document.getElementById('angaza-v221-calc-toggle')) return;

    // Wrap existing calculator children inside a collapsible body
    const calcBody = document.createElement('div');
    calcBody.id = 'angaza-v221-calc-body';
    calcBody.style.display = 'none';
    calcBody.style.marginTop = '10px';
    while (calcCard.firstChild) {
      calcBody.appendChild(calcCard.firstChild);
    }

    const calcHeader = document.createElement('button');
    calcHeader.id = 'angaza-v221-calc-toggle';
    calcHeader.type = 'button';
    calcHeader.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;background:transparent;border:none;padding:4px 2px;font-size:15px;font-weight:700;color:#1e3a8a;cursor:pointer;text-align:left;';
    calcHeader.innerHTML = '<span>📏 Quick Measurement &amp; Material Calculator</span><span id="angaza-v221-calc-arrow">▼</span>';
    calcHeader.onclick = function() {
      const open = calcBody.style.display !== 'none';
      calcBody.style.display = open ? 'none' : 'block';
      document.getElementById('angaza-v221-calc-arrow').textContent = open ? '▼' : '▲';
    };

    calcCard.appendChild(calcHeader);
    calcCard.appendChild(calcBody);

    // Build Atelier Notebook & Dated Notes drawer right below Calculator
    const nbCard = document.createElement('div');
    nbCard.id = 'angaza-v221-notebook-card';
    nbCard.style.cssText = 'background:#ffffff;border:1.5px solid #cbd5e1;border-radius:16px;padding:12px 14px;margin:12px 0 84px 0;box-shadow:0 2px 6px rgba(15,23,42,0.06);';

    nbCard.innerHTML = `
      <button id="angaza-v221-nb-toggle" type="button" style="width:100%;display:flex;align-items:center;justify-content:space-between;background:transparent;border:none;padding:4px 2px;font-size:15px;font-weight:700;color:#1e3a8a;cursor:pointer;text-align:left;">
        <span>📓 Atelier Notebook &amp; Dated Notes</span>
        <span id="angaza-v221-nb-arrow">▼</span>
      </button>
      <div id="angaza-v221-nb-body" style="display:none;margin-top:12px;">
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="nb-date" type="date" style="flex:1;padding:8px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;" />
          <select id="nb-tag" style="flex:1;padding:8px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;background:#f8fafc;">
            <option value="Atelier Log">Atelier Log</option>
            <option value="Client Fitting">Client Fitting</option>
            <option value="Fabric & Stock">Fabric &amp; Stock</option>
            <option value="Design Idea">Design Idea</option>
          </select>
        </div>
        <input id="nb-title" type="text" placeholder="Note title (e.g. Mama Chebet kitenge pleats)" style="width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;margin-bottom:8px;" />
        <textarea id="nb-text" rows="3" placeholder="Write measurements, cutting reminders, or order notes..." style="width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;margin-bottom:8px;resize:vertical;"></textarea>
        <button id="nb-save-btn" type="button" style="width:100%;background:#1e3a8a;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:700;font-size:13px;cursor:pointer;">+ Save Dated Note</button>
        <div id="nb-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px;"></div>
      </div>
    `;

    calcCard.parentNode.insertBefore(nbCard, calcCard.nextSibling);

    const dateInput = document.getElementById('nb-date');
    dateInput.value = new Date().toISOString().slice(0, 10);

    document.getElementById('angaza-v221-nb-toggle').onclick = function() {
      const body = document.getElementById('angaza-v221-nb-body');
      const open = body.style.display !== 'none';
      body.style.display = open ? 'none' : 'block';
      document.getElementById('angaza-v221-nb-arrow').textContent = open ? '▼' : '▲';
    };

    function renderNotes() {
      const list = document.getElementById('nb-list');
      if (!list) return;
      const notes = loadNotes();
      if (!notes.length) {
        list.innerHTML = '<div style="font-size:12px;color:#64748b;text-align:center;padding:8px;">No dated notes yet.</div>';
        return;
      }
      list.innerHTML = notes.map(n => `
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:9px 10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-size:11px;font-weight:700;color:#1e3a8a;background:#dbeafe;padding:2px 7px;border-radius:999px;">${n.date} • ${n.tag}</span>
            <button data-del="${n.id}" style="background:none;border:none;color:#dc2626;font-size:12px;font-weight:700;cursor:pointer;">✕</button>
          </div>
          <div style="font-size:13px;font-weight:700;color:#0f172a;">${n.title}</div>
          <div style="font-size:12px;color:#334155;margin-top:2px;white-space:pre-wrap;">${n.body}</div>
        </div>
      `).join('');

      list.querySelectorAll('button[data-del]').forEach(btn => {
        btn.onclick = function() {
          const id = this.getAttribute('data-del');
          saveNotes(loadNotes().filter(item => item.id !== id));
          renderNotes();
        };
      });
    }

    document.getElementById('nb-save-btn').onclick = function() {
      const title = (document.getElementById('nb-title').value || '').trim();
      const body = (document.getElementById('nb-text').value || '').trim();
      const date = document.getElementById('nb-date').value || new Date().toISOString().slice(0, 10);
      const tag = document.getElementById('nb-tag').value || 'Atelier Log';
      if (!title && !body) return;
      const notes = loadNotes();
      notes.unshift({ id: 'n-' + Date.now(), date, tag, title: title || 'Quick Note', body });
      saveNotes(notes);
      document.getElementById('nb-title').value = '';
      document.getElementById('nb-text').value = '';
      renderNotes();
    };

    renderNotes();
  }

  function applyV220() {
    cleanHomeCards();
    setupCollapsibleCalcAndNotebook();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(applyV220, 180));
  } else {
    setTimeout(applyV220, 180);
  }
  setTimeout(applyV220, 700);
})();
