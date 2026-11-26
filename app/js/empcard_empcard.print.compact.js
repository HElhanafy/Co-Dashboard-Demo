window.addEventListener("DOMContentLoaded",function(){
(function () {
var FREQ = { 3: 'Monthly with the salary', 0: 'Yearly', 1: 'Half yearly', 2: 'Quarterly' }, LOADED = '2023-01-01', MAXR = 5, MAXL = 8, PW = 718, LW = 1047, busy = false,
CSS = '#ecPrint{display:none}.ec-tabs button.ec-prn{margin:0;margin-inline-start:auto;align-self:center;padding:5px 14px;border-bottom:0;background:var(--pink);color:var(--panel);border-radius:var(--r-chip)}'
+ '.ec-tabs button.ec-prn:hover{color:var(--panel)}.ec-tabs button.ec-prn:disabled{cursor:default}'
+ '#ecPrint .eps{width:210mm;min-height:297mm;padding:10mm;box-sizing:border-box;background:var(--panel);color:var(--text);font-family:var(--font-body);font-size:var(--fs-body);line-height:1.35;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
+ '#ecPrint *{box-sizing:border-box}'
+ '#ecPrint #jmPrintHead{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:12px;padding-bottom:8px;border-bottom:2px solid var(--navy);margin-bottom:10px}'
+ '#ecPrint #jmPrintHead .co{font-size:var(--fs-panel);font-weight:700;color:var(--navy)}#ecPrint #jmPrintHead h1{margin:0;font-size:var(--fs-title);font-weight:700;color:var(--navy);text-align:center}'
+ '#ecPrint #jmPrintHead .dt{text-align:end;font-size:var(--fs-hint);color:var(--muted)}'
+ '#ecPrint .pill{display:inline-block;padding:2px 10px;border-radius:var(--box-r);border:1px solid var(--box-line);background:var(--panel);color:var(--good);font-size:var(--fs-hint);font-weight:600;white-space:nowrap}'
+ '#ecPrint .pill.bad{color:var(--pink);border-color:var(--pink)}'
+ '#ecPrint .sc{border:1px solid var(--border);border-radius:var(--r-card);padding:8px 14px;break-inside:avoid}'
+ '#ecPrint .sc h3{margin:0 0 6px;font-size:var(--fs-panel);font-weight:600;color:var(--navy)}'
+ '#ecPrint .l{display:flex;justify-content:space-between;gap:12px;padding:4px 0;border-top:1px solid var(--border)}#ecPrint .l:first-of-type{border-top:0}'
+ '#ecPrint .l span{color:var(--muted)}#ecPrint .l b{color:var(--navy);font-weight:600;text-align:end}#ecPrint .l b.bad{color:var(--pink)}#ecPrint .l.tot{border-top:2px solid var(--pink)}#ecPrint .l.tot b{font-weight:700}'
+ '#ecPrint .t{width:100%;border-collapse:collapse}#ecPrint .t th,#ecPrint .t td{padding:4px 8px;border:1px solid var(--border);text-align:start;white-space:nowrap}'
+ '#ecPrint .t th{font-size:var(--fs-label);font-weight:600;color:var(--navy);background:var(--box-bg);position:static;text-transform:none;letter-spacing:0}'
+ '#ecPrint .t td{font-size:var(--fs-num);color:var(--text);font-variant-numeric:tabular-nums}#ecPrint .t td.b{font-weight:600;color:var(--navy)}#ecPrint .t td.e{color:var(--muted);text-align:center}#ecPrint .t th,#ecPrint .t td.w{white-space:normal}'
+ '#ecPrint .kp{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px}'
+ '#ecPrint .kp div{background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);padding:6px 10px}'
+ '#ecPrint .kp span{display:block;font-size:var(--fs-hint);color:var(--muted)}#ecPrint .kp b{font-size:var(--fs-figure);color:var(--navy);font-weight:700;white-space:nowrap}'
+ '#ecPrint .bw{display:grid;grid-template-columns:62mm minmax(0,1fr);border:1px solid var(--border);border-radius:var(--r-card);overflow:hidden;min-height:248mm}'
+ '#ecPrint .bs{background:var(--navy);color:var(--panel);padding:16px 14px}'
+ '#ecPrint .no{display:inline-block;margin-bottom:10px;background:var(--pink);color:var(--panel);font-size:var(--fs-figure);font-weight:700;padding:6px 14px;border-radius:var(--r-chip)}'
+ '#ecPrint .bs h2{margin:0;font-size:var(--fs-title);font-weight:700;line-height:1.25}#ecPrint .bs p{margin:4px 0 10px}'
+ '#ecPrint .bs h4{margin:16px 0 4px;padding-bottom:4px;font-size:var(--fs-label);font-weight:600;border-bottom:1px solid var(--navy-dark)}'
+ '#ecPrint .bs .l{display:block;border-top:1px solid var(--navy-dark)}#ecPrint .bs .l:first-of-type{border-top:0}#ecPrint .bs .l span{display:block;color:var(--panel);font-size:var(--fs-hint)}'
+ '#ecPrint .bs .l b{display:block;color:var(--panel);text-align:start}'
+ '#ecPrint .bm{padding:14px;display:flex;flex-direction:column;gap:12px}#ecPrint .wt{margin-top:8px}'
+ '#ecPrint .foot{margin-top:10px;padding-top:8px;border-top:1px solid var(--border);display:flex;justify-content:space-between;font-size:var(--fs-hint);color:var(--muted)}'
+ 'html[dir=rtl] #ecPrint .t th,html[dir=rtl] #ecPrint .bs h4{font-size:var(--ar-fs-label)}html[dir=rtl] #ecPrint .kp span,html[dir=rtl] #ecPrint .foot,html[dir=rtl] #ecPrint .bs .l span{font-size:var(--ar-fs-hint)}'
+ '.ec-tabs button.ec-prn+button.ec-prn{margin-inline-start:6px}'
+ '#ecPrint .eps.tp{width:190mm;min-height:0;padding:0}#ecPrint .who{margin:0 0 10px;font-size:var(--fs-panel);font-weight:600;color:var(--navy)}'
+ '#ecPrint .eps.tp.ls{width:277mm}#ecPrint .etb button{display:none !important}#ecPrint .etb th{position:static !important;white-space:normal !important}#ecPrint .etb *{max-height:none !important;overflow:visible !important}'
+ '#ecPrint .etv,#ecPrint .etb button.on{font-weight:600;color:var(--navy)}#ecPrint .etb button.on{display:inline !important;border:0;background:none;padding:0}'
+ '#ecPrint .etb .jme-link{border:0 !important;text-decoration:none !important;color:inherit}#ecPrint .etb tr.dr td.b:before{content:none !important}'
+ '#ecPrint .etb .ec-grid2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:none}#ecPrint .etb .ect-3{grid-template-columns:repeat(3,minmax(0,1fr))}#ecPrint .etb .ect-3.two{grid-template-columns:repeat(2,minmax(0,1fr))}#ecPrint .etb .eck-2{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)}'
+ '@page ecp{size:A4 portrait;margin:0}@page ect{size:A4 portrait;margin:10mm}@page ecl{size:A4 landscape;margin:10mm}'
+ '@media print{body.ec-prn #ecPrint .eps{page:ecp}body.ec-prn #ecPrint .eps.tp{page:ect}body.ec-prn #ecPrint .eps.tp.ls{page:ecl}body.ec-prn>*:not(#ecPrint){display:none !important}body.ec-prn{margin:0 !important;padding:0 !important;background:var(--panel) !important}body.ec-prn #ecPrint{display:block}}';
function fm(v) {
var neg = +v < 0, s = Math.abs(+v || 0).toFixed(2), i = s.length - 3, f = s.substr(i), o = '';
s = s.substr(0, i);
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return (neg ? '-' : '') + s + o + f;
}
function endOf(start, years) { return new Date(Date.UTC(+start.substring(0, 4) + years, +start.substring(5, 7) - 1, +start.substring(8, 10) - 1)).toISOString().substring(0, 10); }
function yrs(n, T) { n = +n; return n === 1 ? T('One year') : n === 2 ? T('Two years') : n === 3 ? T('Three years') : n + ' ' + T('years'); }
function pkg(r) { var i, t = 0; for (i = 2; i <= 8; i++) { t += +r[i]; } return t; }
function style() {
var s;
if (document.getElementById('ecPrSt')) { return; }
s = document.createElement('style'); s.id = 'ecPrSt'; s.textContent = CSS; document.head.appendChild(s);
}
function sheet(e, A, p, t) {
var T = A.T, esc = A.esc, D = A.DOT, today = A.today(), S = p.sal || [], s = S.length ? S[S.length - 1] : null, M = p.mr || [], LN = p.loans || [],
h = p.house && p.house.length ? p.house[p.house.length - 1] : null, c = e.con || null, cx = c && c.type === 'F' && c.start ? endOf(c.start, +c.years) : null,
SL = t.stl || [], LV = t.leaves || [], B = t.bal, up = [], unk = -1, RZ = [], st = null, b0, i, x, n, k, o, la = 0, lp = 0, stl = null, fr, to, rows, side, main;
function row(k, v, bad, cls) { return '<div class="l' + (cls ? ' ' + cls : '') + '"><span>' + esc(T(k)) + '</span><b' + (bad ? ' class="bad"' : '') + '>' + (v === '' || v == null ? '&mdash;' : esc(v)) + '</b></div>'; }
function sc(title, body) { return '<div class="sc"><h3>' + esc(T(title)) + '</h3>' + body + '</div>'; }
function tab(heads, body, cols) { return '<table class="t"><thead><tr>' + heads.map(function (x) { return '<th>' + esc(T(x)) + '</th>'; }).join('') + '</tr></thead><tbody>' + (body || '<tr><td class="e" colspan="' + heads.length + '">' + esc(T(cols)) + '</td></tr>') + '</tbody></table>'; }
side = '<div class="bs"><span class="no" dir="ltr">' + esc(e.no) + '</span><h2>' + esc(A.nm(e.ne, e.na)) + '</h2><p>' + esc(A.nm(e.jobe, e.job)) + '<br>' + esc(A.nm(e.depte, e.dept)) + '</p>'
+ '<span class="pill' + (e.act ? '' : ' bad') + '">' + esc(T(e.act ? 'Active' : 'Service ended')) + '</span>'
+ '<h4>' + esc(T('Basic data')) + '</h4>' + row('Company', T(e.comp === 'ITS' ? 'Sister Co.' : 'Co. Dashboard')) + row('Nationality', A.nm(e.nate, e.nat)) + row('ID or Iqama number', e.idno || '')
+ row('Birth date', e.birth ? A.dmy(e.birth) + ' ' + D + ' ' + A.span(e.birth, today, true) : '') + row('Sector', e.l2) + row('Section', e.l3)
+ row('Cost centre 1', e.cc1 ? e.cc1 + (A.nm(e.cc1e, e.cc1n) ? ' ' + D + ' ' + A.nm(e.cc1e, e.cc1n) : '') : '') + (e.act ? '' : row('Service ended on', A.dmy(e.term)))
+ '<h4>' + esc(T('Employment contract')) + '</h4>'
+ (!c ? row('Contract type', T('Not entered')) : row('Contract type', T(c.type === 'F' ? 'Fixed term' : 'Indefinite')) + (c.type === 'F' ? row('Contract period', yrs(c.years, T)) : '')
+ row('Contract start', A.dmy(c.start)) + (cx ? row('Contract end', A.dmy(cx)) + row('Remaining', cx < today ? T('Ended') : A.span(today, cx)) : '')) + '</div>';
main = '<div class="kp"><div><span>' + esc(T('Hiring date')) + '</span><b>' + A.dmy(e.start) + '</b></div><div><span>' + esc(T('Service')) + '</span><b>' + esc(A.span(e.start, e.act ? today : (e.term || today))) + '</b></div>'
+ '<div><span>' + esc(T('Monthly total')) + '</span><b>' + (s ? fm(pkg(s)) : '&mdash;') + '</b></div></div>';
if (s) {
b0 = p.b0 != null && +p.b0 <= +s[2] ? p.b0 : (M.length ? M[0][2] : (S[0][0] > LOADED ? S[0][2] : null));
if (h) { st = { val: +h[1], freq: +h[3] }; } else { for (i = S.length - 1; i >= 0; i--) { if (S[i][11] !== null && +S[i][11] > 0) { st = { val: +S[i][11], freq: +S[i][9] }; break; } } }
x = row('Salary at hiring', b0 == null ? T('Not set in the system') : fm(b0)) + row('Basic salary', fm(s[2])) + row('Transport', fm(s[3])) + row('Nature of work', fm(s[4]))
+ row('Communication allowance', fm(s[5])) + row('Other allowances', fm(s[6])) + (+s[7] ? row('Partners', fm(s[7])) : '') + (+s[8] ? row('Saudi salaries refunded', fm(s[8])) : '')
+ row('Monthly total', fm(pkg(s)), false, 'tot') + (st && st.val ? row('Yearly housing allowance', fm(st.val)) + row('How it is paid', FREQ[st.freq] ? T(FREQ[st.freq]) : String(st.freq)) : row('Housing allowance', T('No housing allowance')));
} else {
x = row('Salary and allowances', T('No salary row in the system'), true);
}
main += sc('Salary and allowances', x);
for (i = 0; i < LN.length; i++) { la += +LN[i][3]; lp += +LN[i][7]; }
main += sc('Loans', tab(['Total loans', 'Paid', 'Remaining'], '<tr><td>' + fm(la) + '</td><td>' + fm(lp) + '</td><td class="b">' + fm(la - lp) + '</td></tr>'));
rows = '';
if (s && +s[8] > 0) {
rows = '<tr><td class="e" colspan="4">' + esc(T('Not counted: refunded Saudi salary')) + '</td></tr>';
} else if (s) {
for (i = 1; i < S.length; i++) { if (+S[i - 1][2] > 0 && +S[i][2] > +S[i - 1][2] + 0.005) { if (S[i][0] === LOADED) { unk = i; } else { up.push(i); } } }
for (i = 0; i < up.length; i++) { RZ.push({ d: S[up[i]][0], b: +S[up[i] - 1][2], a: +S[up[i]][2] }); }
for (i = 0; i < M.length; i++) { RZ.push({ d: M[i][1], b: +M[i][2], a: +M[i][3] }); }
if (!M.length && unk >= 0) { RZ.push({ d: '', b: +S[unk - 1][2], a: +S[unk][2] }); }
RZ.sort(function (p1, p2) { return p1.d < p2.d ? 1 : (p1.d > p2.d ? -1 : 0); });
for (i = 0; i < RZ.length && i < MAXR; i++) {
x = RZ[i];
rows += '<tr><td class="b' + (x.d ? '' : ' w') + '">' + (x.d ? A.dmy(x.d) : esc(T('Before 2023, not in the system'))) + '</td><td>' + fm(x.b) + '</td><td class="b"><span dir="ltr">+ ' + fm(x.a - x.b) + '</span></td><td>' + fm(x.a) + '</td></tr>';
}
}
main += sc('Raises', tab(['Date of the raise', 'Basic salary before', 'Raise amount', 'Basic salary after'], rows, 'No raise recorded in the system'));
for (i = 0; i < SL.length; i++) { x = SL[i][2] || SL[i][3]; if (x && x <= today) { stl = SL[i]; break; } }
main += sc('Last settlement', tab(['Settlement date', 'From', 'To'], stl ? '<tr><td class="b">' + A.dmy(stl[2] || stl[3]) + '</td><td>' + (A.dmy(stl[15]) || '&mdash;') + '</td><td>' + (A.dmy(stl[3]) || '&mdash;') + '</td></tr>' : '', 'No settlement in the system'));
fr = stl ? (stl[15] || e.start || '') : (e.start || ''); to = stl ? (stl[3] || today) : today;
rows = ''; n = 0;
for (i = 0; i < LV.length && n < MAXL; i++) {
o = LV[i]; k = o[2] || '';
if (!k || k < fr || k > to) { continue; }
n++;
rows += '<tr><td class="b">' + esc(T(+o[1] === 12 ? 'Annual leave' : (+o[1] === 2 ? 'Emergency leave' : 'Other leave'))) + '</td><td>' + A.dmy(o[2]) + '</td><td>' + A.dmy(o[3]) + '</td><td>' + (+o[4]) + '</td></tr>';
}
main += sc('Leaves in the period', row('Leave balance', B ? String.fromCharCode(8206) + (+B.l365).toFixed(1) + ' ' + T('days') : T(t.balx === 'S' ? 'Not counted: Saudization department' : 'Not counted: service ended'), !B)
+ '<div class="wt">' + tab(['Leave type', 'Leave start', 'Leave end', 'Days'], rows, 'No leaves in the period') + '</div>');
return '<div class="eps">' + head(e, A, T('Employee card'))
+ '<div class="bw">' + side + '<div class="bm">' + main + '</div></div>'
+ '<div class="foot"><span>' + esc(T('Human resources')) + '</span><span><bdi><span dir="ltr">' + esc(e.no) + '</span> ' + D + ' ' + esc(A.nm(e.ne, e.na)) + '</bdi></span><span></span></div></div>';
}
function head(e, A, title) {
var t = A.today();
return '<div id="jmPrintHead"><div class="co">' + A.esc(A.T(e.comp === 'ITS' ? 'Sister Co.' : 'Co. Dashboard')) + '</div><h1>' + A.esc(title) + '</h1><div class="dt">' + A.esc(A.T('Printed on')) + ' '
+ t.substring(8, 10) + '/' + t.substring(5, 7) + '/' + t.substring(0, 4) + '</div></div>';
}
function tabSheet(e, A, body, title) {
var c = body.cloneNode(true), src = body.querySelectorAll('select,input,textarea'), dst = c.querySelectorAll('select,input,textarea'), w, i, x, o;
for (i = 0; i < dst.length; i++) {
o = src[i]; x = document.createElement('span'); x.className = 'etv';
x.textContent = o.tagName === 'SELECT' ? (o.selectedIndex >= 0 ? o.options[o.selectedIndex].text : '') : (o.type === 'hidden' || o.type === 'file' ? '' : o.value);
dst[i].parentNode.replaceChild(x, dst[i]);
}
x = c.querySelectorAll('[id]');
for (i = 0; i < x.length; i++) { x[i].removeAttribute('id'); }
c.removeAttribute('id'); c.className = 'etb'; c.style.width = PW + 'px';
w = document.createElement('div'); w.className = 'eps tp';
w.innerHTML = head(e, A, title) + '<div class="who"><bdi><span dir="ltr">' + A.esc(e.no) + '</span> ' + A.DOT + ' ' + A.esc(A.nm(e.ne, e.na)) + (A.nm(e.jobe, e.job) ? ' ' + A.DOT + ' ' + A.esc(A.nm(e.jobe, e.job)) : '') + '</bdi></div>';
w.appendChild(c);
return w;
}
function fit(host) {
var c = host.querySelector('.etb'), sw, ls = false;
if (!c) { return false; }
host.style.cssText = 'display:block;position:absolute;left:-10000px;top:0;visibility:hidden';
sw = c.scrollWidth;
if (sw > PW + 1) { ls = true; c.parentNode.className += ' ls'; c.style.width = LW + 'px'; sw = c.scrollWidth; if (sw > LW + 1) { c.style.zoom = (LW / sw).toFixed(3); } }
host.style.cssText = '';
return ls;
}
function go(html, margin) {
var host = document.getElementById('ecPrint'), pg = document.createElement('style'), ls = false, done;
if (!host) { host = document.createElement('div'); host.id = 'ecPrint'; document.body.appendChild(host); }
if (typeof html === 'string') { host.innerHTML = html; } else { host.innerHTML = ''; host.appendChild(html); ls = fit(host); }
pg.textContent = '@page{size:A4 ' + (ls ? 'landscape' : 'portrait') + ';margin:' + (margin || '0') + '}';
document.body.appendChild(pg);
document.body.classList.add('ec-prn');
done = function () { window.removeEventListener('afterprint', done); document.body.classList.remove('ec-prn'); if (pg.parentNode) { pg.parentNode.removeChild(pg); } };
window.addEventListener('afterprint', done, false);
setTimeout(function () { window.print(); setTimeout(done, 1000); }, 50);
}
window.ecPrint = {
button: function (A) { style(); return '<button type="button" class="ec-open ec-prn" id="ecPrn">' + A.esc(A.T('Employee card')) + '</button><button type="button" class="ec-open ec-prn" id="ecPrnT">' + A.esc(A.T('Print tab')) + '</button>'; },
tab: function (e, A, body, title) { if (!e || !body) { return; } style(); go(tabSheet(e, A, body, title), '10mm'); },
run: function (e, A, btn) {
var P = null, Q = null, err = null, left = 2;
function end() {
left--;
if (left) { return; }
busy = false;
if (btn) { btn.disabled = false; btn.textContent = A.T('Employee card'); }
if (err) { window.alert(A.T(err)); return; }
go(sheet(e, A, P, Q));
}
if (busy || !e) { return; }
busy = true; style();
if (btn) { btn.disabled = true; btn.textContent = A.T('Loading...'); }
A.ajax('EMPCARD_PAY_AJAX', { x01: 'pay', x02: e.code }, function (d) { P = d; end(); }, function (m) { err = m; end(); });
A.ajax('EMPCARD_TIME_AJAX', { x01: 'time', x02: e.code }, function (d) { Q = d; end(); }, function (m) { err = m; end(); });
}
};
}());

});
