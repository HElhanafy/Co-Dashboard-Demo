window.addEventListener("DOMContentLoaded",function(){
(function () {
var CACHE = {}, STYLE = false, BASIS = '365', YEAR = {}, YSTL = {},
CSS = '.ect-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:16px}.ect-3 .ec-sc{min-width:0}.ect-3.two{grid-template-columns:repeat(2,minmax(0,1fr))}'
+ '.ect-c{margin-bottom:16px}.ect-c:last-child{margin-bottom:0}'
+ '.ect-bar{display:flex;align-items:center;gap:10px;margin-bottom:12px}.ect-bar label{font-size:var(--fs-hint);color:var(--muted)}'
+ '.ect-seg{display:inline-flex;gap:4px;padding:4px;background:var(--panel2);border:1px solid var(--border);border-radius:10px}'
+ '.ect-seg button{border:0;background:none;color:var(--navy);padding:5px 14px;border-radius:8px;font:inherit;font-size:var(--fs-chip);font-weight:600;cursor:pointer;white-space:nowrap}'
+ '.ect-seg button.on{background:var(--pink);color:var(--panel)}'
+ '.ect-t{width:100%;border-collapse:collapse}.ect-t th,.ect-t td{padding:8px;border:1px solid var(--cell-line);text-align:start;white-space:nowrap}'
+ '.ect-t th{font-size:var(--fs-label);font-weight:600;color:var(--navy);background:var(--box-bg);position:static;text-transform:none;letter-spacing:0;cursor:default}'
+ '.ect-t td{font-size:var(--fs-num);color:var(--text);font-variant-numeric:tabular-nums}.ect-t .num{text-align:end}.ect-t td.b{font-weight:600;color:var(--navy)}'
+ '.ect-t td.net{background:var(--navy-a06);font-weight:700;color:var(--navy)}.ect-t th.net{background:var(--navy);color:var(--panel)}'
+ '.ect-sel{height:32px;min-width:120px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:inherit;font-weight:600;padding:0 8px}'
+ '.ect-t tr.tot td{border-top:2px solid var(--pink);font-weight:700;background:var(--navy-a06)}'
+ '.ect-t td.act{text-align:end}.ect-t td.bad{color:var(--pink);font-weight:600}'
+ '.ect-ic{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:28px;height:28px;padding:0 6px;margin-inline-start:4px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:inherit;font-size:var(--fs-hint);font-weight:600;cursor:pointer;vertical-align:middle}'
+ '.ect-ic:hover{border-color:var(--navy)}.ect-ic.del:hover{border-color:var(--pink);color:var(--pink)}.ect-ic svg{flex:none}'
+ 'html[dir=rtl] .ect-t th{font-size:var(--ar-fs-label)}'
+ '@media (max-width:1100px){.ect-3{grid-template-columns:1fr}}@media print{.ect-t td.act,.ect-t th.act,.ect-bar{display:none}}';
window.ecTabs = window.ecTabs || {};
function fm(v) {
var neg = +v < 0, s = Math.abs(+v || 0).toFixed(2), i = s.length - 3, f = s.substr(i), o = '';
s = s.substr(0, i);
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return (neg ? '-' : '') + s + o + f;
}
function next(iso) {
var d = new Date(+iso.substring(0, 4), +iso.substring(5, 7) - 1, +iso.substring(8, 10) + 1), p = function (n) { return (n < 10 ? '0' : '') + n; };
return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
var SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
ICO = { v: SVG + '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',
e: SVG + '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
x: SVG + '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>' };
function files(A, up, p, n, id, ref) {
var T = A.T, esc = A.esc, h;
if (!n) { return up ? '<button type="button" class="dl-btn pri" data-' + p + 'u="' + ref + '">' + esc(T('Attach')) + '</button>' : '&mdash;'; }
h = '<button type="button" class="ect-ic" title="' + esc(T('View')) + '" data-' + p + 'v="' + id + '" data-' + p + 's="' + ref + '">' + ICO.v + (n > 1 ? '<span>' + n + '</span>' : '') + '</button>';
if (up) {
h += '<button type="button" class="ect-ic" title="' + esc(T('Edit')) + '" data-' + p + 'e="' + ref + '">' + ICO.e + '</button>'
+ '<button type="button" class="ect-ic del" title="' + esc(T('Delete')) + '" data-' + p + 'x="' + id + '">' + ICO.x + '</button>';
}
return h;
}
function paint(host, e, A, d) {
var EN = d.ent !== 0, T = A.T, esc = A.esc, today = A.today(), LV = d.leaves || [], SL = d.stl || [], B = d.bal, E = d.eos, L = d.last, G, g, hl, srv = false, yr = YEAR[e.code] || '', ys = [], yk = {}, tt = { a: 0, e: 0, o: 0, n: 0 }, sy = YSTL[e.code] || '', ss = [], sk = {}, st2 = [0, 0, 0, 0, 0, 0], sn = 0, i, l, s, h, top, st,
ent = function (x) { return x ? '<span class="jme-link" data-jme="' + esc(x) + '">' + esc(x.split('/').join(' / ')) + '</span>' : '&mdash;'; },
num = function (v, c) { return '<td class="num' + (c ? ' ' + c : '') + '">' + (+v ? fm(v) : '&mdash;') + '</td>'; },
card = function (title, big, sub, inner) {
return '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T(title)) + '</h3></div>' + (big === null ? '' : '<div class="ec-big">' + big + '<small>' + esc(sub) + '</small></div>') + inner + '</div>';
};
if (!STYLE) { st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); STYLE = true; }
top = B ? card('Leave balance', (+B['l' + BASIS]).toFixed(1), T('Days due today'), A.row('Counted since', A.dmy(B.base)) + A.row('Days earned', (+B['e' + BASIS]).toFixed(1)) + A.row('Annual leave days taken', String(+B.taken)))
: card('Leave balance', null, '', A.row('Leave balance', T(d.balx === 'S' ? 'Not counted: Saudization department' : 'Not counted: service ended'), true));
top += L ? card('Last annual leave', String(+L.days), T('days'), A.row('From', A.dmy(L.from)) + A.row('To', A.dmy(L.to))
+ (L.back > today ? A.row('Back at work on', A.dmy(L.back)) : A.row('Back at work on', A.dmy(L.back)) + A.row('Since the return', A.span(L.back, today)))
+ A.row('Annual leaves since 2023', String(+L.n)))
: card('Last annual leave', null, '', A.row('Last annual leave', T('No annual leave in the system'), true) + (e.start ? A.row('Since hiring', A.span(e.start, today)) : ''));
top += E ? card('End of service provision', fm(E['a' + BASIS]), T(e.act ? 'Estimate until today' : 'Estimate until the end of service'),
A.row('Service counted since', A.dmy(E.base)) + A.row('Service', A.span(E.base, E.until)) + A.row('Last full salary', fm(E.wage)))
: (EN ? card('End of service provision', null, '', A.row('End of service provision', T('Not counted'), true)) : '');
G = [];
for (i = LV.length - 1; i >= 0; i--) {
l = LV[i]; g = G.length ? G[G.length - 1] : null;
if (!g || !l[2] || Math.round((new Date(l[2]) - new Date(g.to)) / 864e5) !== 1) { g = { from: l[2], to: l[3], aend: null, sr: null, pp: 0, pid: null, a: 0, e: 0, o: 0 }; G.push(g); }
g.to = l[3] || g.to;
if (+l[1] === 12) { g.aend = l[3]; if (g.sr === null) { g.sr = l[0]; g.pp = +l[7] || 0; g.pid = l[8]; } }
g[+l[1] === 12 ? 'a' : (+l[1] === 2 ? 'e' : 'o')] += +l[4];
}
for (i = G.length - 1; i >= 0; i--) { g = (G[i].from || '').substring(0, 4); if (g && !yk[g]) { yk[g] = 1; ys.push(g); } }
if (yr && !yk[yr]) { yr = ''; }
hl = '<div class="ec-sc ect-c"><div class="ec-sc-h"><h3>' + esc(T('Leaves')) + '</h3>' + (ys.length > 1 ? '<select id="ectYear" class="ect-sel"><option value="">' + esc(T('All years')) + '</option>'
+ ys.map(function (y) { return '<option value="' + y + '"' + (y === yr ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>' : '') + '</div><div class="table-scroll"><table class="ect-t"><thead><tr><th>' + esc(T('Year')) + '</th>'
+ '<th>' + esc(T('Leave start')) + '</th><th>' + esc(T('Leave end')) + '</th><th>' + esc(T('Resumed work on')) + '</th><th class="num">' + esc(T('Days due')) + '</th><th class="num">' + esc(T('Days over')) + '</th>'
+ '<th class="num">' + esc(T('Other leave')) + '</th><th class="num net">' + esc(T('Total days')) + '</th><th class="act">' + esc(T('Resumption form')) + '</th></tr></thead><tbody>';
for (i = G.length - 1; i >= 0; i--) {
g = G[i];
if (yr && (g.from || '').substring(0, 4) !== yr) { continue; }
tt.a += g.a; tt.e += g.e; tt.o += g.o; tt.n++;
l = g.sr !== null && g.to ? next(g.to) : '';
hl += '<tr><td class="b">' + esc((g.from || '').substring(0, 4)) + '</td><td>' + A.dmy(g.from) + '</td><td>' + A.dmy(g.aend || g.to) + '</td>'
+ '<td' + (l && l <= today ? ' class="b">' + A.dmy(l) : '>' + (l ? '<span class="pill wait">' + esc(T('On leave')) + '</span>' : '&mdash;')) + '</td><td class="num">' + (g.a || '&mdash;') + '</td>'
+ '<td class="num' + (g.e ? ' bad' : '') + '">' + (g.e || '&mdash;') + '</td><td class="num">' + (g.o || '&mdash;') + '</td><td class="num net">' + (g.a + g.e + g.o) + '</td>'
+ '<td class="act">' + (g.sr === null ? '&mdash;' : files(A, d.up && window.jmArch, 'r', g.pp, g.pid, g.sr)) + '</td></tr>';
}
if (!G.length) { hl += '<tr><td colspan="9" class="ec-soon">' + esc(T('No leaves in the system')) + '</td></tr>'; }
if (tt.n > 1) {
hl += '<tr class="tot"><td colspan="4">' + esc(T('Total')) + '</td><td class="num">' + (tt.a || '&mdash;') + '</td><td class="num' + (tt.e ? ' bad' : '') + '">' + (tt.e || '&mdash;') + '</td><td class="num">' + (tt.o || '&mdash;') + '</td>'
+ '<td class="num net">' + (tt.a + tt.e + tt.o) + '</td><td></td></tr>';
}
hl += '</tbody></table></div></div>';
for (i = 0; i < SL.length; i++) { if (+SL[i][8] || +SL[i][1] === 4 || +SL[i][1] === 5) { srv = true; } }
h = '';
for (i = 0; i < SL.length; i++) { s = (SL[i][2] || SL[i][3] || '').substring(0, 4); if (s && !sk[s]) { sk[s] = 1; ss.push(s); } }
if (sy && !sk[sy]) { sy = ''; }
h += '<div class="ec-sc ect-c"><div class="ec-sc-h"><h3>' + esc(T('Settlements')) + '</h3>' + (ss.length > 1 ? '<select id="ectYearS" class="ect-sel"><option value="">' + esc(T('All years')) + '</option>'
+ ss.map(function (y) { return '<option value="' + y + '"' + (y === sy ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>' : '') + '</div><div class="table-scroll"><table class="ect-t"><thead><tr><th>' + esc(T('Type')) + '</th><th>' + esc(T('From')) + '</th><th>' + esc(T('Settled until')) + '</th>'
+ '<th class="num">' + esc(T('Work days')) + '</th><th class="num">' + esc(T('Leave days')) + '</th><th class="num">' + esc(T('Leave pay')) + '</th><th class="num">' + esc(T('Tickets')) + '</th>' + (srv ? '<th class="num">' + esc(T('End of service')) + '</th>' : '')
+ '<th class="num">' + esc(T('Other dues')) + '</th><th class="num">' + esc(T('Deductions')) + '</th><th class="num net">' + esc(T('Net')) + '</th>' + (EN ? '<th>' + esc(T('Accrual entry')) + '</th><th>' + esc(T('Payment entry')) + '</th>' : '')
+ '<th class="act">' + esc(T('Settlement file')) + '</th></tr></thead><tbody>';
for (i = 0; i < SL.length; i++) {
s = SL[i];
if (sy && (s[2] || s[3] || '').substring(0, 4) !== sy) { continue; }
sn++; st2[0] += +s[6]; st2[1] += +s[7]; st2[2] += +s[8]; st2[3] += +s[9]; st2[4] += +s[10]; st2[5] += +s[6] + +s[7] + +s[8] + +s[9] - +s[10];
h += '<tr><td class="b">' + esc(+s[1] === 1 ? T('Leave settlement') : (+s[1] === 4 ? T('End of service') : (+s[1] === 5 ? T('Resignation') : T('Settlement type') + ' ' + s[1]))) + (s[2] && s[2] > today ? ' <span class="pill wait">' + esc(T('Scheduled')) + '</span>' : '') + '</td>'
+ '<td>' + (A.dmy(s[15]) || '&mdash;') + '</td><td>' + (A.dmy(s[3]) || '&mdash;') + '</td><td class="num">' + (+s[4] || '&mdash;') + '</td><td class="num">' + (+s[5] ? (+s[5]).toFixed(2) : '&mdash;') + '</td>'
+ num(s[6]) + num(s[7]) + (srv ? num(s[8]) : '') + num(s[9]) + num(s[10]) + num(+s[6] + +s[7] + +s[8] + +s[9] - +s[10], 'net') + (EN ? '<td>' + ent(s[11]) + '</td><td>' + ent(s[12]) + '</td>' : '')
+ '<td class="act">' + files(A, d.up && window.jmArch, 'l', +s[13], s[14], s[0]) + '</td></tr>';
}
if (!SL.length) { h += '<tr><td colspan="13" class="ec-soon">' + esc(T('No settlements in the system')) + '</td></tr>'; }
if (sn > 1) {
h += '<tr class="tot"><td colspan="5">' + esc(T('Total')) + ' (' + sn + ')</td>' + num(st2[0]) + num(st2[1]) + (srv ? num(st2[2]) : '') + num(st2[3]) + num(st2[4]) + num(st2[5], 'net') + '<td colspan="' + (EN ? 3 : 1) + '"></td></tr>';
}
host.innerHTML = '<div class="ect-bar"><label>' + esc(T('Days of the year')) + '</label><div class="ect-seg"><button type="button"' + (BASIS === '365' ? ' class="on"' : '') + ' data-yb="365">365</button>'
+ '<button type="button"' + (BASIS === '360' ? ' class="on"' : '') + ' data-yb="360">360</button></div></div>'
+ '<div class="ect-3' + (E || EN ? '' : ' two') + '">' + top + '</div>' + h + '</tbody></table></div></div>' + hl;
host.onchange = function (ev) {
if (ev.target.id === 'ectYear') { YEAR[e.code] = ev.target.value; paint(host, e, A, d); }
if (ev.target.id === 'ectYearS') { YSTL[e.code] = ev.target.value; paint(host, e, A, d); }
};
host.onclick = function (ev) {
var b = ev.target.closest('[data-lv],[data-lu],[data-le],[data-lx],[data-yb],[data-rv],[data-ru],[data-re],[data-rx]'), again = function () { CACHE[e.code] = null; window.ecTabs.time.draw(host, e, A); };
if (!b) { return; }
if (b.getAttribute('data-yb')) { BASIS = b.getAttribute('data-yb'); paint(host, e, A, d); return; }
if (!window.jmArch) { return; }
if (b.getAttribute('data-lx') || b.getAttribute('data-rx')) { if (window.jmArch.cancel) { window.jmArch.cancel(+(b.getAttribute('data-lx') || b.getAttribute('data-rx')), again); } return; }
if (b.getAttribute('data-re')) { window.jmArch.upload({ type: 'HR_RESUME', kind: 'E', code: e.code, ref: b.getAttribute('data-re'), title: T('Resumption form'), replace: true, done: again }); return; }
if (b.getAttribute('data-le')) { window.jmArch.upload({ type: 'HR_STL', kind: 'E', code: e.code, ref: b.getAttribute('data-le'), title: T('Settlement file'), replace: true, done: again }); return; }
if (b.getAttribute('data-rv')) { window.jmArch.view({ type: 'HR_RESUME', kind: 'E', code: e.code, ref: b.getAttribute('data-rs'), done: again }, +b.getAttribute('data-rv')); return; }
if (b.getAttribute('data-ru')) { window.jmArch.upload({ type: 'HR_RESUME', kind: 'E', code: e.code, ref: b.getAttribute('data-ru'), title: T('Resumption form'), done: again }); return; }
if (b.getAttribute('data-lv')) { window.jmArch.view({ type: 'HR_STL', kind: 'E', code: e.code, ref: b.getAttribute('data-ls'), done: again }, +b.getAttribute('data-lv')); return; }
window.jmArch.upload({ type: 'HR_STL', kind: 'E', code: e.code, ref: b.getAttribute('data-lu'), title: T('Settlement file'), done: again });
};
}
window.ecTabs.time = { draw: function (host, e, A) {
if (CACHE[e.code]) { paint(host, e, A, CACHE[e.code]); return; }
host.innerHTML = '<div class="ec-soon">' + A.esc(A.T('Loading...')) + '</div>';
A.ajax('EMPCARD_TIME_AJAX', { x01: 'time', x02: e.code }, function (d) { CACHE[e.code] = d; if (document.body.contains(host)) { paint(host, e, A, d); } },
function (m) { if (document.body.contains(host)) { host.innerHTML = '<div class="ec-soon"><b>' + A.esc(A.T(m)) + '</b></div>'; } });
} };
}());

});
