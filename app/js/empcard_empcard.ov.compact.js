window.addEventListener("DOMContentLoaded",function(){
(function () {
var ED = {}, styled = false;
function endOf(start, years) { return new Date(Date.UTC(+start.substring(0, 4) + years, +start.substring(5, 7) - 1, +start.substring(8, 10) - 1)).toISOString().substring(0, 10); }
function yrs(n, T) { n = +n; return n === 1 ? T('One year') : n === 2 ? T('Two years') : n === 3 ? T('Three years') : n + ' ' + T('years'); }
function style() {
var s;
if (styled) { return; }
styled = true;
s = document.createElement('style');
s.textContent = '.eco-s{margin:12px 0 2px;padding-bottom:4px;border-bottom:1px solid var(--border);color:var(--muted);font-size:var(--fs-hint);font-weight:600}'
+ '.ec-sc-h + .eco-s{margin-top:0}html[dir=rtl] .eco-s{font-size:var(--ar-fs-hint)}.eco-h{margin-top:8px;color:var(--muted);font-size:var(--fs-hint)}'
+ '.eco-f select,.eco-f input{width:100%;height:34px;box-sizing:border-box;padding:0 8px;background:var(--box-bg);border:1px solid var(--box-line);border-radius:var(--box-r);color:var(--navy);font:inherit;font-size:var(--fs-body);outline:none}'
+ '.eco-f select:focus,.eco-f input:focus{border-color:var(--navy)}.eco-f input:disabled{color:var(--muted)}.eco-b{display:flex;align-items:center;gap:8px}'
+ '.eco-b em{font-style:normal;color:var(--pink);font-weight:600;font-size:var(--fs-label)}';
document.head.appendChild(s);
}
window.ecTabs = window.ecTabs || {};
function gapsOf(e, A) {
var today = A.today(), gaps = [], c = e.con || null, cx = c && c.type === 'F' && c.start ? endOf(c.start, +c.years) : null;
if (e.act && !e.idno) { gaps.push(['ID or Iqama number', 'Not entered']); }
if (!e.cc1) { gaps.push(['Cost centre 1', 'Not set in the system']); }
if (!e.cc2) { gaps.push(['Cost centre 2', 'Not set in the system']); }
if (!e.birth) { gaps.push(['Birth date', 'Not set in the system']); }
if (e.act && !c) { gaps.push(['Labour office contract', 'Not entered']); }
if (e.act && cx && cx < today) { gaps.push(['Labour office contract ended', A.dmy(cx)]); }
if (e.act && e.cend && e.cend < today) { gaps.push(['Contract ends', A.dmy(e.cend)]); }
if (e.act && !e.cend) { gaps.push(['Contract ends', 'Not set in the system']); }
return gaps;
}
window.ecTabs.ov = { alerts: function (e, A) {
var g = gapsOf(e, A);
style();
return g.length ? '<span class="el-alh">' + A.esc(A.T('Needs attention')) + '</span>' + g.map(function (x) { return '<span class="el-alc">' + A.esc(A.T(x[0])) + ': <b>' + A.esc(A.T(x[1])) + '</b></span>'; }).join('') : '';
}, draw: function (host, e, A) {
var T = A.T, esc = A.esc, today = A.today(), end = e.act ? today : (e.term || today), c = e.con || null,
cx = c && c.type === 'F' && c.start ? endOf(c.start, +c.years) : null, self = this, yc = !c || !c.years ? 1 : (+c.years > 3 ? 'x' : +c.years), h, k;
function $(i) { return document.getElementById(i); }
function opt(v, t, cur) { return '<option value="' + v + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(T(t)) + '</option>'; }
function ny() { var v = $('ecoY').value === 'x' ? +$('ecoN').value : +$('ecoY').value; return v >= 1 && v <= 10 && Math.floor(v) === v ? v : 0; }
function sync() {
var f = $('ecoT').value === 'F', s = $('ecoS').value;
$('ecoYw').style.display = f ? '' : 'none'; $('ecoXw').style.display = f ? '' : 'none';
$('ecoN').style.display = $('ecoY').value === 'x' ? '' : 'none';
$('ecoX').value = f && s && ny() ? A.dmy(endOf(s, ny())) : '';
}
style();
h = '<div class="ec-grid2"><div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Identity and job')) + '</h3></div>'
+ A.row('ID or Iqama number', e.idno || '', e.act && !e.idno)
+ A.row('Job', A.nm(e.jobe, e.job)) + A.row('Department', A.nm(e.depte, e.dept))
+ A.row('Started', A.dmy(e.start)) + A.row(e.act ? 'Service' : 'Service until the end', A.span(e.start, end))
+ A.row('Birth date', A.dmy(e.birth), !e.birth) + A.row('Age', e.birth ? A.span(e.birth, today, true) : '') + '</div>';
h += '<div class="ec-sc"><div class="ec-sc-h"><h3>' + esc(T('Employment contract')) + '</h3>'
+ (e.conEd && !ED[e.code] ? '<button type="button" class="dl-btn" id="ecoE">' + esc(T('Edit')) + '</button>' : '') + '</div><div class="eco-s">' + esc(T('Labour office contract')) + '</div>';
if (ED[e.code]) {
h += '<div class="ec-form eco-f" style="margin-top:8px;padding-top:0;border-top:none"><div><label>' + esc(T('Contract type')) + '</label><select id="ecoT">' + opt('F', 'Fixed term', c ? c.type : 'F') + opt('U', 'Indefinite', c ? c.type : 'F')
+ '</select></div><div id="ecoYw"><label>' + esc(T('Contract period')) + '</label><select id="ecoY">' + opt(1, 'One year', yc) + opt(2, 'Two years', yc) + opt(3, 'Three years', yc) + opt('x', 'Other period', yc)
+ '</select><input type="number" id="ecoN" min="1" max="10" step="1" style="margin-top:6px" placeholder="' + esc(T('Number of years')) + '" value="' + (yc === 'x' ? +c.years : '') + '"></div>'
+ '<div><label>' + esc(T('Contract start')) + '</label><input type="date" id="ecoS" value="' + esc((c && c.start) || '') + '"></div>'
+ '<div id="ecoXw"><label>' + esc(T('Contract end')) + '</label><input type="text" id="ecoX" disabled></div>'
+ '<div class="w eco-b"><button type="button" class="dl-btn pri" id="ecoV">' + esc(T('Save')) + '</button><button type="button" class="dl-btn" id="ecoC">' + esc(T('Cancel')) + '</button><em id="ecoM"></em></div></div>';
} else if (!c) {
h += A.row('Contract type', e.act ? T('Not entered') : '', e.act);
} else {
h += A.row('Contract type', T(c.type === 'F' ? 'Fixed term' : 'Indefinite'))
+ (c.type === 'F' ? A.row('Contract period', yrs(c.years, T)) : '') + A.row('Contract start', A.dmy(c.start))
+ (cx ? A.row('Contract end', A.dmy(cx), e.act && cx < today) + A.row('Remaining', cx < today ? T('Ended') : A.span(today, cx), e.act && cx < today) : '')
+ (c.by ? '<div class="eco-h">' + esc(T('Last edit')) + ': ' + esc(c.by) + ' ' + A.DOT + ' <span dir="ltr">' + esc(c.at || '') + '</span></div>' : '');
}
h += '<div class="eco-s">' + esc(T('Leave settlement contract')) + '</div>' + A.row('Last renewal', A.dmy(e.renew)) + A.row('Contract ends', A.dmy(e.cend), e.act && e.cend && e.cend < today) + '</div>';
host.innerHTML = h + '</div>';
if ($('ecAl')) { $('ecAl').innerHTML = self.alerts(e, A); }
k = e.code;
if ($('ecoE')) { $('ecoE').onclick = function () { ED[k] = 1; self.draw(host, e, A); }; }
if ($('ecoT')) {
sync();
$('ecoT').onchange = sync; $('ecoY').onchange = sync; $('ecoS').onchange = sync; $('ecoN').oninput = sync;
$('ecoC').onclick = function () { ED[k] = 0; self.draw(host, e, A); };
$('ecoV').onclick = function () {
var t = $('ecoT').value, s = $('ecoS').value;
if (!s) { $('ecoM').textContent = T('Choose the contract start date'); return; }
if (t === 'F' && !ny()) { $('ecoM').textContent = T('The period is 1 to 10 years'); return; }
$('ecoV').disabled = true; $('ecoM').textContent = '';
A.ajax('EMPCARD_OV_AJAX', { x01: 'save', x02: k, x03: t, x04: t === 'F' ? String(ny()) : '', x05: s },
function (d) { e.con = d.con; ED[k] = 0; if (window.ecList) { window.ecList.reload(); } self.draw(host, e, A); },
function (m) { if ($('ecoV')) { $('ecoV').disabled = false; $('ecoM').textContent = T(m); } });
};
}
} };
}());

});
