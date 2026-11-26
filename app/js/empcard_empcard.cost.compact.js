window.addEventListener("DOMContentLoaded",function(){
(function () {
var CACHE = {}, STYLE = false,
MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
CSS = '.eck-2{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:16px;align-items:start}'
+ '.eck-bar{display:flex;align-items:center;gap:10px;margin-bottom:12px}.eck-bar label{font-size:var(--fs-hint);color:var(--muted)}'
+ '.eck-sel{height:32px;min-width:110px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:inherit;font-weight:600;padding:0 8px}'
+ '.eck-t{width:100%;border-collapse:collapse}.eck-t th,.eck-t td{padding:9px 8px;border:1px solid var(--cell-line);text-align:start;white-space:nowrap}'
+ '.eck-t th{font-size:var(--fs-label);font-weight:600;color:var(--navy);background:var(--box-bg);position:static;text-transform:none;letter-spacing:0;cursor:default}'
+ '.eck-t td{font-size:var(--fs-num);color:var(--text);font-variant-numeric:tabular-nums}.eck-t .num{text-align:end}.eck-t td.b{font-weight:600;color:var(--navy);unicode-bidi:plaintext}'
+ '.eck-t td.net{background:var(--navy-a06);font-weight:700;color:var(--navy)}.eck-t th.net{background:var(--navy);color:var(--panel)}'
+ '.eck-t tr.dr{cursor:pointer}.eck-t tr.dr:hover td{background:var(--box-bg)}.eck-t tr.dr td.b:before{content:"\\25B8";margin-inline-end:6px;color:var(--muted)}'
+ 'html[dir=rtl] .eck-t tr.dr td.b:before{content:"\\25C2"}'
+ '.eck-t tr.grp td{background:var(--box-bg);font-weight:700;color:var(--navy)}.eck-t tr.sub td{font-weight:700;background:var(--navy-a06)}'
+ '.eck-t tr.tot td{border-top:2px solid var(--pink);font-weight:700;background:var(--navy-a06)}.eck-t td.neg{color:var(--pink)}'
+ 'html[dir=rtl] .eck-t th{font-size:var(--ar-fs-label)}@media (max-width:1100px){.eck-2{grid-template-columns:1fr}}'
+ '#eckW{position:fixed;inset:0;background:var(--navy-a25);display:none;align-items:center;justify-content:center;z-index:900;padding:24px 16px;overflow:auto}'
+ '#eckW .ec-sc{width:100%;max-width:620px;margin:auto}.eck-car{margin:14px 0 8px;font-size:var(--fs-body);color:var(--navy);font-weight:600;unicode-bidi:plaintext}'
+ '.eck-car:first-of-type{margin-top:0}.eck-car small{font-weight:400;color:var(--muted);font-size:var(--fs-hint);margin-inline-start:8px}';
window.ecTabs = window.ecTabs || {};
function fm(v) {
var neg = +v < 0, s = Math.abs(+v || 0).toFixed(2), i = s.length - 3, f = s.substr(i), o = '';
s = s.substr(0, i);
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return (neg ? '-' : '') + s + o + f;
}
function detail(e, A, d, row) {
var T = A.T, esc = A.esc, o = document.getElementById('eckW'), D = (d.det || {})[row[0]] || [], h = '', i, j, st, shut = function () { o.style.display = 'none'; o.innerHTML = ''; },
tbl = function (L, total, zero) {
var x = '<div class="table-scroll"><table class="eck-t"><thead><tr><th>' + esc(T('Item')) + '</th><th class="num net">' + esc(T('Amount')) + '</th></tr></thead><tbody>', k;
for (k = 0; k < L.length; k++) { if (+L[k][2] || zero) { x += '<tr><td class="b" dir="auto">' + esc(A.nm(L[k][0], L[k][1])) + '</td><td class="num net">' + fm(L[k][2]) + '</td></tr>'; } }
return x + '<tr class="tot"><td>' + esc(T('Total')) + '</td><td class="num net">' + fm(total) + '</td></tr></tbody></table></div>';
};
if (!o) {
o = document.createElement('div'); o.id = 'eckW'; document.body.appendChild(o);
o.addEventListener('mousedown', function (ev) { if (ev.target === o || ev.target.closest('[data-kx]')) { shut(); } }, false);
document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && o.style.display !== 'none') { shut(); } }, false);
}
if (row[0] === 'CUST') {
for (i = 0; i < D.length; i++) {
h += '<div class="eck-car">' + esc((D[i].plate ? D[i].plate + ' ' + A.DOT + ' ' : '') + A.nm(D[i].ne, D[i].na)) + (D[i].from ? '<small>' + esc(T('Handed over on')) + ' ' + A.dmy(D[i].from) + '</small>' : '') + '</div>' + tbl(D[i].items || [], D[i].total);
}
} else { h = tbl(D, row[3], row[0] === 'PROV'); }
o.innerHTML = '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(A.nm(row[1], row[2])) + ' ' + A.DOT + ' ' + d.y + ' ' + A.DOT + ' <span dir="auto">' + esc(e.no + ' - ' + A.nm(e.ne, e.na)) + '</span></h3>'
+ '<button type="button" class="btn-back" data-kx="1">&#10005; ' + esc(T('Close')) + '</button></div>' + h + '</div>';
o.style.display = 'flex';
}
function paint(host, e, A, d) {
var T = A.T, esc = A.esc, R = d.rows || [], M = d.months || [], has = +d.rev !== 0, h, i, r, st,
pc = function (v) { return +d.exp ? (+v / +d.exp * 100).toFixed(1) + '%' : '&mdash;'; };
if (!STYLE) { st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); STYLE = true; }
h = '<div class="eck-bar"><label>' + esc(T('Year')) + '</label><select id="eckYear" class="eck-sel">' + (d.years || []).map(function (y) { return '<option value="' + y + '"' + (+y === +d.y ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select></div>'
+ '<div class="eck-2"><div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Statement by item')) + '</h3></div><div class="table-scroll"><table class="eck-t"><thead><tr><th>' + esc(T('Item')) + '</th><th class="num">' + esc(T('Share of expenses')) + '</th>'
+ '<th class="num net">' + esc(T('Amount')) + '</th></tr></thead><tbody>';
for (i = 0; i < R.length; i++) {
r = R[i];
if (r[0] === 'REV') { h += '<tr class="sub"><td colspan="2" dir="auto">' + esc(A.nm(r[1], r[2])) + '</td><td class="num net">' + fm(r[3]) + '</td></tr><tr class="grp"><td colspan="3">' + esc(T('Expenses')) + '</td></tr>'; continue; }
h += '<tr' + (+r[4] ? ' class="dr" data-kr="' + i + '"' : '') + '><td class="b" dir="auto">' + esc(A.nm(r[1], r[2])) + '</td><td class="num">' + pc(r[3]) + '</td><td class="num net">' + fm(r[3]) + '</td></tr>';
}
if (!R.length) { h += '<tr><td colspan="3" class="ec-soon">' + esc(T('No entries in this year')) + '</td></tr>'; }
h += '<tr class="sub"><td colspan="2">' + esc(T('Total expenses')) + '</td><td class="num net">' + fm(d.exp) + '</td></tr>'
+ (has ? '<tr class="tot"><td colspan="2">' + esc(T('Net')) + '</td><td class="num net' + (+d.net < 0 ? ' neg' : '') + '">' + fm(d.net) + '</td></tr>' : '')
+ (d.prov !== null && d.prov !== undefined ? '<tr class="dr" data-kp="1"><td class="b" colspan="2">' + esc(T('Provisions balance at the end of')) + ' ' + d.y + '</td><td class="num net">' + fm(d.prov) + '</td></tr>' : '')
+ '</tbody></table></div></div><div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Statement by month')) + '</h3></div><div class="table-scroll"><table class="eck-t"><thead><tr><th>' + esc(T('Month')) + '</th>'
+ (has ? '<th class="num">' + esc(T('Revenues')) + '</th>' : '') + '<th class="num">' + esc(T('Expenses')) + '</th>' + (has ? '<th class="num net">' + esc(T('Net')) + '</th>' : '') + '</tr></thead><tbody>';
for (i = 0; i < M.length; i++) {
h += '<tr><td>' + esc(T(MN[+M[i][0] - 1])) + '</td>' + (has ? '<td class="num">' + (+M[i][1] ? fm(M[i][1]) : '&mdash;') + '</td>' : '') + '<td class="num">' + (+M[i][2] ? fm(M[i][2]) : '&mdash;') + '</td>'
+ (has ? '<td class="num net' + (+M[i][1] - +M[i][2] < 0 ? ' neg' : '') + '">' + fm(+M[i][1] - +M[i][2]) + '</td>' : '') + '</tr>';
}
host.innerHTML = h + '<tr class="tot"><td>' + esc(T('Total')) + '</td>' + (has ? '<td class="num">' + fm(d.rev) + '</td>' : '') + '<td class="num">' + fm(d.exp) + '</td>' + (has ? '<td class="num net' + (+d.net < 0 ? ' neg' : '') + '">' + fm(d.net) + '</td>' : '')
+ '</tr></tbody></table></div></div></div>';
host.onchange = function (ev) { if (ev.target.id === 'eckYear') { load(host, e, A, ev.target.value); } };
host.onclick = function (ev) {
var b = ev.target.closest('[data-kr],[data-kp]');
if (!b) { return; }
detail(e, A, d, b.getAttribute('data-kp') ? ['PROV', 'Provisions balance', T('Provisions balance'), d.prov] : R[+b.getAttribute('data-kr')]);
};
}
function load(host, e, A, y) {
var k = e.code + '_' + (y || '');
if (CACHE[k]) { paint(host, e, A, CACHE[k]); return; }
host.innerHTML = '<div class="ec-soon">' + A.esc(A.T('Loading...')) + '</div>';
A.ajax('EMPCARD_COST_AJAX', { x01: 'cost', x02: e.code, x03: y || '' }, function (d) { CACHE[k] = d; CACHE[e.code + '_' + d.y] = d; if (document.body.contains(host)) { paint(host, e, A, d); } },
function (m) { if (document.body.contains(host)) { host.innerHTML = '<div class="ec-soon"><b>' + A.esc(A.T(m)) + '</b></div>'; } });
}
window.ecTabs.cost = { draw: function (host, e, A) { load(host, e, A, ''); } };
}());

});
