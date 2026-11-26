window.addEventListener("DOMContentLoaded",function(){
(function () {
var CACHE = {}, WAIT = {}, FORM = {}, HF = {}, FREQ = { 3: ['Monthly with the salary', 12], 0: ['Yearly', 1], 1: ['Half yearly', 2], 2: ['Quarterly', 4] }, LOADED = '2023-01-01';
window.ecTabs = window.ecTabs || {};
function fm(v) {
var neg = +v < 0, s = Math.abs(+v || 0).toFixed(2), i = s.length - 3, f = s.substr(i), o = '';
s = s.substr(0, i);
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return (neg ? '-' : '') + s + o + f;
}
function dayBefore(iso) {
var d = new Date(+iso.substring(0, 4), +iso.substring(5, 7) - 1, +iso.substring(8, 10) - 1), p = function (n) { return (n < 10 ? '0' : '') + n; };
return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function pkg(r) { var i, t = 0; for (i = 2; i <= 8; i++) { t += +r[i]; } return t; }
function ym(r) { return (r[1] < 10 ? '0' : '') + r[1] + '/' + r[0]; }
function paint(host, e, A, d) {
var b0, T = A.T, esc = A.esc, today = A.today(), S = d.sal, s = S.length ? S[S.length - 1] : null, h = d.house.length ? d.house[d.house.length - 1] : null,
P = d.hpay, p = P.length ? P[P.length - 1] : null, M = d.mr || [], LN = d.loans || [], SL = d.slips || [], tot = s ? pkg(s) : 0, st = null,
f, i, body, due, L, R, up = [], unk = -1, last, df, n, t, x, RZ = [], RP = d.rp || {}, can = d.up && window.jmArch, Q = '', k;
function card(title, big, sub, inner, btn) {
return '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T(title)) + '</h3>' + (btn || '') + '</div>' + (big === null ? '' : '<div class="ec-big">' + big + '<small>' + esc(sub) + '</small></div>') + inner + '</div>';
}
function col(c) { return '<div style="display:flex;flex-direction:column;gap:16px;min-width:0">' + c.replace('<div class="ec-sc">', '<div class="ec-sc ecp-fill">') + '</div>'; }
function pct(a, b) { return T('On the basic salary') + (+b ? ' ' + A.DOT + ' ' + (a / +b * 100).toFixed(1) + '%' : ''); }
if (s) {
b0 = d.b0 != null && +d.b0 <= +s[2] ? d.b0 : (d.mr && d.mr.length ? d.mr[0][2] : (S[0][0] > LOADED ? S[0][2] : null));
body = (b0 != null ? A.row('Salary at hiring', fm(b0)) : !HF[e.code] ? '<div class="ec-l"><span>' + esc(T('Salary at hiring')) + '</span><b class="bad">' + esc(T('Not set in the system'))
+ ' <button type="button" class="ec-open" data-ho="1">' + esc(T('Enter')) + '</button></b></div>'
: '<div class="ec-form" style="grid-template-columns:minmax(0,1fr)"><div><label>' + esc(T('Salary at hiring')) + '</label><input type="text" id="ecHa" inputmode="decimal" autocomplete="off"></div></div>'
+ '<div class="ec-msg" id="ecHm"></div><div style="margin:8px 0 12px"><button type="button" class="dl-btn pri" data-hs="1">' + esc(T('Save the salary at hiring')) + '</button><button type="button" class="dl-btn" data-hc="1">' + esc(T('Cancel')) + '</button></div>')
+ A.row('Basic salary', fm(s[2])) + A.row('Transport', fm(s[3])) + A.row('Nature of work', fm(s[4])) + A.row('Communication allowance', fm(s[5])) + A.row('Other allowances', fm(s[6]))
+ (+s[7] ? A.row('Partners', fm(s[7])) : '') + (+s[8] ? A.row('Saudi salaries refunded', fm(s[8])) : '') + A.row('Current salary since', A.dmy(s[0]));
L = card('Salary and allowances', fm(tot), T('Monthly total'), body);
} else {
L = card('Salary and allowances', null, '', '<div class="ec-l"><span>' + esc(T('No salary row in the system')) + '</span><b class="bad">&mdash;</b></div>');
}
if (s && +s[8] > 0) {
Q = '<div class="ecp-c">' + card('Raises', null, '', A.row('Last raise', T('Not counted: refunded Saudi salary'))) + '</div>';
} else if (s) {
for (i = 1; i < S.length; i++) { if (+S[i - 1][2] > 0 && +S[i][2] > +S[i - 1][2] + 0.005) { if (S[i][0] === LOADED) { unk = i; } else { up.push(i); } } }
for (i = 0; i < up.length; i++) { RZ.push({ d: S[up[i]][0], b: +S[up[i] - 1][2], a: +S[up[i]][2] }); }
for (i = 0; i < M.length; i++) { RZ.push({ d: M[i][1], b: +M[i][2], a: +M[i][3], m: M[i] }); }
if (!M.length && unk >= 0) { RZ.push({ d: '', b: +S[unk - 1][2], a: +S[unk][2] }); }
RZ.sort(function (p1, p2) { return p1.d < p2.d ? 1 : (p1.d > p2.d ? -1 : 0); });
body = '';
for (i = 0; i < RZ.length; i++) {
x = RZ[i]; k = x.d.split('-').join(''); n = RP[k] || [0, 0];
body += '<tr' + (x.m ? ' title="' + esc(T('Entered by hand') + ' ' + A.DOT + ' ' + x.m[5] + ' ' + A.DOT + ' ' + x.m[6] + (x.m[4] ? ' ' + A.DOT + ' ' + x.m[4] : '')) + '"' : '') + '>'
+ (x.d ? '<td class="b">' + A.dmy(x.d) + '</td>' : '<td class="bad">' + esc(T('Before 2023, not in the system')) + '</td>')
+ '<td class="num">' + fm(x.b) + '</td><td class="num am">+ ' + fm(x.a - x.b) + '</td><td class="num">' + fm(x.a) + '</td><td class="act">' + (x.d ? files(A, can, +n[0], n[1], k) : '&mdash;')
+ (x.m && (d.adm || x.m[5] === d.me) ? '<button type="button" class="ec-x" data-rv="' + x.m[0] + '" title="' + esc(T('Cancel this raise')) + '">&#10005;</button>' : '') + '</td></tr>';
}
if (!RZ.length) { body = '<tr><td colspan="5" class="ec-soon">' + esc(T('No raise recorded in the system')) + '</td></tr>'; }
last = RZ.length ? RZ[0] : null;
x = last && last.d ? today.substring(0, 4) - last.d.substring(0, 4) >= 3 : false;
t = '<div class="ecp-sum">' + (last ? '<div class="ec-big">+ ' + fm(last.a - last.b) + '<small>' + esc(pct(last.a - last.b, last.b)) + '</small></div>' : '')
+ A.row(last && last.d ? 'Last raise since' : 'Since hiring', A.span(last && last.d ? last.d : S[0][0], today), x) + '</div>';
Q = '<div class="ecp-c">' + card('Raises', null, '', t + (!up.length && FORM[e.code] ? '<div class="ec-form ecp-form"><div><label>' + esc(T('Date of the raise')) + '</label><input type="date" id="ecRd" max="2022-12-31"></div>'
+ '<div><label>' + esc(T('Basic salary before')) + '</label><input type="text" id="ecRb" inputmode="decimal" autocomplete="off"></div>'
+ '<div><label>' + esc(T('Basic salary after')) + '</label><input type="text" id="ecRa" inputmode="decimal" autocomplete="off"></div>'
+ '<div><label>' + esc(T('Note')) + '</label><input type="text" id="ecRn" maxlength="300" autocomplete="off"></div></div>'
+ '<div class="ec-msg" id="ecRm"></div><div style="margin:10px 0 14px"><button type="button" class="dl-btn pri" data-rs="1">' + esc(T('Save the raise')) + '</button><button type="button" class="dl-btn" data-rc="1">' + esc(T('Cancel')) + '</button></div>' : '')
+ '<div class="table-scroll"><table class="ecp-t"><thead><tr><th>' + esc(T('Date of the raise')) + '</th><th class="num">' + esc(T('Basic salary before')) + '</th><th class="num">' + esc(T('Raise amount')) + '</th><th class="num">' + esc(T('Basic salary after'))
+ '</th><th class="act">' + esc(T('Raise decision')) + '</th></tr></thead><tbody>' + body + '</tbody></table></div>',
!up.length && !FORM[e.code] ? '<button type="button" class="ec-open" data-ro="1">' + esc(T('Enter a raise before 2023')) + '</button>' : '') + '</div>';
}
if (h) { st = { d: h[0], val: +h[1], basis: +h[2], freq: +h[3] }; }
else {
for (i = S.length - 1; i >= 0; i--) { if (S[i][11] !== null && +S[i][11] > 0) { st = { d: S[i][0], val: +S[i][11], basis: +S[i][10], freq: +S[i][9] }; break; } }
}
if ((!st || !st.val) && !p) {
R = card('Housing allowance', null, '', A.row('How it is paid', T('No housing allowance')));
} else {
f = st && st.val ? (FREQ[st.freq] || null) : null;
body = st && st.val ? A.row('How it is paid', f ? T(f[0]) : String(st.freq)) + A.row('Since', A.dmy(st.d))
+ (s && (st.basis === 2 || st.basis === 3) && Math.abs(st.val - st.basis * +s[2]) < 1 ? A.row('Basis', T(st.basis === 2 ? 'Two salaries' : 'Three salaries')) : '')
+ (f ? A.row(f[1] === 12 ? 'Monthly amount' : 'Each payment', fm(st.val / f[1])) : '') : '';
if (f && f[1] === 12 && SL.length) { body += A.row('Housing in the last payroll', fm(SL[0][6]), Math.abs(+SL[0][6] - st.val / 12) > 1, ym(SL[0])); }
if (p && !(f && f[1] === 12)) {
due = e.act && p[2] && p[2] <= today;
body += A.row('Last payment', fm(p[0]), false, p[4] ? T('Paid on') + ' ' + A.dmy(p[3] || p[1]) : T('Not paid yet'))
+ (p[2] ? A.row('Covers until', A.dmy(dayBefore(p[2]))) + A.row('Next payment due', A.dmy(p[2]), due) : '');
}
if (st && st.val && s) { body += A.row('Yearly pay with housing', fm(tot * 12 + st.val)); }
R = card('Housing allowance', st && st.val ? fm(st.val) : null, T('Yearly value'), body,
P.length && !(f && f[1] === 12) ? '<button type="button" class="ec-open" data-wh="1">' + esc(T('Housing payments')) + '</button>' : '');
}
t = 0; x = 0;
for (i = LN.length - 1; i >= 0; i--) { n = +LN[i][3] - +LN[i][7]; if (n > 0.5) { t += n; x++; } }
body = card('Loans', fm(t), T('Still to be deducted'), '',
'<div style="display:flex;flex-direction:column;align-items:center;gap:3px">' + (window.jmEmpLoans ? '<button type="button" class="ec-open" data-wl="1">' + esc(T('Loans statement')) + '</button>' : '')
+ '<small style="font-size:var(--fs-hint);color:var(--muted)">' + esc(T('Open loans')) + ' ' + x + '</small></div>');
t = 0; n = 0;
for (i = 0; i < SL.length; i++) { if (String(SL[i][0]) === today.substring(0, 4)) { t += +SL[i][4]; n++; } }
body += card('Payroll months', fm(t), T('Net of the year') + ' ' + today.substring(0, 4), '',
'<div style="display:flex;flex-direction:column;align-items:center;gap:3px">' + (window.jmEmpSlips && SL.length ? '<button type="button" class="ec-open" data-ws="1">' + esc(T('Monthly statement')) + '</button>' : '')
+ '<small style="font-size:var(--fs-hint);color:var(--muted)">' + esc(T('Payroll months')) + ' ' + n + '</small></div>');
x = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px">' + body.split('class="ec-big"').join('class="ec-big only"') + '</div>';
if (R.split('class="ec-l').length > L.split('class="ec-l').length) { L += x; } else { R += x; }
sty();
host.innerHTML = '<div class="ec-grid2" style="align-items:stretch">' + col(L) + col(R) + '</div>' + Q;
host.onclick = function (ev) {
var b = ev.target.closest('[data-ho],[data-hc],[data-hs],[data-ro],[data-rc],[data-rs],[data-rv],[data-wl],[data-ws],[data-wh],[data-qu],[data-qv],[data-qe],[data-qx]'), q = function (k) { return document.getElementById(k); }, a, m,
again = function () { CACHE[e.code] = null; window.ecTabs.pay.draw(host, e, A); };
if (!b) { return; }
if (b.getAttribute('data-ws')) { window.jmEmpSlips.open(e.code, { from: 'Employee Card', emp: { no: e.no, na: e.na, ne: e.ne } }); return; }
if (b.getAttribute('data-wh')) { housePays(e, A, P, CACHE[e.code] && CACHE[e.code].ent === 0); return; }
if (b.getAttribute('data-wl')) { window.jmEmpLoans.open(e.code, { from: 'Employee Card' }); return; }
if (b.getAttribute('data-qu') || b.getAttribute('data-qv') || b.getAttribute('data-qe') || b.getAttribute('data-qx')) {
if (!window.jmArch) { return; }
if (b.getAttribute('data-qx')) { if (window.jmArch.cancel) { window.jmArch.cancel(+b.getAttribute('data-qx'), again); } return; }
if (b.getAttribute('data-qv')) { window.jmArch.view({ type: 'HR_RAISE', kind: 'E', code: e.code, ref: b.getAttribute('data-qs'), done: again }, +b.getAttribute('data-qv')); return; }
window.jmArch.upload({ type: 'HR_RAISE', kind: 'E', code: e.code, ref: b.getAttribute('data-qe') || b.getAttribute('data-qu'), title: T('Raise decision'), replace: !!b.getAttribute('data-qe'), done: again });
return;
}
if (b.getAttribute('data-ho')) { HF[e.code] = 1; paint(host, e, A, d); q('ecHa').focus(); return; }
if (b.getAttribute('data-hc')) { HF[e.code] = 0; paint(host, e, A, d); return; }
if (b.getAttribute('data-hs')) {
a = { x01: 'hire', x02: e.code, x03: q('ecHa').value.replace(/,/g, '') };
m = d.sal && d.sal.length ? +d.sal[d.sal.length - 1][2] : null;
if (!a.x03 || isNaN(+a.x03) || +a.x03 <= 0) { q('ecHm').textContent = T('enter the salary at hiring'); return; }
if (m !== null && +a.x03 > m) { q('ecHm').textContent = T('the salary at hiring cannot be over the basic salary of today'); return; }
b.disabled = true;
A.ajax('EMPCARD_PAY_AJAX', a, function (r) { CACHE[e.code] = r; HF[e.code] = 0; if (document.body.contains(host)) { paint(host, e, A, r); } }, function (er) { b.disabled = false; var o = q('ecHm'); if (o) { o.textContent = T(er); } });
return;
}
if (b.getAttribute('data-ro')) { FORM[e.code] = 1; paint(host, e, A, d); q('ecRd').focus(); return; }
if (b.getAttribute('data-rc')) { FORM[e.code] = 0; paint(host, e, A, d); return; }
m = function (txt) { var o = q('ecRm'); if (o) { o.textContent = T(txt); } else { window.alert(T(txt)); } };
if (b.getAttribute('data-rv')) {
if (!window.confirm(T('Cancel this raise') + '?')) { return; }
a = { x01: 'rvoid', x02: e.code, x03: b.getAttribute('data-rv') };
} else {
a = { x01: 'raise', x02: e.code, x03: q('ecRd').value, x04: q('ecRb').value.replace(/,/g, ''), x05: q('ecRa').value.replace(/,/g, ''), x06: q('ecRn').value };
if (!a.x03 || !a.x04 || !a.x05 || isNaN(+a.x04) || isNaN(+a.x05)) { m('enter the date and the two salaries'); return; }
if (a.x03 >= LOADED) { m('a raise from 2023 on is read from the system'); return; }
if (+a.x05 <= +a.x04) { m('the salary after the raise must be above the salary before it'); return; }
}
b.disabled = true;
A.ajax('EMPCARD_PAY_AJAX', a, function (r) { CACHE[e.code] = r; FORM[e.code] = 0; if (document.body.contains(host)) { paint(host, e, A, r); } }, function (er) { b.disabled = false; m(er); });
};
}
function get(e, A, ok, fail) {
var c = e.code;
if (CACHE[c]) { ok(CACHE[c]); return; }
if (WAIT[c]) { WAIT[c].push([ok, fail]); return; }
WAIT[c] = [[ok, fail]];
function done(k, v) { var w = WAIT[c] || [], i; WAIT[c] = null; for (i = 0; i < w.length; i++) { w[i][k](v); } }
A.ajax('EMPCARD_PAY_AJAX', { x01: 'pay', x02: c }, function (d) { CACHE[c] = d; done(0, d); }, function (m) { done(1, m); });
}
var HP_CSS = '#ecHp{position:fixed;inset:0;background:var(--navy-a25);display:none;align-items:center;justify-content:center;z-index:900;padding:24px 16px;overflow:auto}'
+ '#ecHp .ec-sc{width:100%;max-width:680px;margin:auto}'
+ '.ecp-t{width:100%;border-collapse:collapse}.ecp-t th,.ecp-t td{padding:8px;border:1px solid var(--cell-line);text-align:start;white-space:nowrap}'
+ '.ecp-t th{font-size:var(--fs-label);font-weight:600;color:var(--navy);background:var(--box-bg);position:static;text-transform:none;letter-spacing:0;cursor:default}'
+ '.ecp-t td{font-size:var(--fs-num);color:var(--text);font-variant-numeric:tabular-nums}.ecp-t .num{text-align:end}.ecp-t td.am{font-weight:600;color:var(--navy)}'
+ '.ecp-t .bad{color:var(--pink);font-weight:600}.ecp-t tr.tot td{border-top:2px solid var(--pink);font-weight:700;background:var(--navy-a06)}'
+ 'html[dir=rtl] .ecp-t th{font-size:var(--ar-fs-label)}'
+ '.ecp-fill{flex:1;display:flex;flex-direction:column}.ecp-fill>.ec-l{flex:1 1 auto;align-items:center}.ecp-sum{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:6px 24px;margin-bottom:10px}'
+ '.ecp-sum .ec-big{margin:0;padding:0;border:0}.ecp-sum .ec-l{border:0;padding:0;justify-content:flex-start;gap:8px}'
+ '.ecp-c{margin-top:16px}.ecp-t td.b{font-weight:600;color:var(--navy)}.ecp-t td.act,.ecp-t th.act{text-align:end}.ecp-t td.act .ec-x{margin-inline-start:6px}'
+ '.ecp-ic{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:28px;height:28px;padding:0 6px;margin-inline-start:4px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:inherit;font-size:var(--fs-hint);font-weight:600;cursor:pointer;vertical-align:middle}'
+ '.ecp-ic:hover{border-color:var(--navy)}.ecp-ic.del:hover{border-color:var(--pink);color:var(--pink)}.ecp-ic svg{flex:none}'
+ '.ecp-form{grid-template-columns:repeat(4,minmax(0,1fr));border-top:0;margin-top:0;padding-top:0}'
+ '@media (max-width:900px){.ecp-form{grid-template-columns:repeat(2,minmax(0,1fr))}}@media print{.ecp-t td.act,.ecp-t th.act{display:none}}';
function sty() { var st; if (!document.getElementById('ecpSt')) { st = document.createElement('style'); st.id = 'ecpSt'; st.textContent = HP_CSS; document.head.appendChild(st); } }
var SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
ICO = { v: SVG + '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',
e: SVG + '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
x: SVG + '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>' };
function files(A, up, n, id, ref) {
var T = A.T, esc = A.esc, h;
if (!n) { return up ? '<button type="button" class="dl-btn pri" data-qu="' + ref + '">' + esc(T('Attach')) + '</button>' : '&mdash;'; }
h = '<button type="button" class="ecp-ic" title="' + esc(T('View')) + '" data-qv="' + id + '" data-qs="' + ref + '">' + ICO.v + (n > 1 ? '<span>' + n + '</span>' : '') + '</button>';
if (up) {
h += '<button type="button" class="ecp-ic" title="' + esc(T('Edit')) + '" data-qe="' + ref + '">' + ICO.e + '</button>'
+ '<button type="button" class="ecp-ic del" title="' + esc(T('Delete')) + '" data-qx="' + id + '">' + ICO.x + '</button>';
}
return h;
}
function housePays(e, A, P, noEnt) {
var T = A.T, esc = A.esc, o = document.getElementById('ecHp'), i, h = '', t = 0, n = 0, st, en, shut = function () { o.style.display = 'none'; o.innerHTML = ''; };
if (!o) {
sty();
o = document.createElement('div'); o.id = 'ecHp'; document.body.appendChild(o);
o.addEventListener('mousedown', function (ev) { if (ev.target === o || ev.target.closest('[data-hx]')) { shut(); } }, false);
document.addEventListener('keydown', function (ev) {
var j = document.getElementById('jme-ov');
if (ev.key === 'Escape' && o.style.display !== 'none' && !(j && j.style.display && j.style.display !== 'none')) { shut(); }
}, false);
}
for (i = P.length - 1; i >= 0; i--) {
en = P[i][7] ? P[i][5] + '/' + P[i][6] + '/' + P[i][7] : '';
if (P[i][4]) { t += +P[i][0]; n++; }
h += '<tr><td>' + A.dmy(P[i][1]) + (P[i][2] ? ' ' + String.fromCharCode(8211) + ' ' + A.dmy(dayBefore(P[i][2])) : '') + '</td><td class="num am">' + fm(P[i][0]) + '</td>'
+ '<td>' + (P[i][4] ? (A.dmy(P[i][3]) || A.dmy(P[i][1])) : '<span class="bad">' + esc(T('Not paid yet')) + '</span>') + '</td>'
+ (noEnt ? '' : '<td>' + (en ? '<span class="jme-link" data-jme="' + esc(en) + '">' + esc(en.split('/').join(' / ')) + '</span>' : '&mdash;') + '</td>') + '</tr>';
}
o.innerHTML = '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Housing payments')) + ' ' + A.DOT + ' <span dir="auto">' + esc(e.no + ' - ' + A.nm(e.ne, e.na)) + '</span></h3>'
+ '<button type="button" class="btn-back" data-hx="1">&#10005; ' + esc(T('Close')) + '</button></div>'
+ '<div class="table-scroll"><table class="ecp-t"><thead><tr><th>' + esc(T('Period')) + '</th><th class="num">' + esc(T('Amount')) + '</th><th>' + esc(T('Paid on')) + '</th>' + (noEnt ? '' : '<th>' + esc(T('Entry')) + '</th>') + '</tr></thead><tbody>'
+ h + '<tr class="tot"><td>' + esc(T('Total paid')) + ' (' + n + ')</td><td class="num">' + fm(t) + '</td><td></td>' + (noEnt ? '' : '<td></td>') + '</tr></tbody></table></div></div>';
o.style.display = 'flex';
}
window.ecTabs.pay = {
draw: function (host, e, A) {
if (!CACHE[e.code]) { host.innerHTML = '<div class="ec-soon">' + A.esc(A.T('Loading...')) + '</div>'; }
get(e, A, function (d) { if (document.body.contains(host)) { paint(host, e, A, d); } },
function (m) { if (document.body.contains(host)) { host.innerHTML = '<div class="ec-soon"><b>' + A.esc(A.T(m)) + '</b></div>'; } });
}
};
}());

});
