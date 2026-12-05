(function () {
    var S = window.DEMO_SRV, H = window.DEMO_H;
    var TODAY = H.today.slice(6, 10) + '-' + H.today.slice(3, 5) + '-' + H.today.slice(0, 2), YEAR = +TODAY.slice(0, 4), seq = 100, eno = 90100;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function utc(s) { return Date.UTC(+s.substr(0, 4), +s.substr(5, 2) - 1, +s.substr(8, 2)); }
    function iso(t) { var d = new Date(t); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
    function addD(s, n) { return iso(utc(s) + n * 864e5); }
    function addM(s, n) { var y = +s.substr(0, 4), m = +s.substr(5, 2) - 1 + n, d = +s.substr(8, 2), last; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12; last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return y + '-' + pad(m + 1) + '-' + pad(Math.min(d, last)); }
    function days(a, b) { return Math.round((utc(b) - utc(a)) / 864e5); }
    function r2(x) { return Math.round(x * 100) / 100; }
    function f2(x) { return r2(x).toFixed(2); }
    function er(c) { return { ok: 0, code: c }; }
    var NCY = { M: 1, Q: 3, S: 6, F: 12 };

    var M = {
        props: [[105001001, 'إيجار المكتب الرئيسي', 'Head office rent', 'O', 'S', 11, 420201001001, 101010201, null],
                [105001002, 'إيجار المعرض الرئيسي', 'Main showroom rent', 'S', 'S', 12, 420301001011, 102010401, null],
                [105001003, 'إيجار المستودع المركزي', 'Central warehouse rent', 'W', 'A', 13, 420301001011, 102010201, null],
                [105001004, 'إيجار سكن الموظفين', 'Staff housing rent', 'H', 'M', 14, 420301001011, 102010201, '36000.00'],
                [105002001, 'إيجار مكتب الفرع الغربي', 'West branch office rent', 'O', 'Q', 14, 420201001001, 101010201, null],
                [105002002, 'إيجار مستودع الفرع الغربي', 'West branch warehouse rent', 'W', 'S', 12, 420301001011, 102010201, null],
                [105003001, 'إيجار معرض الفرع الشرقي', 'East branch showroom rent', 'S', 'S', 15, 420301001011, 102010401, null],
                [105004001, 'إيجار مستودع الفرع الشمالي', 'North branch warehouse rent', 'W', 'S', 13, 420301001011, 102010201, null]],
        less: [[11, 'Northgate Properties', '300000000110003'], [12, 'Blue Palm Real Estate', '300000000120003'], [13, 'Cedar Holdings', '300000000130003'], [14, 'Harbor Estates', '300000000140003'], [15, 'Summit Realty', '300000000150003']],
        cc1: [[101010201, 'الإدارة العامة', 'Administration'], [102010201, 'المستودعات', 'Warehouses'], [102010401, 'المعارض', 'Showrooms']],
        pays: [], closes: [], cons: [], links: [], cls: [], gen: [], arc: {}
    };
    var ALL = M.less.concat([[16, 'Lakeside Property Group', '300000000160003'], [17, 'Orchard Lane Estates', '300000000170003']]);
    function card(p) { var i; for (i = 0; i < M.props.length; i++) { if (M.props[i][0] === p) { return M.props[i]; } } return null; }
    function con(id) { var i; for (i = 0; i < M.cons.length; i++) { if (M.cons[i][0] === id) { return M.cons[i]; } } return null; }

    /* the instalments of a contract as the contract screen builds them: monthly pieces from the first day, grouped by the cycle of their contract year */
    function sched(c) {
        var o = [], k = 0, f, full, t, y, rent, cyc, n, pc, cur = null, inY = 0, py = -1, tot = 0, s = 0, i;
        while (k < 600) {
            f = addM(c[2], k); if (f > c[3]) { break; }
            full = addD(addM(c[2], k + 1), -1); t = full > c[3] ? c[3] : full; y = Math.floor(k / 12);
            if (y !== py) { py = y; inY = 0; rent = c[12] && c[12][y] && +c[12][y][0] > 0 ? +c[12][y][0] : +c[4]; cyc = c[12] && c[12][y] && NCY[c[12][y][1]] ? c[12][y][1] : c[5]; n = NCY[cyc] || 12; }
            if (inY % n === 0) { cur = { f: f, t: t, v: 0 }; o.push(cur); }
            pc = rent / 12 * (days(f, t) + 1) / (days(f, full) + 1); cur.v += pc; cur.t = t; tot += pc; inY++; k++;
        }
        for (i = 0; i < o.length; i++) { o[i].v = r2(o[i].v); s += o[i].v; }
        if (o.length) { o[o.length - 1].v = r2(o[o.length - 1].v + r2(tot) - s); }
        return o;
    }
    /* the monthly closing entries of a period, as DASH_PP_PKG.CALC spreads it: calendar months, cumulative rounding */
    function calc(f, n, v) {
        var o = [], c = utc(f), end = c + (n - 1) * 864e5, cum = 0, book = 0, t, d, x, cd;
        while (c <= end) {
            cd = new Date(c); t = Date.UTC(cd.getUTCFullYear(), cd.getUTCMonth() + 1, 0); if (t > end) { t = end; }
            d = Math.round((t - c) / 864e5) + 1; cum += d; x = r2(r2(v * cum / n) - book); book += x;
            o.push([iso(t), iso(c), iso(t), x.toFixed(2), 'PL', null, null, null]); c = t + 864e5;
        }
        return o;
    }
    /* a contract of the demo: nPaid instalments paid by a bank entry three days after their due date (linked when lk), and the closing entries of the ledger for the paid months that ended */
    function add(p, f, years, rent, cyc, st, no, yrs, nPaid, lk, copy) {
        var cd = card(p), id = M.cons.length + 1, t = addD(addM(f, 12 * years), -1), c, sc, i, j, e, d, k;
        c = [id, p, f, t, f2(rent), cyc, cd[5], st, null, null, cd[6], cd[7], yrs || null, null, 'Demo Accountant', st === 'A' ? 'Demo Reviewer' : null, st === 'A' ? addD(f, 9) : null, no || ''];
        M.cons.push(c); sc = sched(c);
        if (copy) { M.arc[id] = [1, 500 + id]; }
        for (i = 0; i < nPaid && i < sc.length; i++) {
            d = addD(sc[i].f, 3); if (d > TODAY) { d = TODAY; } e = ++eno;
            M.pays.push([p, d, +d.slice(0, 4), 106, e, f2(sc[i].v), sc[i].f, sc[i].t, 'Rent ' + cd[2].replace(/ rent$/, '') + ' ' + sc[i].f + ' to ' + sc[i].t, 'BM/' + (4000 + e), null, null, null, null]);
            if (lk) { M.links.push([id, +d.slice(0, 4), 106, e, f2(sc[i].v), d, 'J']); }
            if (cd[4] === 'M') { continue; }
            k = calc(sc[i].f, days(sc[i].f, sc[i].t) + 1, sc[i].v);
            for (j = 0; j < k.length; j++) { if (k[j][0] <= TODAY) { M.closes.push([p, k[j][0], +k[j][0].slice(0, 4), 101, ++eno, k[j][3], null, 'Rent closing ' + cd[2].replace(/ rent$/, '') + ' ' + k[j][0].slice(0, 7)]); } }
        }
        return c;
    }
    (function () {
        var cd, e, f;
        add(105001001, addM(TODAY, -19), 5, 180000, 'S', 'A', 'RC-' + (YEAR - 1) + '/0117', [['180000.00', 'S'], ['180000.00', 'S'], ['190000.00', 'S'], ['200000.00', 'S'], ['200000.00', 'S']], 3, true, true);
        add(105001002, addD(addM(TODAY, -12), 21), 1, 240000, 'S', 'A', 'EJ-10482/B', null, 2, true, true);
        add(105001003, addM(TODAY, -5), 1, 300000, 'F', 'A', 'RC-' + YEAR + '/0031', null, 1, true, true);
        add(105001004, addM(TODAY, -8), 1, 36000, 'M', 'D', '', null, 0, false, false);
        add(105002001, addD(addM(TODAY, -6), 10), 1, 120000, 'Q', 'A', 'EJ-20775', null, 2, true, false);
        add(105003001, addD(addM(TODAY, -14), 1), 1, 150000, 'S', 'A', 'RC-' + (YEAR - 1) + '/0204', null, 2, true, true);
        add(105004001, addM(TODAY, -3), 1, 96000, 'S', 'D', '', null, 1, false, false);
        /* a property paid in the ledger with no contract registered: the register assumes its contract from the payment entry */
        cd = card(105002002); f = addM(TODAY, -2); e = ++eno;
        M.pays.push([105002002, addD(f, 2), +f.slice(0, 4), 106, e, '45000.00', f, addD(addM(f, 6), -1), 'Rent ' + cd[2].replace(/ rent$/, '') + ' ' + f + ' to ' + addD(addM(f, 6), -1), 'BM/' + (4000 + e), null, null, null, null]);
    }());

    function save(a) {
        var re = /^\d{4}-\d{2}-\d{2}$/, i, r, cd = null, c = M.cons, id = a.x02 ? +a.x02 : null, prop = +a.x03, row = null, ok = false, ys = null;
        if (!re.test(a.x04 || '') || !re.test(a.x05 || '')) { return er('E_DATE'); }
        if (a.x05 <= a.x04) { return er('E_DATES'); }
        if (!/^\d{1,13}(\.\d{1,2})?$/.test(String(a.x06)) || +a.x06 <= 0) { return er('E_RENT'); }
        if (!/^[MQSF]$/.test(a.x07 || '')) { return er('E_CYCLE'); }
        if (id) { row = con(id); if (!row) { return er('E_NOCON'); } if (row[7] !== 'D') { return er('E_LOCKED'); } prop = row[1]; }
        if (a.x12) { r = card(prop); if (r) { if (r[3] && r[6] && r[7]) { return er('E_CARDSET'); } r[3] = a.x12; r[6] = +a.x13; r[7] = +a.x14; r[4] = r[4] || ({ F: 'A' }[a.x07] || a.x07); } }
        cd = card(prop); if (!cd || !cd[3]) { return er('E_NOCARD'); }
        for (i = 0; i < ALL.length; i++) { if (ALL[i][0] === +a.x08) { ok = true; } }
        if (!a.x08) { if (!a.x11) { return er('E_LESSOR'); } if (String(a.x11).replace(/^\s+|\s+$/g, '').length < 3) { return er('E_LNAME'); } ok = true; }
        if (!ok) { return er('E_LESSOR'); }
        for (i = 0; i < c.length; i++) { if (c[i][1] === prop && c[i][0] !== id && c[i][2] <= a.x05 && c[i][3] >= a.x04) { return er('E_OVERLAP'); } }
        ok = false; for (i = 0; i < M.less.length; i++) { if (M.less[i][0] === +a.x08) { ok = true; } }
        if (!ok) { for (i = 0; i < ALL.length; i++) { if (ALL[i][0] === +a.x08) { M.less.push(ALL[i]); } } }
        if (a.x10) { ys = String(a.x10).split(';').map(function (z) { return z.split(':'); }); }
        if (row) { row[12] = ys; row[2] = a.x04; row[3] = a.x05; row[4] = (+a.x06).toFixed(2); row[5] = a.x07; row[6] = a.x08 ? +a.x08 : null; row[13] = a.x08 ? null : a.x11; row[14] = 'Demo Accountant'; row[17] = String(a.x15 || '').slice(0, 50); }
        else { id = ++seq; c.push([id, prop, a.x04, a.x05, (+a.x06).toFixed(2), a.x07, a.x08 ? +a.x08 : null, 'D', a.x09 ? +a.x09 : null, null, cd[6], cd[7], ys, a.x08 ? null : a.x11, 'Demo Accountant', null, null, String(a.x15 || '').slice(0, 50)]); }
        return { ok: 1, id: id };
    }
    function del(a) {
        var i; for (i = 0; i < M.cons.length; i++) { if (M.cons[i][0] === +a.x02) { if (M.cons[i][7] !== 'D') { return er('E_LOCKED'); } M.cons.splice(i, 1); return { ok: 1, id: +a.x02 }; } }
        return er('E_NOCON');
    }
    function appr(a) {
        var c = con(+a.x02); if (!c) { return er('E_NOCON'); }
        if (a.x01 === 'conok') { if (c[7] !== 'D') { return er('E_APPROVED'); } c[7] = 'A'; c[15] = 'Demo Reviewer'; c[16] = TODAY; return { ok: 1, id: c[0] }; }
        if (c[7] !== 'A') { return er('E_NOTAPPROVED'); } c[7] = 'D'; c[15] = null; c[16] = null; return { ok: 1, id: c[0] };
    }
    function link(a) {
        var L = M.links, c = con(+a.x02), i, r, v = null, dt = null;
        if (!c) { return er('E_NOCON'); }
        for (i = 0; i < L.length; i++) { r = L[i]; if (r[1] === +a.x03 && r[2] === +a.x04 && r[3] === +a.x05) { if (a.x01 === 'linkdel' && r[0] === c[0]) { L.splice(i, 1); return { ok: 1, id: c[0] }; } if (a.x01 === 'linkadd') { return er('E_LINKED'); } } }
        if (a.x01 === 'linkdel') { return er('E_NOLINK'); }
        for (i = 0; i < M.pays.length; i++) { r = M.pays[i]; if (+r[2] === +a.x03 && +r[3] === +a.x04 && +r[4] === +a.x05 && (r[0] === c[1] || r[0] == null)) { v = r[5]; dt = r[1]; } }
        if (v == null) { return er('E_ENTRY'); }
        L.push([c[0], +a.x03, +a.x04, +a.x05, v, dt, 'J']);
        return { ok: 1, id: c[0] };
    }
    function cls(a) {
        var C = M.cls, l = String(a.x03 || '').split(','), i, j, q, r, n = 0, k = 0;
        if (a.x01 === 'clsundo') { for (i = C.length - 1; i >= 0; i--) { if (C[i][0] === +a.x02) { C.splice(i, 1); n++; } } return n ? { ok: 1, id: +a.x02 } : er('E_NOCLS'); }
        for (i = 0; i < l.length; i++) {
            q = l[i].split('/'); r = null; for (j = 0; j < M.closes.length; j++) { if (+M.closes[j][2] === +q[0] && +M.closes[j][3] === +q[1] && +M.closes[j][4] === +q[2]) { r = M.closes[j]; } }
            if (!r) { return er('E_ENTRY'); }
            for (j = 0; j < C.length; j++) { if (C[j][1] === +q[0] && C[j][2] === +q[1] && C[j][3] === +q[2]) { if (C[j][0] !== +a.x02) { return er('E_CLSUSED'); } if (C[j][4] !== r[5]) { C[j][4] = r[5]; k++; } r = null; } }
            if (r) { C.push([+a.x02, +q[0], +q[1], +q[2], r[5], r[1]]); k++; }
        }
        return k ? { ok: 1, id: +a.x02, n: k } : er('E_NOCLS');
    }
    function gen(a) {
        var G = M.gen, id = +a.x02, i, j, q, e, c = con(id), n = 0, k;
        if (!c) { return er('E_NOCON'); }
        if (a.x01 === 'gen') {
            q = String(a.x03 || '').split('~');
            for (i = 0; i < q.length; i++) {
                e = q[i].split('|'); k = calc(e[1], +e[2], +e[3]);
                if (k.length !== +e[4]) { return er('E_PLAN'); }
                G.push([id, +e[0], ++seq, 'PP-' + seq, 'D', e[1], k[k.length - 1][2], e[3], k, null, 'Demo Accountant', null]); n++;
            }
            return n ? { ok: 1, id: id, n: n } : er('E_NOGEN');
        }
        if (a.x01 === 'genundo') { for (i = G.length - 1; i >= 0; i--) { if (G[i][0] === id && G[i][4] === 'D') { G.splice(i, 1); n++; } } return n ? { ok: 1, id: id } : er('E_NOGEN'); }
        if (a.x01 === 'post') {
            for (i = 0; i < G.length; i++) {
                if (G[i][0] !== id || G[i][4] !== 'D') { continue; }
                G[i][4] = 'A'; G[i][11] = 'Demo Reviewer'; n++;
                for (j = 0; j < G[i][8].length; j++) { e = G[i][8][j]; e[4] = 'PO'; e[5] = +e[0].substring(0, 4); e[6] = 101; e[7] = ++eno; M.closes.push([c[1], e[0], e[5], 101, e[7], e[3], G[i][2], null]); }
            }
            return n ? { ok: 1, id: id, n: n } : er('E_NOGEN');
        }
        for (i = 0; i < G.length; i++) { if (G[i][0] === id && G[i][4] === 'D') { return er('E_ORDER'); } }
        for (i = G.length - 1; i >= 0; i--) {
            if (G[i][0] === id && G[i][4] === 'A') {
                G[i][4] = 'D'; G[i][11] = null;
                for (j = M.closes.length - 1; j >= 0; j--) { if (M.closes[j][6] === G[i][2]) { M.closes.splice(j, 1); } }
                for (j = 0; j < G[i][8].length; j++) { e = G[i][8][j]; e[4] = 'PL'; e[5] = e[6] = e[7] = null; }
                return { ok: 1, id: id, n: 1 };
            }
        }
        return er('E_NOGEN');
    }
    /* the lines of the Home board, by the rule of the live function: ended with no later contract registered (a year), ending within 90 days, and for the approved contracts not paid monthly the instalments not covered by the confirmed links, oldest first */
    function alert() {
        var last = {}, i, j, c, p, sc, paid, cum, rem, nE = 0, nX = 0, nL = 0, nS = 0, vL = 0, vS = 0, near = null, al = [], later;
        for (i = 0; i < M.cons.length; i++) { c = M.cons[i]; if (!last[c[1]] || c[3] > last[c[1]]) { last[c[1]] = c[3]; } }
        for (p in last) { if (last.hasOwnProperty(p) && last[p] < TODAY && last[p] >= addD(TODAY, -365)) { nE++; } }
        for (i = 0; i < M.cons.length; i++) {
            c = M.cons[i];
            if (c[3] >= TODAY && c[3] <= addD(TODAY, 90)) {
                later = false; for (j = 0; j < M.cons.length; j++) { if (M.cons[j][1] === c[1] && M.cons[j][2] > c[2] && M.cons[j][3] > c[3]) { later = true; } }
                if (!later) { nX++; near = near == null ? days(TODAY, c[3]) : Math.min(near, days(TODAY, c[3])); }
            }
            if (c[7] !== 'A' || card(c[1])[4] === 'M') { continue; }
            sc = sched(c); paid = 0; cum = 0;
            for (j = 0; j < M.links.length; j++) { if (M.links[j][0] === c[0]) { paid += +M.links[j][4]; } }
            for (j = 0; j < sc.length; j++) {
                cum += sc[j].v; rem = Math.min(sc[j].v, cum - paid);
                if (rem > 0.005 && sc[j].f < TODAY) { nL++; vL += rem; } else if (rem > 0.005 && sc[j].f <= addD(TODAY, 15)) { nS++; vS += rem; }
            }
        }
        function fm(v) { return r2(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
        if (nE) { al.push(['Rents', 'r', 'Ended contracts with no renewal registered', '', String(nE), 'RENTS', 'NOD']); }
        if (nL) { al.push(['Rents', 'r', 'Overdue rent payments', fm(vL) + (nS ? ' - ' + nS + ' more due within 15 days' : ''), String(nL), 'RENTS', 'LATE']); }
        else if (nS) { al.push(['Rents', 'a', 'Rent payments due within 15 days', fm(vS), String(nS), 'RENTS', 'DUE']); }
        if (nX) { al.push(['Rents', 'a', 'Contracts ending within 90 days', near === 0 ? 'the nearest ends today' : 'the nearest in ' + near + ' days', String(nX), 'RENTS', 'END']); }
        return { ok: 1, n: [nE, nL, nS, nX], al: al };
    }
    S.RENT_AJAX = function (a) {
        var d;
        if (a.x01 === 'reg') {
            d = JSON.parse(JSON.stringify(M));
            d.ok = 1; d.today = TODAY; d.year = YEAR; d.reg = 1; d.cd = (YEAR - 1) + '-12-31'; d.oy = YEAR + 1; d.y0 = YEAR - 2;
            return d;
        }
        if (a.x01 === 'alert') { return alert(); }
        if (a.x01 === 'less') { return { ok: 1, less: ALL }; }
        if (a.x01 === 'cardopt') { return { ok: 1, acc: [['420201001001', 'Rent - administration', 'Rent - administration'], ['420301001011', 'Rent - warehouses and showrooms', 'Rent - warehouses and showrooms']], cc1: M.cc1.map(function (c) { return [String(c[0]), c[1], c[2]]; }) }; }
        if (a.x01 === 'consave') { return save(a); }
        if (a.x01 === 'condel') { return del(a); }
        if (a.x01 === 'conok' || a.x01 === 'conundo') { return appr(a); }
        if (a.x01 === 'linkadd' || a.x01 === 'linkdel') { return link(a); }
        if (a.x01 === 'clsok' || a.x01 === 'clsundo') { return cls(a); }
        if (a.x01 === 'gen' || a.x01 === 'genundo' || a.x01 === 'post' || a.x01 === 'unpost') { return gen(a); }
        return { ok: 0, error: 'unknown command' };
    };
    /* the entry window: the rent entries live only here, so GL_ENTRY_AJAX answers them before the shared ledger data */
    function ent(y, t, n) {
        var j, r, cd, nm;
        for (j = 0; j < M.closes.length; j++) {
            r = M.closes[j];
            if (+r[2] === y && +r[3] === t && +r[4] === n) {
                cd = card(r[0]); nm = cd ? cd[2] : '';
                return { ok: 1, y: y, t: t, n: n, dt: r[1], ds: r[7] || ('Rent closing ' + nm + ' ' + r[1].slice(0, 7)), lines: [[1, String(cd ? cd[6] : 420301001011), 'Rent expense', null, +r[5], String(cd ? cd[7] : ''), String(r[0] || ''), r[1], '', nm],
                    [2, '110602001000', 'Prepaid rent', null, -r[5], String(cd ? cd[7] : ''), String(r[0] || ''), r[1], '', nm]] };
            }
        }
        for (j = 0; j < M.pays.length; j++) {
            r = M.pays[j];
            if (+r[2] === y && +r[3] === t && +r[4] === n) {
                cd = card(r[0]); nm = cd ? cd[2] : '';
                return { ok: 1, y: y, t: t, n: n, dt: r[1], ds: r[8], lines: [[1, '110602001000', 'Prepaid rent', r[8], +r[5], String(cd ? cd[7] : ''), String(r[0] || ''), r[1], '', nm], [2, '110102001001', 'Demo Bank current account', r[8], -r[5], null, null, r[1], '', '']] };
            }
        }
        return null;
    }
    var GL0 = S.GL_ENTRY_AJAX;
    S.GL_ENTRY_AJAX = function (p) {
        var l, i, k, o, out;
        if (p.x01 === 'entries' && p.x02) {
            l = String(p.x02).split(','); out = [];
            for (i = 0; i < l.length; i++) { k = l[i].split('/'); o = ent(+k[0], +k[1], +k[2]); if (!o) { out = null; break; } out.push(o); }
            if (out) { return { ok: 1, list: out }; }
        } else { o = ent(+p.x02, +p.x03, +p.x04); if (o) { return o; } }
        return GL0 ? GL0(p) : { error: 'entry not found' };
    };
})();
