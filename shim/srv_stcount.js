(function () {
    var D = window.DEMO, S = window.DEMO_SRV, H = window.DEMO_H, SK = null, KEY = 'demoCountRec_' + (window.DEMO_INDUSTRY || '');
    /* the page reads the region from the first three digits of a warehouse code */
    var CODE = {}, BACK = {}, PRE = { '1': '101', '2': '104', '3': '102' }, SEQ = {};
    D.warehouses.forEach(function (w) {
        var show = /showroom/i.test(w[1]), p = (PRE[w[2]] || '105') + (show ? '03' : '00');
        SEQ[p] = (SEQ[p] || 0) + 1; CODE[w[0]] = p + '00' + SEQ[p]; BACK[CODE[w[0]]] = w;
    });
    function two(n) { return (n < 10 ? '0' : '') + n; }
    function dmy(iso) { return iso ? iso.slice(8, 10) + '-' + iso.slice(5, 7) + '-' + iso.slice(0, 4) : ''; }
    function asOf() { return H.asOf.replace(/\//g, '-'); }
    function now() { var t = new Date(); return H.today.replace(/\//g, '-') + ' ' + two(t.getHours()) + ':' + two(t.getMinutes()); }
    function rec() { try { return JSON.parse(window.sessionStorage.getItem(KEY)) || { st: [] }; } catch (e) { return { st: [] }; } }
    function keep(r) { try { window.sessionStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { } }
    var IX = null, ITEMS = null;
    function items() {
        if (ITEMS) { return ITEMS; }
        IX = {}; ITEMS = D.items.map(function (it, i) { IX[it[0]] = i; return [D.classes[it[2]], it[0], it[0], it[1], it[3], 1, 1, '', null, 2000 + it[2], it[5]]; });
        return ITEMS;
    }
    /* the lots of a day under their warehouse: [item index, lot, expiry, quantity, id, value] */
    function stores(iso, value) {
        var by = {}, n = 0, rows;
        items();
        if (value) { rows = SK.balRows(iso); } else { rows = Object.keys(SK.at(iso).lots).map(function (k) { return SK.at(iso).lots[k]; }); }
        rows.forEach(function (o) {
            if (!CODE[o[1]] || IX[o[0]] === undefined) { return; }
            (by[o[1]] = by[o[1]] || []).push([IX[o[0]], o[3] || '-', dmy(o[2]), o[4], 0, value ? o[5] : 0]);
        });
        return D.warehouses.filter(function (w) { return by[w[0]]; }).map(function (w) {
            var L = by[w[0]].sort(function (a, b) { var x = ITEMS[a[0]], y = ITEMS[b[0]]; return (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0) || a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0); });   /* class, item, lot */
            L.forEach(function (r) { r[4] = 100000 + (n++); if (!value) { r.length = 5; } });
            return { c: CODE[w[0]], a: w[1], e: w[1], t: 1, rows: L };
        });
    }
    S.STCOUNT_AJAX = function (p) {
        SK = H.sk;   // srv_stock.js loads after this file
        var R = rec(), open = R.st.length > 0 && R.st.length < 3, day = open ? R.st[0].d : SK.iso(), r = { ok: 1, asOf: asOf(), fresh: 1, cost: 1, drawn: open ? dmy(R.st[0].d) : '' }, pick;
        if (p.x01 === 'cost') {
            r.docs = ''; r.last = ''; r.waste = ''; r.pd = ''; r.drawn = '';
            r.items = items(); r.stores = stores(SK.date(p.x02), true);
            return r;
        }
        if (p.x01 === 'stores') {
            r.stores = stores(day, false).map(function (s) { var m = {}; s.rows.forEach(function (x) { m[x[0]] = 1; }); return [s.c, s.a, s.e, s.t, Object.keys(m).length, s.rows.length]; });
            return r;
        }
        pick = ',' + (p.x02 || '') + ',';
        if (open) { r.asOf = dmy(R.st[0].d) + ' 23:59'; }
        r.items = items(); r.stores = stores(day, false).filter(function (s) { return pick.indexOf(',' + s.c + ',') !== -1; });
        return r;
    };
    /* the documents of the stock between two days: [warehouse, type, document, day, item, name, lot, quantity, A adjustment or V violation] */
    var TY = { '118': ['فاتورة بيع', 'Sales invoice'], '111': ['تحويل صادر', 'Transfer out'], '133': ['صادر توالف', 'Stock write-off'] };
    function moves(a, b) {
        var out = [], inv = H.idx(D.inv), trf = H.idx(D.trf);
        function add(wh, ty, doc, day, item, lot, q, k) { if (day > a && day <= b && CODE[wh] && H.item[item]) { out.push([CODE[wh], ty, String(doc), dmy(day), item, H.item[item][1], lot || '-', String(q), k]); } }
        D.invL.forEach(function (l) { var h = inv[l[0]]; if (h) { add(h[7], '118', h[1], h[2], l[1], l[2], -l[4], 'V'); } });
        D.trfL.forEach(function (l) { var h = trf[l[0]]; if (h) { add(h[4], '111', h[1], h[2], l[1], l[2], -l[4], 'V'); } });
        D.woff.forEach(function (w) { w[4].forEach(function (l) { add(l[2], '133', 'WO-' + w[0], w[1], l[1], l[3], -l[5], 'A'); }); });
        out.sort(function (x, y) { var p = x[3].slice(6) + x[3].slice(3, 5) + x[3].slice(0, 2), q = y[3].slice(6) + y[3].slice(3, 5) + y[3].slice(0, 2); return p < q ? -1 : p > q ? 1 : x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : 0; });
        return out;
    }
    function pack(L) {
        var a = 0, v = 0, seen = {}, s = {}, t = {};
        L.forEach(function (r) { var k = r[8] + r[1] + r[2], w = BACK[r[0]]; s[r[0]] = [w[1], w[1]]; t[r[1]] = TY[r[1]]; if (!seen[k]) { seen[k] = 1; if (r[8] === 'A') { a++; } else { v++; } } });
        return { ok: 1, year: +SK.iso().slice(0, 4), rows: L, n: L.length, u: 0, a: a, v: v, stores: s, types: t };
    }
    function span(R, g) { return g === 1 ? [R.st[0].d, R.st[1] ? R.st[1].d : SK.iso()] : [R.st[1].d, R.st[2] ? R.st[2].d : SK.iso()]; }
    function stat(iso) { var L = SK.at(iso).lots, w = {}, n = 0, q = 0; Object.keys(L).forEach(function (k) { w[L[k][1]] = 1; n++; q += L[k][4]; }); return { wh: Object.keys(w).length, lots: n, qty: String(Math.round(q * 100) / 100) }; }
    function get() {
        var R = rec(), y = +SK.iso().slice(0, 4), adj = function (g) { var m = {}, L = R.st.length >= g ? moves.apply(null, span(R, g)).filter(function (r) { return r[8] === 'A'; }) : []; L.forEach(function (r) { m[r[1] + r[2]] = 1; }); return [Object.keys(m).length, L.length]; }, a1 = adj(1);
        return { ok: 1, admin: 1, year: y, years: [y], asOf: asOf(), today: H.today.replace(/\//g, '-'), docs: a1[0], dl: a1[1], s1: '', s2: '', man: R.st.length >= 2 ? adj(2)[0] : 0,
            st: [0, 1, 2].map(function (i) { var s = R.st[i], z; if (!s) { return null; } z = stat(s.d); return { d: dmy(s.d), at: s.at, by: 'ADMIN', arch: asOf(), wh: z.wh, lots: z.lots, qty: z.qty }; }) };
    }
    S.STCOUNT_REC_AJAX = function (p) {
        SK = H.sk;
        var R = rec(), c = p.x01, n = R.st.length, d = String(p.x02 || ''), g, s;
        if (c === 'start' || c === 'upload' || c === 'final') {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) { return { ok: 0, code: 'E_DATE' }; }
            if (d > SK.iso()) { return { ok: 0, code: 'E_FUTURE' }; }
            if (n !== { start: 0, upload: 1, 'final': 2 }[c]) { return { ok: 0, code: n ? 'E_ORDER' : 'E_NONE' }; }
            if (d.slice(0, 4) !== SK.iso().slice(0, 4)) { return { ok: 0, code: 'E_YEAR' }; }
            if (n && d < R.st[n - 1].d) { return { ok: 0, code: 'E_BEFORE' }; }
            if (!stat(d).lots) { return { ok: 0, code: 'E_EMPTY' }; }
            R.st.push({ d: d, at: now() }); keep(R); return get();
        }
        if (c === 'undo') { if (!n || n > 2) { return { ok: 0, code: 'E_ORDER' }; } R.st.pop(); keep(R); return get(); }
        if (c === 'moves') { g = +p.x03 === 2 ? 2 : 1; return pack(n >= g ? moves.apply(null, span(R, g)) : []); }
        if (c === 'diff') { return { ok: 1, year: +SK.iso().slice(0, 4), stage: 3, d: n > 2 ? dmy(R.st[2].d) : '', rows: [], n: 0 }; }
        if (c === 'snap') {
            g = +p.x03; s = R.st[g - 1];
            if (!s) { return { ok: 0, code: 'E_NONE' }; }
            return { ok: 1, year: +s.d.slice(0, 4), stage: g, d: dmy(s.d), at: s.at, stores: stores(s.d, false).map(function (w) { return { c: w.c, a: w.a, e: w.e, rows: w.rows.map(function (r) { return [r[0], r[1], r[2], String(r[3])]; }) }; }),
                items: items().map(function (it) { return [it[0], it[1], it[3], it[4], 1, '', '']; }) };
        }
        return get();
    };
})();
