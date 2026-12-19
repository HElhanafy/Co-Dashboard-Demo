window.addEventListener("DOMContentLoaded",function(){
function initStockPage() {
var ids = ['sk-meta', 'sk-i18n', 'sk-stores', 'sk-classes', 'sk-items'], J = {};
for (var i = 0; i < ids.length; i++) {
var el = document.getElementById(ids[i]);
if (!el) {
initStockPage._t = (initStockPage._t || 0) + 1;
if (initStockPage._t < 100) { setTimeout(initStockPage, 100); return; }
console.error('Stock page: data region ' + ids[i] + ' not found.');
return;
}
J[ids[i]] = JSON.parse(el.textContent);
}
var META = J['sk-meta'], I18N = J['sk-i18n'], STORES = J['sk-stores'],
CLASSES = J['sk-classes'], ITEMS = J['sk-items'];
var BR = I18N.br || {};
function T(x) { return window.jmT ? window.jmT(x) : x; }
function say(t) { if (window.jmAsk) { window.jmAsk({ text: T(t), yes: T('OK'), info: true }); } else { alert(T(t)); } }
function idxOf(arr, v) { for (var i = 0; i < arr.length; i++) if (arr[i] === v) return i; return -1; }
function hasVal(arr, v) { return idxOf(arr, v) !== -1; }
function esc(s) {
return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) {
return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
});
}
function qb(v, it) {
if (Math.abs(v) >= 1 || v === 0 || !(it.f > 1)) { return q1(v); }
var base = v * it.f, us = it.us || [], i, q, nm, fc;
for (i = 0; i < us.length; i++) {
fc = +us[i][1]; q = base / fc;
if (Math.abs(q) >= 1) { return tag(q, us[i][0]); }
}
return tag(base, it.bu || '');
}
function tag(q, nm) {
var r = Math.round(q * 10) / 10, t;
t = r === 0 ? (Math.round(q * 1000) / 1000).toFixed(3) : (r % 1 ? r.toFixed(1) : String(r));
return '<span class="qb">' + t + ' ' + esc(nm) + '</span>';
}
function q1(v) {
var r = Math.round(v * 10) / 10;
return r.toLocaleString('en-US', { minimumFractionDigits: r % 1 ? 1 : 0, maximumFractionDigits: 1 });
}
function dmy(s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '-'; }
function addDays(s, n) {
var d = new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10) + n);
return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}
var DASH = String.fromCharCode(8212), SEP = ' ' + String.fromCharCode(8250) + ' ';
var STM = {};
var TYPES = [];
var TORD = { 1: 1, 3: 2, 2: 3, 4: 4, 11: 5 };
(function () {
var seen = {};
STORES.forEach(function (s) {
STM[s.c] = s;
if (!seen[s.t]) { seen[s.t] = 1; TYPES.push({ t: s.t, tl: s.tl }); }
});
TYPES.sort(function (a, b) { return (TORD[a.t] || 9) - (TORD[b.t] || 9); });
})();
var ITM = {};
ITEMS.forEach(function (it) { ITM[it.c] = it; });
var CLN = {};
CLASSES.forEach(function (c) { CLN[c.c] = c.n; });
function brName(p) {
if (BR[p]) return BR[p];
var s = null;
for (var i = 0; i < STORES.length; i++) if (STORES[i].p === p) { s = STORES[i]; break; }
return s ? s.pn : p;
}
var date = META.today, type = TYPES.length ? TYPES[0].t : 1;
var dp = '',
cls = '', qry = '', selB = [], openB = null,
REPS = 4,
selS = [],
selSFor = null;
function syncOpen() {
openB = selB.length === 1 ? selB[0] : null;
if (openB !== selSFor) {
selSFor = openB;
selS = (openB && +type !== REPS) ? branchStores(openB).map(function (s) { return s.c; }) : [];
}
}
function inDp(c, d) { c = +c; return !d || (d === 'M' ? c < 2100 : c >= 2001); }
function branchStores(p) { return typeStores().filter(function (s) { return s.p === p; }); }
function stName(s) { return s.ns || s.na || s.n; }
var BAL = {};
var loaded = false, collapsed = {};
var LOT = false;
var fDate = document.getElementById('fDate'), fType = document.getElementById('fType'),
fClass = document.getElementById('fClass'), fItem = document.getElementById('fItem'),
fItemClr = document.getElementById('fItemClr'), chips = document.getElementById('branchChips'), wChips = document.getElementById('storeChips'),
tHead = document.getElementById('tableHead'), tBody = document.getElementById('tableBody'),
backBtn = document.getElementById('backBtn');
fDate.min = META.minD; fDate.max = META.today; fDate.value = date;
TYPES.forEach(function (t) {
var o = document.createElement('option'); o.value = t.t; o.textContent = t.tl; fType.appendChild(o);
});
fType.value = type;
function seg(el) { if (window.jmCards) { window.jmCards.seg(el); } }
var typeChips = document.getElementById('typeChips'), SHORT = { 1: 'Main', 2: 'Expired', 3: 'Government', 4: 'Salesmen', 11: 'Sale ban' };
function paintTypeChips() {
typeChips.innerHTML = TYPES.map(function (t) {
return '<button type="button"' + (t.t === +type ? ' class="active"' : '') + ' data-t="' + t.t + '" title="' + esc(t.tl) + '">' + esc(SHORT[t.t] ? T(SHORT[t.t]) : t.tl) + '</button>';
}).join('');
seg(typeChips);
}
typeChips.addEventListener('click', function (e) {
var b = e.target.closest('button');
if (b) { fType.value = b.getAttribute('data-t'); fType.dispatchEvent(new Event('change')); }
});
paintTypeChips();
var dpTabs = document.getElementById('dpTabs');
function setDp(v) {
dp = v;
Array.prototype.forEach.call(dpTabs.children, function (b) { b.className = b.getAttribute('data-d') === v ? 'active' : ''; });
seg(dpTabs);
if (cls && !inDp(cls, dp)) { window.skSetClass(''); }
}
dpTabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { setDp(b.getAttribute('data-d')); render(); } });
seg(dpTabs);
CLASSES.forEach(function (c) {
var o = document.createElement('option'); o.value = c.c;
o.textContent = c.n; fClass.appendChild(o);
});
(function () {
var btn = document.getElementById('fClassBtn'), lbl = document.getElementById('fClassLbl'), menu = document.getElementById('fClassMenu'),
qin = document.getElementById('fClassQ'), list = document.getElementById('fClassList'), pick = document.getElementById('clsPick'), m;
if (!btn) { window.skSetClass = function (v) { fClass.value = v; cls = v; }; return; }
m = '<div class="ss-option" data-v="">' + esc(T('All Classes')) + '</div>';
CLASSES.forEach(function (c) { m += '<div class="ss-option" data-v="' + esc(c.c) + '"><span class="ss-code">' + esc(c.c) + '</span>' + esc(c.n) + '</div>'; });
list.innerHTML = m;
function open(o) { menu.className = 'ss-menu' + (o ? ' open' : ''); menu.style.display = o ? 'block' : ''; if (o) { qin.value = ''; filt(); qin.focus(); } }
function filt() { var q = qin.value.toUpperCase(), L = list.children, i; for (i = 0; i < L.length; i++) L[i].style.display = (!q || L[i].textContent.toUpperCase().indexOf(q) !== -1) && (!i || inDp(L[i].getAttribute('data-v'), dp)) ? '' : 'none'; }
window.skSetClass = function (v) { fClass.value = v; cls = v; lbl.textContent = v ? (CLN[v] || v) : T('All Classes'); btn.className = 'cls-btn' + (v ? ' picked' : ''); };
btn.addEventListener('click', function () { open(menu.className.indexOf('open') === -1); });
qin.addEventListener('input', filt);
qin.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
list.addEventListener('click', function (e) {
var t = e.target;
while (t && t !== list && !(t.getAttribute && t.getAttribute('data-v') !== null)) t = t.parentNode;
if (!t || t === list) return;
window.skSetClass(t.getAttribute('data-v')); open(false); render();
});
document.addEventListener('click', function (e) { if (!pick.contains(e.target)) open(false); });
})();
var HAS = {};
function indexStock() {
HAS = {};
for (var c in BAL) for (var s in BAL[c]) if (Math.abs(BAL[c][s]) > 0.0005) HAS[s] = 1;
}
function typeStores() { return STORES.filter(function (s) { return s.t === +type && HAS[s.c]; }); }
function branches() {
var seen = {}, out = [];
typeStores().forEach(function (s) {
if (!seen[s.p]) { seen[s.p] = 1; out.push(s.p); }
});
out.sort();
return out;
}
function columns() {
if (openB) {
return branchStores(openB).filter(function (s) { return hasVal(selS, s.c); })
.map(function (s) { return { k: s.c, lb: stName(s), stores: [s.c] }; });
}
var bs = branches().filter(function (p) { return !selB.length || hasVal(selB, p); });
return bs.map(function (p) {
return { k: p, lb: brName(p),
stores: typeStores().filter(function (s) { return s.p === p; }).map(function (s) { return s.c; }) };
});
}
function showTot(cols) { return !(openB && cols.length === 1); }
function ncols(cols) { return cols.length + 3 + (showTot(cols) ? 1 : 0); }
function itemOk(it) {
var q = qry.toLowerCase();
return (!cls || it.cl === cls) && inDp(it.cl, dp) && (!q || it.c.toLowerCase().indexOf(q) !== -1 || it.n.toLowerCase().indexOf(q) !== -1);
}
function itemRows(cols) {
var out = [],
totS = openB ? branchStores(openB).map(function (s) { return s.c; }) : null;
ITEMS.forEach(function (it) {
if (!itemOk(it)) return;
var b = BAL[it.c], vals = [], tot = 0, any = false;
for (var i = 0; i < cols.length; i++) {
var v = 0;
if (b) for (var j = 0; j < cols[i].stores.length; j++) v += (b[cols[i].stores[j]] || 0);
v = v / (it.f || 1);
if (v !== 0) any = true;
vals.push(v); if (!totS) tot += v;
}
if (totS && b) {
for (var k = 0; k < totS.length; k++) tot += (b[totS[k]] || 0);
tot = tot / (it.f || 1);
if (!cols.length && tot !== 0) any = true;
}
if (!any) return;
out.push({ it: it, v: vals, t: tot });
});
return { rows: out };
}
function titleTxt() {
var t = TYPES.filter(function (x) { return x.t === +type; })[0];
return (LOT ? lotScope() : scopeTxt()) + (t ? SEP + t.tl : '') + SEP + dmy(date);
}
function scopeTxt() {
if (!openB) return T('Stock by Branch');
var one = selS.length === 1 ? branchStores(openB).filter(function (s) { return s.c === selS[0]; })[0] : null;
return T(brName(openB)) + (one ? SEP + stName(one) : SEP + T('Warehouses'));
}
function litStores() { return openB ? branchStores(openB).filter(function (s) { return !selS.length || hasVal(selS, s.c); }) : typeStores().filter(function (s) { return !selB.length || hasVal(selB, s.p); }); }
function lotScope(full) {
var L = litStores(), part = openB && L.length < branchStores(openB).length;
if (!openB) return selB.length ? selB.map(function (p) { return T(brName(p)); }).join(' + ') : T('All branches');
return T(brName(openB)) + SEP + (!part && branchStores(openB).length > 1 ? T('all warehouses') : (full || L.length < 3 ? L.map(stName).join(' + ') : T('Warehouses')));
}
var panelEl = document.getElementById('printTablePanel'), scEl = panelEl.querySelector('.table-scroll'), tblEl = document.getElementById('skTable');
function fitTable() {
panelEl.classList.remove('sk-narrow', 'sk-scroll');
if (scEl.clientWidth < 1040 || tblEl.offsetWidth > scEl.clientWidth + 1) { panelEl.classList.add('sk-narrow'); if (tblEl.offsetWidth > scEl.clientWidth + 1) { panelEl.classList.add('sk-scroll'); } }
}
if (window.ResizeObserver) { new ResizeObserver(fitTable).observe(scEl); } else { window.addEventListener('resize', fitTable); }
function render() {
syncOpen();
paintChips();
document.getElementById('tableTitleText').textContent = LOT ? T('Stock by Lot') + SEP + lotScope() : scopeTxt();
backBtn.style.display = openB ? '' : 'none';
document.getElementById('periodBadge').textContent = T('Till') + ' ' + dmy(date);
buildPrintFilters();
note();
if (LOT) { window.stockLots.render(); fitTable(); return; }
var cols = columns(), rows = itemRows(cols).rows;
document.getElementById('toggleAllBtn').style.display = rows.length ? '' : 'none';
document.getElementById('skTable').style.setProperty('--nb', cols.length);
document.getElementById('skCols').innerHTML = '<col class="k-code"><col><col class="k-unit">' + cols.map(function () { return '<col class="k-br">'; }).join('') + (showTot(cols) ? '<col class="k-tot">' : '');
var h = '<tr class="print-title-row"><th colspan="' + ncols(cols) + '">' + esc(printTitle()) + '</th></tr><tr>' +
'<th class="c-code">' + T('Item code') + '</th><th>' + T('Description') + '</th><th class="c-unit">' + T('Unit') + '</th>';
cols.forEach(function (c) {
h += '<th class="num ar" title="' + esc(c.k) + '">' + esc(T(c.lb)) + '</th>';
});
if (showTot(cols)) h += '<th class="num">' + T('Total') + '</th>';
h += '</tr>';
tHead.innerHTML = h;
if (!rows.length) {
tBody.innerHTML = '<tr><td colspan="' + ncols(cols) + '" style="text-align:center;color:var(--muted);padding:24px">' +
T(loaded ? 'No items with stock for this selection.' : 'Loading...') + '</td></tr>';
return;
}
var html = '', curC = null, n = 0;
rows.forEach(function (r, ix) {
var it = r.it;
if (it.cl !== curC) {
curC = it.cl;
html += groupRow(curC, ncols(cols));
}
html += '<tr class="child-row' + (!rows[ix + 1] || rows[ix + 1].it.cl !== curC ? ' last' : '') + (collapsed[curC] ? ' hidden' : '') + '" data-c="' + esc(curC) + '">' +
itemCells(it);
r.v.forEach(function (v) {
html += v === 0 ? '<td class="num z">' + DASH + '</td>'
: '<td class="num' + (v < 0 ? ' neg' : '') + '">' + qb(v, it) + '</td>';
});
html += (showTot(cols) ? '<td class="num c-tot">' + qb(r.t, it) + '</td>' : '') + '</tr>';
n++;
});
tBody.innerHTML = html;
wireGroups(); fitTable();
}
function groupRow(c, n) {
return '<tr class="gap"><td colspan="' + n + '"></td></tr><tr class="grp-row' + (collapsed[c] ? '' : ' open') + '" data-c="' + esc(c) + '"><td colspan="' + n + '"><span class="tw">&#9654;</span> ' + esc(CLN[c] || ('Class ' + c)) + '</td></tr>';
}
function itemCells(it) {
return '<td class="c-code">' + esc(it.c) + '</td><td class="c-name" title="' + esc(it.bn ? 'Brand: ' + it.bn : '') + '"><bdi dir="ltr">' + esc(it.n) + '</bdi></td><td class="c-unit' + (it.nf ? ' nf' : '') + '">' + esc(it.u) + (it.nf ? ' *' : '') + '</td>';
}
function wireGroups() {
Array.prototype.forEach.call(tBody.querySelectorAll('tr.grp-row'), function (tr) {
tr.addEventListener('click', function () {
var c = tr.getAttribute('data-c');
collapsed[c] = !collapsed[c];
tr.classList.toggle('open', !collapsed[c]);
Array.prototype.forEach.call(tBody.querySelectorAll('tr.child-row[data-c="' + c + '"]'), function (x) {
x.classList.toggle('hidden', !!collapsed[c]);
});
});
});
}
function note() {
var el = document.getElementById('tableNote');
el.textContent = loaded || LOT ? '' : T('Loading balances...');
el.style.display = loaded || LOT ? 'none' : '';
}
function typeStoreWord() {
var t = TYPES.filter(function (x) { return x.t === +type; })[0];
return t ? t.tl : 'warehouses';
}
var WICO = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10"/></svg>';
function allBranches() {
var seen = {}, out = [], reps = +type === REPS;
STORES.forEach(function (s) { if (HAS[s.c] && (s.t === REPS) === reps && !seen[s.p]) { seen[s.p] = 1; out.push(s.p); } });
return out.sort();
}
function evenTiles() {
var w = 100;
chips.style.setProperty('--bw', 'auto');
Array.prototype.forEach.call(chips.querySelectorAll('button'), function (b) { w = Math.max(w, Math.ceil(b.getBoundingClientRect().width) + 1); });
chips.style.setProperty('--bw', w + 'px');
}
function evenChips() {
var w = 116;
wChips.style.display = 'flex';
Array.prototype.forEach.call(wChips.querySelectorAll('button'), function (b) { w = Math.max(w, Math.ceil(b.getBoundingClientRect().width) + 1); });
wChips.style.display = '';
wChips.style.setProperty('--cw', w + 'px');
}
function paintChips() {
var ws = openB ? branchStores(openB) : [];
chips.innerHTML = allBranches().map(function (p) {
var n = branchStores(p).length, on = hasVal(selB, p);
return '<button type="button"' + (on ? ' class="on"' : '') + (n || on ? '' : ' disabled') + ' data-p="' + esc(p) + '"><b>' + esc(T(brName(p))) + '</b>' + (n ? '<em title="' + T('Warehouses') + '">' + WICO + n + '</em>' : '') + '</button>';
}).join('') || '<span class="sk-hint">' + T(loaded ? 'No branches with stock for this warehouse type' : 'Loading...') + '</span>';
var allOn = LOT && (selS.length !== 1 || ws.length === 1);
wChips.innerHTML = (LOT && ws.length > 1 ? '<button type="button" class="sk-all' + (allOn ? ' on' : '') + '" data-s="">' + T('All') + '</button>' : '') +
ws.map(function (w) { return '<button type="button"' + ((LOT ? !allOn || ws.length === 1 ? hasVal(selS, w.c) || ws.length === 1 : false : hasVal(selS, w.c)) ? ' class="on"' : '') + ' data-s="' + esc(w.c) + '">' + esc(stName(w)) + '</button>'; }).join('') || '<span class="sk-hint">' + T('Choose one branch to see its warehouses') + '</span>';
evenTiles(); evenChips();
}
function flip(list, v) { var i = idxOf(list, v); if (i === -1) { list.push(v); } else { list.splice(i, 1); } render(); }
chips.addEventListener('click', function (e) {
var b = e.target.closest('button'), p = b && b.getAttribute('data-p');
if (!b) return;
if (LOT) { selB = hasVal(selB, p) && selB.length === 1 ? [] : [p]; render(); } else { flip(selB, p); }
});
wChips.addEventListener('click', function (e) {
var b = e.target.closest('button'), c = b && b.getAttribute('data-s');
if (!b) return;
if (LOT) { selS = c ? [c] : []; render(); } else { flip(selS, c); }
});
function lotScopeReset() { if (!LOT) return; if (selB.length > 1) { selB = []; } if (selS.length > 1) { selS = []; } }
backBtn.addEventListener('click', function () {
selB = []; render();
});
var allClosed = false;
document.getElementById('toggleAllBtn').addEventListener('click', function () {
allClosed = !allClosed;
collapsed = {};
if (allClosed) CLASSES.forEach(function (c) { collapsed[c.c] = true; });
collapsed['0'] = allClosed;
this.textContent = T(allClosed ? 'Expand all' : 'Collapse all');
render();
});
function load() {
loaded = false; fDate.disabled = true; render();
apex.server.process('STOCK_AJAX', { x01: 'bal', x02: date }, {
success: function (d) {
fDate.disabled = false;
if (!d || d.err) { say((d && d.err) || 'Could not load balances.'); return; }
BAL = {};
d.rows.forEach(function (a) { (BAL[a[0]] || (BAL[a[0]] = {}))[a[1]] = a[2]; });
indexStock();
selB = selB.filter(function (p) { return hasVal(branches(), p); });
loaded = true; render();
},
error: function () {
fDate.disabled = false;
say('Could not load balances. Make sure the STOCK_AJAX process exists.');
}
});
}
function setDate(s) {
if (!s || s < META.minD || s > META.today) return;
date = s; fDate.value = s; load();
}
fDate.addEventListener('change', function () { setDate(fDate.value); });
fType.addEventListener('change', function () { type = +fType.value; selB = []; paintTypeChips(); render(); });
fClass.addEventListener('change', function () { window.skSetClass(fClass.value); render(); });
var qt = null, itemMenu = document.getElementById('itemMenu'), shown = '';
fItem.addEventListener('input', function () {
fItemClr.style.display = fItem.value ? '' : 'none';
shown = '';
itemSearch();
clearTimeout(qt); qt = setTimeout(function () { qry = fItem.value.trim(); render(); }, 200);
});
fItem.addEventListener('focus', itemSearch);
function itemSearch() {
var q = fItem.value.trim().toLowerCase(), h = '', n = 0, i, it;
if (q.length < 2 || shown) { itemMenu.style.display = 'none'; return; }
for (i = 0; i < ITEMS.length && n < 20; i++) {
it = ITEMS[i];
if (!inDp(it.cl, dp)) { continue; }
if (it.c.toLowerCase().indexOf(q) !== -1 || it.n.toLowerCase().indexOf(q) !== -1) {
n++;
h += '<div class="ss-option" data-c="' + esc(it.c) + '"><span class="ss-code">' + esc(it.c) + '</span><bdi class="ss-n">' + esc(it.n) + '</bdi><small>' + esc(CLN[it.cl] || '') + '</small></div>';
}
}
itemMenu.innerHTML = h || '<div class="ss-empty">' + T('No item matches') + '</div>';
var rc = fItem.getBoundingClientRect();
itemMenu.style.maxHeight = Math.max(160, window.innerHeight - rc.bottom - 24) + 'px';
itemMenu.style.display = 'block';
itemMenu.style.transform = '';
var mr = itemMenu.getBoundingClientRect(), kr = document.querySelector('.sk-filters').getBoundingClientRect(),
dx = mr.left < kr.left + 8 ? kr.left + 8 - mr.left : (mr.right > kr.right - 8 ? kr.right - 8 - mr.right : 0);
if (dx) { itemMenu.style.transform = 'translateX(' + Math.round(dx) + 'px)'; }
Array.prototype.forEach.call(itemMenu.querySelectorAll('.ss-option'), function (o) {
o.addEventListener('click', function () { pickItem(o.getAttribute('data-c')); });
});
}
function pickItem(c) {
var it = ITM[c];
if (!it) return;
shown = it.c + SEP + it.n; fItem.value = shown; fItemClr.style.display = '';
itemMenu.style.display = 'none';
clearTimeout(qt); qry = it.c; render();
}
fItem.addEventListener('keydown', function (e) {
var open = itemMenu.style.display === 'block', opts = open ? itemMenu.querySelectorAll('.ss-option') : [], cur = -1, i, k = e.key;
for (i = 0; i < opts.length; i++) { if (opts[i].className.indexOf('active') !== -1) cur = i; }
if ((k === 'ArrowDown' || k === 'ArrowUp') && opts.length) {
e.preventDefault();
cur = k === 'ArrowDown' ? (cur + 1) % opts.length : (cur <= 0 ? opts.length - 1 : cur - 1);
for (i = 0; i < opts.length; i++) { opts[i].className = 'ss-option' + (i === cur ? ' active' : ''); }
if (opts[cur].scrollIntoView) opts[cur].scrollIntoView({ block: 'nearest' });
} else if (k === 'Enter') {
e.preventDefault();
if (open && opts.length) pickItem(opts[cur === -1 ? 0 : cur].getAttribute('data-c'));
} else if (k === 'Escape' && open) { itemMenu.style.display = 'none'; }
});
document.addEventListener('click', function (e) { if (!itemMenu.contains(e.target) && e.target !== fItem) itemMenu.style.display = 'none'; });
window.addEventListener('resize', function () { if (itemMenu.style.display === 'block') itemSearch(); });
window.addEventListener('scroll', function () { if (itemMenu.style.display === 'block') itemSearch(); }, true);
fItemClr.addEventListener('click', function () { fItem.value = ''; qry = ''; shown = ''; fItemClr.style.display = 'none'; itemMenu.style.display = 'none'; render(); fItem.focus(); });
document.getElementById('resetBtn').addEventListener('click', function () {
type = TYPES.length ? TYPES[0].t : 1; fType.value = type; paintTypeChips();
setDp(''); window.skSetClass(''); qry = ''; fItem.value = ''; shown = ''; fItemClr.style.display = 'none'; itemMenu.style.display = 'none';
selB = []; collapsed = {}; allClosed = false;
document.getElementById('toggleAllBtn').textContent = T('Collapse all');
if (date !== META.today) setDate(META.today); else render();
});
function nowTxt() {
var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function printTitle() { return T(LOT ? 'Co. Dashboard | Stock by Lot' : 'Co. Dashboard | Stock Balances') + ' - ' + titleTxt() + ' | ' + T('Loaded') + ' ' + (META.asOf || '-') + ' | ' + T('Printed') + ' ' + nowTxt(); }
function buildPrintFilters() {
var box = document.getElementById('printFilters');
var t = TYPES.filter(function (x) { return x.t === +type; })[0];
box.innerHTML = [
'<b>' + T('Till date') + ':</b> ' + dmy(date),
'<b>' + T('Warehouse Type') + ':</b> ' + esc(t ? t.tl : '-'),
'<b>' + T('Class group') + ':</b> ' + T(dp ? (dp === 'M' ? 'Medical' : 'Commercial') : 'All'),
'<b>' + T('Item Class') + ':</b> ' + (cls ? esc(CLN[cls] || cls) : T('All')),
'<b>' + T('Item') + ':</b> ' + (qry ? esc(qry) : T('All')),
'<b>' + T('Branches') + ':</b> ' + (LOT ? esc(lotScope(true)) : openB ? esc(scopeTxt()) :
(selB.length ? selB.map(brName).map(T).map(esc).join(', ') : T('All'))),
'<b>' + T('Loaded') + ':</b> ' + esc(META.asOf || '-')
].join('<span class="pf-sep">|</span>');
}
function printTable() {
var orig = document.title, t = printTitle();
var th = document.querySelector('#printTablePanel .print-title-row th');
if (th) th.textContent = t;
document.title = (LOT ? 'Stock_Lots_' : 'Stock_Balances_') + date;
document.body.classList.add('print-mode-table');
var back = function () {
document.title = orig; document.body.classList.remove('print-mode-table');
window.removeEventListener('afterprint', back);
};
window.addEventListener('afterprint', back);
window.print();
}
function printScope() {
if (LOT) return lotScope(true);
if (!openB) return selB.length ? selB.map(function (p) { return T(brName(p)); }).join(' + ') : T('All branches');
var W = branchStores(openB), L = W.filter(function (s) { return hasVal(selS, s.c); });
return T(brName(openB)) + SEP + (L.length === W.length && W.length > 1 ? T('all warehouses') : L.map(stName).join(' + '));
}
window.addEventListener('beforeprint', function () {
var wrap = document.querySelector('.wrap'), box = document.getElementById('jmPrintHead'), t = TYPES.filter(function (x) { return x.t === +type; })[0], f = [];
if (!box) { box = document.createElement('div'); box.id = 'jmPrintHead'; wrap.insertBefore(box, wrap.firstChild); }
if (t) f.push(esc(t.tl));
if (dp) f.push(T(dp === 'M' ? 'Medical' : 'Commercial'));
if (cls) f.push(esc(CLN[cls] || cls));
if (qry) f.push(esc(qry));
var ph = '<div class="ph-top"><b class="ph-co">' + T('Co. Dashboard') + '</b><span class="ph-at">' + T('Loaded') + ' ' + esc(META.asOf || '-') + '  |  ' + T('Printed') + ' ' + nowTxt() + '</span></div>' +
'<div class="sk-ph"><b class="sk-ph-s">' + esc(printScope()) + '</b><div class="sk-ph-c"><div class="ph-title">' + T(LOT ? 'Stock by Lot' : 'Stock Balances') + '</div><div>' + T('Till') + ' ' + dmy(date) + '</div></div>' +
'<span class="sk-ph-e">' + f.join('<span class="pf-sep">|</span>') + '</span></div>';
box.innerHTML = ph;
var th = document.querySelector('#printTablePanel .print-title-row th');
if (th) { th.innerHTML = '<div class="sk-pt" dir="' + (document.documentElement.getAttribute('dir') || 'ltr') + '">' + ph + '</div>'; }
}, false);
var saveXlsx = window.skXlsx;
function infoTxt() {
var t = TYPES.filter(function (x) { return x.t === +type; })[0];
return 'till ' + dmy(date) + ' (inclusive) - ' + (t ? t.tl : '') + (LOT ? ' - ' + lotScope(true) : (openB ? ' - ' + scopeTxt() : '')) +
(dp ? ' - ' + (dp === 'M' ? 'medical' : 'commercial') + ' classes' : '') + (cls ? ' - class ' + (CLN[cls] || cls) : '') + (qry ? ' - search "' + qry + '"' : '');
}
function exportExcel() {
if (LOT) { window.stockLots.excel(); return; }
if (!loaded) { say('Balances are still loading.'); return; }
var cols = columns(), rows = itemRows(cols).rows;
if (!rows.length) { say('Nothing to export for this selection.'); return; }
var info = 'Stock Balances - ' + infoTxt() + ' - ' + rows.length + ' items - loaded ' + (META.asOf || '-');
var head = ['CLASS', 'ITEM CODE', 'DESCRIPTION', 'UNIT'];
cols.forEach(function (c) { head.push(c.lb); });
if (showTot(cols)) head.push('TOTAL');
var lines = [];
rows.forEach(function (rw) {
var it = rw.it, cells = [[CLN[it.cl] || it.cl, 0], [it.c, 3], [it.n, 0], [it.u, 0]];
rw.v.forEach(function (v) { cells.push([v, 2]); });
if (showTot(cols)) cells.push([rw.t, 2]);
lines.push(cells);
});
var widths = '<cols><col min="1" max="1" width="22" customWidth="1"/><col min="2" max="2" width="15" customWidth="1"/>' +
'<col min="3" max="3" width="52" customWidth="1"/><col min="4" max="4" width="8" customWidth="1"/>' +
'<col min="5" max="' + head.length + '" width="13" customWidth="1"/></cols>';
saveXlsx(info, head, lines, widths, 'Stock_Balances_' + date + (openB ? '_' + openB : '') + '.xlsx', 'Stock ' + date);
}
(function () {
var box = document.getElementById('exportBox');
if (!box) return;
if (window.jmExport) { window.jmExport.attach(box, { pdf: printTable, excel: exportExcel }); return; }
box.innerHTML = '<button type="button" class="btn-print btn-excel" id="excelBtn">Export Excel</button> ' +
'<button type="button" class="btn-print" id="printTableBtn">Print / PDF</button>';
document.getElementById('excelBtn').addEventListener('click', exportExcel);
document.getElementById('printTableBtn').addEventListener('click', printTable);
})();
if (window.stockLots) {
window.stockLots.init({
META: META, ITEMS: ITEMS, ITM: ITM, CLN: CLN, T: T, esc: esc, dmy: dmy, qb: qb, DASH: DASH, say: say,
itemOk: itemOk, groupRow: groupRow, itemCells: itemCells, wireGroups: wireGroups, printTitle: printTitle, infoTxt: infoTxt, saveXlsx: saveXlsx,
state: function () { return { date: date, loaded: loaded, collapsed: collapsed, stores: litStores().map(function (s) { return s.c; }) }; },
setLot: function (on) { LOT = !!on; lotScopeReset(); },
render: render
});
}
(function () {
var line = document.getElementById('asOfLine');
var ok = (META.asOf || '').slice(0, 10) === dmy(META.today);
line.classList.toggle('fresh', ok);
line.textContent = ok ? T('Movements loaded today') + ' ' + META.asOf
: T('Movements not loaded today') + ' ' + (META.asOf || '');
})();
load();
}
initStockPage();

});
