(function () {
var ov = null, cur = null,
CSS = '.jask-ov{position:fixed;inset:0;background:var(--navy-a25);display:none;align-items:center;justify-content:center;z-index:1000;padding:16px}.jask-ov.on{display:flex}'
+ '.jask-win{background:var(--panel);border:1px solid var(--border);border-top:3px solid var(--pink);border-radius:12px;width:100%;max-width:460px;padding:24px 26px 20px;text-align:center;font-family:var(--font-body)}'
+ '.jask-ic{width:46px;height:46px;border-radius:50%;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;border:2px solid var(--pink);color:var(--pink);font:700 var(--fs-title)/1 var(--font-head)}'
+ '.jask-t{color:var(--navy);font:600 var(--fs-figure)/1.5 var(--font-head);margin:0 0 6px;unicode-bidi:plaintext}'
+ '.jask-x{color:var(--navy);font-size:var(--fs-section);line-height:1.7;margin:0;unicode-bidi:plaintext}.jask-t+.jask-x{color:var(--muted)}'
+ '.jask-b{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px}'
+ '.jask-b button{min-width:130px;height:40px;padding:0 18px;border-radius:var(--box-r);border:1px solid var(--box-line);background:var(--box-bg);color:var(--navy);font:600 var(--fs-section) var(--font-body);cursor:pointer}'
+ '.jask-b button:hover,.jask-b button:focus{border-color:var(--navy);outline:none}'
+ '.jask-b button.y{background:var(--pink);border-color:var(--pink);color:#fff}.jask-b button.y:hover,.jask-b button.y:focus{background:var(--navy);border-color:var(--navy)}'
+ '@media print{.jask-ov{display:none !important}}';
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function close(yes) {
var o = cur;
if (!o) { return; }
cur = null; ov.className = 'jask-ov';
document.removeEventListener('keydown', key, true);
if (yes === 'a') { if (o.onAlt) { o.onAlt(); } } else if (yes && o.onYes) { o.onYes(); } else if (!yes && o.onNo) { o.onNo(); }
}
function key(e) { if (e.key === 'Escape' || e.keyCode === 27) { e.preventDefault(); e.stopPropagation(); close(false); } }
function make() {
var st = document.createElement('style');
st.textContent = CSS; document.head.appendChild(st);
ov = document.createElement('div'); ov.className = 'jask-ov'; document.body.appendChild(ov);
ov.addEventListener('click', function (e) {
var b = e.target.closest ? e.target.closest('button') : null;
if (b) { close(b.getAttribute('data-v') === 'a' ? 'a' : b.getAttribute('data-v') === 'y'); } else if (e.target === ov) { close(false); }
}, false);
}
window.jmAsk = function (o) {
var b;
if (!ov) { make(); }
if (cur) { close(false); }
cur = o || {};
ov.innerHTML = '<div class="jask-win" role="alertdialog" aria-modal="true"><div class="jask-ic">!</div>' + (cur.title ? '<div class="jask-t">' + esc(cur.title) + '</div>' : '') + '<p class="jask-x">' + esc(cur.text) + '</p><div class="jask-b">'
+ '<button type="button" class="y" data-v="y">' + esc(cur.yes || 'OK') + '</button>' + (cur.alt ? '<button type="button" data-v="a">' + esc(cur.alt) + '</button>' : '') + (cur.info ? '' : '<button type="button" data-v="n">' + esc(cur.no || 'Cancel') + '</button>') + '</div></div>';
ov.className = 'jask-ov on';
document.addEventListener('keydown', key, true);
b = ov.querySelector(cur.info ? 'button.y' : 'button[data-v="n"]'); if (b) { b.focus(); }
};
}());
