window.addEventListener("DOMContentLoaded",function(){
(function () {
    var CUST = null, ITEM = null, CLS = null, ROWS = [], OPEN = false, SHOW = 3, DU = '', CAP = 200;
    var SEP = String.fromCharCode(8250);
    function $(id) { return document.getElementById(id); }
    function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
    function f2(n) { return (+n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function fq(n) { return (+n || 0).toLocaleString('en-US', { maximumFractionDigits: 3 }); }
    function dmy(s) { var p = String(s || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : s; }
    function ym(d) { var m = d.getMonth() + 1; return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m; }
    function call(o, ok, bad) {
        apex.server.process('SALES_DOC_AJAX', o, { success: ok, error: bad || function () { msg('Could not reach the server. Try again.'); } });
    }
    function msg(t) {
        $('lpMsg').textContent = t; $('lpMsg').style.display = '';
        $('lpTableBox').style.display = 'none'; $('lpMoreBox').style.display = 'none';
    }
    function picker(key, cmd, onPick, args) {
        var box = $('lp' + key + 'Box'), inp = $('lp' + key + 'Input'), menu = $('lp' + key + 'Menu'), clr = $('lp' + key + 'Clear'), hover = -1, timer = null, seq = 0;
        function hl(v) {
            var t = inp.value.replace(/^\s+|\s+$/g, ''), k = String(v).toUpperCase().indexOf(t.toUpperCase());
            return t && k >= 0 ? esc(String(v).substr(0, k)) + '<mark>' + esc(String(v).substr(k, t.length)) + '</mark>' + esc(String(v).substr(k + t.length)) : esc(v);
        }
        function show(list) {
            menu.innerHTML = '<div class="ss-head"><span>' + (key === 'Cust' ? 'Customers' : 'Items') + '</span><b>' + list.length + (list.length >= CAP ? '+' : '') + '</b></div><div class="ss-list">' + (list.length ? list.map(function (r, i) {
                return '<div class="ss-option" data-i="' + i + '" data-c="' + esc(r[0]) + '" data-n="' + esc(r[1]) + '"><span class="ss-code">' + hl(r[0]) + '</span><span class="ss-name">' + hl(r[1]) + '</span></div>';
            }).join('') : '<div class="ss-empty">No match</div>') + '</div>' + (list.length >= CAP ? '<div class="ss-more">Type to narrow the list</div>' : '');
            hover = -1; menu.classList.add('open');
        }
        function run() {
            var t = inp.value.replace(/^\s+|\s+$/g, ''), my = ++seq, a = args ? args() : null;
            clearTimeout(timer);
            if (t.length < (a ? a.min : 2)) { menu.classList.remove('open'); return; }
            timer = setTimeout(function () {
                call({ x01: cmd, x02: t, x03: a ? a.x03 : '', x04: a ? a.x04 : '' }, function (d) { if (my === seq) { show((d && d.rows) || []); } },
                     function () { menu.innerHTML = '<div class="ss-empty">Search failed</div>'; menu.classList.add('open'); });
            }, t ? 300 : 0);
        }
        function pick(c, n) {
            inp.value = n; box.classList.add('picked'); clr.style.display = 'block'; menu.classList.remove('open');
            onPick({ c: c, n: n });
        }
        inp.addEventListener('input', function () { box.classList.remove('picked'); run(); });
        inp.addEventListener('focus', function () { if (args && args().min === 0 && !box.classList.contains('picked') && !menu.classList.contains('open')) { run(); } });
        inp.addEventListener('keydown', function (e) {
            var o = menu.querySelectorAll('.ss-option'), i;
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!o.length) { return; }
                hover = e.key === 'ArrowDown' ? Math.min(hover + 1, o.length - 1) : Math.max(hover - 1, 0);
                for (i = 0; i < o.length; i++) { o[i].classList.remove('active'); }
                o[hover].classList.add('active'); o[hover].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                i = hover >= 0 ? o[hover] : o[0];
                if (i) { pick(i.getAttribute('data-c'), i.getAttribute('data-n')); }
            } else if (e.key === 'Escape') { menu.classList.remove('open'); }
        });
        menu.addEventListener('click', function (e) {
            var o = e.target.closest('.ss-option');
            if (o) { pick(o.getAttribute('data-c'), o.getAttribute('data-n')); }
        });
        function clear() { seq++; clearTimeout(timer); inp.value = ''; box.classList.remove('picked'); clr.style.display = 'none'; menu.classList.remove('open'); }
        clr.addEventListener('click', function () { clear(); onPick(null); inp.focus(); });
        document.addEventListener('click', function (e) { if (!box.contains(e.target)) { menu.classList.remove('open'); } });
        clear.run = run;
        return clear;
    }
    function load() {
        ROWS = []; OPEN = false;
        $('lpScope').innerHTML = CUST || ITEM ? [CUST ? '<span' + (ITEM ? '' : ' class="crumb-last"') + '>' + esc(CUST.n) + '</span>' : '', ITEM ? '<span class="crumb-last">' + esc(ITEM.n) + '</span>' : ''].join(CUST && ITEM ? '<span class="crumb-sep">' + SEP + '</span>' : '') : '';
        if (!CUST || !ITEM) { msg(!CUST && !ITEM ? 'Choose the customer and the item' : (!CUST ? 'Choose the customer' : 'Choose the item')); return; }
        msg('Loading...');
        var c = CUST.c, it = ITEM.c;
        call({ x01: 'docs', x02: '2023-01', x03: ym(new Date()), x05: c, x06: it }, function (d) {
            var i, r, q, g, hs, disc, df, dq, un, out = [];
            if (!CUST || !ITEM || CUST.c !== c || ITEM.c !== it) { return; }
            if (!d || d.error) { msg(d && d.error === 'not allowed' ? 'Not allowed' : 'Could not load the invoices'); return; }
            df = d.scope && +d.scope.df > 0 ? +d.scope.df : 1; DU = (d.scope && d.scope.du) || '';
            for (i = (d.docs || []).length - 1; i >= 0; i--) {
                r = d.docs[i];
                if (r[5] === 1) { continue; }
                q = +r[15] || 0; g = +r[16] || 0;
                hs = +r[11] ? (+r[13] || 0) * g / +r[11] : 0;
                disc = (+r[17] || 0) + hs;
                dq = +r[20] ? +r[20] / df : q; un = r[21];
                if (!un && r.length > 21) { q = dq; un = DU; }
                out.push({ t: r[0], s: r[1], doc: r[2], d: r[3], cash: +r[4] === 1, u: un || '', q: q, p: q ? g / q : 0, disc: disc, dp: g ? disc / g * 100 : 0, net: q ? (g - disc) / q : 0, vat: q ? (+r[19] || 0) / q : 0,
                           dq: dq, dp0: dq ? g / dq : 0 });
            }
            ROWS = out;
            if (d.now) { $('lpAsOf').textContent = 'Live data - ' + d.now; }
            draw();
        });
    }
    function chg(cur, prev) {
        if (!prev) { return '<span class="lp-z">&mdash;</span>'; }
        var g = (cur - prev) / prev * 100;
        if (Math.abs(g) < 0.05) { return '<span class="lp-z">&mdash;</span>'; }
        return '<span class="lp-chg ' + (g > 0 ? 'up' : 'dn') + '">' + (g > 0 ? '&#9650;' : '&#9660;') + ' ' + Math.abs(g).toFixed(1) + '%</span>';
    }
    function draw() {
        var n = OPEN ? ROWS.length : Math.min(SHOW, ROWS.length), h = '', i, r, hasV = false;
        if (!ROWS.length) { msg('No sales invoices of this item to this customer since 2023'); return; }
        for (i = 0; i < ROWS.length; i++) { if (Math.round(ROWS[i].vat * 100) !== 0) { hasV = true; } }
        $('lpTable').className = hasV ? '' : 'novat';
        for (i = 0; i < n; i++) {
            r = ROWS[i];
            h += '<tr class="lp-row' + (i === 0 ? ' lp-last' : '') + '" data-i="' + i + '"><td class="mut lp-n">' + (i + 1) + '</td><td>' + dmy(r.d) + '</td>'
               + '<td class="docn">' + r.t + ' / ' + r.s + '</td><td class="num mut">' + esc(r.doc) + '</td>'
               + '<td><span class="sl-tag ' + (r.cash ? 'cash' : 'credit') + '">' + (r.cash ? 'CASH' : 'CREDIT') + '</span></td>'
               + '<td>' + esc(r.u) + '</td><td class="num">' + fq(r.q) + '</td><td class="num">' + f2(r.p) + '</td>'
               + '<td class="num">' + (Math.round(r.disc * 100) ? f2(r.q ? r.disc / r.q : 0) + '<span class="lp-dpct">' + r.dp.toFixed(1) + '%</span>' : '<span class="lp-z">&mdash;</span>') + '</td>'
               + '<td class="num lp-net">' + f2(r.net) + '</td><td class="num lp-v">' + (Math.round(r.vat * 100) ? f2(r.vat) : '<span class="lp-z">&mdash;</span>') + '</td><td class="num lp-v lp-inc">' + f2(r.net + r.vat) + '</td><td class="num">' + chg(r.dp0, ROWS[i + 1] ? ROWS[i + 1].dp0 : 0) + '</td></tr>';
        }
        $('lpBody').innerHTML = h;
        $('lpMsg').style.display = 'none'; $('lpTableBox').style.display = '';
        $('lpMoreBox').style.display = ROWS.length > SHOW ? '' : 'none';
        $('lpMore').innerHTML = OPEN ? '<span>Fewer invoices</span>' : '<span>More invoices</span> <span>(' + (ROWS.length - SHOW) + ')</span>';
    }
    $('lpMore').addEventListener('click', function () { OPEN = !OPEN; draw(); });
    $('lpBody').addEventListener('click', function (e) {
        var tr = e.target.closest('tr.lp-row'), r = tr ? ROWS[+tr.getAttribute('data-i')] : null;
        if (r && window.salesDoc) { window.salesDoc.open(r.t, r.s, { crumb: ['Last Price'] }); }
    });
    function itemSet(v) { ITEM = v; $('lpItemRow').className = 'f-sec f-it' + (ITEM ? ' done' : ''); }
    var cls = (function () {
        var box = $('lpClsBox'), btn = $('lpClsBtn'), lbl = $('lpClsLbl'), menu = $('lpClsMenu'), qin = $('lpClsQ'), list = $('lpClsList'), hover = -1, seq = 0;
        function vis() { var L = list.children, o = [], i; for (i = 0; i < L.length; i++) { if (L[i].style.display !== 'none') { o.push(L[i]); } } return o; }
        function mark(o) { var L = list.children, i; for (i = 0; i < L.length; i++) { L[i].classList.remove('active'); } if (o) { o.classList.add('active'); o.scrollIntoView({ block: 'nearest' }); } }
        function filt() {
            var q = qin.value.toUpperCase(), L = list.children, i;
            for (i = 0; i < L.length; i++) { L[i].style.display = !q || L[i].textContent.toUpperCase().indexOf(q) !== -1 ? '' : 'none'; }
            hover = -1; mark(null);
        }
        function open(o) { menu.classList[o ? 'add' : 'remove']('open'); if (o) { qin.value = ''; filt(); sel(); qin.focus(); } }
        function sel() { var L = list.children, i, v = CLS ? CLS.c : ''; for (i = 0; i < L.length; i++) { L[i].classList[L[i].getAttribute('data-v') === v ? 'add' : 'remove']('sel'); } }
        function set(v, quiet) {
            var same = (v ? v.c : '') === (CLS ? CLS.c : '');
            CLS = v; lbl.textContent = v ? v.n : 'All Classes';
            box.classList[v ? 'add' : 'remove']('picked'); $('lpClsRow').className = 'f-sec f-cl' + (v ? ' done' : '');
            if (!same && !quiet) { clrItem(); itemSet(null); load(); }
        }
        function pick(o) { set(o.getAttribute('data-v') ? { c: o.getAttribute('data-v'), n: o.getAttribute('data-n') } : null); open(false); $('lpItemInput').focus(); if (CLS) { clrItem.run(); } }
        function fill(rows) {
            var m = '<div class="ss-option none" data-v=""><span class="ss-code">----</span><span class="ss-name">All Classes</span></div>', i;
            for (i = 0; i < rows.length; i++) { m += '<div class="ss-option" data-v="' + esc(rows[i][0]) + '" data-n="' + esc(rows[i][1]) + '"><span class="ss-code">' + esc(rows[i][0]) + '</span><span class="ss-name">' + esc(rows[i][1]) + '</span></div>'; }
            list.innerHTML = m; $('lpClsN').textContent = rows.length;
        }
        btn.addEventListener('click', function () { open(!menu.classList.contains('open')); });
        btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(true); } });
        qin.addEventListener('input', filt);
        qin.addEventListener('keydown', function (e) {
            var o = vis();
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!o.length) { return; }
                hover = e.key === 'ArrowDown' ? Math.min(hover + 1, o.length - 1) : Math.max(hover - 1, 0);
                mark(o[hover]);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (o.length) { pick(hover >= 0 ? o[hover] : o[0]); }
            } else if (e.key === 'Escape') { open(false); btn.focus(); }
        });
        list.addEventListener('click', function (e) { var o = e.target.closest('.ss-option'); if (o) { pick(o); } });
        document.addEventListener('click', function (e) { if (!box.contains(e.target)) { menu.classList.remove('open'); } });
        return {
            cust: function (c) {
                var my = ++seq;
                set(null, true); menu.classList.remove('open'); fill([]); btn.disabled = true;
                if (!c) { return; }
                call({ x01: 'ic', x03: c }, function (d) { if (my === seq) { fill((d && d.rows) || []); btn.disabled = false; } }, function () { if (my === seq) { btn.disabled = false; } });
            }
        };
    }());
    function custSet(v) {
        var it = $('lpItemInput'), chg = !v || !CUST || v.c !== CUST.c;
        if (chg) { clrItem(); itemSet(null); }
        CUST = v;
        if (chg) { cls.cust(CUST ? CUST.c : ''); }
        it.disabled = !CUST; it.placeholder = CUST ? 'Name or code' : 'Choose the customer first';
        $('lpCustRow').className = 'f-sec f-cu' + (CUST ? ' done' : '');
        load();
        if (CUST && !ITEM) { it.focus(); }
    }
    var clrCust = picker('Cust', 'cs', custSet);
    var clrItem = picker('Item', 'is', function (v) { itemSet(v); load(); }, function () { return { x03: CUST ? CUST.c : '', x04: CLS ? CLS.c : '', min: CLS ? 0 : 2 }; });
    $('lpReset').addEventListener('click', function () { clrCust(); custSet(null); $('lpCustInput').focus(); });
    load();
}());

});
