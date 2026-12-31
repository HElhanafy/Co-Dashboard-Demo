var IC_CRC = (function () {
var t = [], c, n, k;
for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; }
return t;
})();
function icCrc32(u8) {
var c = 0xFFFFFFFF;
for (var i = 0; i < u8.length; i++) c = IC_CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
return (c ^ 0xFFFFFFFF) >>> 0;
}
function icZipStore(files) {
var enc = new TextEncoder(), parts = [], cd = [], off = 0;
function u16(v) { return [v & 255, (v >> 8) & 255]; }
function u32(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]; }
files.forEach(function (f) {
var name = enc.encode(f.n), data = enc.encode(f.d), crc = icCrc32(data);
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
window.icXmlEsc = function (s) {
return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) {
return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
}).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
};
window.icColRef = function (i) {
var s = '';
i++;
while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); }
return s;
};
window.icXlsxBlob = function (sheetName, sheet) {
var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
'<numFmts count="4"><numFmt numFmtId="164" formatCode="#,##0.0"/><numFmt numFmtId="165" formatCode="#,##0.###"/><numFmt numFmtId="166" formatCode="#,##0.00"/><numFmt numFmtId="167" formatCode="#,##0"/></numFmts>' +
'<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
'<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
'<fill><patternFill patternType="solid"><fgColor rgb="FFE8EAF6"/></patternFill></fill></fills>' +
'<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
'<cellXfs count="9">' +
'<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
'<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
'<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
'<xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
'<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
'<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
'<xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
'<xf numFmtId="1" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
'<xf numFmtId="167" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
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
'<sheets><sheet name="' + icXmlEsc(sheetName) + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
{ n: 'xl/_rels/workbook.xml.rels', d: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
'<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
'</Relationships>' },
{ n: 'xl/worksheets/sheet1.xml', d: sheet },
{ n: 'xl/styles.xml', d: styles }
];
return icZipStore(files);
};
window.icExcel = function (C) {
function colRef(i) { return window.icColRef(i); }
function cs(ref, v, st) { return '<c r="' + ref + '" t="inlineStr" s="' + st + '"><is><t xml:space="preserve">' + window.icXmlEsc(v) + '</t></is></c>'; }
function cn(ref, v, st) {
if (v === null) return '';
v = Math.round(v * 10000) / 10000; st = st || 5;
if (st === 5 && v === Math.round(v)) st = 8;
return '<c r="' + ref + '" s="' + st + '"><v>' + v + '</v></c>';
}
function xrow(r, cells) {
var s = '<row r="' + r + '">';
cells.forEach(function (c, i) {
if (c[0] === null || c[0] === undefined) return;
s += c[1] >= 5 ? cn(colRef(i) + r, c[0], c[1]) : cs(colRef(i) + r, c[0], c[1]);
});
return s + '</row>';
}
function save(name, sheetName, x, nc, r, widths) {
var sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
'<sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
'<sheetFormatPr defaultRowHeight="15"/>' + widths + '<sheetData>' + x + '</sheetData>' +
'<autoFilter ref="A2:' + colRef(nc - 1) + r + '"/></worksheet>';
var blob = window.icXlsxBlob(sheetName, sheet), a = document.createElement('a');
a.href = URL.createObjectURL(blob); a.download = name;
document.body.appendChild(a); a.click();
setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
var ADM = C.ADM, F = C.F, x = '', r = 2, c, head;
if (C.DOC) {
var h = C.DOC.h, kind = C.kindOf(h.tt, h.ef, h.tc), pc = ADM || h.tt === 2;
head = ['#', 'ITEM', 'DESCRIPTION', 'LOT', 'EXP', 'UNIT', 'QTY', 'BONUS'];
if (pc) head.push('PRICE', 'DISC', 'NET');
if (ADM) head.push('COST', 'VALUE');
x += xrow(1, [[kind + ' ' + h.doc + ' - ' + h.dt + ' - ' + h.sn + ' - ' + (h.party || (h.xf + ' to ' + h.xt)), 4]]);
x += xrow(2, head.map(function (hd) { return [hd, 1]; }));
C.DOC.lines.forEach(function (l, n) {
var net = l[10] === null ? null : l[7] * l[10] - l[11]; r++;
c = [[n + 1, 7], [l[1], 3], [l[2], 0], [l[4], 3], [l[5], 3], [l[6], 0], [l[7], 5], [l[9] || null, 5]];
if (pc) c.push([l[10], 6], [l[11] || null, 6], [net, 6]);
if (ADM) c.push([l[13] ? l[13] * (l[7] ? l[8] / l[7] : 1) : null, 5], [l[8] * l[13], 6]);
x += xrow(r, c);
});
save('Doc_' + String(h.doc).replace(/[^0-9A-Za-z_-]/g, '_') + '.xlsx', 'Doc ' + h.doc, x, head.length, r,
'<cols><col min="1" max="1" width="5" customWidth="1"/><col min="2" max="2" width="15" customWidth="1"/><col min="3" max="3" width="44" customWidth="1"/>' +
'<col min="4" max="4" width="14" customWidth="1"/><col min="5" max="' + head.length + '" width="12" customWidth="1"/></cols>');
return;
}
var L = C.L, all = C.store === null, item = C.item, AVG = C.AVG, oq = +C.DATA.open[0], ov = +C.DATA.open[1];
var info = 'Item Card - ' + item.c + ' ' + item.n + (AVG ? ' - All lots, moving average' : ' - Lot ' + (L ? L[1] : '-') + (L && L[2] ? ' exp ' + L[2] : '')) + ' - ' + C.scope +
' - ' + C.dmy(C.from) + ' to ' + C.dmy(C.to) + ' - unit ' + C.UN + (C.filtered ? ' - filtered' : '') +
(AVG && C.K ? ' - closing avg cost ' + C.fc(C.K.cost * F) + ' (item value / quantity, as the system item report)' : '');
head = ['#', 'DATE', 'DOC #', 'TYPE'];
if (AVG) head.push('LOT');
if (all) head.push('WAREHOUSE');
head.push('DETAILS'); if (ADM) head.push('COST', 'COST CHECK', 'PRICE');
head.push('IN QTY'); if (ADM) head.push('IN VALUE');
head.push('OUT QTY'); if (ADM) head.push('OUT VALUE');
head.push('BALANCE'); if (ADM) head.push('BAL. VALUE');
if (AVG) head.push('AVG COST');
x += xrow(1, [[info, 4]]) + xrow(2, head.map(function (hd) { return [hd, 1]; }));
var kd = (all ? 6 : 5) + (AVG ? 1 : 0);
r = 3;
c = [[null, 0], [C.dmy(C.from), 3], ['Opening balance', 0]];
while (c.length < head.length - (ADM ? 2 : 1) - (AVG ? 1 : 0)) c.push([null, 0]);
c.push([oq / F, 5]); if (ADM) c.push([ov, 6]);
if (AVG) c.push([oq > 0.0005 ? ov / oq * F : null, 5]);
x += xrow(3, c);
C.rows.forEach(function (w, n) {
var d = w.r, pr = w.sp !== null ? w.sp : w.pp; r++;
c = [[n + 1, 7], [d[0], 3], [d[3], 3], [C.kindOf(d[4], d[5], d[2]), 0]];
if (AVG) c.push([C.lotName(d[21]), 3]);
if (all) c.push([C.whName(d[8]), 0]);
c.push([(d[5] === 5 ? 'To ' : d[5] === 6 ? 'From ' : '') + C.party(d), 0]);
if (ADM) c.push([w.c ? w.c * F : null, 5], [w.odd ? (w.xfer ? 'received at ' + C.fc(w.c * F) + ', sent at ' + C.fc(w.ref * F) : 'off the lot average ' + C.fc(w.ref * F)) : null, 0], [pr, 6]);
c.push([w.qi ? w.qi / F : null, 5]); if (ADM) c.push([w.vi ? w.vi : null, 6]);
c.push([w.qo ? w.qo / F : null, 5]); if (ADM) c.push([w.vo ? w.vo : null, 6]);
c.push([w.bal / F, 5]); if (ADM) c.push([w.val, 6]);
if (AVG) c.push([w.avg * F, 5]);
x += xrow(r, c);
if (d[5] === 5 && d[16] !== null && (!d[17] || !all)) {
r++;
c = []; while (c.length < kd - 1) c.push([null, 0]);
c.push([!d[17] ? 'Not received yet at the destination' : 'Received ' + d[17] + ' at destination, qty ' + C.fq(+d[18] / F) + ' ' + C.UN, 0]);
x += xrow(r, c);
}
});
var nc = head.length;
save('Item_Card_' + item.c + '_' + (AVG ? 'avg' : L ? L[1] : 'lot') + '_' + C.from + '_' + C.to + (all ? '' : '_' + C.store) + '.xlsx', 'Card ' + item.c, x, nc, r,
'<cols><col min="1" max="1" width="5" customWidth="1"/><col min="2" max="2" width="11" customWidth="1"/>' +
'<col min="3" max="3" width="15" customWidth="1"/><col min="4" max="4" width="15" customWidth="1"/>' +
'<col min="5" max="' + kd + '" width="34" customWidth="1"/><col min="' + (kd + 1) + '" max="' + nc + '" width="13" customWidth="1"/></cols>');
};

window.icCalc = function (DATA, ADM, AVG, F) {
var out = [], bal = +DATA.open[0], val = +DATA.open[1], cost = 0, i, r, qi, qo, c, avg, odd = 0, x, sb = {}, s, k;
for (k in (DATA.opens || {})) { sb[k] = { bal: +DATA.opens[k][0], val: +DATA.opens[k][1] }; }
for (i = 0; i < DATA.rows.length; i++) {
r = DATA.rows[i]; qi = +r[14]; qo = +r[15]; c = +r[11];
k = AVG ? r[8] + '|' + r[21] : r[8];
s = sb[k] || (sb[k] = { bal: 0, val: 0 });
avg = s.bal > 0.0005 ? s.val / s.bal : 0;
x = { r: r, qi: qi, qo: qo, c: c, lc: c,
sp: r[12] === null ? null : +r[12] / (+r[10] || 1) * F,
pp: r[13] === null ? null : +r[13] / (+r[10] || 1) * F };
if (ADM && r[5] === 4) { if (r[23] !== null && r[23] !== undefined && Math.abs(c - +r[23]) > 0.0005) { x.odd = true; x.ref = +r[23]; x.ret = true; odd++; } }
else if (ADM && c && avg && r[4] !== 1 && r[4] !== 8 && r[5] !== 6 && r[2] !== 1320104 && (r[5] !== 1 || r[4] === 7) && Math.abs(c - avg) > 0.0005) { x.odd = true; x.ref = avg; odd++; }
else if (ADM && r[5] === 6 && r[22] !== null && r[22] !== undefined && Math.abs(c - +r[22]) > 0.0005) { x.odd = true; x.ref = +r[22]; x.xfer = true; odd++; }
s.bal += qi - qo; s.val += (qi - qo) * c;
x.vi = qi * c; x.vo = qo * c;
bal += qi - qo; val += (qi - qo) * c; cost = c;
x.bal = bal; x.val = val; x.avg = bal > 0.0005 ? val / bal : c;
out.push(x);
}
if (AVG || !cost) { if (bal > 0.0005) cost = val / bal; }
return { rows: out, bal: bal, val: val, cost: cost, odd: odd };
};

window.icLots = (function () {
var O = null, inp, clr, menu, LOTS = [], sel = null, F = 1, off = true, open = false, q = '', act = -1,
DOT = ' ' + String.fromCharCode(183) + ' ';
var CSS = '.lt-grp{flex:1 1 240px;max-width:320px}' +
'.lt-box{position:relative;width:100%}' +
'.lt-box input{width:100%;box-sizing:border-box;height:38px;padding:0 30px 0 10px;border-radius:var(--box-r,6px);border:1px solid var(--box-line,rgba(17,28,58,.25));background:var(--box-bg,#e7e8eb);color:var(--text);font-family:inherit;font-size:var(--fs-body,13px);outline:none}' +
'html[dir=rtl] .lt-box input{padding:0 10px 0 30px}' +
'.lt-box input:focus{border-color:var(--navy);background:var(--panel)}' +
'.lt-box.picked input{font-weight:600;color:var(--navy)}' +
'html[dir=rtl] .lt-box.picked input{direction:ltr;text-align:right}' +
'.lt-box.off{opacity:.45}' +
'.lt-x{position:absolute;inset-inline-end:6px;top:50%;transform:translateY(-50%);border:none;background:transparent;color:var(--muted);font-size:var(--fs-figure,18px);line-height:1;cursor:pointer;padding:2px 6px}' +
'.lt-x:hover{color:var(--pink)}' +
'.lt-menu{position:fixed;overflow-y:auto;z-index:900;background:var(--panel);border:1px solid var(--border);border-radius:8px;box-shadow:0 10px 30px rgba(26,31,54,.14);padding:4px 0;display:none}' +
'.lt-opt{display:grid;grid-template-columns:1fr 86px 84px;gap:10px;align-items:baseline;padding:7px 12px;cursor:pointer;font-size:var(--fs-body,13px);white-space:nowrap}' +
'.lt-opt:hover,.lt-opt.active{background:var(--navy-a12,rgba(17,28,58,.12))}' +
'.lt-n{font-weight:600;letter-spacing:.02em;direction:ltr;text-align:left;overflow:hidden;text-overflow:ellipsis}' +
'html[dir=rtl] .lt-n{text-align:right}' +
'.lt-e{color:var(--muted);font-size:var(--fs-hint,11px);font-variant-numeric:tabular-nums}' +
'.lt-b{text-align:end;font-weight:600;font-variant-numeric:tabular-nums;color:var(--navy)}' +
'.lt-opt.zero .lt-n,.lt-opt.zero .lt-b{color:var(--muted);font-weight:500}' +
'.lt-opt.on{background:var(--navy)}' +
'.lt-opt.on .lt-n,.lt-opt.on .lt-e,.lt-opt.on .lt-b{color:#fff}' +
'.lt-opt mark{background:rgba(34,184,207,.16);color:inherit;border-radius:2px;padding:0}' +
'.lt-opt.on mark{background:rgba(255,255,255,.3)}' +
'.lt-empty{padding:12px;color:var(--muted);font-size:var(--fs-num,12.5px);text-align:center}' +
'.ic-act{display:flex;gap:10px;flex:none;margin-inline-start:auto}' +
'.ic-act .ic-run,.ic-act .sk-reset{margin:0!important}' +
'@media print{.lt-menu{display:none!important}}';
function esc(s) {
return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) {
return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
});
}
function fq(v) {
var r = Math.round(v / F * 1000) / 1000; if (Math.abs(r) < 0.0005) r = 0;
return r.toLocaleString('en-US', { maximumFractionDigits: 3 });
}
function mark(s, k) {
var p = k ? s.toLowerCase().indexOf(k) : -1;
return p < 0 ? esc(s) : esc(s.substr(0, p)) + '<mark>' + esc(s.substr(p, k.length)) + '</mark>' + esc(s.substr(p + k.length));
}
function cur() { for (var i = 0; i < LOTS.length; i++) { if (LOTS[i][0] === sel) return LOTS[i]; } return null; }
function place() {
var rc = inp.getBoundingClientRect(), w = Math.min(420, window.innerWidth - 16),
x = window.getComputedStyle(inp).direction === 'rtl' ? rc.right - w : rc.left;
menu.style.top = (rc.bottom + 4) + 'px';
menu.style.left = Math.max(8, Math.min(x, window.innerWidth - w - 8)) + 'px';
menu.style.width = w + 'px';
menu.style.maxHeight = Math.max(160, Math.min(330, window.innerHeight - rc.bottom - 24)) + 'px';
}
function paint() {
if (!O) return;
var k = q.toLowerCase(), h = '', n = 0, c = cur(), a, v;
LOTS.forEach(function (l, i) {
var lot = String(l[1]), ex = String(l[2] || '');
if (k && lot.toLowerCase().indexOf(k) === -1 && ex.indexOf(k) === -1) return;
h += '<div class="lt-opt' + (l[0] === sel ? ' on' : '') + (+l[3] ? '' : ' zero') + (n === act ? ' active' : '') + '" data-i="' + i + '">' +
'<span class="lt-n">' + mark(lot, k) + '</span><span class="lt-e">' + mark(ex, k) + '</span><span class="lt-b">' + fq(+l[3]) + '</span></div>';
n++;
});
menu.innerHTML = h || '<div class="lt-empty">' + (LOTS.length ? 'No lot matches' : 'No lot with a balance or a movement in the period') + '</div>';
menu.style.display = open ? 'block' : 'none';
if (open) place();
v = open ? q : (c && !off ? c[1] + DOT + fq(+c[3]) : '');
if (inp.value !== v) inp.value = v;
inp.title = c && !off && c[2] ? 'exp ' + c[2] : '';
O.box.className = 'lt-box' + (!open && c && !off ? ' picked' : '') + (off ? ' off' : '');
inp.disabled = off;
clr.style.display = open && q ? '' : 'none';
a = menu.querySelector('.active') || (q ? null : menu.querySelector('.on'));
if (a && open && a.scrollIntoView) a.scrollIntoView({ block: 'nearest' });
}
function pick(i) {
var l = LOTS[i];
if (!l) return;
sel = l[0]; open = false; q = ''; act = -1;
O.pick(sel);
paint();
if (O.next) O.next.focus();
}
function init(o) {
var st = document.createElement('style');
st.textContent = CSS; document.head.appendChild(st);
O = o; inp = o.box.querySelector('input');
clr = document.createElement('span'); clr.className = 'lt-x'; clr.setAttribute('role', 'button'); clr.innerHTML = '&times;';
menu = document.createElement('div'); menu.className = 'lt-menu';
o.box.appendChild(clr); o.box.appendChild(menu);
inp.addEventListener('focus', function () { open = true; q = ''; act = -1; paint(); });
inp.addEventListener('input', function () { q = inp.value; act = -1; open = true; paint(); });
inp.addEventListener('blur', function () { open = false; q = ''; act = -1; paint(); });
menu.addEventListener('mousedown', function (e) {
var t = e.target;
e.preventDefault();
while (t && t !== menu && !(t.getAttribute && t.getAttribute('data-i'))) t = t.parentNode;
if (t && t !== menu) pick(+t.getAttribute('data-i'));
});
clr.addEventListener('mousedown', function (e) { e.preventDefault(); q = ''; act = -1; paint(); });
inp.addEventListener('keydown', function (e) {
var o2 = menu.querySelectorAll('.lt-opt'), k = e.key, p;
if (k === 'ArrowDown' || k === 'ArrowUp') {
e.preventDefault();
if (!o2.length) return;
act = k === 'ArrowDown' ? (act + 1) % o2.length : (act <= 0 ? o2.length - 1 : act - 1);
open = true; paint();
} else if (k === 'Enter' || (k === 'Tab' && !e.shiftKey)) {
p = act >= 0 ? o2[act] : (q || (k === 'Enter' && !cur())) ? o2[0] : null;
if (p) { e.preventDefault(); pick(+p.getAttribute('data-i')); }
else if (k === 'Enter') { e.preventDefault(); if (cur() && O.next) O.next.focus(); }
} else if (k === 'Escape') { inp.blur(); }
});
window.addEventListener('resize', function () { if (open) place(); });
window.addEventListener('scroll', function () { if (open) place(); }, true);
paint();
}
function set(lots, s, f, isOff) { LOTS = lots || []; sel = s; F = f || 1; off = !!isOff; paint(); }
return { init: init, set: set, focus: function () { if (inp && !off) inp.focus(); } };
}());

