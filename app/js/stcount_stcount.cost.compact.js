window.addEventListener("DOMContentLoaded",function(){
/* Stock count cost: the cost before and after the count, by lot and by item (Function and Global of STCOUNT) */
(function () {
var T = window.jmT || function (s) { return s; };
var D = null, at = '', sc = null, store = '', cls = '', qry = '', lots = false, ware = false, stage = 'after', diff = false, sum = false, shut = {}, allShut = false, sortK = '', sortD = -1, wait = 0, timer = null, R = null, J = window.jmCards;
function el(i) { return document.getElementById(i); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
function nf(v, a, b) { return Number(v).toLocaleString('en-US', { minimumFractionDigits: a, maximumFractionDigits: b }); }
function money(v) { return nf(v, 2, 2); }
function two(n) { return (n < 10 ? '0' : '') + n; }
function iso(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
function dmy(s) { return s.substring(8, 10) + '-' + s.substring(5, 7) + '-' + s.substring(0, 4); }
function key(x) { return x.substring(6) + x.substring(3, 5) + x.substring(0, 2); }
function nm(s) { return window.JM_LANG === 'AR' ? s.a : s.e; }
function say(t) { el('tableLoader').style.display = t ? '' : 'none'; el('tableLoader').textContent = t; }
function isSut(m) { return String(m[9]) === '1001' || /SUTU/i.test(m[0]); }
function has(s, q) { return String(s || '').toLowerCase().search(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) !== -1; }
function stN() { return { before: 'Stock value before the count', diff: sum ? 'Warehouse count differences report' : 'Count differences', after: D && D.waste ? 'Stock value after the count and before excluding expired' : D && D.docs ? 'Stock value after the count' : 'Stock value at cost', end: 'Net stock value excluding expired' }[stage]; }
function amt(r, s) { var g = s || stage, w = g !== 'end', b = g === 'before', x = [r[3] - (w ? r[9] || 0 : 0) - (b ? r[6] || 0 : 0), r[5] - (w ? r[10] || 0 : 0) - (b ? r[7] || 0 : 0)]; return Math.abs(x[0]) < 0.000001 ? [0, x[1]] : x; }
function itemOk(m) { var q = qry.toLowerCase(); return (!cls || String(m[9]) === cls) && (!q || has(m[1], q) || has(m[2], q) || has(m[3], q)); }
function collect() {
var o = { S: [], sv: 0, pc: 0, np: 0, ns: 0, res: 0, rn: 0, npi: {}, npn: 0, L: [], by: {}, cl: {}, co: [], v: 0, sut: 0, st: 0, lots: {}, nl: 0, items: {}, ni: 0 }, i, j, w, r, m, k, x, hit, q, v, z, p;
for (i = 0; i < D.stores.length; i++) {
w = D.stores[i]; hit = 0;
if (!sc.ok(w.c, w.t) || (store && w.c !== store)) { continue; }
z = { s: w, v: 0, sv: 0, pc: 0, np: 0, no: +w.t === 2 || +w.t === 10 };
for (j = 0; j < w.rows.length; j++) {
r = w.rows[j]; m = D.items[r[0]];
if (!itemOk(m)) { continue; }
x = amt(r); q = x[0]; v = x[1];
if (!q) {
if (Math.abs(v) >= 0.005) { o.v += v; z.v += v; z.np += v; o.res += v; o.rn++; z.r = 1; if (isSut(m)) { o.sut += v; } }
continue;
}
o.v += v; z.v += v; if (isSut(m)) { o.sut += v; }
hit = 1; p = z.no ? 0 : m[10] || 0;
if (p > 0) { z.sv += q / m[6] * p; z.pc += v; } else { z.np += v; if (z.no) { o.ns += v; } else if (!o.npi[r[0]]) { o.npi[r[0]] = 1; o.npn++; } }
k = lots ? 'L' + r[4] : 'I' + r[0];
if (!o.lots[r[4]]) { o.lots[r[4]] = 1; o.nl++; }
if (!o.items[r[0]]) { o.items[r[0]] = 1; o.ni++; }
x = o.by[k];
if (!x) { x = o.by[k] = { m: m, lot: r[1], exp: r[2], q: 0, v: 0, sq: 0, sc: 0, n: o.L.length }; o.L.push(x); }
x.q += q; x.v += v; if (p > 0) { x.sq += q; x.sc += v; }
}
o.st += hit; if (hit || z.r) { o.S.push(z); o.sv += z.sv; o.pc += z.pc; o.np += z.np; }
}
for (i = 0; i < o.L.length; i++) {
x = o.L[i]; x.qty = x.q / x.m[6]; x.uc = x.qty ? x.v / x.qty : 0; x.sp = x.sq ? x.m[10] : 0; x.sv = x.sq / x.m[6] * x.sp; x.pf = x.sp ? x.sv - x.sc : 0; x.rt = x.sv ? x.pf / x.sv : 0; k = String(x.m[9]);
if (!o.cl[k]) { o.cl[k] = { k: k, name: x.m[0], v: 0, sv: 0, pf: 0, L: [] }; o.co.push(o.cl[k]); }
o.cl[k].v += x.v; o.cl[k].sv += x.sv; o.cl[k].pf += x.pf; o.cl[k].L.push(x);
}
o.co.sort(function (a, b) { return a.k - b.k; });
o.co.forEach(function (c) {
c.L.sort(function (a, b) {
var p = sortK ? a[sortK] : a.m[1], q = sortK ? b[sortK] : b.m[1];
if (p !== q) { return (p < q ? -1 : 1) * (sortK ? sortD : 1); }
p = key(a.exp); q = key(b.exp);
return p === q ? a.n - b.n : (p < q ? -1 : 1);
});
});
return o;
}
function stores() {
var i, h = '', s, on = false;
for (i = 0; i < D.stores.length; i++) {
s = D.stores[i];
if (!sc.ok(s.c, s.t)) { continue; }
if (s.c === store) { on = true; }
h += '<option value="' + esc(s.c) + '"' + (s.c === store ? ' selected' : '') + '>' + esc(nm(s)) + '</option>';
}
if (!on) { store = ''; }
el('fStore').innerHTML = '<option value="">' + T('All warehouses') + '</option>' + h;
}
function classes() {
var m = {}, o = [], i, h = '<div class="ss-option" data-v="">' + T('All Classes') + '</div>';
for (i = 0; i < D.items.length; i++) { if (!m[D.items[i][9]]) { m[D.items[i][9]] = D.items[i][0]; o.push(D.items[i][9]); } }
o.sort(function (a, b) { return a - b; });
for (i = 0; i < o.length; i++) { h += '<div class="ss-option" data-v="' + o[i] + '"><span class="ss-code">' + o[i] + '</span>' + esc(m[o[i]]) + '</div>'; }
el('fClassList').innerHTML = h;
el('fClassLbl').textContent = el('fClassLbl').title = cls && m[cls] ? m[cls] : T('All Classes'); el('fStore').title = el('fStore').options[el('fStore').selectedIndex].text; el('fClassBtn').className = 'cls-btn' + (cls ? ' picked' : '');
}
function scopeTxt(short) {
var i, o = [];
if (sc.regN) { o.push(sc.regN); }
if (sc.typeN) { o.push(sc.typeN); }
if (store) { for (i = 0; i < D.stores.length; i++) { if (D.stores[i].c === store) { o.push(nm(D.stores[i])); } } }
if (!o.length) { o.push(T('Whole company')); }
if (cls && !short) { o.push(el('fClassLbl').textContent); }
if (qry && !short) { o.push(qry); }
return o.join(' - ');
}
function cards(L) { if (J) { J.put(el('scKpi'), L, at + stage); } }
function net(v) { return '<bdi dir="ltr"' + (v < -0.005 ? ' class="neg"' : '') + '>' + money(v) + '</bdi>'; }
function rate(p, s) { return s ? '<bdi dir="ltr"' + (p < -0.005 ? ' class="neg"' : '') + '>' + nf(p / s * 100, 1, 1) + '%</bdi>' : ''; }
function gauge(p, s) { return s && J ? J.meter(p / s, rate(p, s)) : rate(p, s); }
function th(k, t, num) { return '<th class="' + (num ? 'num' : '') + (k && sortK === k ? ' sorted' + (sortD === 1 ? ' asc' : '') : '') + '"' + (k ? ' data-k="' + k + '"' : '') + '>' + esc(T(t)) + '</th>'; }
function render() {
var h, i, j, c, x, n = lots ? 12 : 10, cur = ' <span class="cur">' + T('SAR') + '</span>', nop = '<td class="num nop">-</td>';
if (stage === 'end' && !D.waste) { stage = 'after'; }
el('stTabs').children[3].disabled = !D.waste; stores(); classes();
for (i = 0; i < 4; i++) { j = el('stTabs').children[i]; j.className = 'lvl-btn' + (j.getAttribute('data-v') === stage ? ' active' : ''); }
el('foldBtn').textContent = T(allShut ? 'Expand all' : 'Collapse all');
i = stage === 'diff' && D.docs; el('dfTabs').style.cssText = i ? '' : 'display:none!important'; el('lvTabs').style.cssText = i ? 'display:none!important' : ''; el('lvTabs').classList.toggle('off', stage !== 'after' && stage !== 'end' && !D.docs); ['stTabs', 'lvTabs', 'dfTabs'].forEach(function (k) { if (J) { J.seg(el(k)); } });
el('foldBtn').style.display = stage === 'diff' && sum ? 'none' : ''; diff = stage === 'diff' || (stage === 'before' && !D.docs);
if (diff) {
R = window.scDiff.make({ amt: amt, waste: D.waste, sum: sum, T: T, esc: esc, nf: nf, money: money, nm: nm, items: D.items, itemOk: itemOk, shut: shut, scope: scopeTxt(1), docs: D.docs, last: D.last, stores: D.stores.filter(function (s) { return sc.ok(s.c, s.t) && (!store || s.c === store); }) });
cards(window.scDiff.kpi()); el('costBody').innerHTML = window.scDiff.html();
el('costTitle').innerHTML = esc(T(sum ? 'Summary by branch' : 'Count differences')) + (D.docs ? ' <bdi dir="ltr" class="sc-dt">' + esc(D.docs) + '</bdi>' : '');
return;
}
R = collect();
x = R.sv - R.pc; c = T('SAR');
cards([{ tone: 'hero', ico: 'box', t: T({ before: 'Before the count', after: D.docs ? 'After the count' : 'Stock value at cost', end: 'Net stock' }[stage]), chip: scopeTxt(1), v: money(R.v), cur: c, split: [{ n: T('Supplies'), v: R.v - R.sut, x: money(R.v - R.sut) }, { n: T('Surgical sutures'), v: R.sut, x: money(R.sut) }] },
{ ico: 'tag', t: T('Value at sale price'), v: money(R.sv), cur: c, split: [{ n: T('Cost'), v: R.pc, x: money(R.pc) }, { n: T('Expected profit'), v: x, x: net(x) }] },
{ tone: 'plum', ico: 'up', t: T('Expected profit'), v: net(x), cur: c, ring: R.sv ? x / R.sv : 0, ringT: T('Profit %') },
{ ico: 'off', t: T('Cost outside the profit'), v: money(R.np), cur: c, list: [[T('Without a sale price') + ' (' + nf(R.npn, 0, 0) + ' ' + T('items') + ')', money(R.np - R.ns - R.res)], [T('Expired and samples'), money(R.ns)]].concat(R.rn ? [[T('Lots without quantity') + ' (' + nf(R.rn, 0, 0) + ')', net(R.res)]] : []) },
{ ico: 'layers', t: T('Lots on hand'), v: nf(R.nl, 0, 0), stat: [[nf(R.ni, 0, 0), T('items')], [nf(R.st, 0, 0), T('warehouses')]] }]);
if (ware) {
window.scWare.make({ S: R.S, all: R, T: T, esc: esc, nm: nm, net: net, rate: gauge, fill: J ? J.fill : function (s, t) { return t; }, shut: shut });
el('costTitle').textContent = T('Cost by warehouse'); el('costBody').innerHTML = window.scWare.html(); return;
}
el('costTitle').textContent = T(lots ? 'Cost by lot' : 'Cost by item');
h = '<table class="sc-c ' + (lots ? 'sc-t2' : 'sc-t1') + '"><colgroup>' + new Array(n + 1).join('<col>');
h += '</colgroup><thead><tr>' + ['Item code', 'Item description'].concat(lots ? ['Lot number', 'Expires on'] : [], ['Unit']).map(function (t) { return th('', t).replace('<th', '<th rowspan="2"'); }).join('') + th('qty', 'Quantity', 1).replace('<th', '<th rowspan="2"') + '<th class="gh" colspan="2">' + T('Cost') + '</th><th class="gh" colspan="4">' + (D.pd ? esc(T('Sale price on')) + ' <bdi dir="ltr">' + esc(D.pd.replace(/-/g, '/')) + '</bdi>' : esc(T('Current sale price'))) + '</th></tr><tr>' + th('uc', 'Unit cost', 1) + th('v', 'Value', 1) + th('sp', 'Unit price', 1) + th('sv', 'Value', 1) + th('pf', 'Expected profit', 1) + th('rt', 'Profit %', 1) + '</tr></thead><tbody>';
for (i = 0; i < R.co.length; i++) {
c = R.co[i];
h += '<tr class="grp-row' + (shut[c.k] ? '' : ' open') + '" data-c="' + c.k + '"><td colspan="' + (n - 5) + '"><span class="tw">&#9656;</span> ' + esc(c.name) + '</td><td class="num">' + money(c.v) + '</td><td></td><td class="num">' + money(c.sv) + '</td><td class="num">' + net(c.pf) + '</td><td class="num">' + gauge(c.pf, c.sv) + '</td></tr>';
if (shut[c.k]) { continue; }
for (j = 0; j < c.L.length; j++) {
x = c.L[j];
h += '<tr><td class="cd">' + esc(x.m[1]) + '</td><td>' + esc(x.m[3]) + '</td>' + (lots ? '<td class="lt">' + esc(x.lot) + '</td><td class="lt">' + esc(x.exp) + '</td>' : '') + '<td>' + esc(x.m[7] || x.m[4]) + '</td><td class="num">' + nf(x.qty, 0, 3) + '</td><td class="num">' + money(x.uc) + '</td><td class="num">' + money(x.v) + '</td>' + (x.sp ? '<td class="num">' + money(x.sp) + '</td><td class="num">' + money(x.sv) + '</td><td class="num">' + net(x.pf) + '</td><td class="num">' + gauge(x.pf, x.sv) + '</td>' : nop + nop + nop + nop) + '</tr>';
}
}
if (R.rn) { h += '<tr class="sc-res"><td colspan="' + (n - 5) + '">' + T('Value left on lots without quantity') + ' (' + nf(R.rn, 0, 0) + ')</td><td class="num">' + net(R.res) + '</td><td colspan="4"></td></tr>'; }
h += R.L.length || R.rn ? '<tr class="total-row"><td colspan="' + (n - 5) + '">' + T('Total') + '</td><td class="num">' + money(R.v) + '</td><td></td><td class="num">' + money(R.sv) + '</td><td class="num">' + net(R.sv - R.pc) + '</td><td class="num">' + gauge(R.sv - R.pc, R.sv) + '</td></tr>' : '<tr><td colspan="' + n + '" class="sc-empty">' + T('No stock in this selection') + '</td></tr>';
el('costBody').innerHTML = h + '</tbody></table>';
}
function load() {
var my = ++wait, d = el('fDate').value;
if (!d) { return; }
say(T('Loading...')); el('costBody').style.opacity = el('scKpi').style.opacity = 0.45;
function end(x) {
if (my !== wait) { return; }
el('costBody').style.opacity = el('scKpi').style.opacity = '';
if (!x || !x.ok) { say(T('The balances could not be loaded')); el('costBody').innerHTML = el('scKpi').innerHTML = ''; D = null; return; }
say(''); D = x; at = d; render();
}
window.apex.server.process('STCOUNT_AJAX', { x01: 'cost', x02: d }, { success: end, error: function () { end(null); } });
}
function stF() { return { before: 'Before_', end: 'After_Expired_' }[stage] || ''; }
function excel() {
var H = [T('Item Class'), T('Item code'), T('Item description')].concat(lots ? [T('Lot number'), T('Expires on')] : [], [T('Unit'), T('Quantity'), T('Unit cost'), T('Stock value at cost'), D.pd ? T('Sale price on') + ' ' + D.pd.replace(/-/g, '/') : T('Current sale price'), T('Value at sale price'), T('Expected profit'), T('Profit %')]),
W = lots ? [26, 16, 52, 18, 12, 10, 12, 12, 16, 12, 16, 16, 10] : [26, 16, 52, 10, 12, 12, 16, 12, 16, 16, 10], L = [], w = '<cols>', i;
function tail(t, v, z) { var a = [[t, 0]], k; for (k = 0; k < H.length - 6; k++) { a.push(['', 0]); } L.push(a.concat([[v, 5], ['', 0]], z || [['', 0], ['', 0], ['', 0]])); }
function pct(a) { return [Math.round(a * 1000) / 10, 6]; }
if (!D) { return; }
if (diff || ware) {
i = (diff ? window.scDiff : window.scWare).sheet();
i.W.forEach(function (x, k) { w += '<col min="' + (k + 1) + '" max="' + (k + 1) + '" width="' + x + '" customWidth="1"/>'; });
window.svXlsx.save(T(stN()) + ' - ' + scopeTxt() + ' - ' + dmy(at), i.H, i.L, w + '</cols>', (diff ? 'Stock_Count_Differences_' + (sum ? 'Summary_' : '') : 'Stock_Cost_' + stF() + 'Warehouses_') + at + '.xlsx', diff ? 'Differences' : 'Cost'); return;
}
R.co.forEach(function (c) { c.L.forEach(function (x) { L.push([[c.name, 0], [x.m[1], 3], [x.m[3], 0]].concat(lots ? [[x.lot, 3], [x.exp, 3]] : [], [[x.m[7] || x.m[4], 0], [x.qty, 6], [x.uc, 6], [x.v, 5]], x.sp ? [[x.sp, 6], [x.sv, 5], [x.pf, 5], pct(x.rt)] : [['', 0], ['', 0], ['', 0], ['', 0]])); }); });
if (R.rn) { tail(T('Value left on lots without quantity') + ' (' + R.rn + ')', R.res); }
tail(T('Total'), R.v, [[R.sv, 5], [R.sv - R.pc, 5], pct(R.sv ? (R.sv - R.pc) / R.sv : 0)]);
for (i = 0; i < W.length; i++) { w += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + W[i] + '" customWidth="1"/>'; }
window.svXlsx.save(T(stN()) + ' - ' + scopeTxt() + ' - ' + dmy(at), H, L, w + '</cols>', 'Stock_Cost_' + stF() + (lots ? 'Lots_' : 'Items_') + at + '.xlsx', 'Cost');
}
function pdf() {
var f = function () { document.body.classList.remove('print-mode-table'); window.removeEventListener('afterprint', f); };
document.body.classList.add('print-mode-table'); window.addEventListener('afterprint', f); window.print();
}
function head() {
var w = document.querySelector('.wrap'), b = el('jmPrintHead'), d = new Date();
if (b) { b.parentNode.removeChild(b); }
if (!D || el('printTablePanel').style.display === 'none') { return; }
function lead(t) { return '<div class="ph-top"><b class="ph-co">' + esc(T('Co. Dashboard')) + '</b><span class="ph-at">' + dmy(iso(d)) + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) + '</span></div><div class="ph-title">' + esc(T(stN())) + (diff && sum ? ' ' + at.substring(0, 4) : '') + '</div><div class="ph-meta"><b dir="ltr">' + esc(diff && D.docs ? D.docs : dmy(at)) + '</b><span class="pf-sep">|</span>' + (t ? esc(t) + '<span class="pf-sep">|</span>' : '') + esc(T('Cost as updated')) + ' <b dir="ltr">' + esc(D.asOf) + '</b></div>'; }
var P = document.querySelectorAll('#costBody .sc-ph'), i, x = [cls ? el('fClassLbl').textContent : '', qry].filter(Boolean).join(' - ');
for (i = 0; i < P.length; i++) { P[i].innerHTML = lead(x); }
if (P.length && document.body.classList.contains('print-mode-table')) { return; }
b = document.createElement('div'); b.id = 'jmPrintHead'; w.insertBefore(b, w.firstChild); b.innerHTML = lead(scopeTxt());
}
function wire() {
var menu = el('fClassMenu'), q = el('fClassQ'), box = el('fClassList');
function vis() { var o = [], i, L = box.children; for (i = 0; i < L.length; i++) { if (L[i].style.display !== 'none') { o.push(L[i]); } } return o; }
function mark(n) { var L = vis(), i; for (i = 0; i < box.children.length; i++) { box.children[i].classList.remove('active'); } if (L.length) { n = Math.max(0, Math.min(n, L.length - 1)); L[n].classList.add('active'); L[n].scrollIntoView({ block: 'nearest' }); } }
function filt() { var v = q.value.toLowerCase(), i, L = box.children; for (i = 0; i < L.length; i++) { L[i].style.display = !v || has(L[i].textContent, v) ? '' : 'none'; } mark(0); }
function opened(o) { menu.classList.toggle('open', o); if (o) { q.value = ''; filt(); q.focus(); } }
function pick(o) { if (o) { cls = o.getAttribute('data-v'); opened(false); render(); } }
el('fClassBtn').addEventListener('click', function () { if (D) { opened(!menu.classList.contains('open')); } });
q.addEventListener('input', filt);
q.addEventListener('keydown', function (e) {
var L = vis(), i, n = 0;
for (i = 0; i < L.length; i++) { if (L[i].classList.contains('active')) { n = i; } }
if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(n + (e.key === 'ArrowDown' ? 1 : -1)); }
else if (e.key === 'Enter') { e.preventDefault(); pick(L[n]); }
else if (e.key === 'Escape') { opened(false); el('fClassBtn').focus(); }
});
box.addEventListener('click', function (e) { pick(e.target.closest('.ss-option')); });
document.addEventListener('click', function (e) { if (!el('clsPick').contains(e.target)) { opened(false); } });
el('fDate').max = iso(new Date());
el('fDate').addEventListener('change', load);
el('fStore').addEventListener('change', function () { store = this.value; render(); });
el('fItem').addEventListener('input', function () { var v = this.value; window.clearTimeout(timer); timer = window.setTimeout(function () { qry = v.replace(/^\s+|\s+$/g, ''); if (D) { render(); } }, 200); });
el('fItem').addEventListener('keydown', function (e) { if (e.key === 'Escape') { window.clearTimeout(timer); this.value = qry = ''; if (D) { render(); } } else if (e.key === 'Enter') { e.preventDefault(); } });
el('lvTabs').addEventListener('click', function (e) { var b = e.target.closest('button'), k = this.children, i; if (!b || !D) { return; } lots = b.getAttribute('data-v') === 'lots'; ware = b.getAttribute('data-v') === 'ware'; for (i = 0; i < k.length; i++) { k[i].classList.toggle('active', k[i] === b); } render(); });
el('foldBtn').addEventListener('click', function () { if (!D) { return; } allShut = !allShut; shut = {}; if (allShut) { D.items.forEach(function (m) { shut[m[9]] = 1; }); D.stores.forEach(function (s) { shut['W' + s.c] = 1; }); window.scWare.keys().forEach(function (b) { shut[b] = 1; }); } render(); });
el('dfTabs').addEventListener('click', function (e) { var b = e.target.closest('button'), k = this.children, i; if (!b || !D) { return; } sum = b.getAttribute('data-v') === 'sum'; for (i = 0; i < k.length; i++) { k[i].classList.toggle('active', k[i] === b); } render(); });
el('stTabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && D) { stage = b.getAttribute('data-v'); render(); } });
el('costBody').addEventListener('click', function (e) {
var w = e.target.closest('tr[data-s]');
if (w) { store = w.getAttribute('data-s'); el('lvTabs').children[0].click(); return; }
if (e.target.closest('#lastCnt')) { el('fDate').value = D.last.substring(6) + '-' + D.last.substring(3, 5) + '-' + D.last.substring(0, 2); load(); return; }
var g = e.target.closest('.grp-row'), h = e.target.closest('th[data-k]'), k;
if (g) { k = g.getAttribute('data-c'); if (shut[k]) { delete shut[k]; } else { shut[k] = 1; } render(); }
else if (h) { k = h.getAttribute('data-k'); if (sortK === k) { sortD = -sortD; } else { sortK = k; sortD = -1; } render(); }
});
if (window.jmExport) { window.jmExport.attach(el('exportBox'), { pdf: pdf, excel: window.svXlsx ? excel : null }); }
window.addEventListener('beforeprint', head);
}
window.scCost = {
show: function (s) { sc = s; if (!wait) { wire(); el('fDate').value = iso(new Date()); load(); } else if (D) { render(); } },
reset: function () {
store = cls = qry = sortK = ''; shut = {}; allShut = lots = ware = false; stage = 'after'; sum = false; el('dfTabs').children[0].className = 'lvl-btn active'; el('dfTabs').children[1].className = 'lvl-btn'; el('fItem').value = '';
el('lvTabs').children[0].className = 'lvl-btn active'; el('lvTabs').children[1].className = el('lvTabs').children[2].className = 'lvl-btn';
if (wait && el('fDate').value !== iso(new Date())) { el('fDate').value = iso(new Date()); load(); }
}
};
}());

});
