window.addEventListener("DOMContentLoaded",function(){
/* Stock count page: the filters, the warehouse list and the switch between the screens (Execute when Page Loads of STCOUNT) */
(function () {
var T = window.jmT || function (s) { return s; };
var D = null, sel = {}, type = 0, reg = 0, open = null, sortK = '', sortD = 1, opt = { rh: 9, blank: 1 }, busy = 0, view = '';
var TY = { 1: 'Main', 2: 'Expired goods', 3: 'Government', 4: 'Salesman custody', 9: 'Shipments', 10: 'Samples', 11: 'Food and Drug Authority', 12: 'Online market', 13: 'Customer warehouse' };
function el(i) { return document.getElementById(i); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
function fmt(n) { return Number(n).toLocaleString('en-US'); }
function nm(a, e) { return window.JM_LANG === 'AR' ? a : e; }
var RG = { 101: 'Central', 102: 'West', 103: 'East', 104: 'North', 105: 'Southern', 106: 'Customer warehouses' };
function regOf(s) { return +s[0].substring(0, 3); }
function regN(r) { return T(RG[r] || 'Other'); }
function tyN(t) { return T(TY[t] || 'Other'); }
function rows() { var o = D.stores.filter(function (s) { return (!type || s[3] === type) && (!reg || regOf(s) === reg); }), i = { name: 1, type: 3, items: 4, lots: 5 }[sortK];
if (i) { o.sort(function (a, b) { var x = i === 1 ? nm(a[1], a[2]) : a[i], y = i === 1 ? nm(b[1], b[2]) : b[i]; return x === y ? 0 : (x < y ? -1 : 1) * sortD; }); }
return o; }
function chosen() { return rows().filter(function (s) { return sel[s[0]]; }); }
function say(t) { el('tableLoader').style.display = t ? '' : 'none'; el('tableLoader').textContent = t; }
function th(k, t, num) { return '<th class="' + (num ? 'num' : '') + (sortK === k ? ' sorted' + (sortD === 1 ? ' asc' : '') : '') + '" data-k="' + k + '">' + esc(T(t)) + '</th>'; }
function fill(id, all, f, name, cur, ok) {
var m = {}, o = [], i, k, h;
for (i = 0; i < D.stores.length; i++) { if (!ok(D.stores[i])) { continue; } k = f(D.stores[i]); if (!m[k]) { m[k] = 1; o.push(k); } }
if (cur && !m[cur]) { o.push(cur); }
o.sort(function (a, b) { return a - b; });
h = '<option value="0">' + esc(T(all)) + '</option>';
for (i = 0; i < o.length; i++) { h += '<option value="' + o[i] + '"' + (cur === o[i] ? ' selected' : '') + '>' + esc(name(o[i])) + '</option>'; }
el(id).innerHTML = h;
}
function lists() {
fill('fReg', 'All regions', regOf, regN, reg, function (s) { return !type || s[3] === type; });
fill('fType', 'All types', function (s) { return s[3]; }, tyN, type, function (s) { return !reg || regOf(s) === reg; });
}
function button() {
var n = open ? 1 : chosen().length;
el('printBtn').disabled = el('xlsBtn').disabled = busy || !n; el('xlsBtn').style.display = window.scXlsm ? '' : 'none';
el('printBtn').textContent = open ? T('Print') : T('Print count sheets');
el('backBtn').style.display = open ? '' : 'none';
}
function list() {
var R = rows(), i, s, b = 0, on = 0, h;
lists();
for (i = 0; i < R.length; i++) { b += R[i][5]; on += sel[R[i][0]] ? 1 : 0; }
h = '<table class="sc-l"><thead><tr><th class="ck"><input type="checkbox" id="ckAll" aria-label="' + T('Select all') + '"' + (R.length && on === R.length ? ' checked' : '') + '></th>' + th('name', 'Warehouse') + th('type', 'Type') + th('items', 'Items', 1) + th('lots', 'Lots', 1) + '</tr></thead><tbody>';
for (i = 0; i < R.length; i++) {
s = R[i];
h += '<tr class="drill-row' + (sel[s[0]] ? ' on' : '') + '" data-c="' + esc(s[0]) + '"><td class="ck"><input type="checkbox" aria-label="' + esc(nm(s[1], s[2])) + '"' + (sel[s[0]] ? ' checked' : '') + '></td><td><span class="tw">&#9656;</span> ' + esc(nm(s[1], s[2])) + '</td><td>' + esc(tyN(s[3])) + '</td><td class="num">' + fmt(s[4]) + '</td><td class="num">' + fmt(s[5]) + '</td></tr>';
}
if (!R.length) { h += '<tr><td colspan="5" class="sc-empty">' + T('No warehouse holds a balance') + '</td></tr>'; }
else { h += '<tr class="total-row"><td></td><td>' + T('Total') + '</td><td></td><td></td><td class="num">' + fmt(b) + '</td></tr>'; }
el('scBody').innerHTML = h + '</tbody></table>';
if (el('ckAll')) { el('ckAll').indeterminate = on > 0 && on < R.length; }
button();
}
function load(codes, done) {
busy = 1; button(); say(T('Loading...'));
window.apex.server.process('STCOUNT_AJAX', { x01: 'lots', x02: codes.join(',') }, {
success: function (d) { busy = 0; say(''); button(); if (!d || !d.ok || !d.stores.length) { say(T('The balances could not be loaded')); return; } done(d); },
error: function () { busy = 0; button(); say(T('The balances could not be loaded')); }
});
}
function books(codes, pw, n) {
if (n === codes.length) { busy = 0; button(); say(''); return; }
busy = 1; button(); say(T('Preparing the Excel files') + ' ' + (n + 1) + ' / ' + codes.length);
function no() { busy = 0; button(); say(T('The Excel file could not be prepared')); }
window.apex.server.process('STCOUNT_AJAX', { x01: 'all', x02: codes[n] }, {
success: function (d) { if (!d || !d.ok || !d.stores.length) { no(); return; } window.scXlsm.save(d.stores[0], d.items, d.asOf, pw).then(function () { window.setTimeout(function () { books(codes, pw, n + 1); }, 400); }, no); },
error: no
});
}
function face() {
var c = view === 'cost', i, q = document.querySelectorAll('.sc-f .filter-group'), k;
for (i = 0; i < q.length; i++) { k = q[i].classList; q[i].style.display = (k.contains('v-list') ? !open : k.contains('v-cost') ? c : !c) ? '' : 'none'; }
q = el('viewSeg').children;
for (i = 0; i < q.length; i++) { q[i].classList.toggle('on', q[i].getAttribute('data-v') === view); }
el('scMain').classList.toggle('sc-grid', c); el('vCost').style.display = el('printTablePanel').style.display = c ? '' : 'none'; el('scList').style.display = c ? 'none' : '';
}
function scope() { return { regN: reg ? regN(reg) : '', typeN: type ? tyN(type) : '', ok: function (c, t) { return (!type || t === type) && (!reg || +c.substring(0, 3) === reg); } }; }
function refresh() { if (view === 'cost') { lists(); window.scCost.show(scope()); } else { list(); } }
function turn(v) { if (busy || v === view) { return; } if (open) { back(); } view = v; say(''); face(); refresh(); }
function show(d) { open = d; face(); el('scBody').style.display = 'none'; document.body.classList.add('sc-on');
el('tableTitleText').textContent = d.stores.length === 1 ? nm(d.stores[0].a, d.stores[0].e) : T('Warehouses'); draw(); button(); window.scrollTo(0, 0); }
function draw() { if (open) { window.scSheet.draw(el('scSheets'), open, opt); } }
function back() { open = null; document.body.classList.remove('sc-on'); el('scSheets').innerHTML = ''; face(); el('scBody').style.display = ''; el('tableTitleText').textContent = T('Warehouses'); say(''); list(); }
function wire() {
el('fReg').addEventListener('change', function () { reg = +this.value; refresh(); });
el('fType').addEventListener('change', function () { type = +this.value; refresh(); });
el('viewSeg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { turn(b.getAttribute('data-v')); } });
el('resetBtn').addEventListener('click', function () {
if (busy) { return; }
if (open) { back(); }
reg = type = 0; sel = {}; sortK = ''; opt.blank = 1; el('fBlank').value = '1'; el('fPwd').value = '';
if (window.scCost) { window.scCost.reset(); }
refresh();
});
el('fBlank').addEventListener('change', function () { opt.blank = +this.value; draw(); });
el('scBody').addEventListener('click', function (e) {
var h = e.target.closest('th[data-k]'), r = e.target.closest('tr.drill-row'), k, R, i, on;
if (busy) { return; }
if (e.target.closest('.ck')) {
if (r) { k = r.getAttribute('data-c'); if (sel[k]) { delete sel[k]; } else { sel[k] = 1; } }
else { R = rows(); on = 0; for (i = 0; i < R.length; i++) { on += sel[R[i][0]] ? 1 : 0; } for (i = 0; i < R.length; i++) { if (on === R.length) { delete sel[R[i][0]]; } else { sel[R[i][0]] = 1; } } }
list(); return;
}
if (h) { k = h.getAttribute('data-k'); if (sortK === k) { sortD = -sortD; } else { sortK = k; sortD = k === 'items' || k === 'lots' ? -1 : 1; } list(); return; }
if (r) { load([r.getAttribute('data-c')], show); }
});
el('backBtn').addEventListener('click', back);
el('xlsBtn').addEventListener('click', function () {
var pw = el('fPwd').value;
if (window.scXlsm.bad(pw)) { say(T('The password takes English letters, digits and signs only, 15 at most')); el('fPwd').focus(); return; }
books(open ? open.stores.map(function (s) { return s.c; }) : chosen().map(function (s) { return s[0]; }), pw, 0);
});
el('printBtn').addEventListener('click', function () {
if (open) { window.print(); return; }
load(chosen().map(function (s) { return s[0]; }), function (d) { show(d); window.setTimeout(function () { window.print(); }, 60); });
});
window.addEventListener('beforeprint', function () { if (open) { window.scSheet.paper(true); } });
window.addEventListener('afterprint', function () { window.scSheet.paper(false); });
}
window.apex.server.process('STCOUNT_AJAX', { x01: 'stores' }, {
success: function (d) {
if (!d || !d.ok || !window.scSheet) { say(T('The balances could not be loaded')); return; }
D = d; say('');
el('asOfLine').className = 'asof-line' + (d.fresh ? ' fresh' : '');
el('asOfLine').textContent = T('Balance until') + ' ' + d.asOf;
wire();
if (!d.cost) { el('viewSeg').style.display = 'none'; }
turn(d.cost && window.scCost ? 'cost' : 'count');
},
error: function () { say(T('The balances could not be loaded')); }
});
}());

});
