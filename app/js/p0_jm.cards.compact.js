(function () {
var P = {
box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8', tag: 'M20 13l-7 7a2 2 0 0 1-3 0l-7-7V3h10l7 7a2 2 0 0 1 0 3zM7.5 7.5h.01', up: 'M3 17l6-6 4 4 8-8M15 7h6v6', down: 'M3 7l6 6 4-4 8 8M15 17h6v-6',
off: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.7 5.7l12.6 12.6', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', scale: 'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', done: 'M9 12l2 2 4-5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'
}, last = {},
CSS = '.jc-row{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:14px}'
+ '.jc{--a:var(--navy);flex:1 1 215px;min-width:0;box-sizing:border-box;container-type:inline-size;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:10px;min-height:152px;padding:16px 18px;background:var(--panel);border:1px solid var(--border);border-radius:var(--r-card);color:var(--text);font-family:var(--font-body)}'
+ '.jc:hover{border-color:var(--a)}.jc.plum{--a:var(--purple)}.jc.good{--a:var(--good)}.jc.bad{--a:var(--bad)}'
+ '.jc.hero{flex:1.55 1 320px;border-color:transparent;color:var(--panel);background:radial-gradient(circle at 100% 0,color-mix(in srgb,var(--panel) 16%,transparent) 0 70px,transparent 71px),radial-gradient(circle at 92% 12%,color-mix(in srgb,var(--panel) 8%,transparent) 0 130px,transparent 131px),linear-gradient(120deg,var(--navy-dark),var(--navy) 55%,var(--purple))}'
+ 'html[dir=rtl] .jc.hero{background:radial-gradient(circle at 0 0,color-mix(in srgb,var(--panel) 16%,transparent) 0 70px,transparent 71px),radial-gradient(circle at 8% 12%,color-mix(in srgb,var(--panel) 8%,transparent) 0 130px,transparent 131px),linear-gradient(240deg,var(--navy-dark),var(--navy) 55%,var(--purple))}'
+ '.jc-h{display:flex;align-items:center;gap:9px;min-height:30px}.jc-i{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;color:var(--a);background:color-mix(in srgb,var(--a) 11%,transparent)}.jc-i svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
+ '.hero .jc-i{color:var(--panel);background:color-mix(in srgb,var(--panel) 18%,transparent)}.jc-t{flex:1;min-width:0;font-size:var(--fs-body);font-weight:600;line-height:1.35;color:var(--muted)}.hero .jc-t{color:var(--panel)}'
+ '.jc-c{flex:none;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-hint);font-weight:600;padding:3px 10px;border-radius:20px;color:var(--a);background:color-mix(in srgb,var(--a) 10%,transparent)}.hero .jc-c{color:var(--panel);background:color-mix(in srgb,var(--panel) 18%,transparent)}'
+ '.jc-v{font:700 clamp(var(--fs-figure),11.5cqi,var(--fs-kpi))/1.15 var(--font-head);font-variant-numeric:tabular-nums;white-space:nowrap}.hero .jc-v{font-size:clamp(var(--fs-kpi),9.5cqi,34px)}.jc-v small{font-size:var(--fs-label);font-weight:600;opacity:.65;margin-inline-start:5px}.bad .jc-v,.jc .jc-v .neg{color:var(--bad)!important}.jc.hero .neg{color:var(--panel)!important}.good .jc-v{color:var(--good)}'
+ '.jc-f{margin-top:auto;display:flex;flex-direction:column;gap:7px;font-size:var(--fs-label);color:var(--muted)}.hero .jc-f{color:color-mix(in srgb,var(--panel) 86%,transparent)}'
+ '.jc-b{display:flex;gap:2px;height:8px;border-radius:8px;overflow:hidden;background:var(--box-bg)}.hero .jc-b{background:color-mix(in srgb,var(--panel) 18%,transparent)}.jc-b i{display:block;height:100%;min-width:2px;background:var(--a)}.jc-b i+i{background:color-mix(in srgb,var(--a) 35%,var(--panel))}.hero .jc-b i{background:var(--panel)}.hero .jc-b i+i{background:color-mix(in srgb,var(--panel) 45%,transparent)}'
+ '.jc-l{display:flex;align-items:baseline;gap:6px;line-height:1.35}.jc-l span{flex:1;min-width:0}.jc-l b{color:var(--text);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.hero .jc-l b{color:var(--panel)}.jc-l em{font-style:normal;font-weight:700;font-variant-numeric:tabular-nums;color:var(--a)}.hero .jc-l em{color:var(--panel)}'
+ '.jc-l s{flex:none;align-self:center;width:8px;height:8px;border-radius:3px;background:var(--a)}.jc-l.o s{background:color-mix(in srgb,var(--a) 35%,var(--panel))}.hero .jc-l s{background:var(--panel)}.hero .jc-l.o s{background:color-mix(in srgb,var(--panel) 45%,transparent)}'
+ '.jc-g{display:flex;align-items:center;gap:12px}.jc-g svg{flex:none;width:58px;height:58px;transform:rotate(-90deg);fill:none;stroke-width:7}.jc-g circle{stroke:var(--box-bg)}.jc-g circle+circle{stroke:var(--a);stroke-linecap:round}.jc-g b{display:block;font:700 var(--fs-figure)/1.2 var(--font-head);color:var(--a);font-variant-numeric:tabular-nums}'
+ '.jc-x{display:grid;grid-template-columns:1fr 1fr;gap:2px;height:8px}.jc-x span{display:flex;background:var(--box-bg);border-radius:8px;overflow:hidden}.jc-x span:first-child{justify-content:flex-end}.jc-x i{height:100%;background:var(--bad)}.jc-x span+span i{background:var(--good)}'
+ '.jc-s{display:grid;grid-template-columns:1fr 1fr;gap:8px}.jc-s div{padding:7px 10px;border-radius:var(--box-r);background:var(--box-bg)}.jc-s b{display:block;font:700 var(--fs-panel)/1.25 var(--font-head);color:var(--navy);font-variant-numeric:tabular-nums}'
+ '.jc-m{display:inline-flex;max-width:100%;align-items:center;gap:7px;direction:ltr}.jc-m u{flex:0 1 auto;width:44px;min-width:0;height:6px;border-radius:6px;overflow:hidden;background:var(--navy-a12);text-decoration:none}.jc-m i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,var(--navy),var(--purple))}.jc-m.neg i{background:var(--bad)}'
+ '.jc-w{display:block}.jc-w u{display:block;height:4px;margin-top:4px;border-radius:4px;overflow:hidden;background:var(--navy-a06);text-decoration:none}.jc-w i{display:block;height:100%;border-radius:4px;background:color-mix(in srgb,var(--navy) 55%,var(--panel))}'
+ '.jc-seg{--i:0;--n:3;position:relative;display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0!important;height:38px;box-sizing:border-box;padding:3px!important;margin:0!important;background:var(--box-bg)!important;border:1px solid var(--box-line)!important;border-radius:var(--r-chip)!important}'
+ '.jc-seg::before{content:"";position:absolute;top:3px;bottom:3px;width:calc((100% - 6px)/var(--n));inset-inline-start:calc(3px + (100% - 6px)/var(--n)*var(--i));border-radius:8px;background:var(--pink);transition:inset-inline-start .28s cubic-bezier(.3,.9,.3,1)}'
+ '.jc-seg>button{position:relative;display:flex!important;align-items:center;justify-content:center;gap:6px;min-width:0;height:100%;margin:0!important;padding:0 8px!important;border:0!important;border-radius:8px!important;background:none!important;box-shadow:none!important;color:var(--navy)!important;font:600 var(--fs-body)/1 var(--font-body)!important;white-space:nowrap;cursor:pointer;transition:color .2s}'
+ '.jc-seg>button:hover{background:var(--navy-a06)!important}.jc-seg>button.active{color:var(--panel)!important;background:none!important}.jc-seg>button:disabled{color:var(--muted)!important;opacity:.5;cursor:default;background:none!important}.jc-seg.off{opacity:.45;pointer-events:none}'
+ '@media screen and (prefers-reduced-motion:no-preference){.jc-go .jc{animation:jcUp .45s both cubic-bezier(.2,.8,.3,1)}.jc-go .jc:nth-child(2){animation-delay:.05s}.jc-go .jc:nth-child(3){animation-delay:.1s}.jc-go .jc:nth-child(4){animation-delay:.15s}.jc-go .jc:nth-child(5){animation-delay:.2s}.jc-go .jc-b i,.jc-go .jc-x i{animation:jcW .8s .2s both cubic-bezier(.2,.8,.3,1)}.jc-go circle+circle{animation:jcR 1s .2s both cubic-bezier(.2,.8,.3,1)}}'
+ '@media (prefers-reduced-motion:reduce){.jc-seg::before{transition:none}}@keyframes jcUp{from{opacity:0;transform:translateY(10px)}}@keyframes jcW{from{width:0}}@keyframes jcR{from{stroke-dashoffset:151}}'
+ '@media print{.jc-m u,.jc-w u{display:none}}';
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function pc(x) { return Math.max(0, Math.min(100, x * 100)).toFixed(2); }
function css() { var s; if (!document.getElementById('jmCardsCss')) { s = document.createElement('style'); s.id = 'jmCardsCss'; s.textContent = CSS; document.head.appendChild(s); } }
function line(n, v, k, x) { return '<div class="jc-l' + (k ? ' ' + k : '') + '">' + (k === undefined ? '' : '<s></s>') + '<span>' + esc(n) + '</span>' + (x ? '<em>' + x + '</em>' : '') + '<b>' + v + '</b></div>'; }
function fig(c) {
var h = '', t = 0, r;
if (c.split) {
c.split.forEach(function (p) { t += Math.max(0, p.v); });
h += '<div class="jc-b">' + c.split.map(function (p) { return p.v > 0 ? '<i style="width:' + pc(p.v / t) + '%"></i>' : ''; }).join('') + '</div>' + c.split.map(function (p, i) { return line(p.n, p.x, i ? 'o' : '', t > 0 && p.v >= 0 ? (p.v / t * 100).toFixed(1) + '%' : ''); }).join('');
}
if (c.bar !== undefined) { h += '<div class="jc-b"><i style="width:' + pc(c.bar) + '%"></i></div>'; }
if (c.tug) { t = Math.max(c.tug[0], c.tug[1]) || 1; h += '<div class="jc-x"><span><i style="width:' + pc(c.tug[0] / t) + '%"></i></span><span><i style="width:' + pc(c.tug[1] / t) + '%"></i></span></div>'; }
if (c.ring !== undefined) { r = Math.max(0, Math.min(1, c.ring)); h += '<div class="jc-g"><svg viewBox="0 0 58 58"><circle cx="29" cy="29" r="24"/>' + (r > 0 ? '<circle cx="29" cy="29" r="24" stroke-dasharray="151" stroke-dashoffset="' + (151 * (1 - r)).toFixed(1) + '"/>' : '') + '</svg><div><b><bdi dir="ltr">' + (c.ring * 100).toFixed(1) + '%</bdi></b>' + esc(c.ringT || '') + '</div></div>'; }
if (c.list) { h += c.list.map(function (p) { return line(p[0], p[1]); }).join(''); }
if (c.stat) { h += '<div class="jc-s">' + c.stat.map(function (p) { return '<div><b>' + p[0] + '</b>' + esc(p[1]) + '</div>'; }).join('') + '</div>'; }
return h + (c.note ? '<div>' + c.note + '</div>' : '');
}
function card(c) {
return '<div class="jc ' + (c.tone || '') + '"><div class="jc-h"><span class="jc-i"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (P[c.ico] || P.box) + '"/></svg></span><span class="jc-t">' + esc(c.t) + '</span>' + (c.chip ? '<span class="jc-c" title="' + esc(c.chip) + '">' + esc(c.chip) + '</span>' : '')
+ '</div><div class="jc-v">' + c.v + (c.cur ? '<small>' + esc(c.cur) + '</small>' : '') + '</div><div class="jc-f">' + fig(c) + '</div></div>';
}
function put(box, L, key) { css(); box.className = 'jc-row' + (last[box.id] === key ? '' : ' jc-go'); last[box.id] = key; box.innerHTML = L.map(card).join(''); }
function seg(box) { var i, k = box.children, n = 0; css(); box.classList.add('jc-seg'); for (i = 0; i < k.length; i++) { if (k[i].classList.contains('active')) { n = i; } } box.style.setProperty('--n', k.length); box.style.setProperty('--i', n); }
function meter(r, t) { return '<span class="jc-m' + (r < 0 ? ' neg' : '') + '"><u><i style="width:' + pc(Math.abs(r)) + '%"></i></u><span>' + t + '</span></span>'; }
function fill(s, t) { return '<span class="jc-w">' + t + '<u><i style="width:' + pc(s) + '%"></i></u></span>'; }
css();
window.jmCards = { put: put, seg: seg, meter: meter, fill: fill };
}());
