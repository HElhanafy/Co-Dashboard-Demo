window.addEventListener("DOMContentLoaded",function(){
/* PRICES.COMPACT.JS - Price List: the default unit price of every item, class group capsule, Excel and PDF -> Execute when Page Loads */
function initPricesPage() {
var ids = ['pl-meta', 'pl-classes', 'pl-items'], J = {};
for (var i = 0; i < ids.length; i++) {
var el = document.getElementById(ids[i]);
if (!el) {
initPricesPage._t = (initPricesPage._t || 0) + 1;
if (initPricesPage._t < 100) { setTimeout(initPricesPage, 100); return; }
console.error('Price list: data region ' + ids[i] + ' not found.');
return;
}
J[ids[i]] = JSON.parse(el.textContent);
}
var META = J['pl-meta'], CLASSES = J['pl-classes'], ITEMS = J['pl-items'];
function T(x) { return window.jmT ? window.jmT(x) : x; }
function say(t) { if (window.jmAsk) { window.jmAsk({ text: T(t), yes: T('OK'), info: true }); } else { alert(T(t)); } }
function esc(s) {
return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) {
return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
});
}
function fp(v) { return (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function dmy(s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '-'; }
var SEP = ' ' + String.fromCharCode(8250) + ' ';
var ITM = {}, CLN = {};
CLASSES.forEach(function (c) { CLN[c.c] = c.n; });
ITEMS.forEach(function (it) { ITM[it.c] = it; });
var dp = '',
cls = '', qry = '', collapsed = {}, allClosed = false,
noSut = false, SUT = '1001';
function inDp(c, d) { c = +c; return !d || (d === 'M' ? c < 2100 : c >= 2001); }
function dpTxt() { return T(dp ? (dp === 'M' ? 'Medical' : 'Commercial') : 'All'); }
var fClass = document.getElementById('fClass'), fItem = document.getElementById('fItem'), fItemClr = document.getElementById('fItemClr'),
itemMenu = document.getElementById('itemMenu'), tHead = document.getElementById('tableHead'), tBody = document.getElementById('tableBody'),
noteEl = document.getElementById('tableNote'), titleEl = document.getElementById('tableTitleText'), toggleAll = document.getElementById('toggleAllBtn'),
dpTabs = document.getElementById('dpTabs'), panelEl = document.getElementById('printTablePanel'), scEl = panelEl.querySelector('.table-scroll'), tblEl = document.getElementById('plTable');
function seg(el) { if (window.jmCards) { window.jmCards.seg(el); } }
function setDp(v) {
dp = v;
Array.prototype.forEach.call(dpTabs.children, function (b) { b.className = b.getAttribute('data-d') === v ? 'active' : ''; });
seg(dpTabs);
if (cls && !inDp(cls, dp)) { window.skSetClass(''); }
}
var sutBtn = document.getElementById('sutBtn');
function setSut(on) {
noSut = !!on;
sutBtn.className = 'sk-tog' + (noSut ? ' on' : ''); sutBtn.setAttribute('aria-pressed', noSut ? 'true' : 'false');
if (noSut && cls === SUT) { window.skSetClass(''); }
}
sutBtn.addEventListener('click', function () { setSut(!noSut); render(); });
dpTabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { setDp(b.getAttribute('data-d')); render(); } });
seg(dpTabs);
CLASSES.forEach(function (c) { var o = document.createElement('option'); o.value = c.c; o.textContent = c.n; fClass.appendChild(o); });
(function () {
var btn = document.getElementById('fClassBtn'), lbl = document.getElementById('fClassLbl'), menu = document.getElementById('fClassMenu'),
qin = document.getElementById('fClassQ'), list = document.getElementById('fClassList'), pick = document.getElementById('clsPick'), m;
m = '<div class="ss-option" data-v="">' + esc(T('All Classes')) + '</div>';
CLASSES.forEach(function (c) { m += '<div class="ss-option" data-v="' + esc(c.c) + '"><span class="ss-code">' + esc(c.c) + '</span>' + esc(c.n) + '</div>'; });
list.innerHTML = m;
function open(o) { menu.className = 'ss-menu' + (o ? ' open' : ''); menu.style.display = o ? 'block' : ''; if (o) { qin.value = ''; filt(); qin.focus(); } }
function filt() { var q = qin.value.toUpperCase(), L = list.children, i; for (i = 0; i < L.length; i++) L[i].style.display = (!q || L[i].textContent.toUpperCase().indexOf(q) !== -1) && (!i || (inDp(L[i].getAttribute('data-v'), dp) && !(noSut && L[i].getAttribute('data-v') === SUT))) ? '' : 'none'; }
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
function itemOk(it) {
var q = qry.toLowerCase();
return (!cls || it.cl === cls) && inDp(it.cl, dp) && !(noSut && it.cl === SUT) && (!q || it.c.toLowerCase().indexOf(q) !== -1 || it.n.toLowerCase().indexOf(q) !== -1);
}
function items() { return ITEMS.filter(itemOk); }
function scopeTxt() { return (dp ? SEP + dpTxt() : '') + (cls ? SEP + (CLN[cls] || cls) : ''); }
function nowTxt() {
var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function printTitle() { return T('Co. Dashboard') + ' | ' + T('Price List') + scopeTxt() + ' | ' + T('Loaded') + ' ' + (META.asOf || '-') + ' | ' + T('Printed') + ' ' + nowTxt(); }
function buildPrintFilters() {
document.getElementById('printFilters').innerHTML = [
'<b>' + T('Class group') + ':</b> ' + dpTxt(), '<b>' + T('Item Class') + ':</b> ' + (cls ? esc(CLN[cls] || cls) : T('All')),
'<b>' + T('Item') + ':</b> ' + (qry ? esc(qry) : T('All'))].concat(noSut ? [T('Sutures hidden')] : [], ['<b>' + T('Prices loaded') + ':</b> ' + esc(META.asOf || '-')
]).join('<span class="pf-sep">|</span>');
}
function fitTable() {
panelEl.classList.remove('sk-narrow', 'sk-scroll');
if (scEl.clientWidth < 700 || tblEl.offsetWidth > scEl.clientWidth + 1) { panelEl.classList.add('sk-narrow'); if (tblEl.offsetWidth > scEl.clientWidth + 1) { panelEl.classList.add('sk-scroll'); } }
}
if (window.ResizeObserver) { new ResizeObserver(fitTable).observe(scEl); } else { window.addEventListener('resize', fitTable); }
function render() {
var rows = items(), html = '', curC = null;
titleEl.textContent = T('Price List') + scopeTxt();
buildPrintFilters();
toggleAll.style.display = rows.length ? '' : 'none';
tHead.innerHTML = '<tr class="print-title-row"><th colspan="4">' + esc(printTitle()) + '</th></tr><tr>' +
'<th class="c-code">' + T('Item code') + '</th><th class="c-name">' + T('Description') + '</th><th class="c-unit">' + T('Unit') + '</th><th class="c-price">' + T('Price') + '</th></tr>';
if (!rows.length) {
tBody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:24px">' + T('No items for this selection.') + '</td></tr>';
noteEl.style.display = 'none'; fitTable(); return;
}
rows.forEach(function (it, ix) {
if (it.cl !== curC) {
curC = it.cl;
html += '<tr class="gap"><td colspan="4"></td></tr><tr class="grp-row' + (collapsed[curC] ? '' : ' open') + '" data-c="' + esc(curC) + '"><td colspan="4"><span class="tw">&#9654;</span> ' + esc(CLN[curC] || ('Class ' + curC)) + '</td></tr>';
}
html += '<tr class="child-row' + (!rows[ix + 1] || rows[ix + 1].cl !== curC ? ' last' : '') + (collapsed[curC] ? ' hidden' : '') + '" data-c="' + esc(curC) + '">' +
'<td class="c-code">' + esc(it.c) + '</td><td class="c-name" title="' + esc(it.bn ? 'Brand: ' + it.bn : '') + '"><bdi dir="ltr">' + esc(it.n) + '</bdi></td>' +
'<td class="c-unit">' + esc(it.u) + '</td><td class="c-price">' + fp(it.p) + '</td></tr>';
});
tBody.innerHTML = html;
Array.prototype.forEach.call(tBody.querySelectorAll('tr.grp-row'), function (tr) {
tr.addEventListener('click', function () {
var c = tr.getAttribute('data-c');
collapsed[c] = !collapsed[c];
tr.classList.toggle('open', !collapsed[c]);
Array.prototype.forEach.call(tBody.querySelectorAll('tr.child-row[data-c="' + c + '"]'), function (x) { x.classList.toggle('hidden', !!collapsed[c]); });
});
});
noteEl.textContent = T('Prices in the default sale unit, VAT excluded as recorded in the system');
noteEl.style.display = '';
fitTable();
}
toggleAll.addEventListener('click', function () {
allClosed = !allClosed; collapsed = {};
if (allClosed) CLASSES.forEach(function (c) { collapsed[c.c] = true; });
this.textContent = T(allClosed ? 'Expand all' : 'Collapse all');
render();
});
fClass.addEventListener('change', function () { window.skSetClass(fClass.value); render(); });
var qt = null, shown = '';
fItem.addEventListener('input', function () {
fItemClr.style.display = fItem.value ? '' : 'none';
shown = ''; itemSearch();
clearTimeout(qt); qt = setTimeout(function () { qry = fItem.value.trim(); render(); }, 200);
});
fItem.addEventListener('focus', itemSearch);
function itemSearch() {
var q = fItem.value.trim().toLowerCase(), h = '', n = 0, i, it;
if (q.length < 2 || shown) { itemMenu.style.display = 'none'; return; }
for (i = 0; i < ITEMS.length && n < 20; i++) {
it = ITEMS[i];
if (!inDp(it.cl, dp) || (noSut && it.cl === SUT)) { continue; }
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
setDp(''); setSut(false); window.skSetClass(''); qry = ''; fItem.value = ''; shown = ''; fItemClr.style.display = 'none'; itemMenu.style.display = 'none';
collapsed = {}; allClosed = false; toggleAll.textContent = T('Collapse all');
render();
});
function doPrint() {
var orig = document.title, th = document.querySelector('#printTablePanel .print-title-row th');
if (th) th.textContent = printTitle();
document.title = 'Price_List_' + META.today;
document.body.classList.add('print-mode-table');
var back = function () { document.title = orig; document.body.classList.remove('print-mode-table'); window.removeEventListener('afterprint', back); };
window.addEventListener('afterprint', back);
window.print();
}
window.addEventListener('beforeprint', function () {
var wrap = document.querySelector('.wrap'), box = document.getElementById('jmPrintHead'), ar = document.documentElement.getAttribute('dir') === 'rtl';
if (!box) { box = document.createElement('div'); box.id = 'jmPrintHead'; wrap.insertBefore(box, wrap.firstChild); }
box.innerHTML = '<div class="pl-ph"><div class="pl-ph-t">' + esc((ar ? META.ttA : META.ttE) || T('Price List')) + '</div></div>';
var cs = window.getComputedStyle(document.documentElement), navy = cs.getPropertyValue('--navy').replace(/\s/g, ''), pink = cs.getPropertyValue('--pink').replace(/\s/g, ''),
st = document.getElementById('plPageCo'), q = function (s) { var o = '', i; for (i = 0; i < s.length; i++) { o += '\\' + s.charCodeAt(i).toString(16) + ' '; } return '"' + o + '"'; },
bx = 'font:700 17px ' + window.getComputedStyle(document.body).fontFamily + ' !important;color:' + navy + ' !important;vertical-align:bottom;white-space:nowrap;padding:0 0 2.2mm;margin:0 0 3.5mm;border-bottom:.7mm solid ',
rule = '{margin:21mm 10mm 10mm !important;@top-left{content:' + q(META.coE || 'Co. Dashboard') + ' !important;text-align:left;letter-spacing:.06em;width:calc(100% - 34mm);' + bx + navy + ';}' +
'@top-right{content:' + q(META.coA || T('Co. Dashboard')) + ' !important;text-align:right;width:34mm;' + bx + pink + ';}}',
css = '';
['', ' :left', ' :right', ' plPortrait', ' plPortrait:left', ' plPortrait:right'].forEach(function (p) { css += '@page' + p + rule; });
if (!st) { st = document.createElement('style'); st.id = 'plPageCo'; }
document.body.appendChild(st); st.textContent = '@media print{' + css + '}';
}, false);
function doExcel() {
if (!window.plXlsx) { say('Excel writer not loaded (PRICES_XLSX.JS).'); return; }
var lines = [], head = ['CLASS', 'ITEM CODE', 'DESCRIPTION', 'UNIT', 'PRICE'], widths, info;
items().forEach(function (it) { lines.push([[CLN[it.cl] || it.cl, 0], [it.c, 3], [it.n, 0], [it.u, 0], [it.p, 5]]); });
if (!lines.length) { say('Nothing to export for this selection.'); return; }
widths = '<cols><col min="1" max="1" width="22" customWidth="1"/><col min="2" max="2" width="15" customWidth="1"/><col min="3" max="3" width="52" customWidth="1"/><col min="4" max="5" width="13" customWidth="1"/></cols>';
info = 'Price List - Default unit' + (dp ? ' - ' + (dp === 'M' ? 'medical' : 'commercial') + ' classes' : '') + (noSut ? ' - sutures hidden' : '') + (cls ? ' - class ' + (CLN[cls] || cls) : '') + (qry ? ' - search "' + qry + '"' : '') + ' - ' + lines.length + ' rows - loaded ' + (META.asOf || '-');
window.plXlsx.save(info, head, lines, widths, 'Price_List_' + META.today + '.xlsx', 'Prices');
}
(function () {
var box = document.getElementById('exportBox');
if (!box) return;
if (window.jmExport) { window.jmExport.attach(box, { pdf: doPrint, excel: doExcel }); return; }
box.innerHTML = '<button type="button" class="btn-print btn-excel" id="excelBtn">Export Excel</button> ' +
'<button type="button" class="btn-print" id="printTableBtn">Print / PDF</button>';
document.getElementById('excelBtn').addEventListener('click', doExcel);
document.getElementById('printTableBtn').addEventListener('click', doPrint);
})();
(function () {
var line = document.getElementById('asOfLine'), ok = (META.asOf || '').slice(0, 10) === dmy(META.today);
document.getElementById('periodBadge').textContent = T('Default unit');
line.classList.toggle('fresh', ok);
line.textContent = ok ? T('Prices loaded today') + ' ' + META.asOf : T('Prices not loaded today') + ' ' + (META.asOf || '');
})();
render();
}
initPricesPage();

});
