(function () {
var USD = 3.75, CUR = null, OPT = {}, busy = false, BOX = null, PG = null,
RYL = '<svg class="jp-ryl" viewBox="0 0 1124.14 1256.39" aria-hidden="true"><path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg>',
CHK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function T(s) { return window.jmT ? window.jmT(s) : s; }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function nil(v) { return v === null || v === undefined; }
function dmy(s) { return s ? s.substring(8, 10) + '/' + s.substring(5, 7) + '/' + s.substring(0, 4) : ''; }
function fm(v, d) {
var neg = v < 0, a = Math.abs(+v || 0), s, o = '', i, f = '';
s = a.toFixed(d === undefined ? 2 : d);
i = s.indexOf('.');
if (i >= 0) { f = s.substr(i); s = s.substr(0, i); }
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return (neg ? '-' : '') + s + o + f;
}
function fq(v) { var a = Math.abs(+v || 0); return fm(v, Math.round(a * 100) / 100 === Math.round(a) ? 0 : 2); }
function today() { var t = new Date(); return t.getFullYear() + '-' + (t.getMonth() < 9 ? '0' : '') + (t.getMonth() + 1) + '-' + (t.getDate() < 10 ? '0' : '') + t.getDate(); }
function days(a, b) { return Math.round((new Date(a.substring(0, 10) + 'T00:00:00') - new Date(b.substring(0, 10) + 'T00:00:00')) / 864e5); }
function rtl() { return document.documentElement.dir === 'rtl'; }
function dash() { return '<span class="jp-z">&ndash;</span>'; }
function sar(v, h) { return nil(v) ? null : (+h[12] === 1 ? +v : +v * (+h[13] || 1)); }
function m2(s) { return nil(s) ? dash() : '<span class="jp-m"><span class="jp-sg">' + RYL + '</span>' + fm(s) + '</span><span class="jp-m"><span class="jp-sg">$</span>' + fm(s / USD) + '</span>'; }
function one(s) { return nil(s) || !+s ? dash() : fm(s); }
function p4(s) { return nil(s) ? dash() : fm(s, 4).replace(/(\.\d\d[1-9]?)0+$/, '$1'); }
function pr2(s) { return nil(s) ? dash() : '<span class="jp-m"><span class="jp-sg">' + RYL + '</span>' + p4(s) + '</span><span class="jp-m"><span class="jp-sg">$</span>' + p4(s / USD) + '</span>'; }
function invOf(n, d) { n = String(n || ''); d = String(d || ''); return d && n.indexOf(d) === 0 ? n.substring(d.length).replace(/^[\s\/\-]+|\s+$/g, '') : ''; }
function sec(t, n) { return '<div class="jp-h"><span class="jp-dot"></span><span>' + T(t) + (n === undefined ? '' : ' <span class="jp-cnt">' + n + '</span>') + '</span></div>'; }
function kv(l, v, c) { return '<div class="jp-kv' + (c ? ' ' + c : '') + '"><span>' + T(l) + '</span><b>' + v + '</b></div>'; }
function ltr(s) { return '<span class="jp-n">' + s + '</span>'; }
function host() {
if (!BOX) {
BOX = document.createElement('div'); BOX.id = 'jmPoView'; BOX.className = 'jm-po';
(document.querySelector('.wrap') || document.body).appendChild(BOX);
BOX.addEventListener('click', onClick);
PG = document.createElement('style'); PG.appendChild(document.createTextNode('@page { size: A4 portrait; margin: 11mm 10mm; }'));
window.addEventListener('beforeprint', function () { if (document.body.classList.contains('jm-po-on')) { document.body.appendChild(PG); } });
}
return BOX;
}
function show(on) {
document.body.classList[on ? 'add' : 'remove']('jm-po-on');
if (on) { document.body.appendChild(PG); } else if (PG && PG.parentNode) { PG.parentNode.removeChild(PG); }
var e = BOX.parentNode;
while (e && e !== document.documentElement) { e.classList[on ? 'add' : 'remove']('jp-anc'); e = e.parentNode; }
window.scrollTo(0, 0);
}
function bar(doc) {
return '<div class="jp-bar"><div class="jp-crumb"><span class="jp-c1" data-go="back">' + esc(OPT.root || T('Back')) + '</span><span>&rsaquo;</span><b>' + T('Purchase order') + (doc ? ' ' + ltr(esc(doc)) : '') + '</b></div>' +
'<div class="jp-tools">' + (doc ? '<button type="button" class="jp-btn" data-go="print">' + T('Print PDF') + '</button>' : '') + '<button type="button" class="jp-btn jp-back" data-go="back">' + (rtl() ? '&rarr; ' : '&larr; ') + T('Back') + '</button></div></div>';
}
function note(msg) { host().innerHTML = bar('') + '<div class="jp-doc jp-note">' + esc(msg) + '</div>'; }
function render(d) {
var h = d.h, L = d.lines || [], E = d.exp || [], cost = d.cost === 1, TD = today(), i, r, x, o, nh = 0, nv = 0, tq = 0, tv = 0,
goods = sar(h[17], h) || 0, disc = sar(h[18], h) || 0, vat = sar(h[19], h) || 0, expT = sar(h[20], h) || 0, paid = +h[21] || 0, tot = goods - disc + vat + expT,
st = +h[10] === 1 ? 3 : (h[7] && h[7] <= TD ? 2 : 1), late = !!h[8] && h[8] < TD, left = h[8] ? days(h[8], TD) : null, inv = invOf(h[14], h[2]),
SN = ['Order placed', 'Shipped', 'Documents received', 'Received'], lines, exps = '', vous = '', side;
function step(n, date, exp) {
return '<div class="jp-step' + (n < st ? ' done' : (n === st ? ' on' : '')) + (n === 4 && late ? ' late' : '') + '"><u>' + (n < st ? CHK : n) + '</u><b>' + T(SN[n - 1]) + '</b><span>' + dmy(date) + '</span><em>' +
(n === st ? T('now') : (date && exp && n > st ? T('expected') : '')) + '</em></div>';
}
o = bar(h[2] || (h[0] + ' : ' + h[1])) + '<div class="jp-doc"><div class="jp-band"><div><span class="jp-lab">' + T('Purchase order') + '</span><span class="jp-no">' + esc(h[2]) + '</span><span class="jp-sub">' + h[0] + ' : ' + h[1] + '</span></div>' +
'<div><span class="jp-lab">' + T('Supplier') + '</span><span class="jp-sup">' + esc(h[4]) + '</span></div>' +
(inv ? '<div><span class="jp-lab">' + T('Supplier invoice') + '</span><span class="jp-chip">' + esc(inv) + '</span></div>' : '') +
'<div class="jp-end"><span class="jp-st' + (late ? ' late' : '') + '"><i></i>' + T(late ? 'Overdue' : SN[st - 1]) + '</span></div></div>';
o += '<div class="jp-trk"><div class="jp-trk-h">' + sec('Order status') +
(left === null ? '' : '<span class="jp-eta' + (late ? ' late' : '') + '">' + (late ? T('Arrival passed by') + ' ' + ltr(-left) + ' ' + T('days') : (left === 0 ? T('Arrives today') : T('Arrives in') + ' ' + ltr(left) + ' ' + T('days'))) + '</span>') + '</div>' +
'<div class="jp-steps">' + step(1, h[3]) + step(2, h[7], true) + step(3, h[9]) + step(4, h[8], true) + '</div></div>';
lines = sec('Order lines', L.length) + '<div class="jp-scroll"><table class="jp-t' + (cost ? '' : ' jp-nc') + '"><colgroup><col class="k-n"><col class="k-code"><col><col class="k-u"><col class="k-q">' +
(cost ? '<col class="k-p"><col class="k-d"><col class="k-p"><col class="k-v"><col class="k-t">' : '') + '</colgroup><thead><tr><th class="c">#</th><th>' + T('Code') + '</th><th>' + T('Item') + '</th><th class="c">' + T('Unit') + '</th><th class="num">' + T('Ordered qty') + '</th>' +
(cost ? '<th class="num">' + T('Price') + '</th><th class="num">' + T('Disc %') + '</th><th class="num">' + T('Net price') + '</th><th class="num">' + T('VAT') + '</th><th class="num">' + T('Total') + '</th>' : '') + '</tr></thead><tbody>';
for (i = 0; i < L.length; i++) {
r = L[i]; tq += +r[4] || 0; x = sar(r[9], h); tv += x || 0;
lines += '<tr><td class="c jp-code">' + r[0] + '</td><td class="jp-code">' + esc(r[1]) + '</td><td><span class="jp-itm">' + esc(r[2]) + '</span></td><td class="c">' + esc(r[3]) + '</td><td class="num">' + fq(r[4]) + '</td>' +
(cost ? '<td class="num">' + pr2(sar(r[5], h)) + '</td><td class="num">' + (+r[6] ? fm(r[6]) : dash()) + '</td><td class="num">' + pr2(nil(r[5]) ? null : sar(r[5], h) * (1 - (+r[6] || 0) / 100)) + '</td><td class="num">' + one(sar(r[8], h)) + '</td><td class="num">' + m2(x) + '</td>' : '') + '</tr>';
}
lines += '</tbody><tfoot><tr><td colspan="4">' + T('Total') + '</td><td class="num">' + fq(tq) + '</td>' + (cost ? '<td colspan="4"></td><td class="num">' + m2(tv) + '</td>' : '') + '</tr></tfoot></table></div>';
if (cost) {
for (i = 0; i < E.length; i++) { if (E[i][0] === 'H') { nh++; } else { nv++; } }
exps = '<div class="jp-sect' + (nh <= 8 ? ' few' : '') + '">' + sec('Order expenses', nh);
if (!nh) { exps += '<div class="jp-none">' + T('No expenses recorded on this order') + '</div>'; }
else {
exps += '<div class="jp-scroll"><table class="jp-t"><colgroup><col class="k-n"><col><col class="k-doc"><col class="k-e"><col class="k-e"><col class="k-e"><col class="k-e"><col class="k-e"><col class="k-e"><col class="k-t"></colgroup><thead><tr><th class="c">#</th><th>' + T('Supplier') + '</th><th class="c">' + T('Doc no.') +
'</th><th class="num">' + T('Freight') + '</th><th class="num">' + T('Customs') + '</th><th class="num">' + T('Transport') + '</th><th class="num">' + T('Insurance') + '</th><th class="num">' + T('Commission') + '</th><th class="num">' + T('Other') + '</th><th class="num">' + T('Total') + '</th></tr></thead><tbody>';
for (i = 0; i < E.length; i++) {
r = E[i]; if (r[0] !== 'H') { continue; }
exps += '<tr><td class="c jp-code">' + r[1] + '</td><td><span class="jp-itm">' + esc(r[2]) + '</span></td><td class="c jp-code">' + esc(r[3]) + '</td>';
for (x = 5; x <= 10; x++) { exps += '<td class="num">' + one(sar(r[x], h)) + '</td>'; }
exps += '<td class="num">' + m2(sar(r[11], h)) + '</td></tr>';
}
exps += '</tbody><tfoot><tr><td colspan="9">' + T('Total expenses') + '</td><td class="num">' + m2(expT) + '</td></tr></tfoot></table></div>';
}
vous = '</div><div class="jp-sect' + (nv <= 8 ? ' few' : '') + '">' + sec('Paid expenses - vouchers', nv);
if (!nv) { vous += '<div class="jp-none">' + T('No expense vouchers on this order yet') + '</div>'; }
else {
vous += '<div class="jp-scroll"><table class="jp-t"><colgroup><col class="k-n"><col><col class="k-doc"><col class="k-dt"><col><col class="k-t"></colgroup><thead><tr><th class="c">#</th><th>' + T('Supplier') + '</th><th class="c">' + T('Doc no.') + '</th><th class="c">' + T('Date') + '</th><th>' + T('Description') + '</th><th class="num">' + T('Total') + '</th></tr></thead><tbody>';
for (i = 0; i < E.length; i++) {
r = E[i]; if (r[0] !== 'V') { continue; }
vous += '<tr><td class="c jp-code">' + r[1] + '</td><td><span class="jp-itm">' + esc(r[2]) + '</span></td><td class="c jp-code">' + esc(r[3]) + '</td><td class="c jp-code">' + dmy(r[4]) + '</td><td>' + esc(r[12]) + '</td><td class="num">' + m2(nil(r[11]) ? null : +r[11]) + '</td></tr>';
}
vous += '</tbody><tfoot><tr><td colspan="5">' + T('Total paid') + '</td><td class="num">' + m2(paid) + '</td></tr></tfoot></table></div>';
}
vous += '</div>';
}
side = '<div class="jp-card jp-det' + (cost ? '' : ' nc') + '">' + sec('Order details') + kv('Destination', esc(h[5]) + (h[6] ? ' &middot; ' + esc(h[6]) : '')) + kv('Order date', ltr(dmy(h[3]) || '&ndash;')) + kv('Shipping date', ltr(dmy(h[7]) || '&ndash;')) +
kv('Arrival date', ltr(dmy(h[8]) || '&ndash;'), late ? 'rest' : '') + (cost ? kv('Currency', +h[12] === 1 ? T('Riyal') : ltr(esc(h[12]) + ' @ ' + p4(+h[13] || 1))) : '') +
(h[14] && !inv ? kv('Notes', esc(h[14]), 'nt') : '') +
(d.arc && d.arc[0] === 1 && window.jmArch ? kv('Shipment file', d.arc[1] ? '<span class="jp-lnk" data-arc="1">' + T('View') + ' ' + ltr(d.arc[1]) + '</span>' : '<span class="jp-z">' + T('No papers yet') + '</span>', 'arc') : '') +
kv('Lines', ltr(L.length), 'last') + '</div>';
if (cost) {
side += '<div class="jp-card jp-tot">' + sec('Totals') + kv('Goods value', ltr(fm(goods))) + kv('Order discount', ltr(fm(disc))) + kv('VAT', ltr(fm(vat))) + kv('Expenses', ltr(fm(expT)), 'last') +
'<div class="jp-grand"><span class="l">' + T('Total incl. expenses') + '</span><b>' + RYL + ' ' + fm(tot) + '</b><small>$ ' + fm(tot / USD) + '</small></div>' +
kv('Paid', ltr(fm(paid)), 'paid last') + '<div class="jp-pay"><u style="width:' + (tot > 0 ? Math.max(0, Math.min(100, paid / tot * 100)).toFixed(1) : 0) + '%"></u></div>' + kv('Remaining', ltr(fm(tot - paid)), 'rest last') + '</div>';
}
if (d.asof) { side += '<div class="jp-asof">' + T('Data as of') + ' ' + ltr(esc(d.asof)) + '</div>'; }
o += '<div class="jp-body"><div class="jp-main">' + lines + exps + vous + '</div><div class="jp-side"><div class="jp-stick">' + side + '</div></div></div></div>';
host().innerHTML = o;
}
function doPrint() {
var t = document.title;
if (!CUR) { return; }
document.body.appendChild(PG);
document.title = 'PO_' + CUR.h[0] + '_' + CUR.h[1] + (CUR.h[2] ? '_doc' + CUR.h[2] : '');
window.print();
window.setTimeout(function () { document.title = t; }, 1500);
}
function close() {
var f = OPT.onClose;
CUR = null; busy = false;
if (BOX) { BOX.innerHTML = ''; }
show(false);
if (f) { f(); }
}
function onClick(e) {
var t = e.target, g;
while (t && t !== BOX && !(t.getAttribute && (t.getAttribute('data-go') || t.getAttribute('data-arc')))) { t = t.parentNode; }
if (!t || t === BOX) { return; }
if (t.getAttribute('data-arc')) { if (CUR && window.jmArch) { window.jmArch.view({ tt: CUR.h[0], sr: CUR.h[1] }); } return; }
g = t.getAttribute('data-go');
if (g === 'print') { doPrint(); } else if (g === 'back') { close(); }
}
function fail(msg) {
var f = OPT.onFail;
if (f) { OPT.onClose = null; close(); f(msg); return; }
note(T('Could not load') + (msg ? ' - ' + msg : ''));
}
function open(o) {
if (busy || !o || !o.tt || !o.sr || !window.apex) { return; }
busy = true; OPT = o; CUR = null;
note(T('Loading the order...'));
show(true);
window.apex.server.process('POARR_PO_AJAX', { x01: 'po', x02: o.tt, x03: o.sr }, {
dataType: 'json',
success: function (d) { busy = false; if (!d || d.error || !d.ok) { fail(d && d.error ? d.error : ''); return; } CUR = d; render(d); },
error: function () { busy = false; note(T('Could not load. Please try again.')); }
});
}
window.jmPo = { open: open, close: close, isOpen: function () { return document.body.classList.contains('jm-po-on'); }, refresh: function () { if (CUR) { render(CUR); } } };
}());
