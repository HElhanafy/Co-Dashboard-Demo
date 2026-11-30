(function () {
window.payExcel = function (c) {
if (!window.svXlsx) { return; }
var head = [], W = [], lines = [], i, j, g, r, s, w = '<cols>', cols = [], T = c.T;
for (i = 0; i < c.cols.length; i++) { if (c.cols[i][2] !== 'N') { cols.push(c.cols[i]); } }
if (c.sum) { head.push(T('Department'), T('Employees')); W.push(34, 10); }
else { head.push(T('Emp.'), T('Employee name'), T('ID or Iqama number')); W.push(9, 34, 14); }
for (j = 0; j < cols.length; j++) { head.push(T(cols[j][1])); W.push(12); }
head.push(T('Net payable')); W.push(13);
for (i = 0; i < c.groups.length; i++) {
g = c.groups[i];
if (c.sum) {
s = [[g.name, 0], [g.tot.n, 3]];
for (j = 0; j < cols.length; j++) { s.push([g.tot[cols[j][0]], 5]); }
s.push([g.tot.net, 5]);
lines.push(s);
} else {
for (r = 0; r < g.rows.length; r++) {
s = [[g.rows[r][c.I.emp], 3], [g.rows[r][c.I.name], 0], [g.rows[r][34] || '', 0]];
for (j = 0; j < cols.length; j++) { s.push([c.val(g.rows[r], cols[j][0]), 5]); }
s.push([+g.rows[r][c.I.net] || 0, 5]);
lines.push(s);
}
}
}
s = [[T('Grand total'), 4], [c.tot.n, 3]];
if (!c.sum) { s.push(['', 0]); }
for (j = 0; j < cols.length; j++) { s.push([c.tot[cols[j][0]], 5]); }
s.push([c.tot.net, 5]);
lines.push(s);
for (j = 0; j < head.length; j++) { w += '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + W[j] + '" customWidth="1"/>'; }
window.svXlsx.save(c.title, head, lines, w + '</cols>', c.file, 'Payroll');
};
window.payBank = (function () {
var C = null, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], CRC = [], n, c, k;
for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) { c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); } CRC[n] = c >>> 0; }
function crc32(u) { var x = 0xFFFFFFFF, i; for (i = 0; i < u.length; i++) { x = CRC[(x ^ u[i]) & 255] ^ (x >>> 8); } return (x ^ 0xFFFFFFFF) >>> 0; }
function u16(v) { return [v & 255, (v >> 8) & 255]; }
function u32(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]; }
function zip(files) {
var enc = new TextEncoder(), parts = [], cd = [], off = 0, len = 0;
files.forEach(function (f) {
var nm = enc.encode(f[0]), d = enc.encode(f[1]), cr = crc32(d),
h = [80, 75, 3, 4].concat(u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(cr), u32(d.length), u32(d.length), u16(nm.length), u16(0));
parts.push(new Uint8Array(h), nm, d);
cd.push([[80, 75, 1, 2].concat(u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(cr), u32(d.length), u32(d.length), u16(nm.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off)), nm]);
off += h.length + nm.length + d.length;
});
cd.forEach(function (e) { parts.push(new Uint8Array(e[0]), e[1]); len += e[0].length + e[1].length; });
parts.push(new Uint8Array([80, 75, 5, 6].concat(u16(0), u16(0), u16(files.length), u16(files.length), u32(len), u32(off), u16(0))));
return new Blob(parts, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function xe(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function sheet(rows) {
var h = '', r, j, v, ref;
for (r = 0; r < rows.length; r++) {
h += '<row r="' + (r + 1) + '">';
for (j = 0; j < rows[r].length; j++) {
v = rows[r][j]; ref = String.fromCharCode(65 + j) + (r + 1);
h += typeof v === 'number' ? '<c r="' + ref + '"><v>' + v + '</v></c>'
: '<c r="' + ref + '" t="inlineStr"' + (r ? '' : ' s="1"') + '><is><t>' + xe(v) + '</t></is></c>';
}
h += '</row>';
}
return h;
}
function save(rows, file) {
var W = [8, 12, 16, 12, 28, 34, 15, 13, 13, 13, 12, 34], cols = '', j, a, url, NS = 'http://schemas.openxmlformats.org/', X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
CT = 'application/vnd.openxmlformats-officedocument.spreadsheetml.', REL = NS + 'officeDocument/2006/relationships';
for (j = 0; j < W.length; j++) { cols += '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + W[j] + '" customWidth="1"/>'; }
url = URL.createObjectURL(zip([
['[Content_Types].xml', X + '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
+ '<Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + CT + 'sheet.main+xml"/>'
+ '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="' + CT + 'worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="' + CT + 'styles+xml"/></Types>'],
['_rels/.rels', X + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + REL + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
['xl/workbook.xml', X + '<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + REL + '"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>'],
['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + REL + '/worksheet" Target="worksheets/sheet1.xml"/>'
+ '<Relationship Id="rId2" Type="' + REL + '/styles" Target="styles.xml"/></Relationships>'],
['xl/styles.xml', X + '<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>'
+ '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders>'
+ '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
+ '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>'],
['xl/worksheets/sheet1.xml', X + '<worksheet xmlns="' + NS + 'spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews><cols>' + cols + '</cols><sheetData>' + sheet(rows) + '</sheetData></worksheet>']
]));
a = document.createElement('a'); a.href = url; a.download = file;
document.body.appendChild(a); a.click(); document.body.removeChild(a);
setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}
function r2(v) { return Math.round((+v || 0) * 100) / 100; }
function rows() {
var c = C, d = c.d, I = c.I, S = c.S, BK = {}, seen = {}, L = [], miss = [], base = [], lv = [], gs, g, j, out, i, r, gross, bas, hou, nar;
for (i = 0; d.bk && i < d.bk.length; i++) { BK[d.bk[i][0]] = d.bk[i]; }
nar = 'SALARY FOR THE MONTH OF ' + MON[c.m - 1] + ' ' + c.y;
function add(emp, v) {
var b = BK[emp] || [emp, '', '', '', ''];
if (!b[2]) { miss.push(emp); }
L.push([+emp, b[1] ? +b[1] : '', b[3] || '', b[2] || '', b[4] || ''].concat(v));
}
for (i = 0; i < d.r.length; i++) { r = d.r[i]; if (c.co === 'ALL' || r[I.co] === c.co) { base.push(r); seen[r[I.emp]] = 1; } }
for (i = 0; d.st && i < d.st.length; i++) {
r = d.st[i];
if (+r[S.leave] === 1 && !seen[r[S.emp]] && (c.co === 'ALL' || r[S.co] === c.co)) { seen[r[S.emp]] = 1; lv.push(r); }
}
lv.sort(function (p, q) { return p[S.emp] - q[S.emp]; });
gs = c.bg ? c.bg(base) : [{ name: '', rows: base.slice().sort(function (p, q) { return p[I.emp] - q[I.emp]; }) }];
for (g = 0; g < gs.length; g++) {
for (j = 0; j < gs[g].rows.length; j++) {
r = gs[g].rows[j]; bas = r2(r[I.basic]); hou = r2(r[I.housing]); gross = r2(r[I.gross]);
add(r[I.emp], [r2(r[I.net]), bas, hou, r2(gross - bas - hou), r2(r[I.tddct])]);
}
for (j = 0; j < lv.length; j++) { if (lv[j] && (lv[j][S.gname] === gs[g].name || lv[j][S.dept] === gs[g].name)) { add(lv[j][S.emp], [0, 0, 0, 0, 0]); lv[j] = null; } }
}
for (j = 0; j < lv.length; j++) { if (lv[j]) { add(lv[j][S.emp], [0, 0, 0, 0, 0]); } }
out = [['S.No', 'Employee ID', 'Employee Resident ID', 'Employee Bank ID', 'Employee IBAN', 'Employee Name', 'Payment Amount', 'Employee Basic Salary', 'Housing Allowance', 'Other Earnings', 'Deductions', 'Beneficiary Narration']];
for (i = 0; i < L.length; i++) { out.push([i + 1].concat(L[i], [nar])); }
return { rows: out, miss: miss };
}
function build() {
var c = C, T = c.T, b = rows();
if (b.miss.length && !window.confirm(T('Employees without a bank IBAN') + ' (' + b.miss.length + '): ' + b.miss.join(', ') + '\n' + T('They go in the file with an empty IBAN. Download anyway?'))) { return; }
save(b.rows, 'Bank_Salaries_' + c.y + '_' + (c.m < 10 ? '0' : '') + c.m + (c.co === 'ALL' ? '' : '_' + c.co) + '.xlsx');
}
return { rows: rows, build: build, sync: function (c) {
var box = document.getElementById('exportBox'), btn = document.getElementById('payBankBtn'), i, has = false;
C = c;
for (i = 0; c.d && c.d.r && i < c.d.r.length; i++) { if (c.co === 'ALL' || c.d.r[i][c.I.co] === c.co) { has = true; break; } }
if (!box) { return; }
if (!btn) {
btn = document.createElement('button'); btn.type = 'button'; btn.id = 'payBankBtn'; btn.className = 'btn-print';
btn.onclick = function () { if (C) { build(); } };
box.parentNode.insertBefore(btn, box);
}
btn.textContent = c.T('Bank file');
btn.style.display = c.sheet && has ? '' : 'none';
} };
})();
window.payAmtList = function (title, rows, ph) {
var T = window.jmT || function (s) { return s; }, h, i, tot = 0,
f = function (v) { return (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, ','); },
e = function (v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
rows.sort(function (a, b) { return a[0] - b[0]; });
h = '<table class="pay-table"><thead><tr><th class="c-no">#</th><th class="c-emp">' + T('Emp.') + '</th><th class="c-name">' + T('Employee name') + '</th><th>' + T('Payroll group') + '</th><th class="num c-net">' + T('Amount') + '</th></tr></thead><tbody>';
for (i = 0; i < rows.length; i++) {
h += '<tr class="emp-row"><td class="c-no">' + (i + 1) + '</td><td class="c-emp">' + rows[i][0] + '</td><td class="c-name">' + e(rows[i][1]) + '</td><td>' + e(rows[i][2]) + '</td><td class="num c-net">' + f(rows[i][3]) + '</td></tr>';
tot += rows[i][3];
}
h += '</tbody><tfoot><tr class="total-row"><td colspan="4">' + T('Total') + '</td><td class="num c-net">' + f(tot) + '</td></tr></tfoot></table>';
if (window.payOpenWin) { window.payOpenWin(title, rows.length, h, ph); }
};
function fit(port) {
var n = document.querySelectorAll('#sheetBody table.pay-table tr').length, base = port ? 19 : 16, fs = port ? 10 : 8.5, pd = port ? 3 : 1.5,
k = n ? ((port ? 1000 : 690) - 95) / n / base : 1, f;
if (!port) { return ''; }
k =Math.max(0.75, Math.min(port ? 1.3 : 1, k));
if (!n || Math.abs(k - 1) < 0.03) { return ''; }
f = Math.min(14, fs * k).toFixed(1);
return '@media print{#printTablePanel table.pay-table{font-size:' + f + 'px !important}#printTablePanel table.pay-table th,#printTablePanel table.pay-table td{font-size:' + f
+ 'px !important;padding:' + (pd * k).toFixed(1) + 'px 5px !important;line-height:1.25 !important}}';
}
window.addEventListener('beforeprint', function () {
var T = window.jmT || function (s) { return s; }, wrap = document.querySelector('.wrap'), pf = document.getElementById('printFilters'),
info = window.payPrintInfo || {}, box;
if (!wrap) { return; }
box = document.getElementById('jmPrintHead');
if (!box) { box = document.createElement('div'); box.id = 'jmPrintHead'; wrap.insertBefore(box, wrap.firstChild); }
box.innerHTML = '<div class="ph-top"><b class="ph-co"></b><span class="ph-at"></span></div><div class="ph-title"></div><div class="ph-meta">' + (pf ? pf.innerHTML : '') + '</div>';
box.querySelector('.ph-co').textContent = T('Co. Dashboard');
box.querySelector('.ph-at').textContent = info.at || '';
box.querySelector('.ph-title').textContent = info.title || '';
box = document.getElementById('jmPageCss');
if (!box) { box = document.createElement('style'); box.id = 'jmPageCss'; }
document.body.appendChild(box);
var bc = document.body.classList, port = bc.contains('plw-printing') || (!bc.contains('pgw-printing') && !!document.querySelector('#sheetBody .ln-table'));
var pfx = document.querySelector('#sheetBody .pay-footer'), mx = document.querySelector('#kpiRow .k-mix'), cp = document.getElementById('pfMix');
if (cp) { cp.parentNode.removeChild(cp); }
if (pfx && mx) { cp = document.createElement('div'); cp.id = 'pfMix'; cp.appendChild(mx.cloneNode(true)); pfx.parentNode.insertBefore(cp, pfx.nextSibling); }
var d = new Date(), p2 = function (n) { return (n < 10 ? '0' : '') + n; },
at = (T('Printed') + ' ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes())).replace(/"/g, '');
box.textContent = '@media print{@page{size:A4 ' + (port ? 'portrait;margin:10mm 10mm 11mm' : 'landscape;margin:9mm 10mm 10mm') + ';@top-right{content:none}@bottom-right{content:'
+ (window.JM_LANG === 'AR' ? '"\\0635 \\0641 \\062D \\0629  " counter(page) " \\0645 \\0646  " counter(pages)' : '"Page " counter(page) " of " counter(pages)')
+ ';font:8px sans-serif;color:#555}@bottom-left{content:"' + at + '";font:8px sans-serif;color:#555}}}' + fit(port)
+ '#pfMix{display:none}@media print{#sheetBody .pay-footer{display:none !important}#pfMix{display:block !important;width:100%;margin-top:10px}#pfMix .mx-leg{grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:18px !important}#pfMix .label{margin-bottom:6px !important}#pfMix .mx-i b{font-size:15px !important}#printTablePanel .sum-table td.c-name{white-space:nowrap !important}'
+ '#pfMix .kpi{border:1px solid #ccd !important;box-shadow:none !important;padding:10px 14px 10px 18px !important}#pfMix .mx-bar{display:none !important}#pfMix .kpi,#pfMix .kpi *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
}, false);
})();
