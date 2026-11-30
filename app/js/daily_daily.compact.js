window.addEventListener("DOMContentLoaded",function(){
(function () {
    var SM = null, LIST = [], T = null, seq = 0, ASOF = '';
    var SEP = String.fromCharCode(8250);
    var WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var COLS = [['Day', 0], ['Invoices', 1], ['Cash sales', 1], ['Credit sales', 1], ['Returns', 1], ['Net sales', 1]];
    function $(id) { return document.getElementById(id); }
    function tr(s) { return window.jmT ? window.jmT(s) : s; }
    function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
    function f2(n) { return (+n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function fi(n) { return (+n || 0).toLocaleString('en-US'); }
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
    function dmy(s) { return s.substr(8, 2) + '/' + s.substr(5, 2) + '/' + s.substr(0, 4); }
    function toDate(s) { return new Date(+s.substr(0, 4), +s.substr(5, 2) - 1, +s.substr(8, 2)); }
    function cd(c) { return String(c).split(',').join(' + '); }
    function smTxt() { return SM ? tr(SM.n) : ''; }
    function share(v, all) { var p = all > 0 ? Math.max(0, Math.min(100, v / all * 100)) : 0; return '<span class="k-bar"><i style="width:' + p.toFixed(1) + '%"></i></span><span class="k-pct">' + p.toFixed(1) + '%</span>'; }
    function perTxt() { var a = $('dyFrom').value, b = $('dyTo').value; return a === b ? dmy(a) : dmy(a) + ' - ' + dmy(b); }
    function num(v) { return '<span>' + f2(v) + '</span>'; }
    function zero(v) { return Math.round(v * 100) ? num(v) : '<span class="dy-z">&mdash;</span>'; }
    function paren(v) { return Math.round(v * 100) ? '<span>(' + f2(Math.abs(v)) + ')</span>' : '<span class="dy-z">&mdash;</span>'; }
    function call(o, ok, bad) { apex.server.process('SALES_DOC_AJAX', o, { dataType: 'json', success: ok, error: bad }); }
    function msg(t) {
        T = null;
        $('tableLoader').textContent = t; $('tableLoader').style.display = '';
        $('tableHead').innerHTML = ''; $('tableBody').innerHTML = ''; $('tableSub').innerHTML = '';
        $('dyKpis').style.display = 'none'; $('exportBox').style.display = 'none';
    }
    function quick(q) {
        var d = new Date(), a, b = iso(d), o = $('dyQuick').querySelectorAll('button'), i;
        if (q === 'M') { d.setDate(1); a = iso(d); }
        else if (q === 'P') { d.setDate(0); b = iso(d); d.setDate(1); a = iso(d); }
        else { a = b; }
        $('dyFrom').value = a; $('dyTo').value = b;
        for (i = 0; i < o.length; i++) { o[i].className = o[i].getAttribute('data-q') === q ? 'on' : ''; }
    }
    function defaults() {
        var d = new Date();
        $('dyTo').max = iso(d); $('dyFrom').max = iso(d);
        quick('M');
    }
    var inp = $('dySmInput'), box = $('dySmBox'), menu = $('dySmMenu'), clr = $('dySmClear'), hover = -1;
    function hl(v, t) {
        var k = t ? String(v).toUpperCase().indexOf(t.toUpperCase()) : -1;
        return k >= 0 ? esc(String(v).substr(0, k)) + '<mark>' + esc(String(v).substr(k, t.length)) + '</mark>' + esc(String(v).substr(k + t.length)) : esc(v);
    }
    function showMenu() {
        var t = box.className.indexOf('picked') >= 0 ? '' : inp.value.replace(/^\s+|\s+$/g, ''), u = t.toUpperCase(), h = '', i, r, n = 0;
        for (i = 0; i < LIST.length; i++) {
            r = LIST[i];
            if (t && (',' + r[0]).indexOf(',' + t) < 0 && String(r[1]).toUpperCase().indexOf(u) < 0) { continue; }
            h += '<div class="ss-option" data-i="' + i + '"><span dir="auto">' + hl(r[1], t) + '</span></div>';
            n++;
        }
        menu.innerHTML = n ? h : '<div class="ss-empty">No match</div>';
        hover = -1; menu.classList.add('open');
    }
    function pick(i) {
        SM = { c: String(LIST[i][0]), n: LIST[i][1] };
        inp.value = smTxt(); box.classList.add('picked'); clr.style.display = LIST.length > 1 ? 'block' : 'none'; menu.classList.remove('open');
        load();
    }
    function unpick() { SM = null; inp.value = ''; box.classList.remove('picked'); clr.style.display = 'none'; menu.classList.remove('open'); }
    inp.addEventListener('focus', function () { if (LIST.length > 1) { inp.select(); showMenu(); } });
    inp.addEventListener('input', function () { box.classList.remove('picked'); showMenu(); });
    inp.addEventListener('keydown', function (e) {
        var o = menu.querySelectorAll('.ss-option'), i;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!menu.classList.contains('open')) { showMenu(); o = menu.querySelectorAll('.ss-option'); }
            if (!o.length) { return; }
            hover = e.key === 'ArrowDown' ? Math.min(hover + 1, o.length - 1) : Math.max(hover - 1, 0);
            for (i = 0; i < o.length; i++) { o[i].classList.remove('active'); }
            o[hover].classList.add('active'); o[hover].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            e.preventDefault();
            i = hover >= 0 ? o[hover] : o[0];
            if (i && menu.classList.contains('open')) { pick(+i.getAttribute('data-i')); inp.blur(); }
        } else if (e.key === 'Escape') { menu.classList.remove('open'); if (SM) { inp.value = smTxt(); box.classList.add('picked'); } }
    });
    menu.addEventListener('mousedown', function (e) {
        var o = e.target.closest('.ss-option');
        if (o) { e.preventDefault(); pick(+o.getAttribute('data-i')); inp.blur(); }
    });
    clr.addEventListener('click', function () { unpick(); msg('Choose the salesman'); inp.focus(); });
    document.addEventListener('click', function (e) {
        if (box.contains(e.target)) { return; }
        menu.classList.remove('open');
        if (SM) { inp.value = smTxt(); box.classList.add('picked'); } else { inp.value = ''; }
    });
    function build(d) {
        var a = $('dyFrom').value, b = $('dyTo').value, m = {}, i, x, k, day, end = toDate(b), wd, on, net,
            S = { n: 0, nc: 0, nk: 0, nr: 0, cash: 0, credit: 0, ret: 0 }, t = { title: 'Days of the period', rows: [] };
        for (i = 0; i < (d.days || []).length; i++) { m[d.days[i][0]] = d.days[i]; }
        for (day = toDate(a); day <= end; day.setDate(day.getDate() + 1)) {
            k = iso(day); x = m[k]; wd = WD[day.getDay()];
            on = !!x && (+x[1] || +x[2] || +x[3]);
            if (!on) { t.rows.push({ off: true, date: k, wd: wd }); continue; }
            net = (+x[4] || 0) + (+x[5] || 0) + (+x[6] || 0);
            S.nc += +x[1] || 0; S.nk += +x[2] || 0; S.nr += +x[3] || 0; S.cash += +x[4] || 0; S.credit += +x[5] || 0; S.ret += +x[6] || 0;
            t.rows.push({ date: k, wd: wd, cnt: (+x[1] || 0) + (+x[2] || 0), cash: +x[4] || 0, credit: +x[5] || 0, ret: +x[6] || 0, net: net });
        }
        S.n = S.nc + S.nk; S.net = S.cash + S.credit + S.ret;
        t.S = S;
        return t;
    }
    function dayCell(r, drill) {
        return '<td class="dy-day">' + (drill ? '<span class="tw">&#9656;</span>' : '<span class="tw"></span>') + '<span class="dy-wd">' + r.wd + '</span><span class="dy-dt">' + dmy(r.date) + '</span></td>';
    }
    function render() {
        var t = T, S = t.S, h = '', i, r;
        $('tableHead').innerHTML = '<tr class="print-title-row"><th colspan="' + COLS.length + '">' + esc(printTitle()) + '</th></tr><tr>'
            + COLS.map(function (c) { return '<th' + (c[1] ? ' class="num"' : '') + '>' + c[0] + '</th>'; }).join('') + '</tr>';
        for (i = 0; i < t.rows.length; i++) {
            r = t.rows[i];
            if (r.off) { h += '<tr class="dy-off">' + dayCell(r, false) + '<td class="dy-none" colspan="' + (COLS.length - 1) + '">No sales invoices</td></tr>'; continue; }
            h += '<tr class="drill-row" data-i="' + i + '">' + dayCell(r, true) + '<td class="num"><span>' + fi(r.cnt) + '</span></td><td class="num">' + zero(r.cash) + '</td><td class="num">' + zero(r.credit) + '</td>'
               + '<td class="num dy-ret">' + paren(r.ret) + '</td><td class="num dy-net">' + num(r.net) + '</td></tr>';
        }
        h += '<tr class="total-row"><td>Period total</td><td class="num"><span>' + fi(S.n) + '</span></td><td class="num">' + num(S.cash) + '</td><td class="num">' + num(S.credit) + '</td>'
           + '<td class="num dy-ret">' + paren(S.ret) + '</td><td class="num dy-net">' + num(S.net) + '</td></tr>';
        $('tableBody').innerHTML = h;
        $('tableLoader').style.display = 'none';
        $('tableSub').innerHTML = '<span class="crumb">' + esc(smTxt()) + '</span><span class="crumb-sep">' + SEP + '</span><span class="crumb crumb-last">' + perTxt() + '</span>';
        $('kNet').innerHTML = num(S.net); $('kNetS').innerHTML = '<span>' + fi(S.n) + '</span><span>invoices</span>';
        $('kCash').innerHTML = num(S.cash); $('kCashS').innerHTML = '<span>' + fi(S.nc) + '</span><span>invoices</span>' + share(S.cash, S.cash + S.credit);
        $('kCredit').innerHTML = num(S.credit); $('kCreditS').innerHTML = '<span>' + fi(S.nk) + '</span><span>invoices</span>' + share(S.credit, S.cash + S.credit);
        $('kRet').innerHTML = paren(S.ret); $('kRetS').innerHTML = '<span>' + fi(S.nr) + '</span><span>documents</span>';
        $('dyKpis').style.display = ''; $('exportBox').style.display = '';
        buildPrintFilters();
    }
    function load() {
        var a = $('dyFrom').value, b = $('dyTo').value, x, my = ++seq, c;
        if (!SM) { msg('Choose the salesman'); return; }
        if (!a || !b) { msg('Choose the period'); return; }
        if (a > b) { x = a; a = b; b = x; $('dyFrom').value = a; $('dyTo').value = b; }
        if ((toDate(b) - toDate(a)) / 864e5 > 366) { msg('Choose a period of one year or less'); return; }
        msg('Loading...');
        c = SM.c;
        call({ x01: 'days', x02: a, x03: b, x04: c }, function (d) {
            if (my !== seq || !SM || SM.c !== c) { return; }
            if (!d || d.error) { msg(d && d.error === 'not allowed' ? 'Not allowed' : 'Could not load the sales'); return; }
            ASOF = d.now || '';
            $('asOfLine').textContent = 'Live data' + (ASOF ? ' - ' + ASOF : '');
            T = build(d); render();
        }, function () { if (my === seq) { msg('Could not reach the server. Try again.'); } });
    }
    function offQuick() { var o = $('dyQuick').querySelectorAll('button'), i; for (i = 0; i < o.length; i++) { o[i].className = ''; } }
    $('dyFrom').addEventListener('change', function () { offQuick(); load(); });
    $('dyTo').addEventListener('change', function () { offQuick(); load(); });
    $('dyQuick').addEventListener('click', function (e) {
        var q = e.target.getAttribute ? e.target.getAttribute('data-q') : null;
        if (q) { quick(q); load(); }
    });
    $('tableBody').addEventListener('click', function (e) {
        var row = e.target.closest('tr.drill-row'), r = row && T ? T.rows[+row.getAttribute('data-i')] : null;
        if (r && window.salesDoc) { window.salesDoc.list({ from: r.date, to: r.date, sm: SM.c }, { crumb: ['Daily Sales'] }); }
    });
    $('resetBtn').addEventListener('click', function () {
        defaults();
        if (LIST.length > 1) { unpick(); msg('Choose the salesman'); inp.focus(); } else { load(); }
    });
    function nowTxt() { var d = new Date(); return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
    function printTitle() { return 'Co. Dashboard | Daily Sales | ' + perTxt() + ' | Printed ' + nowTxt(); }
    function buildPrintFilters() {
        $('printFilters').innerHTML = ['<b>Salesman:</b> ' + esc(smTxt()), '<b>Period:</b> ' + perTxt(), '<b>Scope:</b> ' + esc(smTxt())].join('<span class="pf-sep">|</span>');
    }
    function fileName() { return 'Daily_Sales_' + (SM ? SM.c.split(',').join('_') : '') + '_' + $('dyFrom').value + '_' + $('dyTo').value; }
    function printTable() {
        var th = document.querySelector('#printTablePanel .print-title-row th'), orig = document.title;
        function restore() { document.title = orig; document.body.classList.remove('print-mode-table'); window.removeEventListener('afterprint', restore); }
        if (!T) { return; }
        if (th) { th.textContent = printTitle(); }
        document.title = fileName();
        document.body.classList.add('print-mode-table');
        window.addEventListener('afterprint', restore);
        window.print();
    }
    function excel() {
        var head = [], lines = [], w = '<cols>', W = [30, 11, 16, 16, 16, 16], i, r, S;
        if (!T || !window.svXlsx) { return; }
        S = T.S;
        for (i = 0; i < COLS.length; i++) { head.push(tr(COLS[i][0])); w += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + W[i] + '" customWidth="1"/>'; }
        for (i = 0; i < T.rows.length; i++) {
            r = T.rows[i];
            if (r.off) { lines.push([[tr(r.wd) + ' ' + dmy(r.date), 0], [tr('No sales invoices'), 0], ['', 0], ['', 0], ['', 0], ['', 0]]); continue; }
            lines.push([[tr(r.wd) + ' ' + dmy(r.date), 0], [r.cnt, 0], [r.cash, 5], [r.credit, 5], [r.ret, 5], [r.net, 5]]);
        }
        lines.push([[tr('Period total'), 4], [S.n, 0], [S.cash, 5], [S.credit, 5], [S.ret, 5], [S.net, 5]]);
        window.svXlsx.save(tr('Daily Sales') + ' - ' + smTxt() + ' - ' + perTxt() + (ASOF ? ' - ' + ASOF : ''), head, lines, w + '</cols>', fileName() + '.xlsx', 'Daily');
    }
    if (window.jmExport) { window.jmExport.attach($('exportBox'), { pdf: printTable, excel: window.svXlsx ? excel : null }); }
    defaults();
    msg('Loading...');
    call({ x01: 'sl' }, function (d) {
        if (!d || d.error) { msg(d && d.error === 'not allowed' ? 'Not allowed' : 'Could not load the salesmen'); return; }
        LIST = d.rows || [];
        if (LIST.length === 1) { inp.readOnly = true; pick(0); return; }
        msg(LIST.length ? 'Choose the salesman' : 'No salesmen in your data group');
    }, function () { msg('Could not reach the server. Try again.'); });
}());

});
