window.addEventListener("DOMContentLoaded",function(){
(function () {
var cache = {}, ctx = null, last = null;
function T(s) { return (window.jmT || function (x) { return x; })(s); }
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function fmt(v) {
v = Math.round((+v || 0) * 100) / 100;
var neg = v < 0, s = Math.abs(v).toFixed(Math.abs(v) % 1 ? 2 : 0);
return (neg ? '-' : '') + s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function dmy(iso) { return iso ? iso.split('-').reverse().join('/') : ''; }
function num(v, cls) { return '<td class="num' + (cls ? ' ' + cls : '') + '">' + (+v ? fmt(v) : '') + '</td>'; }
function call(p, ok) {
apex.server.process('PAYROLL_LOANS_AJAX', p, { dataType: 'json', success: ok, error: function () { ok({ error: 'Loans data could not be loaded' }); } });
}
var L = { emp: 0, name: 1, term: 2, n: 3, val: 4, paid: 5, rem: 6, ded: 7, halt: 8, unauth: 9, prev: 10 };
var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dedHead(back) { var m = ctx.m - back; if (m < 1) { m += 12; } return T('Deduction of') + ' ' + T(MN[m - 1]); }
function rowsOf(d) {
var out = [], i, r, g;
for (i = 0; i < d.rows.length; i++) {
r = d.rows[i]; g = ctx.who(r[L.emp]);
if (ctx.co !== 'ALL' && g.co !== ctx.co) { continue; }
out.push({ r: r, g: g, slip: ctx.slip(r[L.emp]) });
}
out.sort(function (a, b) { return ((+a.g.gsort || 99) - (+b.g.gsort || 99)) || (a.r[L.emp] - b.r[L.emp]); });
return out;
}
function draw(d) {
var list = rowsOf(d), h, i, x, r, t = { n: 0, val: 0, paid: 0, rem: 0, ded: 0, prev: 0 }, note, miss, title = T('Employees loans statement');
h = '<table class="pay-table ln-table"><thead><tr><th class="c-no">#</th><th class="c-emp">' + T('Emp.') + '</th><th class="c-name">' + T('Employee name') + '</th><th class="ln-np">' + T('Payroll group') + '</th>'
+ '<th class="num ln-np">' + T('No. of loans') + '</th><th class="num">' + T('Loans value') + '</th><th class="num gE">' + T('Amount paid') + '</th>'
+ '<th class="num gD ln-np">' + dedHead(1) + '</th><th class="num gD">' + dedHead(0) + '</th><th class="num c-net">' + T('Remaining') + '</th><th class="ln-np">' + T('Notes') + '</th></tr></thead><tbody>';
for (i = 0; i < list.length; i++) {
x = list[i]; r = x.r;
miss = Math.abs((+r[L.ded] || 0) - (x.slip || 0)) > 0.004;
note = [];
if (+r[L.halt]) { note.push('<span class="st-warn">' + T('Stopped') + ' ' + fmt(r[L.halt]) + '</span>'); }
if (miss) { note.push('<span class="st-bad">' + T('Deduction differs from the payroll') + '</span>'); }
if (+r[L.term]) { note.push('<span class="st-ok">' + T('Terminated') + '</span>'); }
h += '<tr class="emp-row ln-row' + (miss ? ' st-flag' : '') + '" data-e="' + r[L.emp] + '"><td class="c-no">' + (i + 1) + '</td><td class="c-emp">' + r[L.emp] + '</td><td class="c-name"><span class="tw">&#9656;</span> ' + esc(r[L.name]) + '</td><td class="ln-np">' + esc(x.g.gname || '') + '</td>'
+ '<td class="num ln-np">' + r[L.n] + '</td>' + num(r[L.val]) + num(r[L.paid], 'gE') + num(r[L.prev], 'gD ln-np') + num(r[L.ded], 'gD') + num(r[L.rem], 'c-net') + '<td class="ln-np">' + note.join(' ') + '</td></tr>';
t.n += +r[L.n]; t.val += +r[L.val]; t.paid += +r[L.paid]; t.rem += +r[L.rem]; t.ded += +r[L.ded]; t.prev += +r[L.prev] || 0;
}
if (!list.length) { h += '<tr><td colspan="11" class="empty">' + T('No employee with a loan balance') + '</td></tr>'; }
h += '</tbody><tfoot><tr class="total-row"><td colspan="3">' + T('Total') + ' (' + list.length + ' ' + T('employees') + ')</td><td class="ln-np"></td><td class="num ln-np">' + t.n + '</td>' + num(t.val) + num(t.paid, 'gE') + num(t.prev, 'gD ln-np') + num(t.ded, 'gD') + num(t.rem, 'c-net') + '<td class="ln-np"></td></tr></tfoot></table>';
ctx.el.innerHTML = '<table class="pw"><thead><tr><td><div class="pw-head"><div class="pw-t">' + esc(title) + '</div><div class="pw-m">' + esc(T('As of') + ' ' + dmy(d.asOf)) + '</div></div></td></tr></thead><tbody><tr><td>' + h + '</td></tr></tbody></table>';
ctx.title(title, list.length + ' ' + T('employees') + ' - ' + T('As of') + ' ' + dmy(d.asOf) + ' - ' + T('Remaining') + ' ' + fmt(t.rem));
last = { d: d, list: list, title: title };
}
function show(c) {
var key = c.y + '_' + c.m;
ctx = c;
if (cache[key]) { draw(cache[key]); return; }
c.el.innerHTML = '<div class="empty">' + T('Loading...') + '</div>';
call({ x01: 'list', x02: c.y, x03: c.m }, function (d) {
if (!d || d.error) { c.el.innerHTML = '<div class="empty">' + esc(d && d.error ? d.error : 'error') + '</div>'; return; }
cache[key] = d;
if (ctx === c) { draw(d); }
});
}
function win(emp) {
if (window.jmEmpLoans && ctx) { window.jmEmpLoans.open(emp, { byNo: 1, y: ctx.y, m: ctx.m, from: 'Employees loans statement' }); }
}
window.addEventListener('beforeprint', function () {
var c = document.body.classList, on = !!(ctx && ctx.el && ctx.el.querySelector('.ln-table')) && !c.contains('pgw-printing') && !c.contains('jel-print') && !c.contains('jes-print');
c.toggle('ln-print', on);
}, false);
window.addEventListener('afterprint', function () { document.body.classList.remove('ln-print'); }, false);
function excel() {
var lines = [], i, x, r;
if (!window.svXlsx || !last) { return; }
for (i = 0; i < last.list.length; i++) {
x = last.list[i]; r = x.r;
lines.push([[r[L.emp], 3], [r[L.name], 0], [x.g.gname || '', 0], [+r[L.n], 3], [+r[L.val], 5], [+r[L.paid], 5], [+r[L.prev] || 0, 5], [+r[L.ded], 5], [+r[L.rem], 5], [+r[L.halt], 5]]);
}
window.svXlsx.save(last.title + ' - ' + T('As of') + ' ' + dmy(last.d.asOf),
[T('Emp.'), T('Employee name'), T('Payroll group'), T('No. of loans'), T('Loans value'), T('Amount paid'), dedHead(1), dedHead(0), T('Remaining'), T('Stopped')], lines,
'<cols><col min="1" max="1" width="9" customWidth="1"/><col min="2" max="2" width="34" customWidth="1"/><col min="3" max="3" width="24" customWidth="1"/><col min="4" max="10" width="13" customWidth="1"/></cols>',
'Loans_' + last.d.asOf + '.xlsx', 'Loans');
}
document.addEventListener('click', function (e) {
var t = e.target;
while (t && t !== document && !(t.classList && t.classList.contains('ln-row'))) { t = t.parentNode; }
if (t && t !== document) { win(t.getAttribute('data-e')); }
});
window.payLoans = { show: show, excel: excel };
})();

});
