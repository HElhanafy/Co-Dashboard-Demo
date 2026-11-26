window.addEventListener("DOMContentLoaded",function(){
(function () {
var CACHE = {}, STYLE = false,
CSS = '.ecc-g{display:flex;flex-direction:column;gap:16px;margin-bottom:16px}'
+ '.ecc-plate{display:inline-grid;grid-template-columns:auto auto 26px;direction:ltr;border:3px solid var(--text);border-radius:10px;background:var(--panel);color:var(--text);overflow:hidden;vertical-align:middle}'
+ '.ecc-plate .p-cell{display:grid;grid-template-rows:1fr 1fr;min-width:128px;border-right:3px solid var(--text)}'
+ '.ecc-plate .p-cell b{display:flex;align-items:center;justify-content:center;padding:3px 18px;font:700 var(--fs-title) var(--font-head);letter-spacing:.16em;line-height:1.4;white-space:nowrap;font-variant-numeric:tabular-nums}'
+ '.ecc-plate .p-cell b+b{border-top:2px solid var(--text)}'
+ '.ecc-plate .p-ksa{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:var(--good)}'
+ '.ecc-plate .p-ksa i{font:700 var(--fs-hint) var(--font-head);font-style:normal;color:var(--panel);line-height:1}'
+ '.ecc-top{display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid var(--border)}'
+ '.ecc-top .hd{display:flex;gap:28px;flex-wrap:wrap}'
+ '.ecc-def{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 16px}'
+ '.ecc-f{border-inline-start:3px solid var(--box-line);padding-inline-start:10px;min-width:0}.ecc-f span{display:block;font-size:var(--fs-hint);color:var(--muted)}'
+ '.ecc-f b{display:block;font-size:var(--fs-body);color:var(--navy);font-weight:600;unicode-bidi:plaintext;overflow:hidden;text-overflow:ellipsis}'
+ '@media (max-width:900px){.ecc-def{grid-template-columns:repeat(2,minmax(0,1fr))}}'
+ '.ecc-t{width:100%;border-collapse:collapse}.ecc-t th,.ecc-t td{padding:8px;border:1px solid var(--cell-line);text-align:start;white-space:nowrap}'
+ '.ecc-t th{font-size:var(--fs-label);font-weight:600;color:var(--navy);background:var(--box-bg);position:static;text-transform:none;letter-spacing:0;cursor:default}'
+ '.ecc-t td{font-size:var(--fs-num);color:var(--text);font-variant-numeric:tabular-nums}.ecc-t .num{text-align:end}.ecc-t td.b{font-weight:600;color:var(--navy);unicode-bidi:plaintext}'
+ 'html[dir=rtl] .ecc-t th{font-size:var(--ar-fs-label)}'
+ '#eccMw{position:fixed;inset:0;background:var(--navy-a25);display:none;align-items:flex-start;justify-content:center;z-index:890;padding:24px 16px;overflow:auto}'
+ '#eccMw .ec-sc{width:100%;max-width:1400px}#eccOdo{margin-bottom:12px}';
window.ecTabs = window.ecTabs || {};
var MAPL = { 1571: 'A', 1575: 'A', 1576: 'B', 1581: 'J', 1583: 'D', 1585: 'R', 1587: 'S', 1589: 'X', 1591: 'T', 1593: 'E', 1602: 'G', 1603: 'K', 1604: 'L', 1605: 'Z', 1606: 'N',
1607: 'H', 1608: 'U', 1609: 'V', 1610: 'V' };
function plate(p, esc) {
var s = String(p || '').replace(/^\s+|\s+$/g, ''), num = (s.match(/[0-9]+/) || [''])[0], lts = s.replace(/[0-9]+/g, '').replace(/ /g, ''), arn = '', arl = [], lat = [], i, ch;
if (!s) { return ''; }
for (i = 0; i < num.length; i++) { arn += String.fromCharCode(1632 + parseInt(num.charAt(i), 10)); }
for (i = 0; i < lts.length; i++) { arl.push(lts.charAt(i)); ch = MAPL[lts.charCodeAt(i)]; if (ch) { lat.unshift(ch); } }
return '<span class="ecc-plate"><span class="p-cell"><b>' + arn + '</b><b>' + esc(num) + '</b></span><span class="p-cell"><b dir="rtl">' + esc(arl.join(' ')) + '</b><b>' + lat.join(' ')
+ '</b></span><span class="p-ksa"><i>K</i><i>S</i><i>A</i></span></span>';
}
function fmk(v) { var s = String(Math.round(+v || 0)), o = ''; while (s.length > 3) { o = ',' + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); } return s + o; }
function maint(A, c, name) {
var T = A.T, esc = A.esc, o = document.getElementById('eccMw'), shut = function () { o.style.display = 'none'; o.innerHTML = ''; };
if (!o) {
o = document.createElement('div'); o.id = 'eccMw'; document.body.appendChild(o);
o.addEventListener('mousedown', function (ev) { if (ev.target === o || ev.target.closest('[data-mx]')) { shut(); } }, false);
}
o.innerHTML = '<div class="ec-sc"><div class="ec-sc-h"><h3 dir="auto">' + esc(name) + '</h3><button type="button" class="btn-back" data-mx="1">&#10005; ' + esc(T('Close')) + '</button></div>'
+ '<div id="eccOdo"></div><div id="eccBody"></div></div>';
o.style.display = 'flex';
window.jmCarMaint.open({ car: c[0], plate: (String(c[1] || '').match(/[0-9]+/) || [''])[0], odo: document.getElementById('eccOdo'), body: document.getElementById('eccBody') });
}
function paint(host, e, A, d) {
var T = A.T, esc = A.esc, today = A.today(), C = d.cars || [], H = d.hist || [], h = '', i, c, st, nm = function (a, b) { return A.nm(a, b); },
f = function (k, v) { return '<div class="ecc-f"><span>' + esc(T(k)) + '</span><b>' + (v === '' || v == null ? '&mdash;' : esc(v)) + '</b></div>'; };
if (!STYLE) { st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); STYLE = true; }
for (i = 0; i < C.length; i++) {
c = C[i];
h += '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Vehicle in custody')) + '</h3>' + (window.jmCarMaint ? '<button type="button" class="ec-open" data-cm="' + i + '">' + esc(T('Vehicle maintenance')) + '</button>' : '') + '</div>'
+ '<div class="ecc-top">' + plate(c[1], esc) + '<div class="hd">' + f('Handed over on', c[10] ? A.dmy(c[10]) : T('No handover date'))
+ (c[10] && c[10] <= today ? f('In his custody for', A.span(c[10], today)) : '') + f('Odometer at the handover', c[11] ? fmk(c[11]) : '') + '</div></div>'
+ '<div class="ecc-def">' + f('Plate number', c[1]) + f('Registration type', nm(c[4], c[5])) + f('Body type', nm(c[6], c[7]))
+ f('Make', nm(c[14], c[15])) + f('Model', nm(c[16], c[17])) + f('Model year', c[18])
+ f('Colour', nm(c[8], c[9])) + f('Serial number (registration)', c[19]) + f('Chassis number', c[20]) + (c[21] ? f('Previous plate', c[21]) : '') + '</div></div>';
}
h = C.length ? '<div class="ecc-g">' + h + '</div>' : '<div class="ec-sc" style="margin-bottom:16px"><div class="ec-sc-h"><h3>' + esc(T('Vehicle in custody')) + '</h3></div>' + A.row('Vehicle in custody', T('No vehicle tied to this employee'), false) + '</div>';
if (H.length) {
h += '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Custody record')) + '</h3></div><div class="table-scroll"><table class="ecc-t"><thead><tr><th>' + esc(T('Vehicle')) + '</th><th>' + esc(T('From')) + '</th><th>' + esc(T('To')) + '</th>'
+ '<th class="num">' + esc(T('Odometer')) + '</th><th>' + esc(T('Status')) + '</th><th>' + esc(T('Note')) + '</th></tr></thead><tbody>';
for (i = 0; i < H.length; i++) {
c = H[i];
h += '<tr><td class="b">' + esc(nm(c[2], c[3]) || c[0]) + '</td><td>' + A.dmy(c[4]) + '</td><td>' + (c[5] ? A.dmy(c[5]) : '<span class="pill ok">' + esc(T('With him now')) + '</span>') + '</td>'
+ '<td class="num">' + (c[6] ? fmk(c[6]) : '&mdash;') + '</td><td><span class="pill ' + (c[7] === 'A' ? 'ok' : 'open') + '">' + esc(T(c[7] === 'A' ? 'Approved' : 'Pending approval')) + '</span></td>'
+ '<td dir="auto">' + (c[8] ? esc(c[8]) : '&mdash;') + '</td></tr>';
}
h += '</tbody></table></div></div>';
}
host.innerHTML = h;
host.onclick = function (ev) {
var b = ev.target.closest('[data-cm]');
if (b && window.jmCarMaint) { c = C[+b.getAttribute('data-cm')]; maint(A, c, (c[1] ? c[1] + ' ' + A.DOT + ' ' : '') + (nm(c[2], c[3]) || c[0])); }
};
}
window.ecTabs.cust = { draw: function (host, e, A) {
if (CACHE[e.code]) { paint(host, e, A, CACHE[e.code]); return; }
host.innerHTML = '<div class="ec-soon">' + A.esc(A.T('Loading...')) + '</div>';
A.ajax('EMPCARD_CUST_AJAX', { x01: 'cust', x02: e.code }, function (d) { CACHE[e.code] = d; if (document.body.contains(host)) { paint(host, e, A, d); } },
function (m) { if (document.body.contains(host)) { host.innerHTML = '<div class="ec-soon"><b>' + A.esc(A.T(m)) + '</b></div>'; } });
} };
}());

});