window.icQty = (function () {
var CSS = '#icQtySheet{display:none}' +
'@media print{' +
'body.ic-qty>*:not(#icQtySheet){display:none!important}' +
'body.ic-qty #icQtySheet{display:block!important;font-family:var(--font-body);color:#000;background:#fff}' +
'#icQtySheet th.hd{background:#fff!important;border:0;padding:0 0 4mm;font-weight:400;color:#000}' +
'#icQtySheet .q0{direction:ltr;display:flex;align-items:flex-end}' +
'#icQtySheet .q0 b{font-size:17px;font-weight:700;color:var(--navy);line-height:1.2;padding-bottom:2.2mm;white-space:nowrap}' +
'#icQtySheet .q0 .e{flex:1;text-align:left;letter-spacing:.06em;border-bottom:.7mm solid var(--navy)}' +
'#icQtySheet .q0 .a{width:34mm;text-align:right;border-bottom:.7mm solid var(--pink)}' +
'#icQtySheet .qt{margin:4.5mm 0 4mm;text-align:center;font-size:16px;font-weight:700;color:#000}' +
'#icQtySheet .q1{display:flex;align-items:baseline;gap:8px}' +
'#icQtySheet .qc{font-size:11.5px;color:#444}' +
'#icQtySheet .qn{font-size:13.5px;font-weight:700}' +
'#icQtySheet .q2{display:flex;flex-wrap:wrap;gap:3px 26px;margin-top:2.2mm}' +
'#icQtySheet .qk{font-size:10px;color:#444}' +
'#icQtySheet .qv{font-size:12.5px;font-weight:700}' +
'#icQtySheet .q3{margin-top:1.4mm}' +
'#icQtySheet .q3 .qv{font-size:10.5px}' +
'#icQtySheet table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:10.5px;font-variant-numeric:tabular-nums;border:0}' +
'#icQtySheet thead{display:table-header-group}' +
'#icQtySheet tr{page-break-inside:avoid}' +
'#icQtySheet th{background:var(--navy);color:#fff;border:0;padding:1.9mm 2.2mm;font-size:10.5px;font-weight:700;text-align:start;position:static}' +
'#icQtySheet td{border:0;border-bottom:.2mm solid #c9cdde;padding:1.5mm 2.2mm;vertical-align:middle;color:#000;background:#fff;word-wrap:break-word}' +
'#icQtySheet .r{text-align:end;white-space:nowrap}' +
'#icQtySheet td.n,#icQtySheet th.n{color:#555;text-align:center;white-space:nowrap;padding-inline:1mm}' +
'#icQtySheet th.n{color:#fff}' +
'#icQtySheet td.k,#icQtySheet td.d{white-space:nowrap}' +
'#icQtySheet td small{display:block;font-size:9px;color:#555}' +
'#icQtySheet td.qi{color:var(--good);font-weight:700}' +
'#icQtySheet td.qo{color:var(--bad);font-weight:700}' +
'#icQtySheet td.z{color:#aaa}' +
'#icQtySheet td.b{font-weight:700;color:var(--navy)}' +
'#icQtySheet tr.op td{font-weight:700;color:#444;border-bottom:.3mm solid var(--navy)}' +
'#icQtySheet tfoot{display:table-row-group}' +
'#icQtySheet tfoot td{font-weight:700;color:var(--navy);border-top:.4mm solid var(--navy);border-bottom:.4mm solid var(--navy)}' +
'#icQtySheet th,#icQtySheet td{-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
'}';
var PAGE = '@media print{@page{size:A4 portrait;margin:10mm}@page :left{size:A4 portrait}@page :right{size:A4 portrait}}', CO = ['Co. Dashboard', 'Co. Dashboard'], done = false, DASH = String.fromCharCode(8211);
function T(s) { return window.jmT ? window.jmT(s) : s; }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function style(txt) { var s = document.createElement('style'); s.textContent = txt; document.body.appendChild(s); return s; }
function kv(k, v) { return '<span><span class="qk">' + esc(T(k)) + '</span> <span class="qv">' + v + '</span></span>'; }
function ltr(s) { return '<bdi dir="ltr">' + esc(s) + '</bdi>'; }
function build(C) {
var F = C.F, L = C.L, AVG = C.AVG, K = C.K, h = '', ti = 0, to = 0, q = function (v) { return C.fq(v / F); };
h += '<table><colgroup><col style="width:38px"><col style="width:76px"><col style="width:78px"><col><col style="width:76px"><col style="width:76px"><col style="width:86px"></colgroup>' +
'<thead><tr><th class="hd" colspan="7"><div class="q0" data-no-i18n><b class="e" dir="ltr">' + CO[1] + '</b><b class="a" dir="rtl">' + CO[0] + '</b></div><div class="qt">' + esc(T('Item Card')) + '</div>' +
'<div class="q1"><span class="qc">' + esc(C.item.c) + '</span><span class="qn" dir="auto">' + esc(C.item.n) + '</span></div><div class="q2">' +
(AVG ? '' : kv('Lot', L ? ltr(L[1]) : DASH) + (L && L[2] ? kv('Expiry', ltr(L[2])) : '')) +
kv('Period', ltr(C.dmy(C.from) + ' ' + DASH + ' ' + C.dmy(C.to))) + '</div><div class="q2 q3">' + kv('Unit', esc(C.UN)) +
kv('Warehouse', '<bdi>' + esc(T(C.scope)) + '</bdi>') + kv('Balance', ltr(q(K.bal) + ' ' + C.UN)) + '</div></th></tr>' +
'<tr><th class="n">#</th><th>' + esc(T('DATE')) + '</th><th>' + esc(T('TYPE')) + '</th><th>' + esc(T('DETAILS')) + '</th><th class="r">' + esc(T('IN QTY')) + '</th><th class="r">' + esc(T('OUT QTY')) + '</th><th class="r">' + esc(T('BALANCE')) + '</th></tr></thead><tbody>';
h += '<tr class="op"><td class="n"></td><td class="d">' + esc(C.dmy(C.from)) + '</td><td colspan="2">' + esc(T('Opening balance')) + '</td><td class="r z">' + DASH + '</td><td class="r z">' + DASH + '</td><td class="r b">' + q(+C.DATA.open[0]) + '</td></tr>';
C.rows.forEach(function (w, n) {
var d = w.r, isIn = w.qi > 0;
ti += w.qi; to += w.qo;
h += '<tr class="' + (isIn ? 'in' : 'out') + '"><td class="n">' + (n + 1) + '</td><td class="d">' + esc(d[0]) + '</td><td class="k">' + esc(T(C.kindOf(d[4], d[5], d[2]))) + '</td>' +
'<td>' + (d[5] === 5 ? esc(T('To')) + ' ' : d[5] === 6 ? esc(T('From')) + ' ' : '') + '<bdi>' + esc(C.party(d)) + '</bdi>' + (AVG ? '<small>' + ltr(C.lotName(d[21])) + '</small>' : '') + '</td>' +
(w.qi ? '<td class="r qi">' + q(w.qi) + '</td>' : '<td class="r z">' + DASH + '</td>') +
(w.qo ? '<td class="r qo">' + q(w.qo) + '</td>' : '<td class="r z">' + DASH + '</td>') +
'<td class="r b">' + q(w.bal) + '</td></tr>';
});
h += '</tbody><tfoot><tr><td colspan="4">' + esc(T('TOTAL ' + C.rows.length + ' movements' + (C.filtered ? ' of ' + K.rows.length + ' (filtered)' : ''))) + '</td><td class="r">' + q(ti) + '</td><td class="r">' + q(to) + '</td><td class="r">' + q(K.bal) + '</td></tr></tfoot></table>';
return h;
}
return {
attach: function (box, fn) {
var m = box && box.querySelector('.jx-menu'), b;
if (!m || m.querySelector('[data-jx=qty]')) return;
b = document.createElement('button');
b.type = 'button'; b.setAttribute('data-jx', 'qty');
b.innerHTML = '<i class="pdf">PDF</i>PDF quantities';
b.addEventListener('click', fn);
m.appendChild(b);
},
print: function (C) {
var el = document.getElementById('icQtySheet'), pg, orig = document.title, back, last;
if (!C || !C.K) return;
if (!done) { style(CSS); done = true; }
if (!el) { el = document.createElement('div'); el.id = 'icQtySheet'; document.body.appendChild(el); }
el.innerHTML = build(C);
pg = style(PAGE);
document.title = 'Item Card ' + C.item.c + ' qty ' + (C.AVG ? 'average' : C.L ? C.L[1] : '') + ' ' + C.dmy(C.from) + '-' + C.dmy(C.to);
document.body.classList.add('ic-qty');
last = function () { document.body.appendChild(pg); };
back = function () {
document.title = orig; document.body.classList.remove('ic-qty');
if (pg.parentNode) pg.parentNode.removeChild(pg);
window.removeEventListener('afterprint', back); window.removeEventListener('beforeprint', last);
};
window.addEventListener('beforeprint', last);
window.addEventListener('afterprint', back);
window.print();
},
build: build
};
})();
