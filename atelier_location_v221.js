/* Angaza Tailoring Hub v229 - Editable Atelier Location */
(function() {
  const LOC_KEY = 'angaza_atelier_location_v229';
  const DEFAULT_LOC = 'Simatwet / Amagoro • Kitale–Eldoret Rd';

  function getLoc() {
    try { return localStorage.getItem(LOC_KEY) || DEFAULT_LOC; } catch (e) { return DEFAULT_LOC; }
  }
  function setLoc(val) {
    const clean = (val || '').trim() || DEFAULT_LOC;
    try { localStorage.setItem(LOC_KEY, clean); } catch (e) {}
    return clean;
  }

  function applyLocationUI() {
    const currentLoc = getLoc();

    // Update subtitle text inside welcome card
    document.querySelectorAll('#naomi-welcome-card div, #naomi-welcome-card p, #naomi-welcome-card span').forEach(el => {
      if (el.children.length === 0 && el.textContent) {
        const t = el.textContent;
        if (t.includes('Sirende') || t.includes('Endebess') || t.includes('Angaza Tailoring Hub •')) {
          el.id = 'angaza-atelier-loc-text';
          el.textContent = 'Angaza Tailoring Hub • ' + currentLoc;
        }
      }
    });

    const locText = document.getElementById('angaza-atelier-loc-text');
    if (locText && !document.getElementById('angaza-edit-loc-btn')) {
      const editBtn = document.createElement('button');
      editBtn.id = 'angaza-edit-loc-btn';
      editBtn.type = 'button';
      editBtn.title = 'Change atelier location';
      editBtn.textContent = '✏️';
      editBtn.style.cssText = 'margin-left:6px;background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.35);color:#fff;border-radius:8px;padding:1px 6px;font-size:11px;cursor:pointer;vertical-align:middle;';
      locText.parentNode.insertBefore(editBtn, locText.nextSibling);

      const editorBox = document.createElement('div');
      editorBox.id = 'angaza-loc-editor';
      editorBox.style.cssText = 'display:none;margin-top:8px;background:rgba(15,23,42,0.55);border:1px solid rgba(255,255,255,0.25);border-radius:10px;padding:8px;';
      editorBox.innerHTML = `
        <div style="font-size:11px;color:#e2e8f0;margin-bottom:5px;font-weight:600;">Update Atelier Rental Location:</div>
        <div style="display:flex;gap:6px;">
          <input id="angaza-loc-input" type="text" value="${currentLoc.replace(/"/g, '&quot;')}" placeholder="e.g. Simatwet / Amagoro • Kitale–Eldoret Rd" style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px;color:#0f172a;background:#fff;" />
          <button id="angaza-loc-save" type="button" style="background:#facc15;color:#0f172a;border:none;border-radius:8px;padding:6px 10px;font-weight:700;font-size:12px;cursor:pointer;">Save</button>
        </div>
      `;
      locText.parentNode.appendChild(editorBox);

      editBtn.onclick = function() {
        editorBox.style.display = editorBox.style.display === 'none' ? 'block' : 'none';
      };
      document.getElementById('angaza-loc-save').onclick = function() {
        const updated = setLoc(document.getElementById('angaza-loc-input').value);
        locText.textContent = 'Angaza Tailoring Hub • ' + updated;
        editorBox.style.display = 'none';
      };
    }

    // Also update old seed note in localStorage if untouched
    try {
      const raw = localStorage.getItem('angaza_atelier_notes_v229');
      if (raw && raw.includes('Simatwet / Amagoro • Kitale–Eldoret Rd')) {
        localStorage.setItem('angaza_atelier_notes_v229', raw.replaceAll("Simatwet / Amagoro • Kitale–Eldoret Rd", "Simatwet / Amagoro"));
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(applyLocationUI, 200));
  } else {
    setTimeout(applyLocationUI, 200);
  }
  setTimeout(applyLocationUI, 750);
})();
