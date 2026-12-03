window.addEventListener("DOMContentLoaded",function(){
(function () {
var USERS   = typeof APEX_USERS_DATA   !== 'undefined' ? APEX_USERS_DATA   : [];
var SYS     = typeof APEX_SYSTEM_USERS !== 'undefined' ? APEX_SYSTEM_USERS : [];
var GROUPS  = typeof APEX_GROUPS       !== 'undefined' ? APEX_GROUPS       : [];
var REPORTS = typeof APEX_REPORTS      !== 'undefined' ? APEX_REPORTS      : [];
var SEP = ' ' + String.fromCharCode(8250) + ' ', DASH = String.fromCharCode(8211);
var TYPES = [['O', 'Office'], ['W', 'Warehouse'], ['S', 'Salesman']], AR = window.JM_LANG === 'AR';
function idxOf(a, v) { for (var i = 0; i < a.length; i++) if (a[i] === v) return i; return -1; }
function hasVal(a, v) { return idxOf(a, v) !== -1; }
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function each(list, fn) { Array.prototype.forEach.call(list, fn); }
var SVG = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
var I_EYE   = '<svg width="16" height="16" ' + SVG + '><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
var I_EYEOFF = '<svg width="16" height="16" ' + SVG + '><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
var I_EDIT  = '<svg width="15" height="15" ' + SVG + '><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>';
var I_KEY   = '<svg width="15" height="15" ' + SVG + '><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path></svg>';
var I_COPY  = '<svg width="15" height="15" ' + SVG + '><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
var I_DEL   = '<svg width="15" height="15" ' + SVG + '><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
var I_LOCK  = '<svg width="13" height="13" ' + SVG + '><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
var I_OK    = '<svg width="16" height="16" ' + SVG.replace('"2"', '"2.6"') + '><polyline points="20 6 9 17 4 12"></polyline></svg>';
var MODULES = [], REP = {}, GRP = {}, SYSN = {};
var OPS = ['PREPAID ENTRIES', 'BANK RECONCILIATION', 'BANK LOANS', 'VEHICLE CARDS', 'TARGET SETUP', 'SALES COMMISSION', 'CRM VISITS', 'CUSTOMER PAPERS', 'SHIPMENT FILES', 'PRICE ADJUSTMENT', 'DELIVERY CONFIRMATION', 'SAUDI RECOVERY', 'USER MANAGEMENT'];
REPORTS.forEach(function (r) { r.up = String(r.name).toUpperCase(); if (r.module === 'Finance') r.module = 'Accounting'; r.op = r.ops ? r.ops === 'Y' : hasVal(OPS, r.up); REP[r.up] = r; if (!hasVal(MODULES, r.module)) MODULES.push(r.module); });
GROUPS.forEach(function (g) { GRP[String(g.passNum)] = g.desc || ''; });
SYS.forEach(function (s) { SYSN[String(s.code)] = s.name || ''; });
function splitCsv(s) { if (!s) return []; if (Object.prototype.toString.call(s) === '[object Array]') return s; return String(s).split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
function yn(v) { return v === 'Y' || v === true; }
function tName(k) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i][0] === k) return TYPES[i][1]; return ''; }
function norm(u) {
u.code = String(u.code);
if (u.nameEn === undefined) { u.nameEn = u.name || ''; if (AR && u.nameAr) u.name = u.nameAr; }
u.isAdmin = String(u.role || '').toUpperCase() === 'ADMIN';
u.role = u.isAdmin ? 'Admin' : 'Normal';
u.seeCost = yn(u.seeCost); u.seeEntry = yn(u.seeEntry); u.allReports = yn(u.allReports); u.canRefresh = yn(u.canRefresh); u.locked = yn(u.locked);
u.tp = tName(String(u.userType || '').toUpperCase()) ? String(u.userType).toUpperCase() : '';
u.grpList = splitCsv(u.groups);
u.groupName = u.grpList.map(function (g) { return GRP[g] || g; }).join(' ');
u.repList = splitCsv(u.reports);
u.repUp = u.repList.map(function (n) { return n.toUpperCase(); });
return u;
}
USERS.forEach(norm);
function userByCode(c) { for (var i = 0; i < USERS.length; i++) if (USERS[i].code === String(c)) return USERS[i]; return null; }
var toastT = null;
function toast(msg) {
var t = $('umToast'); t.textContent = msg; t.classList.add('on');
clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2600);
}
var qry = '', show = '', sortK = 'code', sortD = 1;
function userOk(u) {
var q = qry.toLowerCase();
if (q && u.code.toLowerCase().indexOf(q) === -1 && (String(u.name || '') + ' ' + String(u.nameEn || '') + ' ' + String(u.nameAr || '')).toLowerCase().indexOf(q) === -1 && String(u.groupName || '').toLowerCase().indexOf(q) === -1) return false;
return !show || u.tp === show;
}
function repCell(u) {
var html, nr = 0, nm = 0, tip = [], unk = 0;
if (u.isAdmin || u.allReports) return '<span class="um-chip">All reports</span>' + (!u.isAdmin && hasVal(u.repUp, 'USER MANAGEMENT') ? '<span class="um-chip">User Management</span>' : '');
if (!u.repList.length) return '<span class="um-chip plain">No reports</span>';
MODULES.forEach(function (m) {
var n = u.repUp.filter(function (x) { return REP[x] && REP[x].module === m; }).length;
if (n) { nr += n; nm++; tip.push(m + ' ' + n); }
});
u.repUp.forEach(function (x) { if (!REP[x]) unk++; });
html = nr ? '<span class="um-chip" title="' + esc(tip.join(', ')) + '">' + nr + (nr === 1 ? ' report' : ' reports') + '<small>' + nm + (nm === 1 ? ' module' : ' modules') + '</small></span>' : '';
if (unk) html += '<span class="um-chip plain">Not in catalogue<small>' + unk + '</small></span>';
return html;
}
function sortVal(u, k) {
var n;
if (k === 'code') { n = parseInt(u.code, 10); return isNaN(n) ? 1e12 : n; }
if (k === 'name') return String(u.name || '').toLowerCase();
if (k === 'tp') return u.tp ? idxOf(['O', 'W', 'S'], u.tp) : 9;
if (k === 'role') return u.isAdmin ? 0 : 1;
if (k === 'grp') return u.isAdmin || !u.grpList.length ? '' : String(GRP[u.grpList[0]] || u.grpList[0]).toLowerCase();
if (k === 'reps') return u.isAdmin || u.allReports ? 9999 : u.repList.length;
if (k === 'cost') return u.isAdmin || u.seeCost ? 1 : 0;
if (k === 'ent') return u.isAdmin || u.seeEntry ? 1 : 0;
return u.isAdmin || u.canRefresh ? 1 : 0;
}
function render() {
var c = { O: 0, W: 0, S: 0 }, tabs, cols, rows, html = '', yes = '<span class="um-yes">' + I_OK + '</span>', no = '<span class="um-no">' + DASH + '</span>';
USERS.forEach(function (u) { if (u.tp) c[u.tp]++; });
tabs = [['', 'All', USERS.length]].concat(TYPES.map(function (t) { return [t[0], t[1], c[t[0]]]; }));
$('fTabs').innerHTML = tabs.map(function (t) { return '<button type="button" class="lvl-btn' + (show === t[0] ? ' active' : '') + '" data-v="' + t[0] + '"><span>' + t[1] + '</span><small>' + t[2] + '</small></button>'; }).join('');
each($('fTabs').children, function (b) { b.addEventListener('click', function () { show = b.getAttribute('data-v'); render(); }); });
cols = [['code', 'CODE', ''], ['name', 'USER', ''], ['tp', 'TYPE', ''], ['role', 'ROLE', ''], ['grp', 'DATA GROUP', ''], ['reps', 'REPORTS', ''], ['cost', 'COST', 'c-yn'], ['ent', 'ENTRIES', 'c-yn'], ['refr', 'REFRESH', 'c-yn']];
$('tHead').innerHTML = '<tr>' + cols.map(function (k) { return '<th class="' + k[2] + (sortK === k[0] ? ' sorted' + (sortD < 0 ? ' desc' : '') : '') + '" data-k="' + k[0] + '">' + k[1] + '</th>'; }).join('') + '<th class="c-act">ACTIONS</th></tr>';
each($('tHead').querySelectorAll('th[data-k]'), function (th) {
th.addEventListener('click', function () {
var k = th.getAttribute('data-k');
if (sortK === k) sortD = -sortD; else { sortK = k; sortD = hasVal(['code', 'name', 'grp', 'tp', 'role'], k) ? 1 : -1; }
render();
});
});
rows = USERS.filter(userOk).sort(function (a, b) {
var x = sortVal(a, sortK), y = sortVal(b, sortK);
return x === y ? sortVal(a, 'code') - sortVal(b, 'code') : (x < y ? -1 : 1) * sortD;
});
rows.forEach(function (u) {
var main = u.code === '0';
var grp = u.isAdmin || !u.grpList.length ? '<span class="um-chip plain">No restriction</span>'
: '<span class="um-chip" title="' + esc(u.grpList.map(function (g) { return g + ' ' + (GRP[g] || ''); }).join(', ')) + '"><span data-no-i18n>' + esc(GRP[u.grpList[0]] || u.grpList[0]) + '</span>' + (u.grpList.length > 1 ? '<small>+' + (u.grpList.length - 1) + '</small>' : '') + '</span>';
html += '<tr class="u-row" data-c="' + esc(u.code) + '"><td class="c-code">' + esc(u.code) + '</td>' +
'<td class="c-name">' + esc(u.name || u.code) + (main ? '<span class="um-main" title="Main administrator">' + I_LOCK + '</span>' : '') + '</td>' +
'<td>' + (u.tp ? '<span class="um-chip">' + tName(u.tp) + '</span>' : no) + '</td>' +
'<td><span class="um-chip' + (u.isAdmin ? ' adm' : ' plain') + '">' + u.role + '</span>' + (u.locked ? '<span class="um-chip bad" title="' + (main ? 'Locked after 5 wrong attempts. Unlocked only from the database.' : 'Locked after 5 wrong attempts. Set a new password to unlock.') + '">Locked</span>' : '') + '</td>' +
'<td>' + grp + '</td><td>' + repCell(u) + '</td>' +
'<td class="c-yn">' + (u.isAdmin || u.seeCost ? yes : no) + '</td><td class="c-yn">' + (u.isAdmin || u.seeEntry ? yes : no) + '</td><td class="c-yn">' + (u.isAdmin || u.canRefresh ? yes : no) + '</td>' +
'<td class="c-act"><button type="button" class="um-act" data-a="edit" title="Edit">' + I_EDIT + '</button><button type="button" class="um-act" data-a="key" title="Set password">' + I_KEY + '</button>' +
'<button type="button" class="um-act" data-a="copy" title="New user with the same access">' + I_COPY + '</button>' +
(main ? '<span class="um-act off" title="The main administrator cannot be deleted">' + I_DEL + '</span>' : '<button type="button" class="um-act del" data-a="del" title="Remove from the dashboard">' + I_DEL + '</button>') + '</td></tr>';
});
$('tBody').innerHTML = html || '<tr><td colspan="10" class="empty">No user matches the search.</td></tr>';
each($('tBody').querySelectorAll('tr.u-row'), function (tr) {
tr.addEventListener('click', function (e) {
var b = e.target.closest ? e.target.closest('.um-act') : null, u = userByCode(tr.getAttribute('data-c')), a = b ? b.getAttribute('data-a') : 'edit';
if (!u || (b && !a)) return;
if (a === 'key') openPwd(u); else if (a === 'del') deleteUser(u); else openUser(a, u);
});
});
$('tableSub').textContent = rows.length + ' of ' + USERS.length + ' users';
}
$('fQ').addEventListener('input', function () { qry = this.value.trim(); render(); });
$('fQ').addEventListener('keydown', function (e) { if (e.key === 'Escape') { this.value = ''; qry = ''; render(); } });
function openUser(mode, u) { if (window.umEdit) window.umEdit.open(mode, u); }
$('addBtn').addEventListener('click', function () { openUser('add', null); });
function paintState(d, now) {
var n = $('umState'), bad = d.st === 'ERROR' || d.st === 'NONE';
n.className = 'um-state' + (bad ? ' bad' : '');
n.innerHTML = d.st === 'NONE' ? 'never synced' : (d.st === 'ERROR' ? 'sync failed' : 'Permissions synced') + ' <span class="n">' + esc(d.at) + '</span>';
n.title = d.st === 'NONE' ? '' : (d.st === 'ERROR' ? String(d.msg) : String(d.msg).replace('tables=', '') + ' tables, ' + d.rows + ' rows in ' + d.sec + ' s');
n.style.display = '';
}
function syncCall(run) {
var b = $('syncBtn'), s = b.querySelector('span');
function back() { b.disabled = false; s.textContent = 'Sync permissions'; }
if (run) { b.disabled = true; s.textContent = 'Syncing...'; }
apex.server.process('SYNC_PWD', { x01: run ? 'run' : 'get' }, {
success: function (d) {
back();
if (d.status !== 'success') { if (run) alert('Error: ' + d.message); return; }
paintState(d, run);
if (run && d.st !== 'ERROR') toast('Permissions synced');
},
error: function () { back(); if (run) alert('Sync request failed.'); }
});
}
$('syncBtn').addEventListener('click', function () { syncCall(true); });
syncCall(false);
function eyes() { each(document.querySelectorAll('.um-eye'), function (b) { b.innerHTML = $(b.getAttribute('data-eye')).type === 'password' ? I_EYE : I_EYEOFF; }); }
each(document.querySelectorAll('.um-eye'), function (b) {
b.addEventListener('click', function () { var i = $(b.getAttribute('data-eye')); i.type = i.type === 'password' ? 'text' : 'password'; eyes(); i.focus(); });
});
eyes();
var pwdUser = null;
function openPwd(u) {
pwdUser = u;
$('pwdWho').innerHTML = '<span class="um-chip plain">' + esc(u.code) + '</span><span data-no-i18n>' + esc(u.name || '') + '</span>';
$('inNew').value = ''; $('inNew').type = 'password'; eyes();
$('pwdOv').style.display = 'flex';
setTimeout(function () { $('inNew').focus(); }, 30);
}
function closePwd() { $('pwdOv').style.display = 'none'; }
$('pwdX').addEventListener('click', closePwd);
$('pwdNo').addEventListener('click', closePwd);
$('pwdOv').addEventListener('mousedown', function (e) { if (e.target === this) closePwd(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('pwdOv').style.display === 'flex') closePwd(); });
$('inNew').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('pwdOk').click(); } });
$('pwdOk').addEventListener('click', function () {
var p = $('inNew').value, b = this;
if (!p) { alert('Type the new password.'); return; }
b.disabled = true;
apex.server.process('SET_PASSWORD', { x01: pwdUser.code, x02: p }, {
success: function (d) {
b.disabled = false;
if (d.status !== 'success') { alert('Error: ' + d.message); return; }
if (pwdUser.code !== '0') { pwdUser.locked = false; render(); }
closePwd(); toast('Password set for ' + pwdUser.code + ' - ' + (pwdUser.name || '') + '. It must be changed at the next sign-in.');
},
error: function () { b.disabled = false; alert('Request failed.'); }
});
});
function deleteUser(u) {
if (!u || u.code === '0') return;
if (!confirm('Remove ' + u.code + ' - ' + (u.name || '') + ' from the dashboard?')) return;
apex.server.process('DELETE_USER', { x01: u.code }, {
success: function (d) {
if (d.status !== 'success') { alert('Error deleting: ' + d.message); return; }
USERS.splice(idxOf(USERS, u), 1); render(); toast('Removed ' + u.code);
}
});
}
var CTX = { USERS: USERS, SYS: SYS, GROUPS: GROUPS, REPORTS: REPORTS, MODULES: MODULES, GRP: GRP, SYSN: SYSN, TYPES: TYPES, SEP: SEP,
idxOf: idxOf, hasVal: hasVal, esc: esc, each: each, norm: norm, userByCode: userByCode, tName: tName, render: render, toast: toast, eyes: eyes };
if (window.umEdit) window.umEdit.init(CTX);
if (window.umGrant) window.umGrant.init(CTX);
render();
})();

});
