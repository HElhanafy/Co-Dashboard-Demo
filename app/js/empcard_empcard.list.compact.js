window.addEventListener("DOMContentLoaded",function(){
(function () {
var A = null, OPEN = null, HOST = null, D = null, EMPS = [], GRP = {}, GORD = {}, COST = 0, TODAY = '', SOON = '', S30 = '', HASAL = false, busy = false, shown = [], lastList = [], JL = [], scrollY = 0,
st = { q: '', co: '', act: 1, by: 'grp', g: '', job: '', f: '', more: 0, sort: 'no', dir: 1 }, KEY = 'ecListCols';
var COLS = [
{ k: 'idno', t: 'ID or Iqama number', w: 118, on: 1 }, { k: 'iban', t: 'Bank IBAN', w: 250 }, { k: 'nat', t: 'Nationality', w: 96 }, { k: 'job', t: 'Job title', w: 150, on: 1 },
{ k: 'start', t: 'Hiring date', w: 100, on: 1 }, { k: 'svc', t: 'Years of service', w: 80, num: 1, on: 1 },
{ k: 'cstart', t: 'Contract start', w: 100 }, { k: 'cdur', t: 'Contract period', w: 96 }, { k: 'cend', t: 'Contract end', w: 100, on: 1 },
{ k: 'b0', t: 'Salary at hiring', w: 100, num: 1, cost: 1 }, { k: 'bas', t: 'Current salary', w: 100, num: 1, cost: 1, on: 1 }, { k: 'hm', t: 'Monthly housing allowance', w: 100, num: 1, cost: 1 },
{ k: 'alw', t: 'Other allowances', w: 100, num: 1, cost: 1 }, { k: 'tot', t: 'Total salary', w: 104, num: 1, cost: 1, on: 1 }, { k: 'hy', t: 'Yearly housing allowance', w: 100, num: 1, cost: 1 },
{ k: 'rd', t: 'Last raise date', w: 100 }, { k: 'ra', t: 'Last raise amount', w: 96, num: 1, cost: 1 }, { k: 'rdays', t: 'Years since the last raise', w: 92, num: 1 },
{ k: 'bal', t: 'Leave balance', w: 84, num: 1, on: 1 }, { k: 'lv', t: 'Last leave', w: 104 }, { k: 'stl', t: 'Last settlement', w: 104 }, { k: 'stn', t: 'Last settlement amount', w: 104, num: 1, cost: 1 }, { k: 'st', t: 'Status', w: 136, on: 1 }
];
COLS.push({ k: 'xi', t: 'ID or Iqama expiry', w: 104 }, { k: 'xp', t: 'Passport expiry', w: 104 }, { k: 'xd', t: 'Driving licence expiry', w: 104 }, { k: 'xo', t: 'Other papers expiry', w: 104 },
{ k: 'lvd', t: 'Leave due', w: 104 }, { k: 'miss', t: 'Missing data', w: 200 });
var AL = [['xi', 'ID or Iqama', 60], ['xp', 'Passports', 30], ['xd', 'Driving licences', 30], ['xo', 'Other papers', 30], ['lvd', 'Leave due', 60], ['miss', 'Missing data', 0]],
FN = { c60: 'Contracts ending within 60 days', onl: 'On leave today', noib: 'Without a bank IBAN', noid: 'Without an ID or Iqama number' }, FC = { c60: 'cend' };
AL.forEach(function (a) { FN[a[0]] = a[1]; FC[a[0]] = a[0]; });
COLS.forEach(function (c) { c.def = c.on ? 1 : 0; });
function T(s) { return A.T(s); }
function esc(s) { return A.esc(s); }
function AR() { return window.JM_LANG === 'AR'; }
function $(i) { return document.getElementById(i); }
function nm2(p) { return p ? (AR() ? (p[0] || p[1] || '') : (p[1] || p[0] || '')) : ''; }
function has(a, v) { var i; for (i = 0; i < a.length; i++) { if (a[i] === v) { return true; } } return false; }
function money(v, d) { return (+v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
function days(a, b) { return Math.round((Date.UTC(+b.substring(0, 4), +b.substring(5, 7) - 1, +b.substring(8, 10)) - Date.UTC(+a.substring(0, 4), +a.substring(5, 7) - 1, +a.substring(8, 10))) / 86400000); }
function addDays(d, n) { var t = new Date(Date.UTC(+d.substring(0, 4), +d.substring(5, 7) - 1, +d.substring(8, 10) + n)); return t.toISOString().substring(0, 10); }
function unit(n, w) { if (!AR()) { return n + ' ' + w + (n === 1 ? '' : 's'); } return n === 1 ? T(w + ' one') : (n === 2 ? T(w + ' two') : n + ' ' + T(w + (n <= 10 ? ' few' : ' many'))); }
function dur(e) {
var m;
if (e.cy === 0) { return T('Indefinite'); }
if (e.cy) { return unit(e.cy, 'year'); }
if (!e.cstart || !e.cend || e.cend < e.cstart) { return ''; }
m = Math.round(days(e.cstart, e.cend) / 30.4375);
return m > 0 && m % 12 === 0 ? unit(m / 12, 'year') : unit(m, 'month');
}
function lim(k) { return k === 'xi' || k === 'lvd' ? SOON : S30; }
function fit(e, f) {
switch (f) {
case 'c60': return !!e.cend && e.cend <= SOON;
case 'onl': return e.onl;
case 'noib': return !e.ib;
case 'noid': return !e.idno;
case 'miss': return e.mp > 0 || e.cm || !e.idno;
}
return !!e[f] && e[f] <= lim(f);
}
function missTxt(e) { var p = []; if (e.mp) { p.push(T('Papers') + ' ' + e.mp); } if (e.cm) { p.push(T('Contract')); } if (!e.idno) { p.push(T('ID number')); } return p.join(' - '); }
function setF(k) {
st.f = k; st.act = 1;
if (FC[k] && k !== 'c60') { st.sort = FC[k]; st.dir = k === 'miss' ? -1 : 1; }
else if (FC[st.sort] === st.sort) { st.sort = 'no'; st.dir = 1; }
}
function saved() { try { return window.localStorage.getItem(KEY); } catch (x) { return null; } }
function save() { try { window.localStorage.setItem(KEY, COLS.filter(function (c) { return c.on; }).map(function (c) { return c.k; }).join(',')); } catch (x) { } }
function take(d) {
var N = d.names || [], s = saved(), keep;
D = d; COST = +d.cost === 1 ? 1 : 0; TODAY = d.today; SOON = addDays(TODAY, 60); S30 = addDays(TODAY, 30); HASAL = !!(d.emp.length && d.emp[0].length > 30); GRP = {}; GORD = {};
(d.grp || []).forEach(function (g, i) { GRP[g[0]] = [g[1], g[2]]; GORD[g[0]] = i; });
if (s !== null) { keep = s.split(','); COLS.forEach(function (c) { c.on = has(keep, c.k) ? 1 : 0; }); }
EMPS = d.emp.map(function (a) {
var e = { code: a[0], no: a[1], na: a[2], ne: a[3], act: +a[4] === 1, comp: a[5], dept: a[6] == null ? null : N[a[6]], job: a[7] == null ? null : N[a[7]], nat: a[8] == null ? null : N[a[8]],
sec: a[9] == null ? null : N[a[9]], g: a[10], idno: a[11], start: a[12], cstart: a[13], cend: a[14], term: a[15], b0: a[16], bas: a[17], alw: a[18], hy: a[19], rd: a[20], ra: a[21],
bal: a[22], lf: a[23], lt: a[24], stl: a[25], onl: +a[26] === 1, stn: a[27] == null ? null : a[27] };
e.cy = a[28] == null ? null : +a[28];
e.iban = a[29] || null; e.ib = a.length > 29 ? !!a[29] : true;
e.cend = a[14] ? a[14] : e.cstart && e.cy ? new Date(Date.UTC(+e.cstart.substring(0, 4) + e.cy, +e.cstart.substring(5, 7) - 1, +e.cstart.substring(8, 10) - 1)).toISOString().substring(0, 10) : null;
if (a.length > 30) { e.lvd = a[30]; e.xi = a[31]; e.xp = a[32]; e.xd = a[33]; e.xo = a[34]; e.mp = +a[35] || 0; e.cm = +a[36] === 1; } else { e.mp = 0; e.cm = false; }
e.hm = e.hy == null ? null : Math.round(e.hy / 12 * 100) / 100;
e.tot = e.bas == null ? null : e.bas + (e.alw || 0) + (e.hm || 0);
e.svc = e.start ? Math.max(0, Math.floor(days(e.start, e.act ? TODAY : (e.term || TODAY)) / 365.25 * 10) / 10) : null;
e.rdays = e.rd ? days(e.rd, TODAY) / 365.25 : null;
e.jk = e.job ? (e.job[0] || '') + '|' + (e.job[1] || '') : '';
e.k = (e.no + ' ' + (e.na || '') + ' ' + (e.ne || '') + ' ' + (e.idno || '')).toLowerCase();
return e;
});
}
function load() {
if (busy) { return; }
busy = true;
if (HOST) { HOST.innerHTML = '<div class="ec-soon">' + esc(T('Loading...')) + '</div>'; }
A.ajax('EMPLIST_AJAX', { x01: 'list' }, function (d) { busy = false; take(d); if (HOST && $('ecListRoot') === null && HOST.querySelector('.ec-pa') === null) { paint(); } },
function (m) { busy = false; if (HOST && HOST.querySelector('.ec-pa') === null) { HOST.innerHTML = '<div class="ec-soon"><b>' + esc(T(m)) + '</b></div>'; } });
}
function stKey(e) { return !e.act ? 'Service ended' : (e.onl ? 'On leave' : 'On duty'); }
function val(e, k) {
var v;
switch (k) {
case 'no': return +e.no;
case 'name': return (AR() ? (e.na || e.ne) : (e.ne || e.na)) || '';
case 'job': case 'dept': case 'nat': case 'sec': return nm2(e[k]);
case 'cdur': return e.cstart && e.cend ? days(e.cstart, e.cend) : -1;
case 'miss': return (e.mp || 0) + (e.cm ? 1 : 0) + (e.idno ? 0 : 1);
case 'lv': return e.lf || '';
case 'st': return !e.act ? 2 : (e.onl ? 1 : 0);
}
v = e[k];
if (has(['svc', 'b0', 'bas', 'hm', 'alw', 'tot', 'rdays', 'ra', 'hy', 'bal', 'stn'], k)) { return v == null ? -1e15 : +v; }
return v == null ? '' : v;
}
function txt(e, k) {
switch (k) {
case 'no': return e.no;
case 'name': return val(e, k);
case 'idno': return e.idno || '';
case 'iban': return e.iban || '';
case 'start': case 'cstart': case 'cend': case 'rd': case 'stl': case 'xi': case 'xp': case 'xd': case 'xo': case 'lvd': return e[k] ? A.dmy(e[k]) : '';
case 'miss': return missTxt(e);
case 'cdur': return dur(e);
case 'svc': return e.svc == null ? '' : e.svc.toFixed(1);
case 'job': case 'dept': case 'nat': case 'sec': return nm2(e[k]);
case 'bal': return e[k] == null ? '' : (+e[k]).toFixed(2);
case 'b0': case 'bas': case 'hm': case 'alw': case 'tot': case 'ra': case 'hy': case 'stn': return e[k] == null ? '' : String(Math.round(+e[k]));
case 'rdays': return e.rdays == null ? '' : e.rdays.toFixed(1);
case 'lv': return e.lf ? A.dmy(e.lf) + (e.lt ? ' - ' + A.dmy(e.lt) : '') : '';
case 'st': return T(stKey(e));
}
return '';
}
var dash = '<span class="el-mut">&mdash;</span>';
function dcell(v, warn, lm) { return '<td class="el-d' + (warn && v ? (v < TODAY ? ' exp' : (v <= (lm || SOON) ? ' soon' : '')) : '') + '">' + (v ? '<span class="el-n">' + A.dmy(v) + '</span>' : dash) + '</td>'; }
function ncell(v, m) { return '<td class="num">' + (v == null ? dash : (m ? money(v) : esc(v))) + '</td>'; }
function cell(e, c) {
switch (c.k) {
case 'iban': return '<td>' + (e.iban ? '<span class="el-n" style="white-space:nowrap">' + esc(e.iban.replace(/(.{4})/g, '$1 ').trim()) + '</span>' : '<span class="el-miss">' + esc(T('not entered')) + '</span>') + '</td>';
case 'idno': return '<td>' + (e.idno ? '<span class="el-n">' + esc(e.idno) + '</span>' : '<span class="el-miss">' + esc(T('not entered')) + '</span>') + '</td>';
case 'start': case 'cstart': case 'rd': case 'stl': return dcell(e[c.k], false);
case 'cend': return dcell(e.cend, e.act);
case 'xi': case 'xp': case 'xd': case 'xo': case 'lvd': return dcell(e[c.k], e.act, lim(c.k));
case 'miss': return '<td>' + (missTxt(e) ? '<span class="el-miss">' + esc(missTxt(e)) + '</span>' : dash) + '</td>';
case 'cdur': return '<td>' + (esc(dur(e)) || dash) + '</td>';
case 'svc': return ncell(e.svc == null ? null : e.svc.toFixed(1));
case 'job': case 'dept': case 'nat': case 'sec': return '<td>' + (esc(nm2(e[c.k])) || dash) + '</td>';
case 'bal': return ncell(e.bal == null ? null : (+e.bal).toFixed(2));
case 'b0': case 'bas': case 'hm': case 'alw': case 'tot': case 'ra': case 'hy': case 'stn': return ncell(e[c.k], true);
case 'rdays': return ncell(e.rdays == null ? null : e.rdays.toFixed(1));
case 'lv': return '<td>' + (e.lf ? '<span class="el-n">' + A.dmy(e.lf) + '</span>' + (e.lt ? '<small><span class="el-n">' + A.dmy(e.lt) + '</span></small>' : '') : dash) + '</td>';
case 'st': return '<td class="el-st"><span class="pill ' + (!e.act ? 'bad' : e.onl ? 'open' : 'ok') + '">' + esc(T(stKey(e))) + '</span></td>';
}
return '<td></td>';
}
function cols() {
var k = st.act && st.f ? FC[st.f] : '', l = COLS.filter(function (c) { return c.on && (COST || !c.cost); }), i;
if (k && !l.some(function (c) { return c.k === k; })) { for (i = 0; i < COLS.length; i++) { if (COLS[i].k === k) { l.unshift(COLS[i]); } } }
return l;
}
function vis() {
var q = st.q.replace(/^\s+|\s+$/g, '').toLowerCase();
return EMPS.filter(function (e) {
return (st.act ? e.act : !e.act) && (!st.co || e.comp === st.co) && (!q || e.k.indexOf(q) >= 0)
&& (!st.f || fit(e, st.f));
});
}
function cap(a, v, name, n, on) { return '<button type="button" class="el-cap' + (on ? ' on' : '') + '" data-' + a + '="' + esc(v) + '">' + esc(name) + ' <small>' + n + '</small></button>'; }
function keyOf(e) {
var n;
if (st.by === 'grp') { return e.g != null && GRP[e.g] ? { k: 'g' + e.g, n: nm2(GRP[e.g]), s: GORD[e.g] } : { k: 'g-', n: T('Not classified'), s: 9999 }; }
if (st.by === 'dept') { n = nm2(e.dept) || T('Not classified'); return { k: 'd' + n, n: n, s: n }; }
return { k: 'all', n: '', s: 0 };
}
function groups(rows) {
var map = {}, list = [];
rows.forEach(function (e) { var o = keyOf(e), g = map[o.k]; if (!g) { g = map[o.k] = { key: o.k, name: o.n, sort: o.s, rows: [] }; list.push(g); } g.rows.push(e); });
list.sort(function (a, b) { return a.sort < b.sort ? -1 : a.sort > b.sort ? 1 : 0; });
list.forEach(function (g) { g.rows.sort(function (a, b) { var x = val(a, st.sort), y = val(b, st.sort); return x === y ? +a.no - +b.no : (x < y ? -1 : 1) * st.dir; }); });
return list;
}
function table(g, cs, W) {
var h = '<table style="min-width:' + W + 'px"><colgroup><col style="width:44px"><col style="width:84px"><col>' + cs.map(function (c) { return '<col style="width:' + c.w + 'px">'; }).join('') + '</colgroup><thead><tr>';
function th(k, t, num) { return '<th class="' + (num ? 'num ' : '') + (st.sort === k ? 'sorted' + (st.dir === 1 ? ' asc' : '') : '') + '" data-k="' + k + '">' + esc(T(t)) + '</th>'; }
h += '<th>#</th>' + th('no', 'Number') + th('name', 'Employee name') + cs.map(function (c) { return th(c.k, c.t, c.num); }).join('') + '</tr></thead><tbody>';
g.rows.forEach(function (e, i) {
shown.push(e);
h += '<tr class="drill-row" data-i="' + (shown.length - 1) + '"><td><span class="el-n el-mut">' + (i + 1) + '</span></td><td><span class="tw">&#9656;</span> <span class="el-n">' + esc(e.no) + '</span></td><td>'
+ esc(val(e, 'name')) + '</td>' + cs.map(function (c) { return cell(e, c); }).join('') + '</tr>';
});
return h + '</tbody></table>';
}
function kpi(cls, label, value, sub, f) { return '<div class="kpi ' + cls + (st.act && st.f === f ? ' on' : '') + '" data-f="' + f + '"><div class="label">' + esc(T(label)) + '</div><div class="value">' + value + '</div><div class="sub">' + sub + '</div></div>'; }
function head() {
var a = 0, off = 0, c60 = 0, cx = 0, noid = 0, noib = 0, onl = 0, al = {};
AL.forEach(function (x) { al[x[0]] = 0; });
EMPS.forEach(function (e) {
if (!e.act) { off++; return; }
a++;
if (e.cend) { if (e.cend < TODAY) { cx++; } else if (e.cend <= SOON) { c60++; } }
if (!e.idno) { noid++; }
if (!e.ib) { noib++; }
if (e.onl) { onl++; }
AL.forEach(function (x) { if (fit(e, x[0])) { al[x[0]]++; } });
});
$('elKpi').innerHTML = kpi('k-sales', 'Active employees', a, '<b class="el-n">' + off + '</b> ' + esc(T('service ended')), '')
+ kpi('k-margin', 'Contracts ending within 60 days', c60, '<b class="el-n">' + cx + '</b> ' + esc(T('already ended')), 'c60')
+ kpi('k-profit', 'On leave today', onl, '&nbsp;', 'onl') + kpi('k-cost', 'Without an ID or Iqama number', noid, '&nbsp;', 'noid')
+ kpi('k-cost', 'Without a bank IBAN', noib, '&nbsp;', 'noib');
$('elAl').style.display = HASAL ? '' : 'none';
$('elAl').innerHTML = '<span class="el-lbl">' + esc(T('Alerts')) + '</span>' + AL.map(function (x) {
return '<button type="button" class="el-cap' + (st.act && st.f === x[0] ? ' on' : '') + (al[x[0]] ? '' : ' z') + '" data-al="' + x[0] + '">' + esc(T(x[1])) + ' <small>' + al[x[0]] + '</small></button>';
}).join('');
$('elSt').innerHTML = '<button type="button" class="lvl-btn' + (st.act ? ' active' : '') + '" data-a="1">' + esc(T('Active')) + ' <small>' + a + '</small></button>'
+ '<button type="button" class="lvl-btn' + (st.act ? '' : ' active') + '" data-a="0">' + esc(T('Service ended')) + ' <small>' + off + '</small></button>';
}
function chips() {
$('elCols').innerHTML = '<span class="el-lbl">' + esc(T('Columns')) + '</span>'
+ COLS.filter(function (c) { return COST || !c.cost; }).map(function (c) { return '<button type="button" class="el-chip' + (c.on ? ' on' : '') + '" data-c="' + c.k + '">' + esc(T(c.t)) + '</button>'; }).join('')
+ '<button type="button" class="el-chip act" data-c="*">' + esc(T('All columns')) + '</button><button type="button" class="el-chip act" data-c="-">' + esc(T('Clear')) + '</button>';
}
function title() {
var p = [], i;
function f(l, v) { p.push('<span class="pf">' + (l ? esc(T(l)) + ': ' : '') + '<b>' + esc(v) + '</b></span>'); }
if (!st.act) { f('', T('Service ended')); }
if (st.co) { f('Company', T(st.co === 'ITS' ? 'Sister Co.' : 'Co. Dashboard')); }
if (st.g && lastList.length) { f(st.by === 'dept' ? 'Department' : 'Group', lastList[0].name); }
if (st.job) { for (i = 0; i < JL.length; i++) { if (JL[i][0] === st.job) { f('Profession', JL[i][1]); } } }
if (st.f && FN[st.f]) { f(FC[st.f] && st.f !== 'c60' ? 'Alerts' : '', T(FN[st.f])); }
if (st.q) { f('Search', st.q); }
return p.join('');
}
function draw() {
var base = vis(), rows, all, cs = cols(), W = 44 + 84 + 230 + cs.reduce(function (s, c) { return s + c.w; }, 0), h = '', list, n = 0, jm = {}, jl = [], mp = 0, mc = 0, mi = 0;
if (st.g && !base.some(function (e) { return keyOf(e).k === st.g; })) { st.g = ''; }
base.forEach(function (e) { var o; if (st.g && keyOf(e).k !== st.g) { return; } o = jm[e.jk]; if (!o) { o = jm[e.jk] = [e.jk, nm2(e.job) || T('Not classified'), 0]; jl.push(o); } o[2]++; });
if (st.job && !jm[st.job]) { st.job = ''; }
jl.sort(function (x, y) { return x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0; });
rows = st.job ? base.filter(function (e) { return e.jk === st.job; }) : base;
rows.forEach(function (e) { mp += e.mp || 0; mc += e.cm ? 1 : 0; mi += e.idno ? 0 : 1; });
all = groups(rows); list = st.g ? all.filter(function (g) { return g.key === st.g; }) : all;
JL = jl;
$('elMore').className = 'el-more' + (st.more ? ' open' : '');
$('elMore').innerHTML = esc(T(st.more ? 'Less filters' : 'More filters')) + (st.g || st.job ? '<span class="n">' + ((st.g ? 1 : 0) + (st.job ? 1 : 0)) + '</span>' : '');
$('elGt').style.display = st.more ? '' : 'none';
$('elGt').innerHTML = (st.by === 'none' ? '' : '<div class="el-caps">' + cap('g', '', T('All'), rows.length, !st.g) + all.map(function (g, i) { return cap('g', g.key, g.name, g.rows.length, st.g === g.key); }).join('') + '</div>')
+ '<div class="el-caps">' + cap('j', '', T('All job titles'), jl.reduce(function (t, o) { return t + o[2]; }, 0), !st.job) + jl.map(function (o, i) { return cap('j', i, o[1], o[2], st.job === o[0]); }).join('') + '</div>';
shown = []; lastList = list;
list.forEach(function (g) {
n += g.rows.length;
h += '<div class="el-block">' + (st.by === 'none' ? '' : '<div class="el-title" style="min-width:' + W + 'px"><span>' + esc(g.name) + '</span><span class="cnt">' + g.rows.length + '</span></div>') + table(g, cs, W) + '</div>';
});
$('elSheet').innerHTML = h || '<div class="table-loader">' + esc(T('No employee fits this filter')) + '</div>';
$('elSub').innerHTML = '<b class="el-n">' + n + '</b> ' + esc(T('rows')) + (st.f === 'miss' && !st.g ? ' &mdash; ' + esc(T('Papers')) + ' <b class="el-n">' + mp + '</b> &middot; ' + esc(T('Contract')) + ' <b class="el-n">' + mc + '</b> &middot; '
+ esc(T('ID number')) + ' <b class="el-n">' + mi + '</b>' : '') + ' &mdash; ' + esc(T('click an employee to open the card'));
$('elPt').innerHTML = '<div class="pt-top"><span class="pt-co">Co. Dashboard</span><span class="el-n">' + A.dmy(TODAY) + '</span></div><div class="pt-title">' + esc(T('Employees list')) + '</div><div class="pt-meta">' + title() + '</div>';
$('ecListRoot').className = cs.length > 15 ? 'el-dense' : (cs.length > 10 ? 'el-mid' : '');
Array.prototype.forEach.call($('elBy').querySelectorAll('.lvl-btn'), function (b) { b.className = 'lvl-btn' + (b.getAttribute('data-by') === st.by ? ' active' : ''); });
}
function pdf() {
var orig = document.title, restore = function () { document.title = orig; document.body.classList.remove('el-print'); window.removeEventListener('afterprint', restore); };
document.title = 'Employees';
document.body.classList.add('el-print');
window.addEventListener('afterprint', restore);
window.print();
}
function xls() {
if (!window.svXlsx) { csv(); return; }
var cs = cols(), head = ['#', T('Number'), T('Employee name')], W = [5, 9, 34], lines = [], w = '<cols>', j, by = st.by !== 'none';
if (by) { head.push(T(st.by === 'grp' ? 'Group' : 'Department')); W.push(26); }
cs.forEach(function (c) { head.push(T(c.t)); W.push(Math.max(10, Math.round(c.w / 7))); });
function cell(e, c) {
var v;
if (!c.num) { return [txt(e, c.k), c.k === 'idno' || c.k === 'iban' ? 3 : 0]; }
v = e[c.k];
if (v == null || v === '') { return ['', 0]; }
if (c.k === 'svc' || c.k === 'rdays') { return [+v, 2]; }
return [c.k === 'bal' ? +v : Math.round(+v), 5];
}
lastList.forEach(function (g) {
g.rows.forEach(function (e, i) {
lines.push([[String(i + 1), 3], [String(e.no), 3], [val(e, 'name'), 0]].concat(by ? [[g.name, 0]] : []).concat(cs.map(function (c) { return cell(e, c); })));
});
});
for (j = 0; j < W.length; j++) { w += '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + W[j] + '" customWidth="1"/>'; }
window.svXlsx.save(T('Employees') + ' - ' + A.dmy(TODAY), head, lines, w + '</cols>', 'Employees_' + TODAY + '.xlsx', 'Employees');
}
function csv() {
var cs = cols(), BOM = String.fromCharCode(65279), out = [], a, url;
function q(s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; }
out.push([q('#'), q(T('Number')), q(T('Employee name'))].concat(st.by === 'none' ? [] : [q(T(st.by === 'grp' ? 'Group' : 'Department'))]).concat(cs.map(function (c) { return q(T(c.t)); })).join(','));
lastList.forEach(function (g) {
g.rows.forEach(function (e, i) {
out.push([i + 1, q(e.no), q(val(e, 'name'))].concat(st.by === 'none' ? [] : [q(g.name)]).concat(cs.map(function (c) { return q(c.k === 'idno' && e.idno ? '\t' + e.idno : txt(e, c.k)); })).join(','));
});
});
url = URL.createObjectURL(new Blob([BOM + out.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
a = document.createElement('a'); a.href = url; a.download = 'Employees_' + TODAY + '.csv';
document.body.appendChild(a); a.click(); document.body.removeChild(a);
setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}
function paint() {
var root;
HOST.innerHTML = '<div id="ecListRoot"><div class="kpi-row el-kpi" id="elKpi"></div><div class="panel" id="printTablePanel" style="margin-bottom:16px;"><div class="table-header-row"><div><h3><span class="dot"></span> '
+ esc(T('Employees')) + '</h3><div class="panel-sub" id="elSub" style="margin-bottom:0"></div></div><div class="table-tools"><span id="elExport"></span></div></div>'
+ '<div class="el-ptitle" id="elPt"></div><div class="el-row"><div class="el-search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
+ '<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.5" y2="16.5"></line></svg><input type="text" class="el-q" id="elQ" autocomplete="off" placeholder="' + esc(T('Number or name...')) + '"></div>'
+ '<select class="el-sel" id="elCo"><option value="">' + esc(T('All companies')) + '</option><option value="Co.">' + esc(T('Co. Dashboard')) + '</option><option value="ITS">' + esc(T('Sister Co.')) + '</option></select>'
+ '<div class="level-tabs" id="elSt"></div><span class="sp"></span><div class="el-by"><span class="el-lbl">' + esc(T('Group by')) + '</span><div class="level-tabs" id="elBy">'
+ [['grp', 'Group'], ['dept', 'Department'], ['none', 'No groups']].map(function (o) { return '<button type="button" class="lvl-btn" data-by="' + o[0] + '">' + esc(T(o[1])) + '</button>'; }).join('')
+ '</div></div><button type="button" class="el-more" id="elMore"></button><button type="button" class="el-reset" id="elReset">' + esc(T('Reset')) + '</button></div><div class="el-caps el-al" id="elAl"></div><div class="el-gt" id="elGt"></div><div class="el-cols" id="elCols"></div><div class="table-scroll" id="elSheet"></div></div></div>';
root = $('ecListRoot');
$('elQ').value = st.q; $('elCo').value = st.co;
if (window.jmExport) { window.jmExport.attach($('elExport'), { pdf: pdf, excel: xls }); }
else { $('elExport').innerHTML = '<button type="button" class="btn-print" data-x="pdf">PDF</button> <button type="button" class="btn-print" data-x="csv">Excel</button>'; }
$('elQ').addEventListener('input', function () { st.q = $('elQ').value; draw(); }, false);
$('elQ').addEventListener('keydown', function (ev) {
if (ev.key === 'Enter') { ev.preventDefault(); if (shown.length) { go(shown[0]); } }
else if (ev.key === 'Escape') { $('elQ').value = ''; st.q = ''; draw(); }
}, false);
$('elCo').addEventListener('change', function () { st.co = $('elCo').value; draw(); }, false);
root.addEventListener('click', function (ev) {
var b = ev.target.closest('button'), th = ev.target.closest('th[data-k]'), tr = ev.target.closest('tr.drill-row'), kp = ev.target.closest('.kpi[data-f]'), k;
if (kp) { k = kp.getAttribute('data-f'); setF(st.f === k ? '' : k); head(); draw(); }
else if (b && b.hasAttribute('data-al')) { k = b.getAttribute('data-al'); setF(st.f === k ? '' : k); head(); draw(); }
else if (b && b.hasAttribute('data-a')) { setF(''); st.act = +b.getAttribute('data-a'); st.g = ''; head(); draw(); }
else if (b && b.id === 'elReset') { st.q = ''; st.co = ''; st.act = 1; st.g = ''; st.job = ''; st.f = ''; st.sort = 'no'; st.dir = 1; st.by = 'grp'; st.more = 0; $('elQ').value = ''; $('elCo').value = '';
COLS.forEach(function (c) { c.on = c.def; }); try { window.localStorage.removeItem(KEY); } catch (x) { }
head(); chips(); draw(); }
else if (b && b.id === 'elMore') { st.more = st.more ? 0 : 1; draw(); }
else if (b && b.hasAttribute('data-g')) { st.g = b.getAttribute('data-g'); draw(); }
else if (b && b.hasAttribute('data-j')) { k = b.getAttribute('data-j'); st.job = k === '' ? '' : JL[+k][0]; draw(); }
else if (b && b.hasAttribute('data-by')) { st.by = b.getAttribute('data-by'); st.g = ''; draw(); }
else if (b && b.hasAttribute('data-c')) {
k = b.getAttribute('data-c');
COLS.forEach(function (c) { if (k === '*') { c.on = 1; } else if (k === '-') { c.on = 0; } else if (c.k === k) { c.on = c.on ? 0 : 1; } });
save(); chips(); draw();
}
else if (b && b.hasAttribute('data-x')) { if (b.getAttribute('data-x') === 'pdf') { pdf(); } else { xls(); } }
else if (th) { k = th.getAttribute('data-k'); if (st.sort === k) { st.dir = -st.dir; } else { st.sort = k; st.dir = 1; } draw(); }
else if (tr) { go(shown[+tr.getAttribute('data-i')]); }
}, false);
head(); chips(); draw();
window.scrollTo(0, scrollY);
}
function go(e) { scrollY = window.pageYOffset; OPEN(e.code); window.scrollTo(0, 0); }
(function () {
var g = '', m, M = { CEND: 'c60', ID: 'xi', PASS: 'xp', DL: 'xd', OTHER: 'xo', LEAVE: 'lvd', MISS: 'miss' };
try { g = window.sessionStorage.getItem('jmGo') || ''; if (g.indexOf('EMPCARD:') === 0) { window.sessionStorage.removeItem('jmGo'); } } catch (x) { g = ''; }
m = /^EMPCARD:(CEND|ID|PASS|DL|OTHER|LEAVE|MISS)$/.exec(g);
if (m) { setF(M[m[1]]); if (m[1] === 'CEND') { st.sort = 'cend'; st.dir = 1; } }
}());
window.ecList = {
show: function (host, api, open) { A = api; OPEN = open; HOST = host; if (D) { paint(); } else { load(); } },
reload: function () { D = null; if (HOST && HOST.querySelector('.ec-pa') === null) { load(); } }
};
}());

});
