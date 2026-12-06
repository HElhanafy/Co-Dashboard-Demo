(function () {
    var D = window.DEMO, S = window.DEMO_SRV, H = window.DEMO_H;
    var T_INV = 1180101, T_RET = 1180201;
    H.T_INV = T_INV; H.T_RET = T_RET;

    function now() { return H.asOf; }
    function lines(of, list) {
        if (!H['_' + of]) { var o = {}; list.forEach(function (l) { (o[l[0]] = o[l[0]] || []).push(l); }); H['_' + of] = o; }
        return H['_' + of];
    }
    function glKey(e) { return e ? e[0] + ' / ' + e[1] + ' / ' + e[2] : null; }
    var RET = H.idx(D.ret);

    function invDoc(id) {
        var r = H.inv[id]; if (!r || r[14] !== 'I') return null;
        var c = H.cust[r[4]], rp = H.rep[r[5]], by = {}, out = [], base = r[8] - (r[9] - (r[15] || 0));
        (lines('invL', D.invL)[id] || []).forEach(function (l) {
            var o = by[l[1]] || (by[l[1]] = { qty: 0, price: l[5], gross: 0, disc: 0, cost: 0 });
            o.qty += l[4]; o.gross += l[6]; o.disc += l[7]; o.cost += l[8];
        });
        Object.keys(by).forEach(function (k, i) {
            var o = by[k], it = H.item[k], net = o.gross - o.disc, share = base ? net / base : 0;
            out.push([i + 1, k, it[1], null, it[3], o.qty, 0, o.price, H.r2(o.disc / o.qty * 10000) / 10000,
                H.r2((net - (r[15] || 0) * share) * D.meta.vat), H.r2(o.cost)]);
        });
        return { ok: 1, cost: 1, now: now(), h: { t: T_INV, s: r[0], doc: r[1], d: r[2], ret: 0, cash: r[16] ? 1 : 0, terms: c[5], tn: r[16] ? 'Cash' : c[5] + ' days',
            cu: c[0], cn: c[1], sm: rp[0], sn: rp[1], gl: glKey(r[13]), ot: null, os: null, odoc: null,
            desc: 'Sales invoice ' + r[1], hdr: r[15] || 0, tr: 0 }, lines: out };
    }

    function retDoc(id) {
        var r = RET[id]; if (!r) return null;
        var c = H.cust[r[3]], rp = H.rep[r[4]], o = H.inv[r[7]], out = [];
        (lines('retL', D.retL)[id] || []).forEach(function (l, i) {
            var it = H.item[l[1]];
            out.push([i + 1, l[1], it[1], null, it[3], l[4], 0, H.r2(l[6] / l[4] * 10000) / 10000, 0, H.r2(l[6] * D.meta.vat), H.r2(l[7])]);
        });
        return { ok: 1, cost: 1, now: now(), h: { t: T_RET, s: r[0], doc: r[1], d: r[2], ret: 1, cash: 0, terms: null, tn: '',
            cu: c[0], cn: c[1], sm: rp[0], sn: rp[1], gl: glKey(r[12]), ot: o ? T_INV : null, os: o ? o[0] : null,
            odoc: o ? o[1] : null, desc: 'Sales return ' + r[1], hdr: 0, tr: 0 }, lines: out };
    }

    S.SALES_DOC_AJAX = function (p) {
        var cmd = p.x01;
        if (cmd === 'inv') {
            var t = +p.x02, s = +p.x03, d = t === T_RET ? retDoc(s) : invDoc(s);
            return d || { error: 'document not found' };
        }
        if (cmd === 'cs') {
            var ct = String(p.x02 || '').toUpperCase();
            return { rows: D.customers.filter(function (c) { return String(c[0]).indexOf(ct) === 0 || String(c[1]).toUpperCase().indexOf(ct) !== -1; })
                .sort(function (a, b) { return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0; }).slice(0, 20).map(function (c) { return [String(c[0]), c[1]]; }) };
        }
        /* ic (06/12/2026): the classes the customer bought from, by code */
        if (cmd === 'ic') {
            var kc = p.x03 || '', hk = {}, kl = lines('invL', D.invL);
            D.inv.forEach(function (r) {
                if (r[14] !== 'I' || r[4] !== kc) return;
                (kl[r[0]] || []).forEach(function (l) { var x = H.item[l[1]]; if (x) hk[x[2]] = 1; });
            });
            return { rows: D.classes.map(function (n, i) { return [String(i + 1), n, i]; }).filter(function (c) { return hk[c[2]]; }).map(function (c) { return [c[0], c[1]]; }) };
        }
        if (cmd === 'is') {
            var it = String(p.x02 || '').toUpperCase(), ic = p.x03 || '', cl = ic ? String(p.x04 || '') : '', last = {}, il = lines('invL', D.invL);
            function hit(x) { return x && (!cl || String(x[2] + 1) === cl) && (String(x[0]).indexOf(it) === 0 || String(x[1]).toUpperCase().indexOf(it) !== -1); }
            if (!cl && it.length < 2) return { rows: [] };
            if (!ic) return { rows: D.items.filter(hit).slice(0, 20).map(function (x) { return [String(x[0]), x[1]]; }) };
            D.inv.forEach(function (r) {
                if (r[14] !== 'I' || r[4] !== ic) return;
                (il[r[0]] || []).forEach(function (l) { if (!last[l[1]] || last[l[1]] < r[2]) last[l[1]] = r[2]; });
            });
            return { rows: Object.keys(last).filter(function (k) { return hit(H.item[k]); })
                .sort(function (a, b) { return last[a] < last[b] ? 1 : last[a] > last[b] ? -1 : (a < b ? -1 : 1); })
                .slice(0, cl ? 200 : 20).map(function (k) { return [String(k), H.item[k][1]]; }) };
        }
        /* sl . days (page DAILY, 30/11/2026): the salesmen that hold invoices, and one salesman day by day = the documents and the net of docs */
        if (cmd === 'sl') {
            var has = {};
            D.inv.forEach(function (r) { if (r[14] === 'I') has[r[5]] = 1; });
            return { rows: Object.keys(has).filter(function (k) { return H.rep[k]; })
                .sort(function (a, b) { return (+a || 0) - (+b || 0) || (a < b ? -1 : 1); })
                .map(function (k) { return [String(H.rep[k][0]), H.rep[k][1]]; }) };
        }
        if (cmd === 'days') {
            var dFrom = p.x02 || '', dTo = p.x03 || '', dSm = ',' + (p.x04 || '') + ',', dm = {}, dL = lines('invL', D.invL);
            if (!dFrom || !dTo || dSm === ',,') return { error: 'period' };
            D.inv.forEach(function (r) {
                var k = r[2].slice(0, 10), ld = 0, x;
                if (r[14] !== 'I' || k < dFrom || k > dTo || dSm.indexOf(',' + r[5] + ',') < 0) return;
                (dL[r[0]] || []).forEach(function (l) { ld += l[7]; });
                x = dm[k] || (dm[k] = [k, 0, 0, 0, 0, 0, 0]);
                x[r[16] ? 1 : 2]++; x[r[16] ? 4 : 5] += r[8] - ld - (r[15] || 0);
            });
            D.ret.forEach(function (r) {
                var k = r[2].slice(0, 10), x;
                if (k < dFrom || k > dTo || dSm.indexOf(',' + r[4] + ',') < 0) return;
                x = dm[k] || (dm[k] = [k, 0, 0, 0, 0, 0, 0]);
                x[3]++; x[6] -= r[8];
            });
            var fsm = (p.x04 || '').split(',')[0];
            return { ok: 1, now: now(), sm: p.x04, sn: H.rep[fsm] ? H.rep[fsm][1] : fsm, from: dFrom, to: dTo,
                days: Object.keys(dm).sort().map(function (k) { var x = dm[k]; x[4] = H.r2(x[4]); x[5] = H.r2(x[5]); x[6] = H.r2(x[6]); return x; }) };
        }
        if (cmd === 'docs') {
            var from = p.x02 || '0000-00', to = p.x03 || '9999-99', sm = p.x04 || '', cu = p.x05 || '', ik = p.x06 || '';
            if (!sm && !cu && !ik) return { error: 'scope' };
            var docs = [], invL = lines('invL', D.invL), retL = lines('retL', D.retL);
            D.inv.forEach(function (r) {
                var m = r[2].slice(0, from.length), m2 = r[2].slice(0, to.length);
                if (r[14] !== 'I' || m < from || m2 > to || (sm && r[5] !== sm) || (cu && r[4] !== cu)) return;
                var rp = H.rep[r[5]], c = H.cust[r[4]], ld = 0, n = {}, iq = 0, ig = 0, id = 0, ic2 = 0;
                (invL[r[0]] || []).forEach(function (l) { ld += l[7]; n[l[1]] = 1; if (ik && l[1] === ik) { iq += l[4]; ig += l[6]; id += l[7]; ic2 += l[8]; } });
                if (ik && !iq) return;
                docs.push([T_INV, r[0], r[1], r[2], r[16] ? 1 : 0, 0, rp[0], rp[1], c[0], c[1], Object.keys(n).length,
                    H.r2(r[8]), H.r2(ld), H.r2(r[15] || 0), H.r2(r[12]), ik ? iq : null, ik ? H.r2(ig) : null, ik ? H.r2(id) : null, ik ? H.r2(ic2) : null,
                    ik ? H.r2((ig - id) * D.meta.vat) : null]);
            });
            D.ret.forEach(function (r) {
                var m = r[2].slice(0, from.length), m2 = r[2].slice(0, to.length);
                if (m < from || m2 > to || (sm && r[4] !== sm) || (cu && r[3] !== cu)) return;
                var rp = H.rep[r[4]], c = H.cust[r[3]], ls = retL[r[0]] || [], iq = 0, ig = 0, ic2 = 0;
                if (ik) { ls.forEach(function (l) { if (l[1] === ik) { iq += l[4]; ig += l[6]; ic2 += l[7]; } }); if (!iq) return; }
                docs.push([T_RET, r[0], r[1], r[2], 0, 1, rp[0], rp[1], c[0], c[1], ls.length,
                    H.r2(r[8]), 0, 0, H.r2(r[11]), ik ? iq : null, ik ? H.r2(ig) : null, ik ? 0 : null, ik ? H.r2(ic2) : null, ik ? H.r2(ig * D.meta.vat) : null]);
            });
            docs.sort(function (a, b) { return a[3] < b[3] ? 1 : a[3] > b[3] ? -1 : 0; });
            var sc = { from: from, to: to, sm: sm, sn: sm && H.rep[sm] ? H.rep[sm][1] : '', cu: cu, cn: cu && H.cust[cu] ? H.cust[cu][1] : '' };
            return { ok: 1, cost: 1, now: now(), scope: sc, docs: docs.slice(0, 1500), more: docs.length > 1500 ? 1 : 0 };
        }
        return { error: 'unknown command' };
    };

    // GL entries by year/type/no
    H.glIndex = function () {
        if (H._gli) return H._gli;
        var o = {}, ln = lines('glL', D.glL);
        D.gl.forEach(function (e) { o[e[1] + '/' + e[2] + '/' + e[3]] = { e: e, l: ln[e[0]] || [] }; });
        return (H._gli = o);
    };
    H.acct = H.idx(D.accounts);
    H.branch = H.idx(D.branches);
    S.GL_ENTRY_AJAX = function (p) {
        var g = H.glIndex()[(+p.x02) + '/' + (+p.x03) + '/' + (+p.x04)];
        if (!g) return { error: 'entry not found' };
        var e = g.e, out = g.l.map(function (l, i) {
            var cc1 = l[4] || null, cc2 = l[5] || null, sub = l[6];
            var nm = (H.acct[l[1]] || [])[1] || l[1];
            if (sub) nm += ' - ' + ((H.cust[sub] || H.sup[sub] || [])[1] || sub);
            return [i + 1, l[1], nm, e[5], H.r2(l[2] - l[3]), cc1, cc2, e[4],
                cc1 && H.branch[cc1] ? H.branch[cc1][1] : '', cc2 && H.rep[cc2] ? H.rep[cc2][1] : ''];
        });
        return { ok: 1, y: e[1], t: e[2], n: e[3], dt: e[4], ds: e[5], lines: out };
    };
})();
