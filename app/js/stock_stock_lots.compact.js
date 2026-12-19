window.stockLots = (function () {
var A = null;
var on = false, LD = { date: null, rows: [] }, busy = false, failed = null;
var tHead, tBody, NC = 7;
function el(id) { return document.getElementById(id); }
function init(api) {
A = api; tHead = el('tableHead'); tBody = el('tableBody');
var seg = el('viewSeg');
seg.addEventListener('click', function (e) {
var b = e.target.closest('button'), v = b && b.getAttribute('data-v') === 'lots';
if (!b || v === on) return;
on = v; failed = null; A.setLot(on);
Array.prototype.forEach.call(seg.children, function (o) { o.className = o === b ? 'on' : ''; });
A.render();
});
}
function fetchLots(date) {
if (busy) return;
busy = true;
function bad(m) { busy = false; failed = date; A.say(m); if (on) A.render(); }
apex.server.process('STOCK_AJAX_LOTS', { x01: 'bal', x02: date }, {
success: function (d) {
if (!d || d.err) { bad((d && d.err) || 'Could not load lots.'); return; }
busy = false; LD = { date: date, rows: d.rows };
if (on) A.render();
},
error: function () { bad('Could not load lots. Make sure the STOCK_AJAX_LOTS process exists.'); }
});
}
function itemLots(st) {
var inScope = {}, byItem = {}, out = [];
st.stores.forEach(function (c) { inScope[c] = 1; });
LD.rows.forEach(function (r) {
var it = A.ITM[r[0]];
if (!inScope[r[1]] || !it || !A.itemOk(it)) return;
var k = r[3] + '|' + r[2], m = byItem[r[0]] || (byItem[r[0]] = {});
m[k] = m[k] || { lot: r[3], exp: r[2], b: 0 };
m[k].b += r[4];
});
A.ITEMS.forEach(function (it) {
var m = byItem[it.c], lots = [], k, tot = 0;
if (!m) return;
for (k in m) { if (Math.abs(m[k].b) > 0.0005) { lots.push(m[k]); tot += m[k].b; } }
if (!lots.length) return;
lots.sort(function (a, b) {
var x = a.exp || '9999', y = b.exp || '9999';
return x < y ? -1 : (x > y ? 1 : ((a.lot || '') < (b.lot || '') ? -1 : 1));
});
out.push({ it: it, lots: lots, t: tot / (it.f || 1) });
});
return out;
}
function msg(t) { tBody.innerHTML = '<tr><td colspan="' + NC + '" style="text-align:center;color:var(--muted);padding:24px">' + A.T(t) + '</td></tr>'; }
function render() {
var st = A.state(), T = A.T, esc = A.esc, html = '', curC = null, rows;
el('skTable').style.setProperty('--nb', 3);
el('skCols').innerHTML = '<col class="k-code"><col><col class="k-unit"><col class="k-lot"><col class="k-exp"><col class="k-br"><col class="k-tot">';
tHead.innerHTML = '<tr class="print-title-row"><th colspan="' + NC + '">' + esc(A.printTitle()) + '</th></tr><tr>' +
'<th class="c-code">' + T('Item code') + '</th><th>' + T('Description') + '</th><th class="c-unit">' + T('Unit') + '</th><th class="c-lot">' + T('Lot') + '</th><th class="c-exp">' + T('Expiry') +
'</th><th class="num">' + T('Balance') + '</th><th class="num">' + T('Total') + '</th></tr>';
if (LD.date !== st.date || !st.loaded) {
el('toggleAllBtn').style.display = 'none';
if (failed === st.date) { msg('Could not load lots.'); return; }
msg('Loading lots...');
if (LD.date !== st.date) fetchLots(st.date);
return;
}
rows = itemLots(st);
el('toggleAllBtn').style.display = rows.length ? '' : 'none';
if (!rows.length) { msg('No lots with stock for this selection.'); return; }
rows.forEach(function (r, ix) {
var it = r.it, L = r.lots.length, end;
if (it.cl !== curC) { curC = it.cl; html += A.groupRow(curC, NC); }
end = !rows[ix + 1] || rows[ix + 1].it.cl !== curC;
r.lots.forEach(function (l, n) {
var v = l.b / (it.f || 1);
html += '<tr class="child-row' + (n ? ' lot-more' : '') + (n < L - 1 ? ' lot-on' : '') + (end && n === L - 1 ? ' last' : '') + (st.collapsed[curC] ? ' hidden' : '') + '" data-c="' + esc(curC) + '">' +
(n ? '<td class="c-code"></td><td class="c-name"></td><td class="c-unit"></td>' : A.itemCells(it)) +
'<td class="c-lot"><bdi dir="ltr">' + esc(l.lot || A.DASH) + '</bdi></td><td class="c-exp' + (l.exp && l.exp < st.date ? ' expd' : '') + '">' + (l.exp ? A.dmy(l.exp) : A.DASH) + '</td>' +
'<td class="num' + (v < 0 ? ' neg' : '') + '">' + A.qb(v, it) + '</td><td class="num c-tot">' + (n ? '' : A.qb(r.t, it)) + '</td></tr>';
});
});
tBody.innerHTML = html;
A.wireGroups();
}
function excel() {
var st = A.state(), lines = [], rows;
if (LD.date !== st.date || !st.loaded) { A.say('Lots are still loading.'); return; }
rows = itemLots(st);
if (!rows.length) { A.say('Nothing to export for this selection.'); return; }
rows.forEach(function (r) {
var it = r.it;
r.lots.forEach(function (l) {
lines.push([[A.CLN[it.cl] || it.cl, 0], [it.c, 3], [it.n, 0], [it.u, 0], [l.lot || '', 3], [l.exp ? A.dmy(l.exp) : '', 3], [l.b / (it.f || 1), 2]]);
});
});
var widths = '<cols>' + [22, 15, 52, 8, 16, 12, 13].map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols>';
A.saveXlsx('Stock by Lot - ' + A.infoTxt() + ' - ' + rows.length + ' items, ' + lines.length + ' lots - loaded ' + (A.META.asOf || '-'),
['CLASS', 'ITEM CODE', 'DESCRIPTION', 'UNIT', 'LOT', 'EXPIRY', 'BALANCE'], lines, widths, 'Stock_Lots_' + st.date + '.xlsx', 'Lots ' + st.date);
}
return { init: init, render: render, excel: excel };
})();
(function () {
var CRC = (function () {
var t = [], c, n, k;
for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; }
return t;
})();
function crc32(u8) {
var c = 0xFFFFFFFF;
for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files) {
var enc = new TextEncoder(), parts = [], cd = [], off = 0;
function u16(v) { return [v & 255, (v >> 8) & 255]; }
function u32(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]; }
files.forEach(function (f) {
var name = enc.encode(f.n), data = enc.encode(f.d), crc = crc32(data);
var hdr = [].concat([0x50, 0x4B, 3, 4], u16(20), u16(0x0800), u16(0), u16(0), u16(0x21),
u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0));
parts.push(new Uint8Array(hdr), name, data);
cd.push([[].concat([0x50, 0x4B, 1, 2], u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21),
u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), u16(0), u16(0), u16(0),
u32(0), u32(off)), name]);
off += hdr.length + name.length + data.length;
});
var cdStart = off, cdLen = 0;
cd.forEach(function (e) { parts.push(new Uint8Array(e[0]), e[1]); cdLen += e[0].length + e[1].length; });
parts.push(new Uint8Array([].concat([0x50, 0x4B, 5, 6], u16(0), u16(0), u16(files.length), u16(files.length),
u32(cdLen), u32(cdStart), u16(0))));
return new Blob(parts, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function xmlEsc(s) {
return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) {
return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
}).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}
function colRef(i) {
var s = '';
i++;
while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); }
return s;
}
window.skXlsx = function (info, head, lines, widths, fileName, sheetName) {
var nc = head.length, r = 1, x = '';
function cs(ref, v, st) { return '<c r="' + ref + '" t="inlineStr" s="' + st + '"><is><t xml:space="preserve">' + xmlEsc(v) + '</t></is></c>'; }
function cn(ref, v) { return '<c r="' + ref + '" s="2"><v>' + (Math.round(v * 10) / 10) + '</v></c>'; }
x += '<row r="1">' + cs('A1', info, 4) + '</row>';
r = 2; x += '<row r="2">';
head.forEach(function (h, i) { x += cs(colRef(i) + '2', h, 1); });
x += '</row>';
lines.forEach(function (cells) {
r++; x += '<row r="' + r + '">';
cells.forEach(function (c, i) { x += c[1] === 2 ? cn(colRef(i) + r, c[0]) : cs(colRef(i) + r, c[0], c[1]); });
x += '</row>';
});
var last = colRef(nc - 1) + r;
var sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
'<sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
'<sheetFormatPr defaultRowHeight="15"/>' + widths + '<sheetData>' + x + '</sheetData>' +
'<autoFilter ref="A2:' + last + '"/></worksheet>';
var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
'<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.0"/></numFmts>' +
'<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
'<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
'<fill><patternFill patternType="solid"><fgColor rgb="FFE8EAF6"/></patternFill></fill></fills>' +
'<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' +
'<border><left style="thin"><color rgb="FFBFC4D6"/></left><right style="thin"><color rgb="FFBFC4D6"/></right>' +
'<top style="thin"><color rgb="FFBFC4D6"/></top><bottom style="thin"><color rgb="FFBFC4D6"/></bottom><diagonal/></border></borders>' +
'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
'<cellXfs count="5">' +
'<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>' +
'<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>' +
'<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>' +
'<xf numFmtId="49" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>' +
'<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
var files = [
{ n: '[Content_Types].xml', d: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
'<Default Extension="xml" ContentType="application/xml"/>' +
'<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
'<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
'</Types>' },
{ n: '_rels/.rels', d: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
'</Relationships>' },
{ n: 'xl/workbook.xml', d: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
'<sheets><sheet name="' + xmlEsc(sheetName) + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
{ n: 'xl/_rels/workbook.xml.rels', d: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
'<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
'</Relationships>' },
{ n: 'xl/worksheets/sheet1.xml', d: sheet },
{ n: 'xl/styles.xml', d: styles }
];
var blob = zipStore(files);
var a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = fileName;
document.body.appendChild(a); a.click();
setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
};
})();
