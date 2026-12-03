window.umEdit = (function () {
var C = null, F = null, snap = '', saving = false, CR = ['chCe', 'chCa', 'chCp', 'chTe', 'chTa'];
var SVG = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
var I_USER = '<svg width="30" height="30" ' + SVG + '><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
function $(id) { return document.getElementById(id); }
function match(q, a, b) { return !q || String(a).toLowerCase().indexOf(q) !== -1 || String(b || '').toLowerCase().indexOf(q) !== -1; }
function menu(input, box, getItems, rowHtml, onPick, opts) {
var items = [], act = -1;
opts = opts || {};
function close() { box.style.display = 'none'; box.innerHTML = ''; items = []; act = -1; }
function paint() {
var html = '', a;
if (!items.length) { box.innerHTML = '<div class="ss-empty">No match</div>'; box.style.display = 'block'; return; }
items.forEach(function (it, i) { html += '<div class="ss-option' + (i === act ? ' active' : '') + '" data-i="' + i + '">' + rowHtml(it) + '</div>'; });
box.innerHTML = html; box.style.display = 'block';
C.each(box.querySelectorAll('.ss-option'), function (el) {
el.addEventListener('mousedown', function (e) { e.preventDefault(); pick(parseInt(el.getAttribute('data-i'), 10)); });
});
a = box.querySelector('.ss-option.active');
if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest' });
}
function pick(i) { if (i < 0 || i >= items.length) return; onPick(items[i]); if (opts.multi) { act = i; paint(); } else close(); }
function refresh() {
var q = opts.picked && opts.picked() ? '' : input.value.trim().toLowerCase();
items = getItems(q).slice(0, 80); act = items.length ? 0 : -1; paint();
}
input.addEventListener('focus', function () { if (!input.readOnly) refresh(); });
input.addEventListener('input', function () { if (input.readOnly) return; if (opts.onType) opts.onType(); refresh(); });
input.addEventListener('blur', function () { setTimeout(close, 120); });
input.addEventListener('keydown', function (e) {
if (input.readOnly) return;
if (box.style.display !== 'block' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { refresh(); e.preventDefault(); return; }
if (e.key === 'ArrowDown') { if (items.length) { act = (act + 1) % items.length; paint(); } e.preventDefault(); }
else if (e.key === 'ArrowUp') { if (items.length) { act = (act - 1 + items.length) % items.length; paint(); } e.preventDefault(); }
else if (e.key === 'Enter') { if (box.style.display === 'block' && items.length) pick(act < 0 ? 0 : act); e.preventDefault(); }
else if (e.key === 'Escape') { if (box.style.display === 'block') { close(); e.stopPropagation(); } }
});
}
function state() {
var r = [], k;
for (k in F.reps) { if (F.reps.hasOwnProperty(k)) r.push(k); }
return JSON.stringify([F.code, F.role, F.tp, $('inPwd').value, F.grp, F.all, F.cost, F.ent, F.refr, F.cr, F.crm, r.sort()]);
}
function fill(u) {
F.role = u && u.isAdmin ? 'Admin' : 'Normal'; F.tp = u ? u.tp : '';
F.grp = u ? u.grpList.slice() : []; F.all = !!(u && u.allReports); F.cost = !!(u && u.seeCost); F.ent = !!(u && u.seeEntry); F.refr = !!(u && u.canRefresh);
F.cr = (u && /^[YN]{5}$/.test(u.commRights || '')) ? u.commRights : 'NNNNN';
F.crm = (u && /^[PBG]$/.test(u.crmKind || '')) ? u.crmKind : 'P';
F.reps = {};
if (u) u.repUp.forEach(function (x) { F.reps[x] = 1; });
}
function fName() {
var u = F.code ? C.userByCode(F.code) : null;
return F.code ? ((u && u.name) || C.SYSN[F.code] || F.code) : 'New user';
}
function open(mode, u) {
if (!C) return;
F = { mode: mode, code: mode === 'edit' ? u.code : '', src: u };
fill(u);
$('inCode').readOnly = mode === 'edit';
$('inCode').value = mode === 'edit' ? u.code + ' - ' + (u.name || '') : '';
$('inPwd').value = ''; $('inPwd').type = 'password'; $('inCopy').value = ''; $('inGrp').value = '';
$('fgCopy').style.display = mode === 'add' ? '' : 'none';
$('edTitle').textContent = mode === 'edit' ? 'Edit user' : (mode === 'copy' ? 'New user with the access of ' + u.code : 'Add user');
$('lbPwd').textContent = mode === 'edit' ? 'Password (blank = keep the current one)' : 'Password';
$('umList').style.display = 'none'; $('umEdit').style.display = '';
paint(); snap = state(); window.scrollTo(0, 0);
}
function close() { $('umEdit').style.display = 'none'; $('umList').style.display = ''; F = null; C.render(); }
function paint() {
var adm, total = 0, html = '', src;
if (!F) return;
adm = F.role === 'Admin';
C.each($('inRole').children, function (b) { b.classList.toggle('active', b.getAttribute('data-v') === F.role); });
C.each($('inType').children, function (b) { b.classList.toggle('active', b.getAttribute('data-v') === F.tp); });
C.each($('inCrm').children, function (b) { b.classList.toggle('active', b.getAttribute('data-v') === F.crm); });
$('fgCrm').style.display = F.tp === 'S' ? '' : 'none';
$('edAccess').style.display = adm ? 'none' : ''; $('edAdmin').style.display = adm ? '' : 'none';
F.grp.forEach(function (g, i) {
html += '<span class="um-gc"><span data-no-i18n>' + C.esc(C.GRP[g] || g) + '</span><small>' + C.esc(g) + '</small>' +
(i === 0 ? '<span class="df">Default</span>' : '<button type="button" data-df="' + C.esc(g) + '">Make default</button>') +
'<button type="button" class="rm" data-rm="' + C.esc(g) + '" title="Remove">&times;</button></span>';
});
$('grpChips').innerHTML = html;
C.each($('grpChips').querySelectorAll('[data-rm]'), function (b) { b.addEventListener('click', function () { F.grp.splice(C.idxOf(F.grp, b.getAttribute('data-rm')), 1); paint(); }); });
C.each($('grpChips').querySelectorAll('[data-df]'), function (b) { b.addEventListener('click', function () { var g = b.getAttribute('data-df'); F.grp.splice(C.idxOf(F.grp, g), 1); F.grp.unshift(g); paint(); }); });
$('grpHint').textContent = !F.grp.length ? 'No group = no restriction (same as the managers group 0)' : (F.grp.length === 1 ? (F.grp[0] === '0' ? 'Managers group: no restriction' : 'Only the salesmen and customers of this group') : 'The user switches between the groups from the sidebar');
[['chAll', 'all'], ['chCost', 'cost'], ['chEnt', 'ent'], ['chRefr', 'refr']].forEach(function (p) { $(p[0]).checked = F[p[1]]; $(p[0]).parentNode.classList.toggle('on', F[p[1]]); });
CR.forEach(function (id, i) { var on = F.cr.charAt(i) === 'Y'; $(id).checked = on; $(id).parentNode.classList.toggle('on', on); });
html = '';
C.MODULES.forEach(function (md) {
var reps = C.REPORTS.filter(function (r) { return r.module === md; }), n = 0, rows = '';
var part = null;
reps.sort(function (a, b) { return (a.op ? 0 : 1) - (b.op ? 0 : 1); });
reps.forEach(function (r) {
var forced = F.all && r.inAll === 'Y', on = forced || !!F.reps[r.up];
if (on) n++;
if (part !== !!r.op) { part = !!r.op; rows += '<div class="sh ' + (part ? 'is-ops' : 'is-rep') + '">' + (part ? 'Operations' : 'Reports and analysis') + '</div>'; }
rows +='<div class="rc' + (on ? ' on' : '') + (forced ? ' dis' : '') + '" data-r="' + C.esc(r.up) + '"><span class="um-tick' + (on ? ' on' : '') + '"></span><span>' + C.esc(r.name) + '</span></div>';
});
total += n;
html += '<div class="um-mod m-' + String(md).toLowerCase().replace(/[^a-z].*$/, '') + '"><div class="mh" data-m="' + C.esc(md) + '"><span class="um-tick' + (n === reps.length ? ' on' : (n ? ' mid' : '')) + '"></span><span>' + C.esc(md) + '</span><small>' + n + ' / ' + reps.length + '</small></div>' + rows + '</div>';
});
$('repMods').innerHTML = html;
C.each($('repMods').querySelectorAll('.rc'), function (el) {
el.addEventListener('click', function () {
var r = el.getAttribute('data-r');
if (el.classList.contains('dis')) return;
if (F.reps[r]) delete F.reps[r]; else F.reps[r] = 1;
paint();
});
});
C.each($('repMods').querySelectorAll('.mh'), function (el) {
el.addEventListener('click', function () {
var reps = C.REPORTS.filter(function (r) { return r.module === el.getAttribute('data-m') && !(F.all && r.inAll === 'Y'); }), allOn = reps.length > 0;
reps.forEach(function (r) { if (!F.reps[r.up]) allOn = false; });
reps.forEach(function (r) { if (allOn) delete F.reps[r.up]; else F.reps[r.up] = 1; });
paint();
});
});
$('repCnt').textContent = total + ' of ' + C.REPORTS.length;
src = F.code ? C.userByCode(F.code) : null;
function yn(v) { return '<b class="' + (adm || v ? 'y' : '') + '">' + (adm || v ? 'Yes' : 'No') + '</b>'; }
$('edSide').innerHTML = '<div class="um-av">' + I_USER + '</div><div class="nm"' + (F.code ? ' data-no-i18n' : '') + '>' + C.esc(fName()) + '</div><div class="cd">' + (C.esc(F.code) || '&nbsp;') + '</div>' +
(F.tp ? '<span class="um-chip">' + C.tName(F.tp) + '</span>' : '') + (F.tp === 'S' && F.crm !== 'P' ? '<span class="um-chip">' + (F.crm === 'G' ? 'Government visits' : 'Private and government') + '</span>' : '') + '<span class="um-chip' + (adm ? ' adm' : ' plain') + '">' + (adm ? 'Admin' : 'Normal') + '</span>' + (src && src.locked ? '<span class="um-chip bad">Locked</span>' : '') +
'<div class="um-sum"><div><span>Data groups</span><b>' + (adm || !F.grp.length ? 'No restriction' : F.grp.length) + '</b></div>' +
'<div><span>Reports</span><b>' + (adm || F.all ? 'All reports' : total + ' of ' + C.REPORTS.length) + '</b></div>' +
'<div><span>See cost</span>' + yn(F.cost) + '</div><div><span>See entries</span>' + yn(F.ent) + '</div><div><span>Refresh data</span>' + yn(F.refr) + '</div></div>';
C.eyes();
}
function save() {
var code, typed, role, adm, all, reps = [], sentPwd, isNew, px;
if (saving || !F) return;
code = F.code;
if (!code) {
typed = $('inCode').value.trim().split(' - ')[0].trim();
if (typed && C.SYSN[typed] !== undefined && !C.userByCode(typed)) code = typed;
}
if (!code) { alert('Pick the user from the list.'); $('inCode').focus(); return; }
if (F.mode !== 'edit' && !$('inPwd').value) { alert('A password is required for a new user.'); $('inPwd').focus(); return; }
if (!F.tp) { alert('Pick the user type.'); return; }
if ($('inGrp').value.trim()) { alert('Pick the group from the list to add it, or clear the group field.'); $('inGrp').focus(); return; }
role = F.role; adm = role === 'Admin'; all = !adm && F.all;
C.REPORTS.forEach(function (r) { if (F.reps[r.up] && (!all || r.inAll !== 'Y')) reps.push(r.name); });
if (!adm && !all && !reps.length && !confirm('This user will have no report at all. Save anyway?')) return;
saving = true; $('saveBtn').disabled = true;
sentPwd = !!$('inPwd').value; isNew = !C.userByCode(code);
px = { x01: code, x02: $('inPwd').value, x03: F.grp.join(','), x04: role, x05: reps.join(','), x06: !adm && F.cost ? 'Y' : 'N', x07: all ? 'Y' : 'N', x08: !adm && F.refr ? 'Y' : 'N', x09: F.tp, x10: !adm && F.ent ? 'Y' : 'N', x11: adm ? 'NNNNN' : F.cr, x12: F.tp === 'S' ? F.crm : 'P' };
apex.server.process('SAVE_USER', px, {
success: function (d) {
var u;
saving = false; $('saveBtn').disabled = false;
if (d.status !== 'success') { alert('Error saving: ' + d.message); return; }
u = C.userByCode(code);
if (!u) { u = { code: code, name: C.SYSN[code] || code }; C.USERS.push(u); }
if (sentPwd && code !== '0') u.locked = false;
u.role = role; u.groups = px.x03; u.seeCost = px.x06; u.allReports = px.x07; u.canRefresh = px.x08; u.userType = px.x09; u.seeEntry = px.x10; u.commRights = px.x11; u.crmKind = px.x12; u.reports = d.reports || '';
C.norm(u);
close();
C.toast((isNew ? 'Added ' : 'Saved ') + u.code + ' - ' + (u.name || ''));
},
error: function (x) { saving = false; $('saveBtn').disabled = false; alert('Save failed: ' + (x && x.statusText ? x.statusText : 'network error')); }
});
}
function init(ctx) {
var ed = $('umEdit'), wrap = $('umWrap');
if (!ed || !wrap || C) return;
C = ctx;
wrap.appendChild(ed);
C.each($('inRole').children, function (b) { b.addEventListener('click', function () { F.role = b.getAttribute('data-v'); paint(); }); });
C.each($('inType').children, function (b) { b.addEventListener('click', function () { F.tp = b.getAttribute('data-v'); paint(); }); });
C.each($('inCrm').children, function (b) { b.addEventListener('click', function () { F.crm = b.getAttribute('data-v'); paint(); }); });
[['chAll', 'all'], ['chCost', 'cost'], ['chEnt', 'ent'], ['chRefr', 'refr']].forEach(function (p) { $(p[0]).addEventListener('change', function () { F[p[1]] = this.checked; paint(); }); });
CR.forEach(function (id, i) { $(id).addEventListener('change', function () { F.cr = F.cr.substring(0, i) + (this.checked ? 'Y' : 'N') + F.cr.substring(i + 1); paint(); }); });
$('repNone').addEventListener('click', function () { F.reps = {}; paint(); });
menu($('inCode'), $('mnCode'),
function (q) { return C.SYS.filter(function (s) { return !C.userByCode(s.code) && match(q, s.code, s.name); }); },
function (s) { return '<span class="ss-code">' + C.esc(s.code) + '</span><span>' + C.esc(s.name) + '</span>'; },
function (s) { F.code = String(s.code); $('inCode').value = s.code + ' - ' + (s.name || ''); paint(); },
{ onType: function () { if (F.code) { F.code = ''; paint(); } }, picked: function () { return !!F.code; } });
menu($('inGrp'), $('mnGrp'),
function (q) { return C.GROUPS.filter(function (g) { return match(q, g.passNum, g.desc); }); },
function (g) { var c = String(g.passNum), on = C.hasVal(F.grp, c); return '<span class="um-tick' + (on ? ' on' : '') + '"></span><span class="ss-code">' + C.esc(c) + '</span><span>' + C.esc(g.desc) + '</span>' + (on && F.grp[0] === c ? '<small>default</small>' : ''); },
function (g) { var c = String(g.passNum), i = C.idxOf(F.grp, c); if (i === -1) F.grp.push(c); else F.grp.splice(i, 1); paint(); },
{ multi: true });
menu($('inCopy'), $('mnCopy'),
function (q) { return C.USERS.filter(function (u) { return match(q, u.code, u.name) || match(q, u.groupName, ''); }); },
function (u) { return '<span class="ss-code">' + C.esc(u.code) + '</span><span>' + C.esc(u.name || '') + '</span><small>' + u.role + '</small>'; },
function (u) { $('inCopy').value = u.code + ' - ' + (u.name || ''); fill(u); paint(); C.toast('Access copied from ' + u.code + C.SEP + 'not saved yet'); },
{ picked: function () { return $('inCopy').value.indexOf(' - ') !== -1; } });
$('saveBtn').addEventListener('click', save);
$('cancelBtn').addEventListener('click', function () { if (state() !== snap && !confirm('Leave without saving the changes?')) return; close(); });
}
return { init: init, open: open, isOpen: function () { return !!F; } };
})();
