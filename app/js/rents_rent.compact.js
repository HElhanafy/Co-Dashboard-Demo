window.addEventListener("DOMContentLoaded",function(){
(function () {
function $(id) { return document.getElementById(id); }
if (!$('tBody')) { return; }
var D = null, P = {}, PL = [], ORPH = [], LS = {}, LSL = [], C1 = {}, CN = {}, LK = {}, V = { lv: 0, rg: 'ALL', st: 'ALL', q: '', sk: 'cn', sd: 1, prop: null, con: null }, ALERT = 90, SEP = String.fromCharCode(8250), qT = null;
var RG = { '105001': 'Central', '105002': 'West', '105003': 'East', '105004': 'North', OTH: 'Other' }, RGO = ['105001', '105002', '105003', '105004', 'OTH'];
var TY = { H: ['Rented housing', 'Housing'], W: ['Rented warehouse', 'Warehouse'], O: ['Rented office', 'Office'], S: ['Rented showroom', 'Showroom'] }, PT = { M: 'Monthly', Q: 'Quarterly', S: 'Semiannual', A: 'Annual' };
var ACC = { '420201001001': 'Rent - administration', '420301001011': 'Rent - warehouses and showrooms' };
var IC = { clip: '<path d="M21 12.5l-8.5 8.5a5 5 0 0 1-7-7L14 5.5a3.3 3.3 0 0 1 4.7 4.7L10.2 18.7a1.7 1.7 0 0 1-2.4-2.4L15.5 8.6"/>', building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4"/>', cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', alert: '<path d="M12 3 2 20h20L12 3zM12 10v4M12 17h.01"/>', pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zM14 3v5h5M9 13h6M9 17h6"/>',
H: '<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>', W: '<path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10"/>', O: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
S: '<path d="M4 9 5 4h14l1 5M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0M5 11v9h14v-9M9 20v-5h6v5"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', book: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4zM9 8h6M9 12h6"/>' };
function T(s) { return window.jmT ? window.jmT(s) : s; }
function Tn(s, n) { return T(s).replace('{n}', n); }
function tyn(k) { var a = TY[k], v; if (!a) { return ''; } v = T(a[0]); return v === a[0] ? a[1] : v; }
function ar() { return window.JM_LANG === 'AR'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
function dd(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])); }
function diff(a, b) { return Math.round((dd(a) - dd(b)) / 864e5); }
function dash() { return '<span class="muted-dash">&mdash;</span>'; }
function dt(s) { return s ? '<span class="ltr">' + s.substring(8) + '/' + s.substring(5, 7) + '/' + s.substring(0, 4) + '</span>' : dash(); }
function fmt(n) { return (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function chip(cls, t) { return '<span class="chip ' + cls + '">' + t + '</span>'; }
function ic(k) { return '<svg class="ic" viewBox="0 0 24 24">' + (IC[k] || IC.building) + '</svg>'; }
function reg() { return !!D && +D.reg === 1; }
function nm(p) { return (ar() ? p.ar : p.en) || p.ar || p.en || ''; }
function att(e, a) { var g = e.target.closest ? e.target.closest('[' + a + ']') : null; return g; }
function ent(e) { return reg() ? '<span class="lnk ltr" data-a="ent" data-e="' + e + '">' + e + '</span>' : '<span class="ltr">' + e + '</span>'; }
function nos(p) { var s = '', j; for (j = 0; p.cons && j < p.cons.length; j++) { if (p.cons[j].no) { s += ' ' + p.cons[j].no; } } return s; }
function kpi(cls, i, label, val, st) { return '<div class="kpi ' + cls + (st ? (V.st === st ? ' on' : '') + '" data-a="kst" data-v="' + st : '') + '"><div class="k-top"><span class="k-ico">' + ic(i) + '</span><span class="label">' + label + '</span></div><div class="value">' + val + '</div></div>'; }
function pill(k, v, t, cur, n) { return '<button type="button" class="lvl-btn' + (cur === v ? ' active' : '') + '" data-a="pill" data-k="' + k + '" data-v="' + v + '">' + T(t) + (n != null ? '<span class="n">' + n + '</span>' : '') + '</button>'; }
function th(k, t, num) { return '<th class="srt' + (num ? ' ' + (num === 1 ? 'num' : num) : '') + (V.sk === k ? ' sorted' + (V.sd === 1 ? ' asc' : '') : '') + '" data-a="sort" data-k="' + k + '">' + t + '</th>'; }
function clOf(p, pay) { var o = [], j; for (j = 0; j < p.cl.length; j++) { if (p.cl[j].d > pay.f && p.cl[j].d <= pay.t) { o.push(p.cl[j]); } } return o; }
var STOP = {}, PN = [];
(function () { var a = '\u0627\u064a\u062c\u0627\u0631 \u0627\u0642\u0641\u0627\u0644 \u0633\u062f\u0627\u062f \u0642\u064a\u0645\u0647 \u0641\u0627 \u0634\u0647\u0631 \u0639\u0646 \u0645\u0646 \u0627\u0644\u064a \u0644\u0644\u0641\u062a\u0631\u0647 \u0641\u062a\u0631\u0647 \u062d\u0648\u0627\u0644\u0647 \u062d\u0631\u0643\u0647 \u0631\u0642\u0645 \u0634\u064a\u0643 \u0644\u0645\u062f\u0647 \u0639\u0627\u0645 \u0627\u0634\u0647\u0631 \u0641\u0631\u0639 \u0639\u0627\u0645\u0647 \u0641\u064a\u0644\u0627 \u062a\u0627\u0631\u064a\u062e'.split(' '), j; for (j = 0; j < a.length; j++) { STOP[a[j]] = 1; } }());
function tk(s) {
var a = String(s || '').replace(/[\u064b-\u0652\u0640]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064a').match(/[\u0621-\u064a]+/g) || [], o = [], j, w;
for (j = 0; j < a.length; j++) {
w = a[j];
if (w.length > 5 && w.substring(0, 5) === '\u0627\u064a\u062c\u0627\u0631') { w = w.substring(5); }
if (w.length > 4 && w.substring(0, 3) === '\u0628\u0627\u0644') { w = w.substring(3); } else if (w.length > 3 && w.substring(0, 2) === '\u0627\u0644') { w = w.substring(2); }
if (w.length > 1 && !STOP[w]) { o.push(w); }
}
return o;
}
function has(a, w) { var j; for (j = 0; j < a.length; j++) { if (a[j] === w) { return true; } } return false; }
function byName(m) {
var t = tk(m), j, i, n, best = null, bn = 0, tie = false, sup, ex;
if (!t.length) { return null; }
for (j = 0; j < PN.length; j++) {
n = 0; for (i = 0; i < PN[j].t.length; i++) { if (has(t, PN[j].t[i])) { n++; } }
if (!PN[j].t.length || n < PN[j].t.length) { continue; }
if (n > bn) { best = PN[j]; bn = n; tie = false; } else if (n === bn) { tie = true; }
}
if (!best || tie) { return null; }
sup = false;
for (j = 0; j < PN.length && !sup; j++) { if (PN[j] !== best && PN[j].t.length > bn) { n = 0; for (i = 0; i < best.t.length; i++) { if (has(PN[j].t, best.t[i])) { n++; } } sup = n === bn; } }
if (sup) { ex = 0; for (i = 0; i < t.length; i++) { if (!has(best.t, t[i])) { ex++; } } if (ex) { return null; } }
return best.c;
}
function build(d) {
var i, j, r, o, k;
D = d; P = {}; PL = []; ORPH = []; PN = []; LS = {}; LSL = []; C1 = {}; CN = {}; LK = {};
for (i = 0; i < (d.cc1 || []).length; i++) { C1[d.cc1[i][0]] = (ar() ? d.cc1[i][1] : d.cc1[i][2]) || d.cc1[i][1] || ''; }
for (i = 0; i < d.less.length; i++) { LS[d.less[i][0]] = { n: d.less[i][1], tx: d.less[i][2] }; LSL.push({ c: +d.less[i][0], n: d.less[i][1] }); }
for (i = 0; i < d.props.length; i++) {
r = d.props[i]; k = String(r[0]);
o = { c: k, ar: r[1], en: r[2], rg: k.substring(0, 3) === '105' ? k.substring(0, 6) : 'OTH', ty: r[3], pt: r[4], ls: r[5], acc: r[6], c1: r[7], dv: r[8] == null ? 0 : +r[8], pays: [], cl: [], all: [], clAll: [], cons: [], dp: [], k: null };
P[k] = o; PL.push(o); PN.push({ c: k, t: tk(r[1]) });
}
for (i = 0; i < d.pays.length; i++) {
r = d.pays[i];
o = { p: r[0] == null ? null : String(r[0]), d: r[1], e: r[2] + '/' + r[3] + '/' + r[4], v: +r[5], f: r[6] || r[1], t: r[7] || r[1], pm: r[6] ? 1 : 0, m: r[8] || '', mv: r[9] || '', id: r[11], st: r[12], md: r[13], doc: r[14], u: r[11] == null && (r[7] || r[1]) >= d.today };
if (!o.p) { k = byName(o.m); if (k) { o.nm = 1; P[k].all.push(o); } }
if (o.p && P[o.p]) { P[o.p].all.push(o); }
if (o.t < d.today) { continue; }
if (o.p && P[o.p]) { P[o.p].pays.push(o); } else { ORPH.push({ e: o.e, d: o.d, k: 'P', v: o.v, m: o.m }); }
}
for (i = 0; d.dpays && i < d.dpays.length; i++) { r = d.dpays[i]; k = String(r[0]); if (P[k]) { P[k].dp.push({ p: k, d: r[1], e: r[2] + '/' + r[3] + '/' + r[4], v: +r[5], f: r[6] || r[1], t: r[7] || r[1], pm: r[6] ? 1 : 0, m: r[8] || '', acc: r[9] }); } }
for (i = 0; i < d.closes.length; i++) {
r = d.closes[i];
o = { p: r[0] == null ? null : String(r[0]), d: r[1], e: r[2] + '/' + r[3] + '/' + r[4], v: +r[5], con: r[6] != null };
if (!o.p) { k = byName(r[7]); if (k) { o.nm = 1; P[k].clAll.push(o); } }
if (o.p && P[o.p]) { P[o.p].cl.push(o); P[o.p].clAll.push(o); } else if (o.d >= d.today) { ORPH.push({ e: o.e, d: o.d, k: 'C', v: o.v, m: r[7] || '' }); }
}
for (i = 0; i < (d.cons || []).length; i++) {
r = d.cons[i];
o = { id: r[0], p: String(r[1]), f: r[2], t: r[3], rent: +r[4], cyc: r[5], ls: r[6], st: r[7], prev: r[8], doc: r[9], acc: r[10], c1: r[11], eb: r[14], ab: r[15], at: r[16], no: r[17] || '', lk: [], yrs: null };
if (o.ls == null && r[13]) { o.ln = r[13]; o.ls = 'i' + o.id; LS[o.ls] = { n: r[13], tx: '' }; }
if (r[12]) { o.yrs = []; for (j = 0; j < r[12].length; j++) { o.yrs.push(r[12][j] ? { rent: +r[12][j][0], cyc: r[12][j][1] } : null); } }
CN[o.id] = o; if (P[o.p]) { P[o.p].cons.push(o); }
}
for (i = 0; i < (d.links || []).length; i++) {
r = d.links[i];
if (CN[r[0]]) { o = { e: r[1] + '/' + r[2] + '/' + r[3], v: +r[4], d: r[5], ok: 1 }; CN[r[0]].lk.push(o); LK[o.e + '|' + CN[r[0]].p] = r[0]; }
}
for (i = 0; i < (d.cls || []).length; i++) { r = d.cls[i]; if (CN[r[0]]) { CN[r[0]].ca = (CN[r[0]].ca || []).concat([{ e: r[1] + '/' + r[2] + '/' + r[3], v: +r[4], d: r[5] }]); } }
for (k in CN) {
if (!CN.hasOwnProperty(k) || !CN[k].ca || !P[CN[k].p]) { continue; }
o = CN[k]; o.clx = 0;
for (i = 0; i < o.ca.length; i++) { r = null; for (j = 0; j < P[o.p].clAll.length; j++) { if (P[o.p].clAll[j].e === o.ca[i].e) { r = P[o.p].clAll[j]; } } if (r && Math.abs(r.v - o.ca[i].v) < 0.005) { r.ok = 1; } else { o.clx++; } }
}
k = [];
for (i = 0; i < PL.length; i++) { calc(PL[i]); if (PL[i].last || PL[i].k) { k.push(PL[i]); } }
PL = k;
}
function calc(p) {
var j, i, y = 0, last = null, un = 0, con = 0, run = [], R = window.rcCon, sc;
for (j = 0; j < p.pays.length; j++) {
if (!last || p.pays[j].t > last.t) { last = p.pays[j]; }
y += p.pays[j].v;
if (p.pays[j].u) { un++; }
}
for (j = 0; j < p.cl.length; j++) { for (i = 0; i < p.pays.length; i++) { if (p.cl[j].d > p.pays[i].f && p.cl[j].d <= p.pays[i].t) { run.push(p.cl[j]); break; } } }
p.cl = run;
for (j = 0; j < p.cl.length; j++) { if (p.cl[j].con) { con = 1; } }
p.last = last; p.end = last ? last.t : ''; p.days = last ? diff(last.t, D.today) : (p.dv ? 99998 : 99999);
p.yp = y; p.un = un; p.con = con; p.cn = +p.c; p.nc = !con && !p.cl.length;
p.st = p.days <= ALERT ? 'DUE' : 'OK';
p.k = null; p.nx = null; p.nd = 99999; p.ed = 99999; p.yr = 0; p.nDue = 0; p.nLate = 0;
for (j = 0; j < p.cons.length; j++) { if (p.cons[j].t >= D.today && (!p.k || p.cons[j].f < p.k.f)) { p.k = p.cons[j]; } }
last = null;
for (j = 0; !p.k && j < p.cons.length; j++) { if (!last || p.cons[j].t > last.t) { last = p.cons[j]; } }
if (!p.k) { p.k = last; }
p.kr = p.k; p.rn = null;
if (p.k && R && R.blank && p.k.t < D.today) {
for (j = 0; j < p.all.length; j++) { if (p.all[j].pm && p.all[j].f > p.k.t && !LK[p.all[j].e + '|' + p.c] && (!p.rn || p.all[j].f < p.rn.f)) { p.rn = p.all[j]; } }
if (p.rn) { p.k = R.blank(X, p); }
}
if (R && R.addM && (!p.k || p.k.t < D.today) && !p.rn) {
last = null; for (j = 0; j < p.dp.length; j++) { if ((!p.kr || p.dp[j].d > p.kr.t) && (!last || p.dp[j].d > last.d)) { last = p.dp[j]; } }
i = last ? (last.pm ? last.f : last.d) : ''; sc = i ? (last.pm && last.t >= R.addD(R.addM(i, 12), -1) ? last.t : R.addD(R.addM(i, 12), -1)) : '';
if (sc >= D.today) { p.k = { id: null, vr: last.e, dx: 1, p: p.c, f: i, t: sc, rent: 0, cyc: p.pt === 'A' ? 'F' : (p.pt || 'M'), ls: p.ls, ln: '', st: 'D', lk: [], yrs: null, prev: p.kr ? p.kr.id : null }; }
}
if (p.k && R) {
sc = R.sched(X, p, p.k); p.nx = R.next(sc); p.nd = p.nx ? p.nx.days : 99990; p.ed = diff(p.k.t, D.today); p.yr = R.yearRent(p.k, D.today);
for (j = 0; j < sc.length; j++) { if (sc[j].st === 'DUE') { p.nDue++; } if (sc[j].st === 'LATE') { p.nLate++; } }
}
}
function leftChip(p) {
if (p.days === 0) { return chip('bad', T('Ends today')); }
return chip(p.st === 'DUE' ? 'warn' : 'good', Tn('{n} days', p.days));
}
function cpy(p) { var k = p.k; return k && k.id && !k.vr && k.t >= D.today ? ((D.arc && D.arc[k.id]) || [0, null]) : null; }
function nod(p) { return !p.k || !!p.k.vr || p.k.t < D.today; }
function lessName(p) { var l = LS[p.ls]; return l ? esc(l.n) : (p.pays.length ? chip('mute', T('Individual')) : dash()); }
function head() {
var n = { due: 0, late: 0, end: 0, noa: 0, nod: 0 }, j, h, rgN = {}, a;
for (j = 0; j < PL.length; j++) { a = cpy(PL[j]); if (a && !a[0]) { n.noa++; } if (nod(PL[j])) { n.nod++; } n.due += PL[j].nDue; n.late += PL[j].nLate; if (PL[j].k && PL[j].ed >= 0 && PL[j].ed <= ALERT) { n.end++; } rgN[PL[j].rg] = (rgN[PL[j].rg] || 0) + 1; }
h = '<div class="kpi-row k6" id="kpi0">' + kpi('', 'building', T('Running rents'), PL.length, 'ALL') + kpi('k3', 'clock', T('Payments due within 60 days'), n.due, 'DUE') + kpi('k4', 'alert', T('Overdue payments'), n.late, 'LATE')
+ kpi('k2', 'cal', T('Contracts ending within 90 days'), n.end, 'END') + kpi('k6', 'alert', T('Contracts without data'), n.nod, 'NOD') + kpi('k5', 'clip', T('Open without contract copy'), n.noa, 'NOA') + '</div>';
h += '<div class="filters fl-one"><div class="level-tabs">' + pill('rg', 'ALL', 'All', V.rg, PL.length);
for (j = 0; j < RGO.length; j++) { h += pill('rg', RGO[j], RG[RGO[j]], V.rg, rgN[RGO[j]] || 0); }
h += '</div><div class="f-find"><div class="ss-in"><span class="ss-ico">' + ic('search') + '</span><input type="text" id="findBox" autocomplete="off" value="' + esc(V.q) + '" placeholder="' + esc(T('Property, code, lessor'))
+ '"></div></div><button type="button" class="btn-reset" data-a="refresh">' + T('Refresh') + '</button><button type="button" class="btn-reset" data-a="reset">' + T('Reset') + '</button></div>';
$('rcHead').innerHTML = h;
}
function rows0() {
var out = [], j, p, q = V.q.toLowerCase(), l;
for (j = 0; j < PL.length; j++) {
p = PL[j]; l = LS[p.ls];
if (V.rg !== 'ALL' && p.rg !== V.rg) { continue; }
if (V.st === 'NOD') { if (!nod(p)) { continue; } }
else if (V.st === 'NOA') { l = cpy(p); if (!l || l[0]) { continue; } l = LS[p.ls]; }
else if (V.st !== 'ALL' && !(V.st === 'DUE' ? p.nDue > 0 : (V.st === 'LATE' ? p.nLate > 0 : (!!p.k && p.ed >= 0 && p.ed <= ALERT)))) { continue; }
if (q && (p.c + ' ' + (p.ar || '') + ' ' + (p.en || '') + ' ' + (l ? l.n : '') + nos(p)).toLowerCase().indexOf(q) < 0) { continue; }
out.push(p);
}
out.sort(function (a, b) { var x = a[V.sk], y = b[V.sk]; return x === y ? (a.cn < b.cn ? -1 : 1) : (x < y ? -1 : 1) * V.sd; });
return out;
}
function table() {
var list = rows0(), j, p, k, h = '', tot = 0, R = window.rcCon, l, ac = reg() && R;
$('tHead').innerHTML = '<tr>' + th('cn', T('Property')) + '<th>' + T('Lessor') + '</th><th class="cc">' + T('Payment cycle') + '</th><th>' + T('Contract term') + '</th>' + th('nd', T('Next payment'), 'cc') + th('ed', T('Contract end'), 'cc') + th('yr', T('Yearly rent'), 1)
+ '<th class="cc">' + T('Status') + '</th></tr>';
for (j = 0; j < list.length; j++) {
p = list[j]; k = R ? p.k : null; tot += p.yr; l = k ? LS[k.ls] : null;
h += '<tr class="drill-row" data-a="prop" data-c="' + p.c + '"><td><span class="p-ico">' + ic(p.ty || 'building') + '</span><span class="code">' + p.c + '</span>' + esc(nm(p)) + '</td><td class="ls-c">' + '<span' + (l ? ' title="' + esc(l.n) + '">' + esc(l.n) : '>' + lessName(p)) + '</span></td>'
+ (k ? '<td class="cc">' + chip('', R.cyn(k.cyc)) + '</td><td class="nw">' + dt(k.f) + ' &ndash; ' + dt(k.t) + '</td><td class="cc">' + (p.nx ? '<span class="np"><span>' + dt(p.nx.f) + '</span>' + R.stChip(p.nx) + '</span>' : (k.dx ? dash() : chip('good', T('All paid'))))
+ '</td><td class="cc">' + R.endChip(k) + '</td><td class="num">' + (k.dx ? dash() : fmt(p.yr)) + '</td>' : '<td colspan="5" class="nocon">' + T('No contract registered for this property') + '</td>') + '<td class="cc">'
+ (ac && (!k || k.vr || k.t < D.today) ? '<button type="button" class="tiny-btn" data-a="con" data-c="' + p.c + '">' + T('Complete the contract data') + '</button>'
: (k ? chip(k.st === 'A' ? 'good' : 'warn', T(k.st === 'A' ? 'Contract approved' : (k.vr ? 'Incomplete data' : 'Contract not approved'))) : chip('mute', T('No contract')))) + '</td></tr>';
}
if (!list.length) { h = '<tr><td colspan="8" style="text-align:center;color:var(--muted);padding:24px">' + T('No property matches the filters') + '</td></tr>'; }
else { h += '<tr class="total-row"><td colspan="6">' + T('TOTAL') + '</td><td class="num">' + fmt(tot) + '</td><td></td></tr>'; }
$('tBody').innerHTML = h; $('rcCnt').textContent = list.length;
}
function orph() {
var h = '', j, o;
if (reg() && ORPH.length) {
h = '<div class="panel"><div class="table-header-row"><h3><span class="dot"></span> ' + T('Entries without a property') + ' <span class="cnt">' + ORPH.length + '</span></h3></div><div class="table-scroll"><table><thead><tr><th>' + T('Entry') + '</th><th>' + T('Date')
+ '</th><th>' + T('Kind') + '</th><th class="num">' + T('Value') + '</th><th>' + T('Memo') + '</th></tr></thead><tbody>';
for (j = 0; j < ORPH.length; j++) {
o = ORPH[j];
h += '<tr><td>' + ent(o.e) + '</td><td>' + dt(o.d) + '</td><td>' + (o.k === 'P' ? T('Payment entry') : T('Rent closing')) + '</td><td class="num">' + fmt(o.v) + '</td><td>' + esc(o.m) + '</td></tr>';
}
h += '</tbody></table></div></div>';
}
$('rcOrph').innerHTML = h;
}
function stamp() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; $('docSt').innerHTML = chip('good', T('Live read from Co.') + ' <span class="ltr">' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + '</span>'); }
function draw0() { $('tableLoader').style.display = 'none'; $('newBtn').style.display = reg() && window.rcCon ? '' : 'none'; $('newBtn').textContent = T('+ New contract'); $('newBtn').disabled = false; $('newBtn').onclick = function (e) { e.stopPropagation(); if (!D) { return; } V.prop = null; V.con = null; V.lv = 2; show(); }; if (V.lv !== 2) { stamp(); } head(); table(); orph(); }
function show() {
var p = V.prop ? P[V.prop] : null, R = window.rcCon, on;
if (V.lv === 2 && !R) { V.lv = p ? 1 : 0; }
if (V.lv === 1 && !p) { V.lv = 0; }
on = V.lv > 0;
$('lv0').style.display = on ? 'none' : ''; $('lv1').style.display = on ? '' : 'none';
if (V.lv === 2) { R.open(X, p, V.con ? CN[V.con] || null : null); }
else if (V.lv === 1 && window.rcProp) { window.rcProp.draw(X, p); if (window.jmExport && $('exportBox1')) { window.jmExport.attach($('exportBox1'), { pdf: function () { print(1); }, excel: null }); } }
window.scrollTo(0, 0);
}
function load() {
$('tableLoader').style.display = ''; $('tableLoader').textContent = T('Loading the register...'); $('printTablePanel').classList.add('is-loading');
window.apex.server.process('RENT_AJAX', { x01: 'reg' }, { dataType: 'text', success: function (t) {
var d = null;
$('printTablePanel').classList.remove('is-loading');
try { d = JSON.parse(t); } catch (e) { d = null; }
if (!d || !d.ok) { $('tableLoader').style.display = ''; $('tableLoader').textContent = T('The register could not be loaded'); return; }
build(d); draw0(); if (V.lv === 1 && P[V.prop]) { show(); } else if (V.lv === 2 && window.rcCon) { window.rcCon.refresh(X); }
}, error: function () { $('printTablePanel').classList.remove('is-loading'); $('tableLoader').textContent = T('The register could not be loaded'); } });
}
function nowTxt() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
function print(lv) {
var wrap = document.querySelector('.wrap'), box = $('jmPrintHead'), orig = document.title, p = lv ? P[V.prop] : null, g, q, cls = lv ? ['print-mode-table', 'rc-card'] : ['print-mode-table'], i;
if (!box) { box = document.createElement('div'); box.id = 'jmPrintHead'; wrap.insertBefore(box, wrap.firstChild); }
g = document.querySelector('#rcHead [data-k="rg"].active'); g = g ? g.firstChild.textContent : ''; q = document.querySelector('#kpi0 .kpi.on .label'); q = q ? q.textContent : '';
box.innerHTML = '<div class="ph-top"><b class="ph-co">' + T('Co. Dashboard') + '</b><span>' + T('Printed') + ' ' + nowTxt() + '</span></div><div class="ph-title">' + T('Rent Contracts') + '</div><div class="ph-meta">'
+ (p ? '<b>' + T('Property') + ':</b> <span class="ltr">' + p.c + '</span> ' + esc(nm(p)) : '<b>' + T('Region') + ':</b> ' + esc(g) + (q ? '<span class="pf-sep">|</span><b>' + T('Status') + ':</b> ' + esc(q) : '') + (V.q ? '<span class="pf-sep">|</span><b>' + T('Search') + ':</b> ' + esc(V.q) : '')) + '</div>';
document.title = 'Rent_Contracts' + (p ? '_' + p.c : '');
for (i = 0; i < cls.length; i++) { document.body.classList.add(cls[i]); }
function restore() { document.title = orig; for (i = 0; i < cls.length; i++) { document.body.classList.remove(cls[i]); } window.removeEventListener('afterprint', restore); }
window.addEventListener('afterprint', restore);
window.print();
}
function post(a, cb) {
window.apex.server.process('RENT_AJAX', a, { dataType: 'text', success: function (t) { var d = null; try { d = JSON.parse(t); } catch (e) { d = null; } cb(d || { ok: 0 }); }, error: function () { cb({ ok: 0 }); } });
}
function cards() { var o = [], k; for (k in P) { if (P.hasOwnProperty(k) && String(k).substring(0, 3) === '105') { o.push(P[k]); } } o.sort(function (a, b) { return +a.c - +b.c; }); return o; }
function leave() { V.lv = 0; V.prop = null; V.con = null; show(); stamp(); }
var X = { T: T, Tn: Tn, esc: esc, dt: dt, fmt: fmt, chip: chip, ic: ic, dash: dash, nm: nm, ent: ent, reg: reg, diff: diff, clOf: clOf, leftChip: leftChip, RG: RG, tyn: tyn, PT: PT, ACC: ACC, SEP: SEP, less: function (c) { return LS[c] || null; }, c1n: function (c) { return C1[c] || ''; }, data: function () { return D; },
lessList: function () { return LSL; }, linked: function (e, c) { return LK[e + '|' + c]; }, con: function (id) { return CN[id] || null; }, prop: function (c) { return P[c] || null; }, cards: cards, post: post, reload: load, leave: leave, exp: function (el) { if (window.jmExport && el) { window.jmExport.attach(el, { pdf: function () { print(1); }, excel: null }); } } };
document.querySelector('.wrap').addEventListener('click', function (e) {
var g = att(e, 'data-a'), a, k, p;
if (!g || !D) { return; }
a = g.getAttribute('data-a');
if (a === 'ent') { e.stopPropagation(); p = g.getAttribute('data-e').split('/'); if (window.jmEntry && window.jmEntry.open) { window.jmEntry.open(+p[0], +p[1], +p[2]); } }
else if (a === 'kst') { V.st = g.getAttribute('data-v'); head(); table(); }
else if (a === 'refresh') { load(); }
else if (a === 'pill') { V[g.getAttribute('data-k')] = g.getAttribute('data-v'); head(); table(); }
else if (a === 'sort') { k = g.getAttribute('data-k'); if (V.sk === k) { V.sd = -V.sd; } else { V.sk = k; V.sd = k === 'yr' ? -1 : 1; } table(); }
else if (a === 'reset') { V.rg = 'ALL'; V.st = 'ALL'; V.q = ''; V.sk = 'cn'; V.sd = 1; head(); table(); }
else if (a === 'prop') { V.prop = g.getAttribute('data-c'); p = P[V.prop]; V.con = p && p.k ? p.k.id : null; V.lv = window.rcCon && (V.con || reg() || (p && p.k)) ? 2 : 1; show(); }
else if (a === 'copen') { V.prop = g.getAttribute('data-c'); V.con = +g.getAttribute('data-id'); V.lv = 2; show(); }
else if (a === 'con') { V.prop = g.getAttribute('data-c'); V.con = null; V.lv = 2; show(); }
else if (a === 'connew') { V.prop = null; V.con = null; V.lv = 2; show(); }
else if (a === 'card') { V.prop = g.getAttribute('data-c'); V.lv = 1; show(); stamp(); }
else if (a === 'back') { V.prop = null; V.lv = 0; show(); }
}, false);
$('rcHead').addEventListener('input', function (e) { if (e.target.id === 'findBox') { V.q = e.target.value.replace(/^\s+|\s+$/g, ''); clearTimeout(qT); qT = setTimeout(table, 150); } }, false);
$('rcHead').addEventListener('keydown', function (e) { if (e.target.id === 'findBox' && e.key === 'Escape') { e.target.value = ''; V.q = ''; table(); } }, false);
if (window.jmExport && $('exportBox')) { window.jmExport.attach($('exportBox'), { pdf: function () { print(0); }, excel: null }); }
(function () { var g = '', m; try { g = sessionStorage.getItem('jmGo') || ''; if (g.indexOf('RENTS:') === 0) { sessionStorage.removeItem('jmGo'); } } catch (e) { g = ''; } m = /^RENTS:(DUE|LATE|END|NOD|NOA)$/.exec(g); if (m) { V.st = m[1]; } }());
load();
}());

});
