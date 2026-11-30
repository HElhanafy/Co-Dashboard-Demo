window.addEventListener("DOMContentLoaded",function(){
(function () {
var CACHE = {}, STYLE = false,
ST = { V: ['Valid', 'ok'], A: ['Attached', 'ok'], S: ['Expiring soon', 'open'], X: ['Expired', 'bad'], M: ['Missing', 'bad'], O: ['Not provided', 'wait'] },
CSS = '.ecd-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}.ecd-h h3{margin:0;flex:1;font-size:var(--fs-panel);color:var(--navy);font-weight:600}'
+ '.ecd-t{width:100%;border-collapse:collapse}.ecd-t th,.ecd-t td{padding:9px 8px;border-top:1px solid var(--border);text-align:start;white-space:nowrap}'
+ '.ecd-t th{border-top:0;font-size:var(--fs-label);font-weight:600;color:var(--muted);background:none;position:static;text-transform:none;letter-spacing:0;cursor:default}'
+ '.ecd-t td{font-size:var(--fs-body);color:var(--navy);font-variant-numeric:tabular-nums}.ecd-t td.n{font-weight:600}'
+ '.ecd-t td.n small{display:block;font-size:var(--fs-hint);color:var(--muted);font-weight:400}'
+ '.ecd-t .num{text-align:end}.ecd-t td.bad{color:var(--pink);font-weight:600}.ecd-t .mut{color:var(--muted)}.ecd-t td.act{text-align:end}'
+ 'html[dir=rtl] .ecd-t th{font-size:var(--ar-fs-label)}html[dir=rtl] .ecd-h h3{font-size:var(--ar-fs-title)}'
+ '.ecd-id{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 12px;padding:8px 12px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r)}'
+ '.ecd-id span{color:var(--muted);font-size:var(--fs-label);font-weight:600}.ecd-id b{color:var(--navy);font-variant-numeric:tabular-nums}.ecd-id b.bad{color:var(--pink)}'
+ '.ecd-id input{height:32px;width:170px;padding:0 10px;background:var(--panel);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--text);font:500 var(--fs-body) var(--font-body);direction:ltr;outline:none}'
+ '.ecd-id input:focus{border-color:var(--navy)}.ecd-id em{font-style:normal;color:var(--pink);font-weight:600;font-size:var(--fs-label)}'
+ '.ecd-ic{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:28px;height:28px;padding:0 6px;margin-inline-start:4px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:inherit;font-size:var(--fs-hint);font-weight:600;cursor:pointer;vertical-align:middle}'
+ '.ecd-id .bk{color:var(--muted);font-size:var(--fs-label);font-weight:500}.ecd-id input.ib{width:280px}'
+ '.ecd-ic:hover{border-color:var(--navy)}.ecd-ic.del:hover{border-color:var(--pink);color:var(--pink)}.ecd-ic svg{flex:none}'
+ '@media print{.ecd-t td.act,.ecd-t th.act,.ecd-id button{display:none}}',
SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
ICO = { v: SVG + '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',
e: SVG + '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
x: SVG + '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>' },
IDE = {}, IBE = {};
window.ecTabs = window.ecTabs || {};
function days(a, b) { return Math.round((new Date(b) - new Date(a)) / 864e5); }
function paint(host, e, A, d) {
var T = A.T, esc = A.esc, today = A.today(), n = { V: 0, S: 0, X: 0, M: 0 }, h = '', i, t, x, s, left, sys, st, k, AR = window.JM_LANG === 'AR';
if (!STYLE) { st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); STYLE = true; }
for (i = 0; i < d.types.length; i++) {
t = d.types[i]; x = d.docs[t[0]] || null; sys = (d.sys || {})[t[0]] || null; left = null;
if (!x || !+x[1]) { s = +t[3] ? 'M' : 'O'; }
else if (!+t[4] || !x[0]) { s = 'A'; }
else { left = days(today, x[0]); s = left < 0 ? 'X' : (left <= +d.soon ? 'S' : 'V'); }
k = s === 'A' ? 'V' : s;
if (n[k] !== undefined) { n[k]++; }
h += '<tr><td class="n">' + esc((AR && t[2]) || t[1]) + (t[0] === 'HR_DL' ? '<small>' + esc(T('Entered from the vehicle card')) + '</small>' : (+t[3] ? '' : '<small>' + esc(T('Optional')) + '</small>')) + '</td>'
+ '<td><span class="pill ' + ST[s][1] + '">' + esc(T(ST[s][0])) + '</span></td>'
+ '<td>' + (+t[4] ? (x && x[0] ? A.dmy(x[0]) : '&mdash;') : '<span class="mut">' + esc(T('No expiry')) + '</span>') + '</td>'
+ '<td class="num' + (left !== null && left < 0 ? ' bad' : '') + '">' + (left === null ? '&mdash;' : left) + '</td>'
+ '<td class="' + (sys && x && x[0] && sys !== x[0] ? 'bad' : 'mut') + '">' + (sys ? A.dmy(sys) : '&mdash;') + '</td>'
+ '<td class="act">' + (x && +x[1]
? '<button type="button" class="ecd-ic" title="' + esc(T('View')) + '" data-dv="' + x[2] + '">' + ICO.v + (+x[1] > 1 ? '<span>' + x[1] + '</span>' : '') + '</button>'
+ (d.up && window.jmArch && t[0] !== 'HR_DL' ? '<button type="button" class="ecd-ic" title="' + esc(T('Edit')) + '" data-du="' + i + '">' + ICO.e + '</button>'
+ '<button type="button" class="ecd-ic del" title="' + esc(T('Delete')) + '" data-dx="' + x[2] + '">' + ICO.x + '</button>' : '')
: (d.up && window.jmArch && t[0] !== 'HR_DL' ? '<button type="button" class="dl-btn pri" data-du="' + i + '">' + esc(T('Attach')) + '</button>' : '')) + '</td></tr>';
}
host.innerHTML = '<div class="ec-sc"><div class="ecd-h"><h3>' + esc(T('Employee papers')) + '</h3>'
+ (n.M ? '<span class="pill bad">' + esc(T('Missing')) + ' ' + n.M + '</span>' : '') + (n.X ? '<span class="pill bad">' + esc(T('Expired')) + ' ' + n.X + '</span>' : '')
+ (n.S ? '<span class="pill open">' + esc(T('Expiring soon')) + ' ' + n.S + '</span>' : '') + '<span class="pill ok">' + esc(T('Valid')) + ' ' + n.V + '</span>'
+ (d.up && window.jmArch ? '<button type="button" class="dl-btn pri" id="ecdOa">+ ' + esc(T('Other documents')) + '</button>' : '') + '</div>'
+ '<div class="ecd-id"><span>' + esc(T('ID or Iqama number')) + '</span>'
+ (IDE[e.code] ? '<input type="text" id="ecdIi" maxlength="12" value="' + esc(e.idno || '') + '"><button type="button" class="dl-btn pri" id="ecdIs">' + esc(T('Save')) + '</button><button type="button" class="dl-btn" id="ecdIc">' + esc(T('Cancel')) + '</button><em id="ecdIm"></em>'
: '<b' + (e.idno ? '' : ' class="bad"') + '>' + esc(e.idno || T('Not entered')) + '</b>' + (d.up ? '<button type="button" class="dl-btn" id="ecdIe">' + esc(T('Edit')) + '</button>' : '')) + '</div>'
+ '<div class="ecd-id"><span>' + esc(T('Salary IBAN')) + '</span>'
+ (IBE[e.code] ? '<input type="text" class="ib" id="ecdBi" maxlength="40" value="' + esc(e.iban || '') + '"><button type="button" class="dl-btn pri" id="ecdBs">' + esc(T('Save')) + '</button><button type="button" class="dl-btn" id="ecdBc">' + esc(T('Cancel')) + '</button><em id="ecdBm"></em>'
: '<b' + (e.iban ? '' : ' class="bad"') + '>' + esc(e.iban ? e.iban.replace(/(.{4})/g, '$1 ').trim() : T('Not entered')) + '</b>'
+ (e.iban ? '<span class="bk">' + esc(e.bank || T('Unknown bank')) + '</span>' : '') + (d.up ? '<button type="button" class="dl-btn" id="ecdBe">' + esc(T('Edit')) + '</button>' : '')) + '</div>'
+ '<div class="table-scroll"><table class="ecd-t"><thead><tr><th>' + esc(T('Paper')) + '</th><th>' + esc(T('Status')) + '</th><th>' + esc(T('Expiry date')) + '</th><th class="num">' + esc(T('Days left')) + '</th><th>' + esc(T('Date in the system')) + '</th><th class="act"></th></tr></thead><tbody>'
+ h + '</tbody></table></div>' + others() + '</div>';
if (q('ecdOa')) {
q('ecdOa').onclick = function () {
window.jmArch.upload({ type: 'HR_OTHER', kind: 'E', code: e.code, exp: 'opt', name: true, title: 'Other documents', done: function () { CACHE[e.code] = null; window.ecTabs.doc.draw(host, e, A); } });
};
}
host.onclick = function (ev) {
var b = ev.target.closest('[data-dv],[data-du],[data-dx]'), again = function () { CACHE[e.code] = null; window.ecTabs.doc.draw(host, e, A); };
if (!b || !window.jmArch) { return; }
if (b.getAttribute('data-dx')) { if (window.jmArch.cancel) { window.jmArch.cancel(+b.getAttribute('data-dx'), again); } return; }
if (b.getAttribute('data-dv')) { window.jmArch.view({ kind: 'E', code: e.code, done: again }, +b.getAttribute('data-dv')); return; }
t = d.types[+b.getAttribute('data-du')]; x = d.docs[t[0]];
window.jmArch.upload({ type: t[0], kind: 'E', code: e.code, exp: !!+t[4], replace: !!(x && +x[1]), title: (AR && t[2]) || t[1], done: again });
};
function q(id) { return document.getElementById(id); }
function others() {
var o = d.other || [], r = '', j, y, lf, k;
if (!o.length) { return ''; }
for (j = 0; j < o.length; j++) {
y = o[j]; lf = y[2] ? days(today, y[2]) : null; k = lf === null ? 'A' : (lf < 0 ? 'X' : (lf <= +d.soon ? 'S' : 'V'));
r += '<tr><td class="n">' + esc(y[1] || '') + '</td><td><span class="pill ' + ST[k][1] + '">' + esc(T(ST[k][0])) + '</span></td><td>' + (y[2] ? A.dmy(y[2]) : '<span class="mut">' + esc(T('No expiry')) + '</span>') + '</td>'
+ '<td class="num' + (lf !== null && lf < 0 ? ' bad' : '') + '">' + (lf === null ? '&mdash;' : lf) + '</td><td class="mut" style="white-space:normal">' + esc(y[3] || '') + '</td>'
+ '<td class="act"><button type="button" class="ecd-ic" title="' + esc(T('View')) + '" data-dv="' + y[0] + '">' + ICO.v + '</button>'
+ (d.up && window.jmArch ? '<button type="button" class="ecd-ic del" title="' + esc(T('Delete')) + '" data-dx="' + y[0] + '">' + ICO.x + '</button>' : '') + '</td></tr>';
}
return '<div class="ecd-h" style="margin-top:18px"><h3>' + esc(T('Other documents')) + '</h3></div><div class="table-scroll"><table class="ecd-t"><thead><tr><th>' + esc(T('Document name')) + '</th><th>' + esc(T('Status'))
+ '</th><th>' + esc(T('Expiry date')) + '</th><th class="num">' + esc(T('Days left')) + '</th><th>' + esc(T('Note')) + '</th><th class="act"></th></tr></thead><tbody>' + r + '</tbody></table></div>';
}
function msg(m, w) { var p = String(m).split(': '); q(w || 'ecdIm').textContent = T(p[0]) + (p.length > 1 ? ': ' + p.slice(1).join(': ') : ''); }
function save() {
var id = q('ecdIi').value.replace(/\s/g, '');
if (id && !/^[1-9][0-9]{9}$/.test(id) && !/[^\x00-\x7f]/.test(id)) { msg('the ID, Iqama or visitor number is 10 digits'); return; }
q('ecdIs').disabled = true;
A.ajax('EMPCARD_AJAX', { x01: 'ids', x02: e.code, x03: id, x04: e.pass || '' }, function (r) {
e.idno = r.e.idno; IDE[e.code] = 0;
if (document.body.contains(host)) { paint(host, e, A, d); }
}, function (er) { if (q('ecdIs')) { q('ecdIs').disabled = false; msg(er); } });
}
function m97(s) { var r = 0, j; for (j = 0; j < s.length; j++) { r = (r * 10 + +s.charAt(j)) % 97; } return r; }
function saveIb() {
var ib = q('ecdBi').value.replace(/[\s-]/g, '').toUpperCase();
if (ib && !/[^\x00-\x7f]/.test(ib)) {
if (!/^SA[0-9]{22}$/.test(ib)) { msg('the IBAN is SA followed by 22 digits', 'ecdBm'); return; }
if (m97(ib.substr(4) + '2810' + ib.substr(2, 2)) !== 1) { msg('the IBAN check digits do not match, check the number', 'ecdBm'); return; }
}
q('ecdBs').disabled = true;
A.ajax('EMPCARD_AJAX', { x01: 'iban', x02: e.code, x03: ib }, function (r) {
e.iban = r.e.iban; e.bank = r.e.bank; IBE[e.code] = 0;
if (document.body.contains(host)) { paint(host, e, A, d); }
}, function (er) { if (q('ecdBs')) { q('ecdBs').disabled = false; msg(er, 'ecdBm'); } });
}
if (q('ecdBe')) { q('ecdBe').onclick = function () { IBE[e.code] = 1; paint(host, e, A, d); q('ecdBi').focus(); }; }
if (q('ecdBs')) {
q('ecdBs').onclick = saveIb;
q('ecdBc').onclick = function () { IBE[e.code] = 0; paint(host, e, A, d); };
q('ecdBi').onkeydown = function (k) { if (k.key === 'Enter') { k.preventDefault(); saveIb(); } else if (k.key === 'Escape') { q('ecdBc').onclick(); } };
}
if (q('ecdIe')) { q('ecdIe').onclick = function () { IDE[e.code] = 1; paint(host, e, A, d); q('ecdIi').focus(); }; }
if (q('ecdIs')) {
q('ecdIs').onclick = save;
q('ecdIc').onclick = function () { IDE[e.code] = 0; paint(host, e, A, d); };
q('ecdIi').onkeydown = function (k) { if (k.key === 'Enter') { k.preventDefault(); save(); } else if (k.key === 'Escape') { q('ecdIc').onclick(); } };
}
}
window.ecTabs.doc = { draw: function (host, e, A) {
if (CACHE[e.code]) { paint(host, e, A, CACHE[e.code]); return; }
host.innerHTML = '<div class="ec-soon">' + A.esc(A.T('Loading...')) + '</div>';
A.ajax('EMPCARD_DOC_AJAX', { x01: 'doc', x02: e.code }, function (d) { CACHE[e.code] = d; if (document.body.contains(host)) { paint(host, e, A, d); } },
function (m) { if (document.body.contains(host)) { host.innerHTML = '<div class="ec-soon"><b>' + A.esc(A.T(m)) + '</b></div>'; } });
} };
}());

});
