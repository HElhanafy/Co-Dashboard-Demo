(function () {
    var S = window.DEMO_SRV, H = window.DEMO_H, R = window.DEMO_RENDERERS;
    var TD = H.today.replace(/^(\d\d)\/(\d\d)\/(\d{4})$/, '$3-$2-$1');
    var seed = 7, NAMES = [], NX = {}, ROWS = [], CARD = {};
    function rnd(n) { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n); }
    function pick(a) { return a[rnd(a.length)]; }
    function iso(y, m, d) { return y + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d; }
    function dx(p) { var k = p[1] + '|' + p[0]; if (NX[k] == null) { NX[k] = NAMES.length; NAMES.push([p[1], p[0]]); } return NX[k]; }
    var FN = [['Ahmed', 'أحمد'], ['Khaled', 'خالد'], ['Mohammed', 'محمد'], ['Saeed', 'سعيد'], ['Omar', 'عمر'], ['Yousef', 'يوسف'], ['Ibrahim', 'إبراهيم'], ['Tareq', 'طارق'], ['Majed', 'ماجد'], ['Fahad', 'فهد'], ['Sami', 'سامي'], ['Hassan', 'حسن']],
        MN = [['Abdullah', 'عبدالله'], ['Mahmoud', 'محمود'], ['Saleh', 'صالح'], ['Hussein', 'حسين'], ['Mustafa', 'مصطفى']],
        LN = [['Al Salem', 'السالم'], ['Mansour', 'منصور'], ['Al Harbi', 'الحربي'], ['Nasser', 'ناصر'], ['Al Shammari', 'الشمري'], ['Farouk', 'فاروق'], ['Sharif', 'شريف']],
        NAT = [['Egyptian', 'مصري'], ['Indian', 'هندي'], ['Pakistani', 'باكستاني'], ['Sudanese', 'سوداني'], ['Yemeni', 'يمني']], SA = ['Saudi', 'سعودي'];
    /* [group code, EN, AR, how many, first number, company, sector, department, jobs]; no Saudization group in the demo (a live-company case) */
    var G = [
        [1, 'Partners', 'الشركاء', 2, 1001, 'Co.', ['Management', 'الإدارة'], ['General management', 'الإدارة العامة'], [['General manager', 'المدير العام'], ['Deputy general manager', 'نائب المدير العام']]],
        [2, 'Finance', 'الإدارة المالية', 4, 1101, 'Co.', ['Management', 'الإدارة'], ['Finance', 'الإدارة المالية'], [['Finance manager', 'المدير المالي'], ['Accountant', 'محاسب'], ['Accountant', 'محاسب'], ['Cashier', 'أمين صندوق']]],
        [3, 'Administration', 'الشؤون الإدارية', 3, 1201, 'Co.', ['Management', 'الإدارة'], ['Human resources', 'الموارد البشرية'], [['HR officer', 'مسؤول موارد بشرية'], ['Government relations', 'معقب'], ['Secretary', 'سكرتير']]],
        [5, 'Central Sales Reps', 'مندوبو مبيعات الوسطى', 7, 2001, 'Co.', ['Sales', 'المبيعات'], ['Central sales', 'مبيعات الوسطى'], [['Sales supervisor', 'مشرف مبيعات'], ['Sales representative', 'مندوب مبيعات']]],
        [7, 'Central Warehouse', 'المستودع المركزي', 5, 5001, 'Co.', ['Operations', 'العمليات'], ['Central warehouse', 'المستودع المركزي'], [['Warehouse keeper', 'أمين مستودع'], ['Driver', 'سائق'], ['Worker', 'عامل']]],
        [8, 'West Branch', 'فرع الغربية', 5, 3001, 'Co.', ['Sales', 'المبيعات'], ['West sales', 'مبيعات الغربية'], [['Branch manager', 'مدير فرع'], ['Sales representative', 'مندوب مبيعات'], ['Warehouse keeper', 'أمين مستودع']]],
        [9, 'East Branch', 'فرع الشرقية', 4, 4001, 'Co.', ['Sales', 'المبيعات'], ['East sales', 'مبيعات الشرقية'], [['Branch manager', 'مدير فرع'], ['Sales representative', 'مندوب مبيعات']]]
    ];
    var SALES = { 5: 1, 8: 1, 9: 1 }, GRPOF = {};
    G.forEach(function (g) {
        var i, f, m, l, saudi, y, mo, d, code, act, bas, alw, hy, b0, rd, ra, job, nat, start, cs, ce, lf, n;
        for (i = 0; i < g[3]; i++) {
            f = pick(FN); m = pick(MN); l = pick(LN); saudi = g[0] === 1 || rnd(9) === 0; y = 2006 + rnd(19); mo = 1 + rnd(12); d = 1 + rnd(28);
            code = String(g[4] + i); n = ROWS.length; act = !(n === 16 || n === 25); GRPOF[code] = g[0];
            job = g[8][Math.min(i, g[8].length - 1)]; nat = saudi ? SA : pick(NAT); start = iso(y, mo, d);
            cs = iso(mo > 11 || (mo === 11 && d > 25) ? 2025 : 2026, mo, d); ce = iso(+cs.substring(0, 4) + 1, mo, d);
            if (n === 10) { cs = '2025-12-31'; ce = '2026-12-30'; } else if (n === 13) { cs = '2026-01-20'; ce = '2027-01-19'; } else if (n === 27) { cs = '2025-01-11'; ce = '2027-01-10'; }
            bas = (g[0] === 1 ? 20000 : 3000) + rnd(80) * 100; alw = rnd(8) * 100; hy = rnd(5) ? (10 + rnd(21)) * 1000 : 0;
            ra = rnd(4) ? (2 + rnd(8)) * 250 : null; rd = ra ? iso(2023 + rnd(4), 1 + rnd(12), 1) : null; if (rd && rd > TD) { rd = '2026-03-01'; }
            b0 = y >= 2023 || rnd(3) === 0 ? Math.max(1500, bas - (ra || 0) - rnd(6) * 500) : null;
            lf = rnd(5) ? iso(2025 + rnd(2), 1 + rnd(10), 1 + rnd(28)) : null; if (n === 9) { lf = '2026-12-20'; }
            ROWS.push([code, code, f[1] + ' ' + m[1] + ' ' + l[1], f[0] + ' ' + m[0] + ' ' + l[0], act ? 1 : 0, g[5], dx(g[7]), dx(job), dx(nat), dx(g[6]), g[0],
                       n === 4 || n === 22 ? null : (saudi ? '1' : '2') + String(100000000 + rnd(899999999)), start, cs, ce, act ? null : iso(2026, 3 + n % 6, 15),
                       b0, bas, alw, hy, rd, ra, act ? Math.round((rnd(3200) / 100 - 4) * 100) / 100 : null,
                       lf, lf ? (function (t) { t.setUTCDate(t.getUTCDate() + 29); return t.toISOString().substring(0, 10); }(new Date(lf + 'T00:00:00Z'))) : null,
                       lf && rnd(3) ? lf : null, act && n === 9 ? 1 : 0, lf ? 2000 + rnd(60) * 100 : null, n % 3 === 0 ? null : (n % 5 === 0 ? 0 : (n % 2 ? 1 : 2))]);
            if (n % 3 === 0) { ROWS[n][13] = null; } else if (n === 10) { ROWS[n][13] = '2024-12-31'; }
            CARD[code] = { code: code, no: code, na: f[1] + ' ' + m[1] + ' ' + l[1], ne: f[0] + ' ' + m[0] + ' ' + l[0], act: act ? 1 : 0, st: act ? 0 : 4, start: start, term: act ? null : iso(2026, 3 + n % 6, 15), birth: iso(y - 26, mo, d),
                           gender: '0', nat: nat[1], nate: nat[0], job: job[1], jobe: job[0], dept: g[7][1], depte: g[7][0], comp: g[5], l2: g[6][0], l3: null, cc1: '1020' + code, cc1n: g[7][1], cc1e: g[7][0], cc2: null,
                           dcsn: '3', dcsnDate: cs, renew: cs, cend: ce, idno: ROWS[n][11], pass: null, up: 1, conEd: 1,
                           con: n % 3 === 0 ? null : { type: n % 5 === 0 ? 'U' : 'F', years: n % 2 ? 1 : 2, start: n === 10 ? '2024-12-31' : cs, by: 'ADMIN', at: '20/12/2026 10:15' } };
        }
    });
    /* the stub of the tabs was written for four sample employees: 11 a salesman with a vehicle, 12 an office employee, 14 one who left */
    function K(c) { var e = CARD[c]; return !e ? '12' : (!e.act ? '14' : (SALES[GRPOF[c]] ? '11' : '12')); }
    function SE(c) { var e = CARD[c] || {}; return { code: c, no: e.no || c, na: e.na || null, ne: e.ne || '' }; }
    function tab(name, a) {
        var kk = K(a.x02);

        var out, r, x;
        if (name === 'EMP_SLIPS_AJAX') {
            x = +(a.x02 || 2026);
            out = { ok: 1, emp: SE(a.x01), y: x, years: [2026, 2025, 2024], rows: [], leaves: [[12, x + '-07-02', x + '-07-31', '30.00'], [2, x + '-08-01', x + '-09-06', '37.00']], stl: [[x + '-07-01', '8000.00', x + '/106/60140']] };
            for (r = (x === 2026 ? 10 : 12); r >= 1; r--) { out.rows.push([r, '8000.00', '2500.00', '0.00', '100.00', '0.00', r === 3 ? '350.00' : '0.00', '0.00', '0.00', r === 3 ? '10950.00' : '10600.00', r % 4 ? '1000.00' : '0.00', '0.00', r === 2 ? '266.67' : '0.00', '0.00', String(((r % 4 ? 1000 : 0) + (r === 2 ? 266.67 : 0)).toFixed(2)), String(((r === 3 ? 10950 : 10600) - (r % 4 ? 1000 : 0) - (r === 2 ? 266.67 : 0)).toFixed(2)), x + '/111/' + (r * 10000 + 12), r === 9 ? 7 : 1]); }
            out.rows = out.rows.filter(function (z) { return z[0] !== 7 && z[0] !== 8; });
        } else if (name === 'EMPCARD_PAY_AJAX') {
            window.MR = window.MR || { '11': [[1, '2022-03-01', '2700.00', '3000.00', 'Excel load 25/11/2026', 'EXCEL LOAD', '25/11/2026 14:22']] }; window.MR[a.x02] = window.MR[a.x02] || [];
            window.RZP = window.RZP || { '11': { '20240301': [1, 950] } }; window.RZP[a.x02] = window.RZP[a.x02] || {};
            if (a.x01 === 'raise') { window.MR[a.x02].push([window.MR[a.x02].length + 1, a.x03, (+a.x04).toFixed(2), (+a.x05).toFixed(2), a.x06 || null, 'ADMIN', '20/11/2026 21:00']); }
            window.H0 = window.H0 || {}; if (a.x01 === 'hire') { window.H0[a.x02] = (+a.x03).toFixed(2); }
            if (a.x01 === 'rvoid') { window.MR[a.x02] = window.MR[a.x02].filter(function (z) { return String(z[0]) !== String(a.x03); }); }
            out = { ok: 1, b0: (window.H0[a.x02] || null), today: TD, sal: [['2021-01-12', 1, '3000.00', '300.00', '0.00', '0.00', '0.00', '0.00', '0.00', 0, 3, '10500.00'], ['2024-03-01', 1, '3500.00', '400.00', '300.00', '100.00', '200.00', '0.00', '0.00', null, null, null], ['2025-03-01', 1, '4000.00', '400.00', '300.00', '100.00', '200.00', '0.00', '0.00', null, null, null]],
                    house: kk === '11' ? [['2023-03-01', '30000.00', 2, 3, '18000.00', 3]] : kk === '13' ? [['2024-01-01', '12000.00', 2, 0, '0.00', 0]] : [],
                    hpay: kk === '12' ? [['10500.00', '2025-01-01', '2026-01-01', '2024-12-19', 1, null, null, null], ['10500.00', '2026-01-01', '2027-01-01', '2025-11-10', 1, '2025', '106', '110047']] : [], adm: 1, me: 'ADMIN', up: 1, rp: window.RZP[a.x02], mr: window.MR[a.x02],
                    loans: [[1, 'Personal', '2025-02-01', '4000.00', '500.00', 1, 0, '4000.00'], [2, 'Personal', '2026-06-15', '3000.00', '500.00', 1, 0, '1500.00']],
                    slips: [[2026, 10, '7000.00', '500.00', '6500.00', '500.00', '2500.00', '3500.00'], [2026, 9, '7000.00', '500.00', '6500.00', '500.00', '2500.00', '3500.00'], [2026, 8, '7000.00', '0.00', '7000.00', '0.00', '2500.00', '3500.00']] };
            if (kk === '14') { out.sal = [out.sal[0]]; }
        } else if (name === 'ARCH_AJAX') {
            /* stub of the shared archive process for the real archive window (the other papers of the employee): list, up, void */
            if (a.x01 === 'list') { out = { ok: 1, adm: 1, max: 10, can: 1, today: TD, party: { k: 'E', c: a.x05, e: 'Sample employee', a: '\u0645\u0648\u0638\u0641 \u062a\u062c\u0631\u064a\u0628\u064a' }, types: [], docs: [] }; }
            else if (a.x01 === 'up') { window.OSEQ = (window.OSEQ || 700) + 1; (window.OTH[a.x06] = window.OTH[a.x06] || []).push([window.OSEQ, a.f02 ? a.f02[0] : '', a.x09 || null, a.x10 || null]); out = { ok: 1, id: window.OSEQ, page: 1 }; }
            else if (a.x01 === 'void') { Object.keys(window.OTH).forEach(function (k) { window.OTH[k] = window.OTH[k].filter(function (r) { return String(r[0]) !== String(a.x02); }); }); out = { ok: 1 }; }
        } else if (name === 'EMPCARD_DOC_AJAX') {
            /* the six papers of the employee file; the stub archive window (window.jmArch below) writes into window.DOCS */
            window.DOCS = window.DOCS || { '11': { HR_ID: ['2027-03-14', 1, 501], HR_PASS: ['2026-12-28', 2, 502], HR_CONTRACT: ['2026-09-30', 1, 503], HR_IBAN: [null, 1, 504] }, '12': { HR_ID: ['2025-08-01', 1, 511] } };
            out = { ok: 1, up: 1, soon: 60, types: [['HR_ID', 'ID or Iqama', '\u0627\u0644\u0647\u0648\u064a\u0629 \u0623\u0648 \u0627\u0644\u0625\u0642\u0627\u0645\u0629', 1, 1], ['HR_PASS', 'Passport', '\u062c\u0648\u0627\u0632 \u0627\u0644\u0633\u0641\u0631', 1, 1],
                    ['HR_CONTRACT', 'Work contract', '\u0639\u0642\u062f \u0627\u0644\u0639\u0645\u0644', 1, 1], ['HR_IBAN', 'IBAN', '\u0627\u0644\u0622\u064a\u0628\u0627\u0646', 1, 0],
                    ['HR_QUAL', 'Qualification', '\u0627\u0644\u0645\u0624\u0647\u0644', 0, 0], ['HR_DL', 'Driving licence', '\u0631\u062e\u0635\u0629 \u0627\u0644\u0642\u064a\u0627\u062f\u0629', 0, 1]],
                    docs: window.DOCS[a.x02] || window.DOCS[kk] || {}, other: (window.OTH[a.x02] || []).slice().reverse(), sys: { HR_ID: '2025-02-10', HR_PASS: '2026-12-28', HR_DL: '2024-06-01' } };
        } else if (name === 'EMPCARD_TIME_AJAX') {
            /* leaves and settlements in the shape of employee 2002; the stub archive window counts the papers of a settlement in window.LVF */
            window.LVF = window.LVF || { '4': [2, 801] }; window.RSF = window.RSF || { '6': [1] };
            x = function (k) { return (window.LVF[k] || [0, null]); };
            out = { ok: 1, up: 1, bal: kk === '14' ? null : { base: '2026-09-30', taken: 0, e365: '4.36', l365: '4.36', e360: '4.33', l360: '4.33' },
                    last: kk === '13' ? null : { from: '2026-07-02', to: '2026-07-31', days: 30, back: '2026-09-07', n: 4 },
                    eos: { base: '2006-10-01', until: kk === '14' ? '2025-12-31' : TD, wage: '10600.00', a365: '186981.26', a360: '187001.67' },
                    leaves: kk === '13' ? [] : [[9, 2, '2026-08-01', '2026-09-06', 37, null, null], [8, 12, '2026-07-02', '2026-07-31', 30, '8000.00', '2026/111/70002', (window.RSF['8'] || [0])[0], 950], [7, 2, '2025-07-24', '2025-08-09', 17, null, null],
                             [6, 12, '2025-06-24', '2025-07-23', 30, '8000.00', '2025/111/60022', (window.RSF['6'] || [0])[0], 951], [5, 5, '2025-02-21', '2025-02-21', 1, null, null]],
                    stl: kk === '13' ? [] : [[5, 1, '2027-01-15', '2027-09-30', 0, '30.00', '8000.00', '3480.00', '0.00', '0.00', '0.00', null, null, x('5')[0], x('5')[1], '2026-10-01'],
                          [4, 1, '2026-07-01', '2026-09-30', 361, '30.08', '8000.00', '3480.00', '0.00', '0.00', '0.00', '2026/111/70002', '2026/106/60140', x('4')[0], x('4')[1], '2025-10-01'],
                          [3, 1, '2025-06-23', '2025-09-30', 361, '30.08', '8000.00', '4520.00', '0.00', '0.00', '0.00', '2025/111/60022', '2025/106/60101', x('3')[0], x('3')[1], '2024-10-01']]
                          .concat(kk === '14' ? [[6, 4, '2025-12-31', '2025-12-31', 1900, '0.00', '2100.00', '0.00', '27500.00', '0.00', '1200.00', '2025/111/120090', '2026/106/10012', x('6')[0], x('6')[1], '2020-09-19']] : []) };
        } else if (name === 'EMPCARD_CUST_AJAX') {
            /* the vehicles the vehicle card ties to the employee, and his handover periods */
            out = { ok: 1, cars: kk === '11' ? [['102002017', '\u0623 \u0628 \u062c 1234', 'Toyota Hilux 2022', '\u062a\u0648\u064a\u0648\u062a\u0627 \u0647\u0627\u064a\u0644\u0643\u0633 2022', 'Private transport', '\u0646\u0642\u0644 \u062e\u0627\u0635', 'Pickup', '\u0628\u0643\u0628',
                                                     'White', '\u0623\u0628\u064a\u0636', '2025-03-01', '86500', 'S', 'O', 'Toyota', '\u062a\u0648\u064a\u0648\u062a\u0627', 'Hilux', '\u0647\u0627\u064a\u0644\u0643\u0633', '2022', '784512963', null, null]] : [],
                    hist: kk === '11' ? [['102002017', '\u0623 \u0628 \u062c 1234', 'Toyota Hilux 2022', '\u062a\u0648\u064a\u0648\u062a\u0627 \u0647\u0627\u064a\u0644\u0643\u0633 2022', '2025-03-01', null, '86500', 'A', null],
                                             ['102002009', '\u062f \u0647\u0640 \u0648 5678', 'Hyundai Accent 2019', '\u0647\u064a\u0648\u0646\u062f\u0627\u064a \u0623\u0643\u0633\u0646\u062a 2019', '2022-06-15', '2025-02-28', '41200', 'A', '\u0633\u064f\u0644\u0651\u0645\u062a \u0644\u0645\u0646\u062f\u0648\u0628 \u0622\u062e\u0631']] : [] };
        } else if (name === 'EMPCARD_COST_AJAX') {
            /* made up, in the shape of employee 2002: summed rows only; the first employee is a salesman who holds a vehicle, the others have expenses only */
            x = +(a.x03 || 2026); r = kk === '11';
            out = { ok: 1, y: x, years: [2026, 2025, 2024, 2023], rev: r ? '7263287.00' : '0.00', exp: r ? '4921914.65' : '114622.52', net: r ? '2341372.35' : '-114622.52', pct: r ? '67.8' : null, prov: '135002.00',
                    rows: (r ? [['REV', 'Net sales', '\u0635\u0627\u0641\u064a \u0627\u0644\u0645\u0628\u064a\u0639\u0627\u062a', '7263287.00', 0],
                                ['COGS', 'Net cost of goods sold', '\u0635\u0627\u0641\u064a \u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u0628\u0636\u0627\u0639\u0629 \u0627\u0644\u0645\u0628\u0627\u0639\u0629', '4782715.48', 0]] : []).concat([
                           ['SAL', 'Salaries and allowances', '\u0631\u0648\u0627\u062a\u0628 \u0648\u0628\u062f\u0644\u0627\u062a', '94643.56', 1], ['FEES', 'Fees and iqamas', '\u0631\u0633\u0648\u0645 \u0648\u0625\u0642\u0627\u0645\u0627\u062a', '11197.88', 0],
                           ['MED', 'Medical insurance', '\u062a\u0623\u0645\u064a\u0646 \u0637\u0628\u064a', '7380.37', 0]]).concat(r ? [['CUST', 'Custody expenses', '\u0645\u0635\u0631\u0648\u0641 \u0639\u0647\u062f\u0629', '24576.65', 1]] : [])
                          .concat([['OTHER', 'Other expenses', '\u0645\u0635\u0631\u0648\u0641\u0627\u062a \u0623\u062e\u0631\u0649', '1400.71', 1]]),
                    det: { SAL: [['Basic salary', '\u0627\u0644\u0631\u0627\u062a\u0628 \u0627\u0644\u0627\u0633\u0627\u0633\u0649', '62400.00'], ['Housing allowance', '\u0628\u062f\u0644 \u0627\u0644\u0633\u0643\u0646', '22000.00'],
                                 ['Phone allowance', '\u0628\u062f\u0644 \u0647\u0627\u062a\u0641', '780.00'], ['Annual leave pay', '\u0628\u062f\u0644 \u0627\u062c\u0627\u0632\u0629 \u0633\u0646\u0648\u064a\u0629', '5983.56'],
                                 ['Annual travel tickets', '\u0628\u062f\u0644 \u062a\u0630\u0627\u0643\u0631 \u0633\u0641\u0631 \u0633\u0646\u0648\u064a\u0629', '3480.00']],
                           PROV: [['Annual leave pay provision', '\u0645\u062e\u0635\u0635 \u0628\u062f\u0644 \u0627\u062c\u0627\u0632\u0629 \u0633\u0646\u0648\u064a\u0629', '0.00'], ['End of service provision', '\u0645\u062e\u0635\u0635 \u0646\u0647\u0627\u064a\u0629 \u062e\u062f\u0645\u0629 \u0627\u0644\u0645\u0648\u0638\u0641\u064a\u0646', '135002.00']],
                           OTHER: [['Fees and subscriptions', '\u0631\u0633\u0648\u0645 \u0648\u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a', '74.75'], ['Travel visas', '\u062a\u0627\u0634\u064a\u0631\u0627\u062a \u0633\u0641\u0631', '200.00'],
                                   ['Sales commission', '\u0639\u0645\u0648\u0644\u0629 \u0645\u0628\u064a\u0639\u0627\u062a', '583.00'], ['Travel and stay', '\u0645\u0635\u0627\u0631\u064a\u0641 \u0633\u0641\u0631 \u0648\u0627\u0642\u0627\u0645\u0629', '500.00'],
                                   ['Discount allowed', '\u0627\u0644\u062e\u0635\u0645 \u0627\u0644\u0645\u0645\u0646\u0648\u062d', '42.96']],
                           CUST: r ? [{ plate: '\u0623 \u0628 \u062c 1234', ne: 'Toyota Hilux 2022', na: '\u062a\u0648\u064a\u0648\u062a\u0627 \u0647\u0627\u064a\u0644\u0643\u0633 2022', from: '2025-03-01', total: '24576.65',
                                        items: [['Fuel', '\u0645\u062d\u0631\u0648\u0642\u0627\u062a', '7380.00'], ['Maintenance', '\u0635\u064a\u0627\u0646\u0629', '6240.00'], ['Depreciation', '\u0625\u0647\u0644\u0627\u0643', '8000.00'],
                                                ['Insurance', '\u062a\u0623\u0645\u064a\u0646', '2956.65']] }] : [] },
                    months: [[1, r ? '651000.00' : 0, '11240.00'], [2, r ? '668400.00' : 0, '10973.33'], [3, r ? '802150.00' : 0, '11590.00'], [4, r ? '579900.00' : 0, '11240.00'], [5, r ? '695300.00' : 0, '11240.00'],
                             [6, r ? '910250.00' : 0, '12610.00'], [7, r ? '788600.00' : 0, '22470.00'], [8, r ? '501700.00' : 0, '9990.00'], [9, r ? '656200.00' : 0, '9520.00'], [10, r ? '1009787.00' : 0, '3749.19']] };
        }
        return out;
    }
    ['EMP_SLIPS_AJAX', 'EMPCARD_PAY_AJAX', 'ARCH_AJAX', 'EMPCARD_DOC_AJAX', 'EMPCARD_TIME_AJAX', 'EMPCARD_CUST_AJAX', 'EMPCARD_COST_AJAX'].forEach(function (n) {
        S[n] = function (a) { return tab(n, a); };
    });
    /* the salary history of the stub follows the current salary of the employee in the list */
    S.EMPCARD_PAY_AJAX = function (a) {
        var o = tab('EMPCARD_PAY_AJAX', a), r = ROWS.filter(function (z) { return z[0] === a.x02; })[0], f;
        if (o.sal && o.sal.length && r && r[17]) {
            f = r[17] / +o.sal[o.sal.length - 1][2];
            o.sal = o.sal.map(function (z) { return z.map(function (v, i) { return typeof v === 'string' && ((i >= 2 && i <= 8) || i === 11) ? (Math.round(+v * f / 50) * 50).toFixed(2) : v; }); });
        }
        return o;
    };
    /* places 14 and 30 to 36 of the list (27/12/2026): the contract end and what the alert filters read (leave due, the expiry of the papers, missing data) - made up around the demo day */
    function alDay(k) { var t = new Date(TD + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().substring(0, 10); }
    S.EMPLIST_AJAX = function () {
        if (ROWS.length && ROWS[0].length < 31) {
            ROWS.forEach(function (r, n) {
                var act = r[4] === 1, sau = String(r[11] || '1').charAt(0) === '1';
                if (r.length < 30) { r.push(n % 9 === 4 ? null : 'SA' + (10 + n % 80) + '4500000' + String(100000000000 + n * 7919 % 899999999).substring(0, 12) + '0'); }   /* place 29, a made-up IBAN */
                r[14] = r[13] && r[28] ? (function (t) { t.setUTCFullYear(t.getUTCFullYear() + r[28]); t.setUTCDate(t.getUTCDate() - 1); return t.toISOString().substring(0, 10); }(new Date(r[13] + 'T00:00:00Z'))) : null;
                r.push(act ? alDay(n % 9 === 1 ? -6 : n % 6 === 2 ? 12 + n : 70 + n * 9) : null,
                       !act || n % 5 === 0 ? null : alDay(n % 8 === 3 ? -20 : n % 7 === 5 ? 25 + n : 240 + n * 7),
                       !act || sau || n % 4 === 0 ? null : alDay(n % 10 === 7 ? 18 : 600 + n * 5),
                       act && n % 6 === 4 ? alDay(n % 12 === 4 ? 9 : 400) : null,
                       act && n % 11 === 8 ? alDay(n === 8 ? -30 : 150) : null,
                       act ? n % 3 : 0, act && r[28] !== 0 && !r[14] ? 1 : 0);
            });
        }
        return { ok: 1, cost: 1, today: TD, grp: G.map(function (g) { return [g[0], g[2], g[1]]; }), emp: ROWS, names: NAMES };
    };
    S.EMPCARD_AJAX = function (a) {
        if (a.x01 === 'emp') { return CARD[a.x02] ? { ok: 1, today: TD, asOf: H.asOf, e: CARD[a.x02] } : { ok: 0, error: 'the employee was not found' }; }
        if (a.x01 === 'ids') { if (CARD[a.x02]) { CARD[a.x02].idno = a.x03 || null; CARD[a.x02].pass = a.x04 || null; } return { ok: 1 }; }
        return { ok: 1, adm: 1, today: TD, asOf: H.asOf, emp: ROWS.map(function (r) { return [r[0], r[1], r[2], r[3], r[4], NAMES[r[6]][1], NAMES[r[7]][1], r[5], r[11] || '']; }) };
    };
    S.EMPCARD_OV_AJAX = function (a) {
        var c = { type: a.x03, years: a.x04 ? +a.x04 : null, start: a.x05, by: 'ADMIN', at: H.asOf.slice(0, 16) };
        if (CARD[a.x02]) { CARD[a.x02].con = c; }
        return { ok: 1, con: c };
    };
    R.empcard = function () { return { id: 'ec-data', data: { today: TD, adm: 1, cost: 1 } }; };

    /* stub of the archive window: Attach / Replace files a paper that expires in a year, View only says which paper */
    /* stub of the shared maintenance component: it only says which vehicle it was opened for */
    window.jmCarMaint = { open: function (o) { o.odo.innerHTML = '<div class="ec-soon"><b>jmCarMaint: odometer box of ' + o.car + '</b></div>'; o.body.innerHTML = '<div class="ec-soon">jmCarMaint: maintenance history of plate ' + o.plate + '</div>'; } };
    window.OTH = { '11': [[601, '\u0634\u0647\u0627\u062f\u0629 \u062f\u0648\u0631\u0629 \u0627\u0644\u0633\u0644\u0627\u0645\u0629', '2026-12-20', '\u0646\u0633\u062e\u0629 \u0645\u0635\u062f\u0642\u0629'], [602, '\u062e\u0637\u0627\u0628 \u062a\u0639\u0631\u064a\u0641 \u0628\u0627\u0644\u0631\u0627\u062a\u0628', null, null]] };
    window.jmArch = { cancel: function (id, done) { if (id === 950) { Object.keys(window.RZP).forEach(function (c) { Object.keys(window.RZP[c]).forEach(function (r) { if (window.RZP[c][r][1] === 950) { delete window.RZP[c][r]; } }); }); done(); return; } if (window.jmArchReal) { window.jmArchReal.cancel(id, done); } },
                      upload: function (o) { if (o.type === 'HR_OTHER' && window.jmArchReal) { window.jmArchReal.upload(o); return; } if (o.ref && o.type === 'HR_RAISE') { window.RZP[o.code] = window.RZP[o.code] || {}; window.RZP[o.code][o.ref] = [o.replace ? 1 : ((window.RZP[o.code][o.ref] || [0])[0] + 1), 950]; o.done(); return; } if (o.ref && o.type === 'HR_RESUME') { window.RSF[o.ref] = [(window.RSF[o.ref] || [0])[0] + 1]; o.done(); return; }
        if (o.ref) { window.LVF[o.ref] = [(window.LVF[o.ref] || [0])[0] + 1, 900]; o.done(); return; } window.DOCS[o.code] = window.DOCS[o.code] || {}; window.DOCS[o.code][o.type] = [o.exp ? '2027-11-21' : null, 1, 900]; o.done(); },
                      view: function (o, id) { window.alert('jmArch.view: paper ' + id); } };

})();
