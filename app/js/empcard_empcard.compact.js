window.addEventListener("DOMContentLoaded",function(){
(function () {
var el = document.getElementById('ec-data');
if (!el) { return; }
var CFG = JSON.parse(el.textContent), DOT = String.fromCharCode(183), EMPS = [], E = null, TAB = 'ov', hover = -1, shown = [], busy = false,
TABS0 = [['ov', 'Overview'], ['pay', 'Pay'], ['doc', 'Documents'], ['time', 'Leave and settlements'], ['cust', 'Custody'], ['cost', 'Cost']];
var TABS = TABS0.filter(function (t) { return t[0] !== 'cost' || +CFG.cost === 1; });
function $(i) { return document.getElementById(i); }
function T(s) { return window.jmT ? window.jmT(s) : s; }
function AR() { return window.JM_LANG === 'AR'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function dmy(s) { return s ? s.substring(8, 10) + '/' + s.substring(5, 7) + '/' + s.substring(0, 4) : ''; }
function nm(e, a) { return (AR() && a) ? a : (e || a || ''); }
function unit(n, w) {
if (!AR()) { return n + ' ' + w + (n === 1 ? '' : 's'); }
return n === 1 ? T(w + ' one') : (n === 2 ? T(w + ' two') : n + ' ' + T(w + (n <= 10 ? ' few' : ' many')));
}
function span(a, b, yearsOnly) {
var m, y;
if (!a || !b || b < a) { return ''; }
m = (+b.substring(0, 4) - +a.substring(0, 4)) * 12 + (+b.substring(5, 7) - +a.substring(5, 7)) - (b.substring(8, 10) < a.substring(8, 10) ? 1 : 0);
y = Math.floor(m / 12); m = m % 12;
if (yearsOnly) { return unit(y, 'year'); }
return (y ? unit(y, 'year') : '') + (y && m ? (AR() ? ' ' + T('span and') : ' and ') : '') + (m || !y ? unit(m, 'month') : '');
}
function row(k, v, bad, sub) { return '<div class="ec-l"><span>' + esc(T(k)) + '</span><b' + (bad ? ' class="bad"' : '') + '>' + (v === '' || v == null ? '&mdash;' : esc(v)) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</b></div>'; }
function cc(k, code, name) {
return '<div class="ec-l st"><span>' + esc(T(k)) + '</span><b' + (code ? '' : ' class="bad"') + '>' + (code ? '<span dir="ltr">' + esc(code) + '</span>' + (name ? ' ' + DOT + ' <span dir="auto">' + esc(name) + '</span>' : '') : '&mdash;') + '</b></div>';
}
function ajax(proc, args, ok, fail) {
apex.server.process(proc, args, {
dataType: 'json',
success: function (d) { if (!d || !d.ok) { fail((d && d.error) || 'no answer'); } else { ok(d); } },
error: function () { fail('The server did not answer. Please try again.'); }
});
}
var API = { T: T, esc: esc, dmy: dmy, nm: nm, span: span, row: row, ajax: ajax, DOT: DOT, today: function () { return CFG.today; } };
window.ecCard = API;
window.ecTabs = window.ecTabs || {};
function hay(e) { return (e[1] + ' ' + (e[2] || '') + ' ' + (e[3] || '') + ' ' + (e[8] || '')).toLowerCase(); }
function menu(q) {
var i, n = 0, h = '', e;
q = q.replace(/^\s+|\s+$/g, '').toLowerCase();
shown = [];
for (i = 0; i < EMPS.length && n < 40; i++) {
e = EMPS[i];
if (q && e.k.indexOf(q) < 0) { continue; }
shown.push(e); n++;
h += '<div class="ec-opt' + (e.a ? '' : ' off') + '" data-i="' + (n - 1) + '"><span class="c">' + esc(e.no) + '</span><span>' + esc(nm(e.ne, e.na)) + '</span><span class="d">' + esc(e.dept || '') + (q && e.id && e.id.toLowerCase().indexOf(q) >= 0 ? ' ' + DOT + ' ' + esc(e.id) : '') + (e.a ? '' : ' ' + DOT + ' ' + esc(T('Service ended'))) + '</span></div>';
}
$('ecMenu').innerHTML = h || '<div class="ec-none">' + esc(T('No matching employee')) + '</div>';
hover = -1;
$('ecMenu').classList.add('open');
}
function mark() {
var o = $('ecMenu').querySelectorAll('.ec-opt'), i;
for (i = 0; i < o.length; i++) { o[i].classList.toggle('active', i === hover); }
if (o[hover]) { o[hover].scrollIntoView({ block: 'nearest' }); }
}
function pick(e) {
$('ecMenu').classList.remove('open');
$('ecQ').value = e.no + ' - ' + nm(e.ne, e.na);
$('ecQ').blur();
open(e.code);
}
$('ecQ').addEventListener('input', function () { menu($('ecQ').value); }, false);
$('ecQ').addEventListener('focus', function () { $('ecQ').select(); menu(''); }, false);
$('ecQ').addEventListener('keydown', function (ev) {
if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
ev.preventDefault();
if (!shown.length) { return; }
hover = ev.key === 'ArrowDown' ? Math.min(hover + 1, shown.length - 1) : Math.max(hover - 1, 0);
mark();
} else if (ev.key === 'Enter') {
ev.preventDefault();
if (shown.length) { pick(shown[hover >= 0 ? hover : 0]); }
} else if (ev.key === 'Escape') { $('ecMenu').classList.remove('open'); }
}, false);
$('ecMenu').addEventListener('mousedown', function (ev) {
var o = ev.target.closest('.ec-opt');
if (o) { ev.preventDefault(); pick(shown[+o.getAttribute('data-i')]); }
}, false);
document.addEventListener('click', function (ev) { if (!ev.target.closest('.ec-pick')) { $('ecMenu').classList.remove('open'); } }, false);
function side(e) {
return '<aside class="ec-side"><div class="ec-top"><div class="ec-no" dir="ltr">' + esc(e.no) + '</div><div class="n">' + esc(nm(e.ne, e.na)) + '</div>'
+ '<div class="s">' + esc([nm(e.jobe, e.job), nm(e.depte, e.dept)].filter(function (x) { return x; }).join(' ' + DOT + ' ')) + '</div>'
+ '<span class="pill ' + (e.act ? 'ok' : 'bad') + '">' + esc(T(e.act ? 'Active' : 'Service ended')) + '</span></div>'
+ '<div class="ec-sec"><h4>' + esc(T('Facts')) + '</h4>' + row('Company', T(e.comp === 'ITS' ? 'Sister Co.' : 'Co. Dashboard')) + row('Nationality', nm(e.nate, e.nat)) + row('Sector', e.l2) + row('Section', e.l3)
+ cc('Cost centre 1', e.cc1, nm(e.cc1e, e.cc1n)) + cc('Cost centre 2', e.cc2, nm(e.cc2e, e.cc2n)) + (e.act ? '' : row('Service ended on', dmy(e.term))) + '</div></aside>';
}
function tabBar() {
return '<div class="ec-tabs" id="ecTabs">' + TABS.map(function (t) { return '<button type="button" data-tab="' + t[0] + '"' + (t[0] === TAB ? ' class="on"' : '') + '>' + esc(T(t[1])) + '</button>'; }).join('')
+ (window.ecPrint ? window.ecPrint.button(API) : '') + '</div>';
}
function tabBody() {
var host = $('ecBody'), t = window.ecTabs[TAB];
if (!host || !E) { return; }
if (t && t.draw) { t.draw(host, E, API); return; }
host.innerHTML = '<div class="ec-soon"><b>' + esc(T('This tab is under construction')) + '</b></div>';
}
function under() {
var host = $('ecUnder'), k, o;
if (!host || !E) { return; }
for (k in window.ecTabs) {
if (window.ecTabs[k] && window.ecTabs[k].under) { o = document.createElement('div'); host.appendChild(o); window.ecTabs[k].under(o, E, API); }
}
}
function draw() {
$('ecFilters').style.display = (!E && window.ecList) ? 'none' : '';
if (!E && window.ecList) { window.ecList.show($('ecHost'), API, open); return; }
if (!E) { $('ecHost').innerHTML = '<div class="ec-soon"><b>' + esc(T('Choose an employee')) + '</b><span>' + esc(T('Type the number or a part of the name, then pick from the list')) + '</span></div>'; return; }
$('ecHost').innerHTML = (window.ecList ? '<div class="el-bar"><button type="button" class="btn-back" id="ecBack">' + (AR() ? '&#8594; ' : '&#8592; ') + esc(T('Back')) + '</button><span><span class="crumb">' + esc(T('Employees'))
+ '</span><span class="crumb-sep">' + String.fromCharCode(8250) + '</span><span class="crumb crumb-last"><bdi><span dir="ltr">' + esc(E.no) + '</span> ' + DOT + ' ' + esc(nm(E.ne, E.na)) + '</bdi></span></span><span class="el-al" id="ecAl">' + (window.ecTabs && window.ecTabs.ov && window.ecTabs.ov.alerts ? window.ecTabs.ov.alerts(E, API) : '') + '</span></div>' : '')
+ '<div class="ec-pa"><div class="ec-sidecol">' + side(E) + '<div id="ecUnder"></div></div><section>' + tabBar() + '<div id="ecBody"></div></section></div>';
under();
tabBody();
}
$('ecHost').addEventListener('click', function (ev) {
var b = ev.target.closest('[data-tab]');
if (ev.target.closest('#ecBack')) { E = null; TAB = 'ov'; $('ecQ').value = ''; draw(); return; }
if (ev.target.closest('#ecPrn')) { if (window.ecPrint) { window.ecPrint.run(E, API, $('ecPrn')); } return; }
if (ev.target.closest('#ecPrnT')) { if (window.ecPrint && window.ecPrint.tab) { b = TABS.filter(function (t) { return t[0] === TAB; })[0]; window.ecPrint.tab(E, API, $('ecBody'), b ? T(b[1]) : ''); } return; }
if (!b) { return; }
TAB = b.getAttribute('data-tab');
$('ecTabs').querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
tabBody();
}, false);
function open(code) {
if (busy) { return; }
busy = true;
$('ecHost').innerHTML = '<div class="ec-soon">' + esc(T('Loading...')) + '</div>';
ajax('EMPCARD_AJAX', { x01: 'emp', x02: code }, function (d) { busy = false; E = d.e; draw(); },
function (m) { busy = false; E = null; $('ecHost').innerHTML = '<div class="ec-soon"><b>' + esc(T(m)) + '</b></div>'; });
}
function take(d) {
var n = 0;
EMPS = d.emp.map(function (a) { var e = { code: a[0], no: a[1], na: a[2], ne: a[3], a: +a[4] === 1, dept: a[5], job: a[6], comp: a[7], id: a[8] || '' }; e.k = hay(a); if (e.a) { n++; } return e; });
$('ecCount').textContent = n;
$('asOfLine').textContent = T('Employees loaded from the system') + ' ' + (d.asOf || '');
}
function load(cmd) {
$('asOfLine').textContent = T('Loading...');
ajax('EMPCARD_AJAX', { x01: cmd }, function (d) {
take(d);
if (cmd !== 'sync') { return; }
try { window.sessionStorage.setItem('ecRefresh', JSON.stringify({ code: E ? E.code : null, tab: TAB })); } catch (x) {}
window.location.reload();
}, function (m) { $('asOfLine').textContent = T(m); });
}
$('refreshBtn').addEventListener('click', function () {
if ($('ecBody') && $('ecBody').querySelector('.ec-form') && !window.confirm(T('The open form is not saved. Refresh anyway?'))) { return; }
load('sync');
}, false);
$('resetBtn').addEventListener('click', function () { E = null; TAB = 'ov'; $('ecQ').value = ''; draw(); }, false);
var back = null;
try { back = JSON.parse(window.sessionStorage.getItem('ecRefresh') || 'null'); window.sessionStorage.removeItem('ecRefresh'); } catch (x) { back = null; }
if (back && back.code) {
if (back.tab && TABS.filter(function (t) { return t[0] === back.tab; }).length) { TAB = back.tab; }
open(back.code);
} else { draw(); }
load('list');
}());

});
