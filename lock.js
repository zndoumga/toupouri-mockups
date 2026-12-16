/* Keeps the real family private. family.enc.js holds the family data scrambled
   with a password (AES-GCM, key from PBKDF2). Nothing readable is published.
   The page starts once the family is unlocked, or once the visitor chooses
   to see the sample family only. */
(() => {
  'use strict';
  const SAVED = 'toupouri-family-pass';
  const waiting = []; let ready = false;
  TP.whenReady = fn => { if (ready) fn(); else waiting.push(fn); };
  const finish = () => { ready = true; document.body.classList.remove('locked', 'unlocking'); waiting.splice(0).forEach(f => f()); };

  const box = window.TP_LOCKED;
  if (!box || !window.crypto || !crypto.subtle) { finish(); return; }

  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function open(pass) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(box.salt), iterations: box.iter, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.ct));
    new Function(new TextDecoder().decode(plain))();   // adds the family to TP
  }

  const form = document.getElementById('lock'), input = document.getElementById('lockPass'), err = document.getElementById('lockErr');
  document.body.classList.add('locked');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const pass = input.value.trim(); if (!pass) { input.focus(); return; }
    err.textContent = ''; document.body.classList.add('unlocking');
    try { await open(pass); try { localStorage.setItem(SAVED, pass); } catch (_) {} finish(); }
    catch (_) { document.body.classList.remove('unlocking'); err.textContent = 'That password doesn’t match. Check it and try again.'; input.select(); }
  });
  document.getElementById('lockSkip').addEventListener('click', finish);

  // this device already unlocked it once
  let saved = null; try { saved = localStorage.getItem(SAVED); } catch (_) {}
  if (saved) {
    document.body.classList.add('unlocking');
    open(saved).then(finish, () => { try { localStorage.removeItem(SAVED); } catch (_) {} document.body.classList.remove('unlocking'); });
  }
})();
