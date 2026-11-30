(function () {
var S = null, DIMS = null, DQ = null, N1 = {}, N2 = {}, styled = false, PAGE = 500,
CSS = '.gls{--gls-cr:#1d5bd8;--gls-op:#9aa1c9}'
+ '.gls-per{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:10px 16px;margin-bottom:12px}'
+ '.gls-per .p-ico{width:28px;height:28px;border-radius:8px;background:var(--box-bg);border:1px solid var(--box-line);display:inline-flex;align-items:center;justify-content:center;color:var(--navy);flex:none}.gls-per .p-ico svg{width:15px;height:15px}'
+ '.gls-per .p-t{font-size:var(--fs-label);font-weight:700;color:var(--navy);white-space:nowrap}.gls-per .p-a{color:var(--muted);font-size:var(--fs-panel)}html[dir=rtl] .gls-per .p-a{transform:scaleX(-1)}'
+ '.gls-dt{height:36px;width:150px;padding:0 10px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--text);font:500 var(--fs-chip) var(--font-body);font-variant-numeric:tabular-nums;outline:none}'
+ '.gls-dt:hover,.gls-dt:focus{border-color:var(--navy)}.gls-dt:focus{background:var(--panel)}'
+ '.gls-q{display:inline-flex;gap:2px;background:var(--panel2);padding:3px;border-radius:9px;margin-inline-start:auto}'
+ '.gls-q button{border:none;background:transparent;padding:4px 10px;border-radius:7px;font:600 var(--fs-hint) var(--font-body);color:var(--muted);cursor:pointer}.gls-q button:hover{color:var(--navy)}.gls-q button.on{background:var(--pink);color:var(--panel)}'
+ 'html[dir=rtl] .gls-per .p-t{font-size:var(--ar-fs-chip)}html[dir=rtl] .gls-q button{font-size:var(--ar-fs-hint)}html[dir=rtl] .gls-dt{font-size:var(--ar-fs-field)}'
+ '.gls-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:12px}.gls-kpis.k3{grid-template-columns:repeat(3,minmax(0,1fr))}'
+ '.gls-kpi{--k:var(--navy);background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:10px 16px;padding-inline-start:20px;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:6px}'
+ '.gls-kpi::before{content:"";position:absolute;inset-inline-start:0;top:10px;bottom:10px;width:4px;border-start-end-radius:4px;border-end-end-radius:4px;background:var(--k)}'
+ '.gls-kpi .k-top{display:flex;align-items:center;gap:8px}'
+ '.gls-kpi .k-ico{width:26px;height:26px;border-radius:8px;background:var(--box-bg);border:1px solid var(--box-line);color:var(--k);display:inline-flex;align-items:center;justify-content:center;flex:none}'
+ '.gls-kpi .k-ico svg{width:14px;height:14px}'
+ '.gls-kpi .k-lbl{font-size:var(--fs-th);color:var(--muted);text-transform:uppercase;letter-spacing:.09em;font-weight:700}'
+ '.gls-kpi .k-val{font:600 var(--fs-figure) var(--font-head);line-height:1.1;letter-spacing:-.01em;font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate;text-align:left;color:var(--text)}'
+ 'html[dir=rtl] .gls-kpi .k-val{text-align:right}'
+ '.gls-kpi.k-open{--k:var(--gls-op)}.gls-kpi.k-dr{--k:var(--bad)}.gls-kpi.k-cr{--k:var(--gls-cr)}'
+ '.gls-kpi.k-close{--k:var(--pink);background:linear-gradient(135deg,var(--box-bg),var(--panel));border-color:var(--box-line)}.gls-kpi.k-close .k-ico{background:var(--panel)}'
+ '.gls .neg{color:var(--bad) !important}.gls-sd{font:600 var(--fs-hint) var(--font-body);color:var(--muted);margin:0 5px;unicode-bidi:isolate}'
+ '.gls-panel{background:var(--panel);border:1px solid var(--border);border-radius:var(--r-card);padding:18px}'
+ '.gls-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px}'
+ '.gls-top h3{font:500 var(--fs-panel) var(--font-head);margin:0 0 4px;display:flex;align-items:center;gap:8px;color:var(--text)}.gls-top h3 i{width:8px;height:8px;border-radius:50%;background:var(--navy)}'
+ '.gls-sub{font-size:var(--fs-hint);color:var(--muted)}.gls-sub .a{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}.gls-sub b{color:var(--pink);font-weight:700}'
+ '.gls-tools{display:flex;align-items:center;gap:12px}'
+ '.gls-chip{display:none;align-items:center;gap:8px;height:34px;padding:0 12px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:600 var(--fs-label) var(--font-body);cursor:pointer}'
+ '.gls-chip.on{display:inline-flex}.gls-chip b{color:var(--pink);font-weight:600}.gls-chip:hover{border-color:var(--navy)}'
+ '.gls-note{display:none;margin-bottom:10px;padding:8px 12px;border-radius:var(--box-r);background:var(--box-bg);border:1px solid var(--box-line);color:var(--navy);font-size:var(--fs-label);font-weight:600}'
+ '.gls-scroll{overflow-x:auto}'
+ '.gls-t{width:100%;border-collapse:collapse;font-size:var(--fs-body);border:1px solid var(--cell-line)}'
+ '.gls-t thead th{position:static;text-align:start;color:var(--navy);font-weight:700;font-size:var(--fs-th);letter-spacing:.08em;text-transform:uppercase;padding:10px 12px;border:1px solid var(--cell-line);border-bottom:1px solid var(--navy-a25);background:var(--box-bg);white-space:nowrap;cursor:default}'
+ '.gls-t tbody td{padding:8px 12px;border:1px solid var(--cell-line);color:var(--text)}'
+ '.gls-t tbody tr:nth-child(even){background:var(--bg)}.gls-t tbody tr:hover{background:var(--navy-a06)}'
+ '.gls-t .num{font:500 var(--fs-num) var(--font-head);direction:ltr;white-space:nowrap;font-variant-numeric:tabular-nums}'
+ 'html[dir=rtl] .gls-t th.num,html[dir=rtl] .gls-t td.num{text-align:left}html[dir=ltr] .gls-t th.num,html[dir=ltr] .gls-t td.num,.gls-t .num{text-align:right}'
+ '.gls-t td.cd,.gls-t td.ce{white-space:nowrap;font-variant-numeric:tabular-nums;direction:ltr}html[dir=rtl] .gls-t td.cd,html[dir=rtl] .gls-t td.ce{text-align:right}'
+ '.gls-t tr.st td.cd,.gls-t tr.st td.ce{cursor:pointer;font-weight:500}.gls-t tr.st:hover td.cd,.gls-t tr.st:hover td.ce{color:var(--navy);text-decoration:underline}'
+ '.gls-t td.cs{min-width:260px;unicode-bidi:plaintext}.gls-t td.cc{white-space:nowrap}.gls-t td.cc span.c{display:inline-flex;gap:7px;align-items:baseline}'
+ '.gls-t td.cc i{font-style:normal;font-size:var(--fs-hint);color:var(--muted);font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate}'
+ '.gls-t td.dr{color:var(--bad)}.gls-t td.cr{color:var(--gls-cr)}.gls-t .z{color:var(--navy-dim)}.gls-t td.bl{font-weight:600}'
+ '.gls-t tr.op td{background:var(--navy-a06) !important;font-weight:600}.gls-t tbody tr.tot td{font-weight:700;background:var(--navy-a06) !important;border-top:2px solid var(--pink)}'
+ '.gls-t tr.fr th{padding:6px;background:var(--panel);border-bottom:1px solid var(--navy-a25)}'
+ '.gls-fc{position:relative;display:block}.gls-fc svg{position:absolute;inset-inline-start:9px;top:50%;transform:translateY(-50%);width:12px;height:12px;color:var(--muted);pointer-events:none}'
+ '.gls-fi{width:100%;min-width:70px;height:30px;padding:0;padding-inline:27px 24px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--text);font:500 var(--fs-num) var(--font-body);letter-spacing:0;text-transform:none;outline:none}'
+ '.gls-fi::placeholder{color:var(--muted);opacity:.75;font-weight:400}.gls-fi:hover,.gls-fi:focus{border-color:var(--navy)}.gls-fi:focus{background:var(--panel)}'
+ '.gls-fc.on .gls-fi{background:var(--panel);border-color:var(--navy);color:var(--navy);font-weight:600}.gls-fc.on svg{color:var(--navy)}'
+ '.gls-fx{position:absolute;inset-inline-end:3px;top:50%;transform:translateY(-50%);display:none;border:none;background:transparent;color:var(--muted);font-size:var(--fs-panel);line-height:1;padding:2px 5px;cursor:pointer;border-radius:5px}'
+ '.gls-fc.on .gls-fx{display:block}.gls-fx:hover{color:var(--bad)}.gls-t th.num .gls-fi{direction:ltr;font-variant-numeric:tabular-nums}'
+ '.gls-msg{padding:44px 20px;text-align:center;color:var(--muted);font-size:var(--fs-chip)}.gls-msg.err{color:var(--bad)}'
+ '.gls-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:10px;font-size:var(--fs-label);color:var(--muted)}.gls-foot span.b{display:inline-flex;gap:8px}'
+ '.gls-more{border:1px solid var(--border);background:transparent;color:var(--navy);padding:6px 14px;border-radius:8px;font:600 var(--fs-label) var(--font-body);cursor:pointer}.gls-more:hover{border-color:var(--navy)}'
+ 'html[dir=rtl] .gls-t thead th,html[dir=rtl] .gls-kpi .k-lbl{font-size:var(--ar-fs-label);font-weight:600;letter-spacing:0;text-transform:none}'
+ 'html[dir=rtl] .gls-top h3{font-size:var(--ar-fs-title);font-weight:600}html[dir=rtl] .gls-sub{font-size:var(--ar-fs-hint)}'
+ '@media (max-width:980px){.gls-kpis,.gls-kpis.k3{grid-template-columns:repeat(2,1fr)}}@media (max-width:600px){.gls-kpis,.gls-kpis.k3{grid-template-columns:1fr}}'
+ '#glsPrint{display:none}',
PCSS = 'body.gls-print>*:not(#glsPrint){display:none !important}html{background:#fff !important}body.gls-print{background:#fff !important;padding:0 !important;margin:0 !important;min-height:0 !important}'
+ 'body.gls-print #glsPrint{display:block !important;color:#000;font-family:var(--font-body);-webkit-print-color-adjust:exact;print-color-adjust:exact}'
+ '#glsPrint .gp-head{border-bottom:1.5px solid var(--navy);padding:0 0 5px;margin:0 0 8px}#glsPrint .gp-top{display:flex;justify-content:space-between;align-items:baseline;font-size:9px;color:#555}'
+ '#glsPrint .gp-co{font-size:10px;font-weight:700;color:var(--navy)}#glsPrint .gp-title{font-size:15px;font-weight:700;margin:3px 0 2px}#glsPrint .gp-meta{font-size:9.5px;color:#333}'
+ '#glsPrint .gp-meta b{color:#000}#glsPrint .gp-meta i{font-style:normal;color:#bbb;margin:0 6px}#glsPrint .gp-meta .l{direction:ltr;unicode-bidi:isolate}'
+ '#glsPrint .gp-sum{display:flex;gap:6px;margin:0 0 6px}#glsPrint .gp-sum div{flex:1 1 0;position:relative;border:1px solid #ccd;border-radius:8px;padding:5px 10px;padding-inline-start:16px;background:#fff;break-inside:avoid}'
+ '#glsPrint .gp-sum div::before{content:"";position:absolute;inset-inline-start:0;top:7px;bottom:7px;width:4px;border-radius:2px;background:var(--k);-webkit-print-color-adjust:exact;print-color-adjust:exact}'
+ '#glsPrint .k-open{--k:var(--gls-op)}#glsPrint .k-dr{--k:var(--bad)}#glsPrint .k-cr{--k:var(--gls-cr)}#glsPrint .k-close{--k:var(--pink)}'
+ '#glsPrint .gp-sum div>span{display:block;font-size:8.5px;color:#555;margin-bottom:2px}#glsPrint .gp-sum b{display:block;font-size:13px;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}html[dir=rtl] #glsPrint .gp-sum b{text-align:right}'
+ '#glsPrint .gls-t{table-layout:fixed;width:100%;font-size:8.5px;border:1px solid #999}#glsPrint .gls-t thead{display:table-header-group}'
+ '#glsPrint .gls-t thead th{font-size:8.5px;padding:1.5px 4px;line-height:1.15;white-space:normal;letter-spacing:0;text-transform:none;background:var(--box-bg);color:var(--navy);border:1px solid #c6c9d0}'
+ '#glsPrint .gls-t tbody tr{background:none;page-break-inside:avoid;break-inside:avoid}'
+ '#glsPrint .gls-t tbody td{padding:1.5px 4px;line-height:1.15;overflow-wrap:anywhere;color:#000;border:1px solid #c9cdde;background:#fff}#glsPrint .gls-t tbody tr:nth-child(even) td{background:#f7f8fc}'
+ '#glsPrint .gls-t .num{font-size:8.5px;white-space:nowrap}#glsPrint .gls-t td.cs{min-width:0}#glsPrint .gls-t td.cc{white-space:normal}'
+ '#glsPrint .gls-t td.cc span.c{display:inline}#glsPrint .gls-t td.cc i{font-size:7.5px;margin:0 3px}#glsPrint .gls-t tr.st td.cd,#glsPrint .gls-t tr.st td.ce{font-weight:400}'
+ '#glsPrint .gls-t tbody tr.op td{background:var(--box-bg) !important;font-weight:700}#glsPrint .gls-t tbody tr.tot td{font-weight:700;background:var(--box-bg) !important;border-top:2px solid var(--pink)}'
+ '#glsPrint .gls-t tbody tr.tot{break-before:avoid-page;page-break-before:avoid}',
PW = [7, 7, 0, 14, 14, 9, 9, 10],
SV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
ICO = { open: SV + '<circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>',
dr: SV + '<line x1="17" y1="7" x2="7" y2="17"></line><polyline points="17 17 7 17 7 7"></polyline></svg>',
cr: SV + '<line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>',
close: SV + '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
per: SV + '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
flt: SV + '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>' },
COLS = [['Date', '', 'dt'], ['Entry', '', 'no'], ['Description', '', 'ds'], ['Cost 1', '', 'c1'], ['Cost 2', '', 'c2'], ['Debit', 'num', 'dr'], ['Credit', 'num', 'cr'], ['Balance', 'num', '']];
function T(s) { return window.jmT ? window.jmT(s) : s; }
function AR() { return window.JM_LANG === 'AR'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fm(v) {
var s = Math.abs(+v || 0).toFixed(2), i = s.length - 3, f = s.substr(i), o = '';
s = s.substr(0, i);
while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }
return s + o + f;
}
function dmy(s) { return s ? s.substring(8, 10) + '/' + s.substring(5, 7) + '/' + s.substring(0, 4) : ''; }
function pad9(p) { var s = String(p); while (s.length < 9) { s += '0'; } return s; }
function nm(a) { return a ? ((AR() ? a[1] : a[2]) || a[1] || a[2] || '') : ''; }
function q(sel) { return S && S.host ? S.host.querySelector(sel) : null; }
function style() {
var st;
if (styled) { return; }
st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); styled = true;
}
function dims(cb) {
if (DIMS) { if (cb) { cb(DIMS); } return; }
if (DQ) { if (cb) { DQ.push(cb); } return; }
DQ = cb ? [cb] : [];
apex.server.process('GL_STMT_AJAX', { x01: 'dims' }, {
dataType: 'json',
success: function (d) {
var i, l = DQ; DQ = null;
if (!d || !d.ok) { d = { acc: [], c1: [], c2: [], error: (d && d.error) || 'no answer' }; } else { DIMS = d; }
for (i = 0; i < d.c1.length; i++) { N1[pad9(d.c1[i][0])] = d.c1[i]; }
for (i = 0; i < d.c2.length; i++) { N2[pad9(d.c2[i][0])] = d.c2[i]; }
for (i = 0; i < l.length; i++) { l[i](d); }
},
error: function () { var i, l = DQ; DQ = null; for (i = 0; i < l.length; i++) { l[i]({ acc: [], c1: [], c2: [], error: 'The server did not answer. Please try again.' }); } }
});
}
function accName(c) {
var i, a = DIMS ? DIMS.acc : [];
for (i = 0; i < a.length; i++) { if (a[i][0] === c) { return nm(a[i]); } }
return '';
}
function bal(v) { var n = v < -0.004; return '<span class="' + (n ? 'neg' : '') + '">' + (n ? '-' : '') + fm(v) + '</span>'; }
function side(v) {
var n = v < -0.004, t = Math.abs(v) > 0.004 ? '<span class="gls-sd">' + esc(T(n ? 'Credit' : 'Debit')) + '</span>' : '', a = '<span class="' + (n ? 'neg' : '') + '">' + fm(v) + '</span>';
return AR() ? t + a : a + t;
}
function money(v) { return v ? fm(v) : '<span class="z">-</span>'; }
function cc(map, c) { return c === '0' ? '<span class="z">-</span>' : '<span class="c"><i>' + esc(c) + '</i><span>' + esc(nm(map[c])) + '</span></span>'; }
function card(cls, ico, lbl, val, signed) {
return '<div class="gls-kpi ' + cls + '"><div class="k-top"><span class="k-ico">' + ICO[ico] + '</span><span class="k-lbl">' + esc(T(lbl)) + '</span></div><div class="k-val">' + (signed === 2 ? side(val) : signed ? bal(val) : fm(val))
+ '</div></div>';
}
function shell(body) {
var o = S.o, n = o.name || accName(o.acc);
return '<div class="gls-kpis' + (o.opening === 0 ? ' k3' : '') + '"></div><div class="gls-panel"><div class="gls-top"><div><h3><i></i> ' + esc(T('Statement')) + '</h3><div class="gls-sub"><span class="a">' + esc(o.acc)
+ '</span> <b>' + esc(n) + '</b> &mdash; ' + esc(T('click the date or the entry number to open the entry')) + '</div></div><div class="gls-tools"><button type="button" class="gls-chip"></button><span class="gls-exp"></span></div></div>'
+ '<div class="gls-note">' + esc(T('Opening balance, totals and running balance are for the selected cost center only')) + '</div>'
+ '<div class="gls-scroll"><table class="gls-t"><thead></thead><tbody>' + body + '</tbody></table></div><div class="gls-foot"></div></div>';
}
function frame(o) {
return '<div class="gls">' + (o.period === false ? '' : '<div class="gls-per"><span class="p-ico">' + ICO.per + '</span><span class="p-t">' + esc(T('Period')) + '</span><input type="date" class="gls-dt" data-gd="from" min="2023-01-01" value="'
+ esc(o.from) + '"><span class="p-a">&#8594;</span><input type="date" class="gls-dt" data-gd="to" min="2023-01-01" value="' + esc(o.to) + '"><span class="gls-q"><button type="button" data-gq="M">' + esc(T('This month'))
+ '</button><button type="button" data-gq="P">' + esc(T('Last month')) + '</button><button type="button" data-gq="Y">' + esc(T('Year to date')) + '</button></span></div>') + '<div class="gls-main"></div></div>';
}
function main() { return q('.gls-main'); }
function iso(d) { var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function quickOn(k) { var b = S.host.querySelectorAll('[data-gq]'), i; for (i = 0; i < b.length; i++) { b[i].className = b[i].getAttribute('data-gq') === k ? 'on' : ''; } }
function period(a, b, k) {
var x, o = S.o, host = S.host;
if (!/^\d{4}-\d\d-\d\d$/.test(a) || !/^\d{4}-\d\d-\d\d$/.test(b) || a < '2023-01-01' || b < '2023-01-01' || a > '2100' || b > '2100') { return; }
if (a > b) { x = a; a = b; b = x; }
quickOn(k || '');
if (a === o.from && b === o.to) { return; }
o.from = a; o.to = b;
q('[data-gd="from"]').value = a; q('[data-gd="to"]').value = b;
load(host, o);
if (typeof o.onPeriod === 'function') { o.onPeriod(a, b); }
}
function msg(t, err) { return '<tr><td colspan="8" class="gls-msg' + (err ? ' err' : '') + '">' + esc(T(t)) + '</td></tr>'; }
function kpis() {
var d = S.d, net = d.dr - d.cr, h = '';
if (S.o.opening !== 0) { h += card('k-open', 'open', 'Opening balance', d.open, 2); }
h += card('k-dr', 'dr', 'Total debit', d.dr, 0) + card('k-cr', 'cr', 'Total credit', d.cr, 0);
h += S.o.opening !== 0 ? card('k-close', 'close', 'Closing balance', d.open + net, 2) : card('k-close', 'close', 'Net movement', net, 2);
q('.gls-kpis').innerHTML = h;
}
function head() {
var h = '<tr>', g = '<tr class="fr">', i, f;
for (i = 0; i < COLS.length; i++) {
f = COLS[i][2];
h += '<th class="' + COLS[i][1] + '">' + esc(T(COLS[i][0])) + '</th>';
g += '<th class="' + COLS[i][1] + '">' + (f ? '<span class="gls-fc' + (S.flt[f] ? ' on' : '') + '">' + ICO.flt + '<input class="gls-fi" data-f="' + f + '" value="' + esc(S.flt[f] || '') + '" placeholder="'
+ esc(T(COLS[i][1] ? 'Amount' : 'Filter')) + '"><button type="button" class="gls-fx" data-x="' + f + '">&times;</button></span>' : '') + '</th>';
}
q('thead').innerHTML = h + '</tr>' + g + '</tr>';
}
function nflt() { var k, n = 0; for (k in S.flt) { if (S.flt[k]) { n++; } } return n; }
function has(s, f) { return String(s).toLowerCase().indexOf(f.toLowerCase()) >= 0; }
function shown() {
var F = S.flt, out = [], i, x, a;
if (!nflt()) { return S.rows; }
for (i = 0; i < S.rows.length; i++) {
x = S.rows[i]; a = Math.abs(x[7]).toFixed(2);
if ((F.dt && !has(dmy(x[0]), F.dt)) || (F.no && !has(x[2] + '/' + x[3], F.no)) || (F.ds && !has(x[4] || '', F.ds)) || (F.c1 && !has(x[5] + ' ' + nm(N1[x[5]]), F.c1)) || (F.c2 && !has(x[6] + ' ' + nm(N2[x[6]]), F.c2))
|| (F.dr && (x[7] <= 0 || a.indexOf(F.dr.replace(/,/g, '')) < 0)) || (F.cr && (x[7] >= 0 || a.indexOf(F.cr.replace(/,/g, '')) < 0))) { continue; }
out.push(x);
}
return out;
}
function body() {
var d = S.d, nf = nflt(), on = nf > 0, op = S.o.opening !== 0 ? d.open : 0, b = on ? 0 : op, dr = 0, cr = 0, h = '', list = shown(), i, x, chip = q('.gls-chip');
if (!on && S.o.opening !== 0) {
h += '<tr class="op"><td class="cd">' + dmy(d.from) + '</td><td></td><td>' + esc(T('Opening balance')) + '</td><td></td><td></td><td class="num dr">' + (op > 0 ? fm(op) : '') + '</td><td class="num cr">'
+ (op < 0 ? fm(op) : '') + '</td><td class="num bl">' + side(op) + '</td></tr>';
}
for (i = 0; i < list.length; i++) {
x = list[i];
b = Math.round((b + x[7]) * 100) / 100;
if (x[7] > 0) { dr += x[7]; } else { cr -= x[7]; }
h += '<tr class="st" data-e="' + x[1] + '/' + x[2] + '/' + x[3] + '"><td class="cd">' + dmy(x[0]) + '</td><td class="ce">' + x[2] + '/' + x[3] + '</td><td class="cs">' + esc(x[4] || '') + '</td><td class="cc">' + cc(N1, x[5])
+ '</td><td class="cc">' + cc(N2, x[6]) + '</td><td class="num dr">' + money(x[7] > 0 ? x[7] : 0) + '</td><td class="num cr">' + money(x[7] < 0 ? -x[7] : 0) + '</td><td class="num bl">' + bal(b) + '</td></tr>';
}
if (!list.length) { h += msg(S.busy ? 'Loading...' : 'No lines in this period', false); }
if (!on) { dr = d.dr; cr = d.cr; b = op + d.dr - d.cr; }
h += '<tr class="tot"><td colspan="5">' + esc(T(on ? 'Filtered total' : 'Total')) + '</td><td class="num dr">' + fm(dr) + '</td><td class="num cr">' + fm(cr) + '</td><td class="num bl">' + (on ? bal(b) : side(b)) + '</td></tr>';
q('tbody').innerHTML = h;
chip.className = 'gls-chip' + (on ? ' on' : '');
chip.innerHTML = '<span>' + esc(T('Column filters')) + ': ' + nf + '</span><b>&times; ' + esc(T('Clear')) + '</b>';
q('.gls-foot').innerHTML = '<span>' + esc(T('Rows')) + ' <span dir="ltr">' + list.length + '</span> ' + esc(T('of')) + ' <span dir="ltr">' + d.n + '</span>' + (S.busy ? ' &middot; ' + esc(T('Loading...')) : '') + '</span>'
+ (S.more && !S.busy ? '<span class="b"><button type="button" class="gls-more" data-m="1">' + esc(T('Show 500 more')) + '</button><button type="button" class="gls-more" data-m="all">' + esc(T('Show all')) + '</button></span>' : '');
}
function call(off, lim, cb) {
var me = S, o = S.o;
apex.server.process('GL_STMT_AJAX', { x01: 'stmt', x02: o.acc, x03: o.from, x04: o.to, x05: o.c1 || '', x06: o.c2 || '', x07: String(off), x08: String(lim),
x09: o.closing === 0 ? '0' : '', x10: o.opening === 0 ? '0' : '', x11: o.line || '' }, {
dataType: 'json',
success: function (d) {
if (S !== me) { return; }
if (!d || !d.ok) { fail(d && d.error === 'not allowed' ? 'You do not have access to this statement.' : 'Could not load the statement.'); return; }
cb(d);
},
error: function () { if (S === me) { fail('The server did not answer. Please try again.'); } }
});
}
function fail(t) { S.busy = false; main().innerHTML = shell(msg(t, true)); }
function more(all, cb) {
if (S.busy || !S.more) { return; }
S.busy = true; body();
(function step() {
call(S.rows.length, all ? 5000 : PAGE, function (d) {
S.rows = S.rows.concat(d.rows); S.more = +d.more === 1;
if (all && S.more) { step(); return; }
S.busy = false; body();
if (typeof cb === 'function') { cb(); }
});
}());
}
function whole(cb) { if (!S || !S.d || S.busy) { return; } if (S.more) { more(true, cb); } else { cb(); } }
function ccText(map, c) {
var a = String(c).split(':'), i, out = [];
for (i = 0; i < a.length; i++) { out.push(a[i] === '0' ? T('No cost center') : a[i] + ' ' + nm(map[pad9(a[i])])); }
return out.join(', ');
}
function scope() {
var o = S.o, out = [[T('Account'), o.acc + ' ' + (o.name || accName(o.acc)), 0], [T('Period'), dmy(o.from) + ' - ' + dmy(o.to), 1]], n = nflt();
if (o.c1) { out.push([T('Cost 1'), ccText(N1, o.c1), 0]); }
if (o.c2) { out.push([T('Cost 2'), ccText(N2, o.c2), 0]); }
if (n) { out.push([T('Column filters'), String(n), 1]); }
return out;
}
function pdf() {
whole(function () {
var o = S.o, d = S.d, n = new Date(), el = document.getElementById('glsPrint'), st = document.createElement('style'), ti = document.title, net = d.dr - d.cr, sc = scope(), m = [], h, i;
function p(v) { return (v < 10 ? '0' : '') + v; }
function box(k, l, v, signed) { return '<div class="k-' + k + '"><span>' + esc(T(l)) + '</span><b>' + (signed === 2 ? side(v) : signed ? bal(v) : fm(v)) + '</b></div>'; }
function back() {
window.removeEventListener('afterprint', back, false);
document.body.className = document.body.className.replace(/(^|\s)gls-print(?=\s|$)/g, '');
document.title = ti;
if (st.parentNode) { st.parentNode.removeChild(st); }
if (el.parentNode) { el.parentNode.removeChild(el); }
}
if (el) { el.parentNode.removeChild(el); }
el = document.createElement('div'); el.id = 'glsPrint'; el.className = 'gls';
for (i = 0; i < sc.length; i++) { m.push(esc(sc[i][0]) + ' <b' + (sc[i][2] ? ' class="l"' : '') + '>' + esc(sc[i][1]) + '</b>'); }
h = '<div class="gp-head"><div class="gp-top"><b class="gp-co">' + esc(T('Co. Dashboard')) + '</b><span>' + esc(T('Printed')) + ' <span dir="ltr">' + p(n.getDate()) + '/' + p(n.getMonth() + 1) + '/' + n.getFullYear() + ' '
+ p(n.getHours()) + ':' + p(n.getMinutes()) + '</span></span></div><div class="gp-title">' + esc(T('Account Statement')) + '</div><div class="gp-meta">' + m.join('<i>|</i>') + '</div></div>';
if (!nflt()) {
h += '<div class="gp-sum">' + (o.opening !== 0 ? box('open', 'Opening balance', d.open, 2) : '') + box('dr', 'Total debit', d.dr, 0) + box('cr', 'Total credit', d.cr, 0)
+ (o.opening !== 0 ? box('close', 'Closing balance', d.open + net, 2) : box('close', 'Net movement', net, 2)) + '</div>';
}
h += '<table class="gls-t"><colgroup>';
for (i = 0; i < PW.length; i++) { h += '<col' + (PW[i] ? ' style="width:' + PW[i] + '%"' : '') + '>'; }
h += '</colgroup><thead><tr>';
for (i = 0; i < COLS.length; i++) { h += '<th class="' + COLS[i][1] + '">' + esc(T(COLS[i][0])) + '</th>'; }
el.innerHTML = h + '</tr></thead><tbody>' + q('tbody').innerHTML + '</tbody></table>';
st.textContent = '@page{size:A4 landscape;margin:10mm}@media print{' + PCSS + '}';
document.head.appendChild(st); document.body.appendChild(el);
document.body.className += ' gls-print';
document.title = T('Account Statement') + ' ' + o.acc + ' ' + o.from + ' ' + o.to;
window.addEventListener('afterprint', back, false);
window.print();
});
}
function xl() {
whole(function () {
var X = window.svXlsx, o = S.o, d = S.d, on = nflt() > 0, op = o.opening !== 0 ? d.open : 0, b = on ? 0 : op, dr = 0, cr = 0, list = shown(), L = [], W = [12, 12, 50, 28, 28, 16, 16, 16], w = '<cols>', hd = [], sc = scope(), info = [], i, x;
function mv(v) { return v > 0.004 ? [v, 5] : ['', 0]; }
function cn(map, c) { return c === '0' ? '' : c + ' ' + nm(map[c]); }
if (!X) { return; }
for (i = 0; i < COLS.length; i++) { hd.push(T(COLS[i][0])); w += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + W[i] + '" customWidth="1"/>'; }
for (i = 0; i < sc.length; i++) { info.push(sc[i][0] + ': ' + sc[i][1]); }
if (!on && o.opening !== 0) { L.push([[d.from, 0], ['', 3], [T('Opening balance'), 0], ['', 0], ['', 0], mv(op), mv(-op), [op, 5]]); }
for (i = 0; i < list.length; i++) {
x = list[i];
b = Math.round((b + x[7]) * 100) / 100;
if (x[7] > 0) { dr += x[7]; } else { cr -= x[7]; }
L.push([[x[0], 0], [x[2] + '/' + x[3], 3], [x[4] || '', 0], [cn(N1, x[5]), 0], [cn(N2, x[6]), 0], mv(x[7]), mv(-x[7]), [b, 5]]);
}
if (!on) { dr = d.dr; cr = d.cr; b = op + d.dr - d.cr; }
L.push([[T(on ? 'Filtered total' : 'Total'), 4], ['', 3], ['', 0], ['', 0], ['', 0], [dr, 5], [cr, 5], [b, 5]]);
X.save(T('Account Statement') + ' - ' + info.join(' - '), hd, L, w + '</cols>', 'Account_Statement_' + o.acc + '_' + o.from + '_' + o.to + '.xlsx', 'Statement');
});
}
function exp() { if (window.jmExport && q('.gls-exp')) { window.jmExport.attach(q('.gls-exp'), { pdf: pdf, excel: window.svXlsx ? xl : null }); } }
function setFlt(f, v, inp) {
var c = q('.gls-fi[data-f="' + f + '"]');
S.flt[f] = v;
if (inp) { inp.value = v; }
if (c) { c.parentNode.className = 'gls-fc' + (v ? ' on' : ''); }
if (v && S.more) { more(true); } else { body(); }
}
function wire(host) {
if (host.glsWired) { return; }
host.glsWired = true;
host.addEventListener('input', function (e) {
var f = e.target.getAttribute && e.target.getAttribute('data-f');
if (f && S && S.host === host) { setFlt(f, e.target.value.replace(/^\s+|\s+$/g, ''), null); }
}, false);
host.addEventListener('keydown', function (e) {
var f = e.target.getAttribute && e.target.getAttribute('data-f');
if (f && e.key === 'Escape' && S && S.host === host) { setFlt(f, '', e.target); }
}, false);
host.addEventListener('change', function (e) {
if (S && S.host === host && e.target.getAttribute && e.target.getAttribute('data-gd')) { period(q('[data-gd="from"]').value, q('[data-gd="to"]').value, ''); }
}, false);
host.addEventListener('click', function (e) {
var t = e.target, x, k, td, tr, p, d;
if (!S || S.host !== host || !t.closest) { return; }
x = t.closest('[data-gq]');
if (x) {
k = x.getAttribute('data-gq'); d = new Date();
if (k === 'M') { period(iso(new Date(d.getFullYear(), d.getMonth(), 1)), iso(d), k); }
else if (k === 'P') { period(iso(new Date(d.getFullYear(), d.getMonth() - 1, 1)), iso(new Date(d.getFullYear(), d.getMonth(), 0)), k); }
else { period(iso(new Date(d.getFullYear(), 0, 1)), iso(d), k); }
return;
}
x = t.closest('.gls-fx');
if (x) { k = x.getAttribute('data-x'); setFlt(k, '', q('.gls-fi[data-f="' + k + '"]')); q('.gls-fi[data-f="' + k + '"]').focus(); return; }
if (t.closest('.gls-chip')) { S.flt = {}; head(); body(); return; }
x = t.closest('.gls-more');
if (x) { more(x.getAttribute('data-m') === 'all'); return; }
td = t.closest('td'); tr = t.closest('tr.st');
if (tr && td && (td.className === 'cd' || td.className === 'ce') && window.jmEntry && window.jmEntry.open) { p = tr.getAttribute('data-e').split('/'); window.jmEntry.open(+p[0], +p[1], +p[2]); }
}, false);
}
function draw(host, o) {
if (!host || !o || !o.acc) { return; }
style(); wire(host);
S = { host: host, o: o };
host.innerHTML = frame(o);
load(host, o);
}
function load(host, o) {
var me;
S = me = { host: host, o: o, d: null, rows: [], more: false, busy: true, flt: {} };
main().innerHTML = shell(msg('Loading...', false));
dims(function () {
if (S !== me) { return; }
call(0, PAGE, function (d) {
S.d = d; S.rows = d.rows; S.more = +d.more === 1; S.busy = false;
main().innerHTML = shell('');
q('.gls-note').style.display = (o.c1 || o.c2) ? 'block' : 'none';
kpis(); head(); body(); exp();
if (typeof o.onDraw === 'function') { o.onDraw(state()); }
});
});
}
function clear(host, text) {
if (!host) { return; }
style();
if (S && S.host === host) { S = null; }
host.innerHTML = text ? '<div class="gls"><div class="gls-panel"><div class="gls-msg">' + esc(T(text)) + '</div></div></div>' : '';
}
function state() { return S && S.d ? { o: S.o, head: S.d, rows: S.rows, shown: shown(), more: S.more, exportHost: q('.gls-exp'), c1: N1, c2: N2 } : null; }
window.jmGlStmt = { draw: draw, clear: clear, dims: dims, state: state, more: more, print: pdf, excel: xl };
}());
