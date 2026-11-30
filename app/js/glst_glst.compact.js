window.addEventListener("DOMContentLoaded",function(){
(function () {
var G = window.jmGlStmt, host = document.getElementById('stHost'), ST = { acc: null, c1: '', c2: '' }, pA = null, p1 = null, p2 = null;
function $(id) { return document.getElementById(id); }
if (!host || !$('accInp')) { return; }
if (!G) { host.innerHTML = '<div class="panel">The statement component did not load (page 0 region GL_STMT_P0_JS_PASTE).</div>'; return; }
function T(s) { return window.jmT ? window.jmT(s) : s; }
function AR() { return window.JM_LANG === 'AR'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function nm(a) { return (AR() ? a[1] : a[2]) || a[1] || a[2] || ''; }
function iso(d) { var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function dmy(s) { return s.substring(8, 10) + '/' + s.substring(5, 7) + '/' + s.substring(0, 4); }
function has(el, c) { return (' ' + el.className + ' ').indexOf(' ' + c + ' ') >= 0; }
function cls(el, c, on) { var s = (' ' + el.className + ' ').replace(' ' + c + ' ', ' ').replace(/^\s+|\s+$/g, ''); el.className = on ? (s ? s + ' ' : '') + c : s; }
function picker(pre, title, list, onPick) {
var box = $(pre + 'Box'), inp = $(pre + 'Inp'), menu = $(pre + 'Menu'), clr = $(pre + 'Clr'), hover = -1, cur = null;
function label(o) { return o[0] === '0' ? T('---- (no cost center)') : o[0] + ' - ' + nm(o); }
function hl(t, q) {
var k = q ? String(t).toLowerCase().indexOf(q) : -1;
return k < 0 ? esc(t) : esc(t.substring(0, k)) + '<mark>' + esc(t.substring(k, k + q.length)) + '</mark>' + esc(t.substring(k + q.length));
}
function draw() {
var all = has(box, 'picked'), q = all ? '' : inp.value.replace(/^\s+|\s+$/g, '').toLowerCase(), h = '', i, o, n = 0, m = 0;
for (i = 0; i < list.length; i++) {
o = list[i];
if (q && (o[0] + ' ' + (o[1] || '') + ' ' + (o[2] || '')).toLowerCase().indexOf(q) < 0) { continue; }
m++;
if (n >= 400) { continue; }
h += '<div class="ss-option' + (o[0] === '0' ? ' none' : '') + (o === cur ? ' sel' : '') + '" data-i="' + i + '">' + (o[0] === '0' ? '<span class="ss-code">----</span><span class="ss-name">' + esc(T('No cost center')) + '</span>'
: '<span class="ss-code">' + hl(o[0], q) + '</span><span class="ss-name">' + hl(nm(o), q) + '</span>') + '</div>';
n++;
}
menu.innerHTML = '<div class="ss-head"><span>' + esc(T(title)) + '</span><b>' + m + '</b></div><div class="ss-list">' + (n ? h : '<div class="ss-empty">' + esc(T('No match')) + '</div>') + '</div>';
hover = -1; cls(menu, 'open', true);
o = menu.querySelector('.sel');
if (o) { o.scrollIntoView({ block: 'nearest' }); }
}
function pick(o) { cur = o; inp.value = label(o); cls(box, 'picked', true); cls(menu, 'open', false); onPick(o); }
function clear(silent) { cur = null; inp.value = ''; cls(box, 'picked', false); cls(menu, 'open', false); if (!silent) { onPick(null); } }
inp.addEventListener('focus', function () { if (has(box, 'picked')) { inp.select(); } draw(); }, false);
inp.addEventListener('input', function () { cls(box, 'picked', false); draw(); }, false);
inp.addEventListener('keydown', function (e) {
var o = menu.querySelectorAll('.ss-option'), i;
if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
e.preventDefault(); if (!o.length) { return; }
hover = e.key === 'ArrowDown' ? Math.min(hover + 1, o.length - 1) : Math.max(hover - 1, 0);
for (i = 0; i < o.length; i++) { cls(o[i], 'active', i === hover); }
o[hover].scrollIntoView({ block: 'nearest' });
} else if (e.key === 'Enter') {
e.preventDefault();
if (has(menu, 'open') && o.length && !has(box, 'picked')) { pick(list[+(hover >= 0 ? o[hover] : o[0]).getAttribute('data-i')]); }
else { cls(menu, 'open', false); run(); }
} else if (e.key === 'Escape') { cls(menu, 'open', false); }
}, false);
menu.addEventListener('mousedown', function (e) { var o = e.target.closest('.ss-option'); if (o) { e.preventDefault(); pick(list[+o.getAttribute('data-i')]); } }, false);
clr.addEventListener('click', function () { clear(false); inp.focus(); }, false);
document.addEventListener('click', function (e) { if (!box.contains(e.target)) { cls(menu, 'open', false); } }, false);
return { clear: clear };
}
function quickOn(k) { var b = $('quick').querySelectorAll('button'), i; for (i = 0; i < b.length; i++) { cls(b[i], 'on', b[i].getAttribute('data-q') === k); } }
function range(k) {
var d = new Date();
if (k === 'P') { $('fFrom').value = iso(new Date(d.getFullYear(), d.getMonth() - 1, 1)); $('fTo').value = iso(new Date(d.getFullYear(), d.getMonth(), 0)); }
else { $('fFrom').value = iso(new Date(d.getFullYear(), k === 'Y' ? 0 : d.getMonth(), 1)); $('fTo').value = iso(d); }
quickOn(k);
}
function dates() {
var a = $('fFrom').value, b = $('fTo').value, x;
if (!/^\d{4}-\d\d-\d\d$/.test(a) || !/^\d{4}-\d\d-\d\d$/.test(b)) { return null; }
if (a < '2023-01-01') { a = '2023-01-01'; $('fFrom').value = a; }
if (a > b) { x = a; a = b; b = x; $('fFrom').value = a; $('fTo').value = b; }
return [a, b];
}
function badge() { var d = dates(); $('periodBadge').textContent = d ? dmy(d[0]) + ' - ' + dmy(d[1]) : ''; }
function idle() { G.clear(host, 'Pick an account first'); }
function run() {
var d = dates();
badge();
if (!ST.acc) { $('accInp').focus(); return; }
if (!d) { $('fFrom').focus(); return; }
G.draw(host, { acc: ST.acc[0], name: nm(ST.acc), from: d[0], to: d[1], c1: ST.c1, c2: ST.c2, period: false });
}
$('accInp').placeholder = T('Search by code or name');
$('c1Inp').placeholder = T('All cost centers'); $('c2Inp').placeholder = T('All cost centers');
range('M'); badge(); idle();
$('runBtn').addEventListener('click', run, false);
$('fFrom').addEventListener('change', function () { quickOn(''); badge(); }, false);
$('fTo').addEventListener('change', function () { quickOn(''); badge(); }, false);
$('fFrom').addEventListener('keydown', function (e) { if (e.key === 'Enter') { run(); } }, false);
$('fTo').addEventListener('keydown', function (e) { if (e.key === 'Enter') { run(); } }, false);
$('quick').addEventListener('click', function (e) {
var b = e.target.closest('button');
if (!b) { return; }
range(b.getAttribute('data-q'));
if (ST.acc) { run(); } else { badge(); }
}, false);
$('resetBtn').addEventListener('click', function () {
if (pA) { pA.clear(true); p1.clear(true); p2.clear(true); }
ST.acc = null; ST.c1 = ''; ST.c2 = '';
range('M'); badge(); idle();
}, false);
G.dims(function (d) {
var none = [['0', '', '']];
function leaves(l) {
var out = [], i;
for (i = 0; i < l.length; i++) { if (i + 1 >= l.length || String(l[i + 1][0]).indexOf(String(l[i][0])) !== 0) { out.push(l[i]); } }
return out;
}
if (d.error) { G.clear(host, d.error === 'not allowed' ? 'You do not have access to this statement.' : d.error); return; }
pA = picker('acc', 'Account', d.acc, function (o) { ST.acc = o; if (o) { run(); } else { idle(); } });
p1 = picker('c1', 'Center 1', none.concat(leaves(d.c1)), function (o) { ST.c1 = o ? o[0] : ''; if (ST.acc) { run(); } });
p2 = picker('c2', 'Center 2', none.concat(leaves(d.c2)), function (o) { ST.c2 = o ? o[0] : ''; if (ST.acc) { run(); } });
});
}());

});
