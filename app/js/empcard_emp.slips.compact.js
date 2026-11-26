window.addEventListener("DOMContentLoaded",function(){
(function () {
var ov = null, S = null,
CSS = '.jes-ov{position:fixed;inset:0;background:var(--navy-a25);display:none;align-items:flex-start;justify-content:center;z-index:900;padding:24px 16px;overflow:auto}'
+ '.jes-win{background:var(--panel2);border:1px solid var(--border);border-radius:14px;width:100%;max-width:1560px}'
+ '.jes-h{display:flex;align-items:flex-start;gap:12px;padding:14px 18px 10px}.jes-h .t{flex:1}.jes-h .t b{display:block;font-size:var(--fs-figure);color:var(--navy);font-weight:600;unicode-bidi:plaintext}'
+ '.jes-h .t span{font-size:var(--fs-hint);color:var(--muted)}'
+ '.jes-b{margin:0 14px 14px;background:var(--panel);border:1px solid var(--border);border-radius:var(--r-card);padding:12px}'
+ '.jes-bar{display:flex;align-items:center;gap:10px;margin-bottom:12px}.jes-bar label{font-size:var(--fs-hint);color:var(--muted)}'
+ '.jes-bar select{height:34px;min-width:110px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font-weight:600}'
+ '.jes-t{width:100%;border-collapse:collapse}.jes-t th,.jes-t td{padding:8px;border:1px solid var(--cell-line);white-space:nowrap}'
+ '.jes-t th{font-size:var(--fs-label);font-weight:600;color:var(--navy);background:var(--box-bg);position:static;text-transform:none;letter-spacing:0;cursor:default}'
+ '.jes-t td{font-size:var(--fs-num);color:var(--text);font-variant-numeric:tabular-nums}.jes-t .num{text-align:end}'
+ '.jes-t th.ge{background:var(--navy-a12)}.jes-t th.gd{background:color-mix(in srgb,var(--pink) 16%,var(--panel));color:color-mix(in srgb,var(--pink) 75%,var(--text))}'
+ '.jes-t th.top{text-align:center}.jes-t td.gd{background:color-mix(in srgb,var(--pink) 4%,var(--panel))}'
+ '.jes-t td.se{background:var(--navy-a06);font-weight:600}.jes-t td.sd{background:color-mix(in srgb,var(--pink) 9%,var(--panel));font-weight:600;color:color-mix(in srgb,var(--pink) 75%,var(--text))}'
+ '.jes-t th.net{background:var(--navy);color:var(--panel)}.jes-t td.net{background:var(--navy-a06);font-weight:700;color:var(--navy)}'
+ '.jes-t tr.tot td{border-top:2px solid var(--pink);font-weight:700;background:var(--navy-a06)}.jes-t tr.tot td.sd,.jes-t tr.tot td.gd{background:color-mix(in srgb,var(--pink) 9%,var(--panel))}'
+ '.jes-t td.lv{background:var(--box-bg);color:var(--navy);text-align:start}.jes-t td.lv b{font-weight:600}'
+ '.jes-msg{padding:24px;text-align:center;color:var(--muted);font-size:var(--fs-body)}'
+ 'html[dir=rtl] .jes-t th{font-size:var(--ar-fs-label)}'
+ '.jes-ph{display:none}'
+ '@media print{body.jes-print>*:not(.jes-ov){display:none !important}body.jes-print .jes-ov{position:static;display:block !important;padding:0;background:none;overflow:visible}'
+ 'body.jes-print .jes-win{border:0;border-radius:0;max-width:none;background:none}body.jes-print .jes-h,body.jes-print .jes-bar{display:none !important}'
+ 'body.jes-print .jes-b{margin:0;padding:0;border:0;border-radius:0}body.jes-print .table-scroll{overflow:visible}'
+ 'body.jes-print .jes-ph{display:block;border-bottom:1.5px solid var(--navy);padding:0 0 5px;margin:0 0 8px;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
+ '.jes-ph .a{display:flex;justify-content:space-between;align-items:baseline;font-size:var(--pfs-meta);color:var(--print-muted)}.jes-ph .a b{font-size:var(--pfs-co);color:var(--navy);font-weight:700}'
+ '.jes-ph .b{font-size:var(--pfs-title);font-weight:700;margin:3px 0 2px;color:var(--print-text)}.jes-ph .c{font-size:var(--pfs-meta);color:var(--print-muted)}.jes-ph .c b{color:var(--print-text)}'
+ '.jes-ph .c i{font-style:normal;color:var(--border);margin:0 6px}'
+ 'body.jes-print .jes-t{font-size:var(--pfs-table)}body.jes-print .jes-t th,body.jes-print .jes-t td{padding:2px 4px;font-size:var(--pfs-table);-webkit-print-color-adjust:exact;print-color-adjust:exact}'
+ 'body.jes-print .jes-t thead{display:table-header-group}body.jes-print .jes-t tr{break-inside:avoid}body.jes-print .jme-link{text-decoration:none}}';
function T(s) { return window.jmT ? window.jmT(s) : s; }
function AR() { return window.JM_LANG === 'AR'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fm(v) {
var neg = +v < 0, s = Math.abs(+v || 0).toFixed(2), i = s.length - 3, f = s.substr(i), o = '';
s = s.substr(0, i);
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return (neg ? '-' : '') + s + o + f;
}
function dmy(s) { return s ? s.substring(8, 10) + '/' + s.substring(5, 7) + '/' + s.substring(0, 4) : ''; }
function mount() {
var st;
if (ov) { return; }
st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
ov = document.createElement('div'); ov.className = 'jes-ov'; document.body.appendChild(ov);
ov.addEventListener('mousedown', function (e) { if (e.target === ov) { close(); } }, false);
document.addEventListener('keydown', function (e) { var j = document.getElementById('jme-ov'); if (e.key === 'Escape' && S && !(j && j.style.display && j.style.display !== 'none')) { close(); } }, false);
ov.addEventListener('click', function (e) {
if (e.target.closest('[data-jx]')) { close(); return; }
if (e.target.closest('[data-jp]')) { print(); }
}, false);
ov.addEventListener('change', function (e) { if (e.target.id === 'jesYear') { load(e.target.value); } }, false);
}
function close() { if (ov) { ov.style.display = 'none'; ov.innerHTML = ''; } S = null; }
function print() {
var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }, pg = document.createElement('style'), ph = ov.querySelector('.jes-ph'), e = S.emp || {},
done = function () { document.body.classList.remove('jes-print'); if (pg.parentNode) { pg.parentNode.removeChild(pg); } window.removeEventListener('afterprint', done); };
if (ph) {
ph.innerHTML = '<div class="a"><b>' + esc(T('Co. Dashboard')) + '</b><span>' + esc(T('Printed')) + ' ' + p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + '</span></div>'
+ '<div class="b">' + esc(T('Payroll months')) + '</div><div class="c"><b>' + esc(T('Employee')) + ':</b> ' + esc(who(e)) + '<i>|</i><b>' + esc(T('Year')) + ':</b> ' + S.y + '</div>';
}
pg.textContent = '@media print{@page{size:A4 landscape;margin:10mm}}';
document.body.appendChild(pg);
document.body.classList.add('jes-print'); window.addEventListener('afterprint', done); window.print();
}
function who(e) { return e.no ? e.no + ' - ' + ((AR() ? e.na : e.ne) || e.na || e.ne || '') : ''; }
function head() {
return '<div class="jes-h"><div class="t"><b>' + esc(who(S.emp || {})) + '</b><span>' + esc(T('Payroll months')) + ' ' + String.fromCharCode(183) + ' ' + esc(T('Opened from') + ': ' + T(S.from || '')) + '</span></div>'
+ '<button type="button" class="btn-reset jes-x" data-jp="1">' + esc(T('Print / PDF')) + '</button><button type="button" class="btn-back jes-x" data-jx="1">&#10005; ' + esc(T('Close')) + '</button></div>';
}
function draw(d) {
var R = d.rows, E = [['Basic', 1], ['Housing', 2], ['Transport', 3], ['Communication', 4], ['Nature of work', 5], ['Other dues', 6]], D = [['Loans', 10], ['Insurance', 11], ['Absence', 12], ['Other deductions', 13]],
LV = d.leaves || [], ST = d.stl || [], EN = d.ent !== 0, BY = {}, LASTM = 0, mx = 0, m, k, lv, sl, td = 0, dd, cs, i, j, h, t = [], c, any = function (k) { var z; for (z = 0; z < R.length; z++) { if (+R[z][k]) { return true; } } return false; };
if (any(7)) { E.push(['Partners', 7]); }
if (any(8)) { E.push(['Saudi salaries refunded', 8]); }
S.emp = d.emp; S.y = d.y;
h = head() + '<div class="jes-b"><div class="jes-ph"></div><div class="jes-bar"><label>' + esc(T('Year')) + '</label><select id="jesYear">'
+ d.years.map(function (y) { return '<option value="' + y + '"' + (y === d.y ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select></div>';
if (!R.length) { ov.innerHTML = '<div class="jes-win">' + h + '<div class="jes-msg">' + esc(T('No payroll months in this year')) + '</div></div></div>'; return; }
h += '<div class="table-scroll"><table class="jes-t"><thead><tr><th rowspan="2">' + esc(T('Month')) + '</th><th rowspan="2" class="num">' + esc(T('Days')) + '</th><th class="ge top" colspan="' + (E.length + 1) + '">' + esc(T('Entitlements')) + '</th><th class="gd top" colspan="' + (D.length + 1) + '">' + esc(T('Deductions')) + '</th>'
+ '<th rowspan="2" class="num net">' + esc(T('Net')) + '</th>' + (EN ? '<th rowspan="2">' + esc(T('Entry')) + '</th>' : '') + '</tr><tr>'
+ E.map(function (x) { return '<th class="num">' + esc(T(x[0])) + '</th>'; }).join('') + '<th class="num ge">' + esc(T('Total entitlements')) + '</th>'
+ D.map(function (x) { return '<th class="num gd">' + esc(T(x[0])) + '</th>'; }).join('') + '<th class="num gd">' + esc(T('Total deductions')) + '</th></tr></thead><tbody>';
c = E.map(function (x) { return [x[1], '']; }).concat([[9, 'se']], D.map(function (x) { return [x[1], 'gd']; }), [[14, 'sd'], [15, 'net']]);
for (j = 0; j < c.length; j++) { t.push(0); }
for (i = 0; i < R.length; i++) { BY[R[i][0]] = R[i]; if (R[i][0] > mx) { mx = R[i][0]; } }
cs = c.length + (EN ? 2 : 1); dd = new Date();
if (+d.y === dd.getFullYear() && dd.getMonth() + 1 > mx) { k = mx; mx = dd.getMonth() + 1; } else { k = mx; }
LASTM = k;
for (m = 1; m <= mx; m++) {
i = BY[m]; k = d.y + '-' + (m < 10 ? '0' : '') + m;
h += '<tr><td>' + (m < 10 ? '0' : '') + m + '/' + d.y + '</td>';
if (i) {
dd = i[17] === null || i[17] === undefined ? null : Math.max(0, 31 - +i[17]);
if (dd !== null) { td += dd; }
h += '<td class="num">' + (dd === null ? '&mdash;' : dd) + '</td>';
for (j = 0; j < c.length; j++) { t[j] += +i[c[j][0]]; h += '<td class="num ' + c[j][1] + '">' + (+i[c[j][0]] ? fm(i[c[j][0]]) : '&mdash;') + '</td>'; }
h += (EN ? '<td>' + (i[16] ? '<span class="jme-link" data-jme="' + esc(i[16]) + '">' + esc(i[16].split('/').join(' / ')) + '</span>' : '&mdash;') + '</td>' : '') + '</tr>';
} else {
lv = null; sl = null;
for (j = 0; j < LV.length; j++) { if (LV[j][1] && LV[j][1].substring(0, 7) <= k && (LV[j][2] || LV[j][1]).substring(0, 7) >= k) { lv = LV[j]; break; } }
if (lv && +lv[0] === 12) { for (j = 0; j < ST.length; j++) { if (ST[j][0] && Math.abs(new Date(ST[j][0]) - new Date(lv[1])) <= 10 * 864e5) { sl = ST[j]; } } }
h += '<td class="num">&mdash;</td><td class="lv" colspan="' + cs + '">' + (lv
? '<b>' + esc(T(+lv[0] === 12 ? 'Annual leave' : (+lv[0] === 2 ? 'Emergency leave' : 'Leave'))) + '</b> ' + dmy(lv[1]) + ' ' + String.fromCharCode(8211) + ' ' + dmy(lv[2]) + ' ' + String.fromCharCode(183) + ' ' + (+lv[3]) + ' ' + esc(T('days'))
+ (sl ? ' ' + String.fromCharCode(183) + ' ' + esc(T('Leave pay')) + ' ' + fm(sl[1]) + (sl[2] ? ' ' + String.fromCharCode(183) + ' <span class="jme-link" data-jme="' + esc(sl[2]) + '">' + esc(sl[2].split('/').join(' / ')) + '</span>' : '') : '')
: esc(T(m > LASTM ? 'Not computed yet' : 'No salary in this month'))) + '</td></tr>';
}
}
h += '<tr class="tot"><td>' + esc(T('Total')) + '</td><td class="num">' + (td || '&mdash;') + '</td>';
for (j = 0; j < c.length; j++) { h += '<td class="num ' + c[j][1] + '">' + (t[j] ? fm(t[j]) : '&mdash;') + '</td>'; }
ov.innerHTML = '<div class="jes-win">' + h + (EN ? '<td></td>' : '') + '</tr></tbody></table></div></div></div>';
}
function load(year) {
var emp = S.code;
ov.innerHTML = '<div class="jes-win">' + head() + '<div class="jes-b"><div class="jes-msg">' + esc(T('Loading...')) + '</div></div></div>';
apex.server.process('EMP_SLIPS_AJAX', { x01: emp, x02: year || '' }, {
dataType: 'json',
success: function (d) { if (!S || S.code !== emp) { return; } if (!d || !d.ok) { fail((d && d.error) || 'no answer'); } else { draw(d); } },
error: function () { if (S && S.code === emp) { fail('The server did not answer. Please try again.'); } }
});
}
function fail(m) { ov.innerHTML = '<div class="jes-win">' + head() + '<div class="jes-b"><div class="jes-msg">' + esc(T(m)) + '</div></div></div>'; }
function open(empCode, o) {
mount();
S = { code: empCode, from: (o && o.from) || '', emp: (o && o.emp) || null, y: null };
ov.style.display = 'flex';
load((o && o.year) || '');
}
window.jmEmpSlips = { open: open, close: close };
}());

});
