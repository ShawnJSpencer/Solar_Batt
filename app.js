(() => {
  'use strict';
  const D = SB_DATA, { fmt, esc } = R;
  const $ = s => document.querySelector(s);
  const KEY = 'solarbatt.v1';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rid = () => Math.random().toString(36).slice(2, 9);
  const byId = (arr, id) => arr.find(x => x.id === id);
  const brandColor = b => (D.brands[b] || {}).color || '#f6c66b';

  /* ---------------- icons ---------------- */
  const sv = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    power: sv('<rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3"/><path d="M11.5 8.5 9 12.5h3.5L10 15.5"/>'),
    batteries: sv('<rect x="4" y="5" width="16" height="5" rx="1.5"/><rect x="4" y="13" width="16" height="5" rx="1.5"/><path d="M7 7.5h3M7 15.5h3"/><circle cx="16.5" cy="7.5" r=".6"/><circle cx="16.5" cy="15.5" r=".6"/>'),
    solar: sv('<path d="M4 20 6 11h12l2 9z"/><path d="M5 15.5h14M10 11l-1 9M14 11l1 9"/><circle cx="12" cy="5" r="2"/><path d="M12 1.5v.5M15.5 5h.5M8 5h.5M14.5 2.5l.4-.4M9.1 2.1l.4.4"/>'),
    compare: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    plus: sv('<path d="M12 5v14M5 12h14"/>'),
    search: sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    trash: sv('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    ext: sv('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    'Kitchen': sv('<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 9.5h12M9 5.5v2M9 12.5v3"/>'),
    'Climate': sv('<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2"/>'),
    'Shop & Tools': sv('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>'),
    'Lighting': sv('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    'Electronics': sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    'Home': sv('<path d="m3 11 9-7 9 7"/><path d="M5 9.5V20h14V9.5M10 20v-5h4v5"/>'),
    'RV & Camper': sv('<path d="M2 17V8a2 2 0 0 1 2-2h11l5 5v6H2z"/><path d="M20 17h2M6 10h4v3H6zM13 10h2v7"/><circle cx="7" cy="18" r="2"/>'),
    'Custom': sv('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>')
  };
  const CATS = ['Kitchen', 'Climate', 'Shop & Tools', 'Lighting', 'Electronics', 'Home', 'RV & Camper'];
  const CAT_COLORS = { 'Kitchen': '#f6c66b', 'Climate': '#5fe1ff', 'Shop & Tools': '#ff9a3c', 'Lighting': '#ffe3a3', 'Electronics': '#a78bfa', 'Home': '#3ee08f', 'RV & Camper': '#ff7eb6', 'Custom': '#9aa4b2' };
  const VIEWS = [['power', 'Power', 'Will it run?'], ['batteries', 'Batteries', 'Batteries'], ['solar', 'Solar', 'Solar'], ['compare', 'Compare', 'Compare']];
  const PMETA = { shed: { name: 'Shed', color: '#f6c66b' }, camper: { name: 'Camper', color: '#5fe1ff' }, house: { name: 'House', color: '#a78bfa' } };

  /* ---------------- state ---------------- */
  const Lo = (id, qty = 1, over = {}) => { const d = byId(D.devices, id); return { uid: rid(), ref: id, n: d.n, c: d.c, w: d.w, s: d.s, d: d.d, h: d.h, v: d.v, qty, solo: d.c === 'Shop & Tools', ...over }; };

  /* Factory baseline: 2015 Keystone Bullet Premier Ultra Lite 26RBPR */
  const C = (n, c, w, s, d, h, v, qty = 1, extra = {}) => ({ uid: rid(), ref: 'custom', n, c, w, s, d, h, v, qty, solo: false, src: '26RBPR', ...extra });
  const RBPR = () => [
    { ...Lo('rv-ac-13', 0, { n: '13,500 BTU ducted A/C', h: 6 }), src: '26RBPR' },
    C('30,000 BTU furnace blower (12V)', 'Climate', 100, 200, 0.5, 10, 12),
    C('8 cu ft 2-way fridge — on propane (12V controls)', 'Kitchen', 6, 6, 1, 24, 12),
    C('8 cu ft 2-way fridge — on electric', 'Kitchen', 325, 325, 0.5, 24, 120, 0),
    C('6 gal water heater — gas (DSI igniter)', 'RV & Camper', 6, 12, 0.3, 24, 12),
    C('6 gal water heater — electric element', 'RV & Camper', 1440, 1440, 0.3, 24, 120, 0),
    { ...Lo('rv-micro', 1, { n: 'Microwave', solo: true }), src: '26RBPR' },
    C('42" LED TV', 'Electronics', 70, 70, 1, 3, 120),
    C('Bluetooth stereo (12V)', 'Electronics', 15, 15, 1, 3, 12),
    { ...Lo('rv-lights', 1, { n: 'LED ceiling lights (12V)' }), src: '26RBPR' },
    C('Amber patio + awning LED lights (12V)', 'Lighting', 12, 12, 1, 3, 12),
    C('Range hood fan + light (12V)', 'Kitchen', 25, 25, 1, 0.5, 12),
    C('Bath vent fan (12V)', 'Climate', 30, 30, 1, 0.5, 12),
    { ...Lo('rv-pump', 1, { n: 'Water pump (12V)' }), src: '26RBPR' },
    { ...Lo('rv-awning', 1, { n: 'Power awning motor (12V)', solo: true }), src: '26RBPR' },
    C('Slide-out motors (2 slides, 12V)', 'RV & Camper', 360, 480, 1, 0.02, 12, 1, { solo: true }),
    { ...Lo('rv-jack', 1, { n: 'Power tongue jack (12V)', solo: true }), src: '26RBPR' },
    { ...Lo('rv-detector', 1, { n: 'LP/CO + smoke detectors, monitor panel (parasitic)' }), src: '26RBPR' },
    { ...Lo('phone', 2), src: 'you' },
    { ...Lo('coffee', 1, { solo: true }), src: 'you' }
  ];
  const sysDefaults = { type: 'station', stationId: 'j-e2000v2', expIdx: 0, expN: 0, bankId: 'eg4-lp4v2', bankN: 2, invId: 'eg4-6000xp', mpptId: 'vic-150-45' };
  function defaults() {
    return {
      v: 1, project: 'camper', view: 'power', month: new Date().getMonth(),
      projects: {
        shed: {
          loads: [Lo('shoplight'), Lo('mitersaw'), Lo('circsaw'), Lo('charger'), Lo('speaker'), Lo('fan', 1, { h: 4 })],
          system: { ...sysDefaults, type: 'station', stationId: 'j-e2000v2' },
          solar: { panelId: 'rich-200-b', count: 2, mount: 'tilted', roofW: 8, roofL: 12, setback: 6, tmin: -25, derate: 0.77 },
          cfg: { dod: 0.9, effAC: 0.88 }
        },
        camper: {
          loads: RBPR(),
          system: { ...sysDefaults, type: 'bank', bankId: 'eg4-lp4-12', bankN: 1, invId: 'vic-mp-12', mpptId: 'vic-150-45', stationId: 'a-c2000g2' },
          solar: { panelId: 'rich-200-b', count: 4, mount: 'flat', roofW: 7, roofL: 18, setback: 4, tmin: -25, derate: 0.75 },
          cfg: { dod: 0.9, effAC: 0.88 }
        },
        house: {
          loads: [Lo('fridge'), Lo('freezer'), Lo('furnace'), Lo('wifi'), Lo('ledbulb', 8), Lo('tv'), Lo('laptop'), Lo('microwave'), Lo('washer'), Lo('phone', 3)],
          system: { ...sysDefaults, type: 'bank', bankId: 'eg4-lp4v2', bankN: 4, invId: 'eg4-6000xp', stationId: 'a-f3800p' },
          solar: { panelId: 'rec-np3-b', count: 12, mount: 'tilted', roofW: 18, roofL: 40, setback: 18, tmin: -25, derate: 0.8 },
          cfg: { dod: 0.9, effAC: 0.9 }
        }
      },
      compare: { bat: ['j-e2000v2', 'a-c2000g2', 'e-dp3', 'b-ac200l'], pan: ['rec-np3-b', 'qcells-blk', 'aptos-400', 'rich-200-b'] },
      photos: {},
      ui: { batTab: 'station', brand: 'All', sort: 'price', q: '', black: true, panSort: 'w', cmpTab: 'bat', priceMode: 'deal' }
    };
  }
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  if (!S || S.v !== 1) S = defaults();
  if (!S.ui.priceMode) S.ui.priceMode = 'deal';
  const P = () => S.projects[S.project];
  let saveT;
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 150); };

  /* ---------------- calculations ---------------- */
  const fmtDur = h => !isFinite(h) ? '∞' : h < 1 ? `${Math.round(h * 60)} min` : h < 48 ? `${fmt(h, h < 10 ? 1 : 0)} h` : `${fmt(h / 24, 1)} days`;
  const fmtW = w => w >= 1000 ? `${fmt(w / 1000, w >= 10000 ? 0 : 1)} kW` : `${fmt(w)} W`;
  const fmtWh = w => w >= 1000 ? `${fmt(w / 1000, w >= 10000 ? 1 : 2)} kWh` : `${fmt(w)} Wh`;
  const money = v => '$' + fmt(v, v % 1 && v < 1000 ? 2 : 0);
  const pr = x => (S.ui.priceMode === 'list' && x.msrp) ? x.msrp : x.price;
  const onSale = x => x.msrp && x.msrp > x.price;
  const nominalV = v => v < 14 ? 12 : v < 30 ? 24 : 48;

  function system(p) {
    const s = p.system;
    if (s.type === 'station') {
      const st = byId(D.stations, s.stationId) || D.stations[0];
      const opt = st.exp[s.expIdx || 0];
      const n = opt ? clamp(s.expN || 0, 0, opt.max) : 0;
      return {
        kind: 'station', prod: st, opt, expN: n,
        name: `${st.brand} ${st.model}`, sub: n ? `+ ${n}× ${opt.model}` : 'Single unit',
        wh: st.wh + (opt ? n * opt.wh : 0), contW: st.out, surgeW: st.surge, ac240: !!st.ac240,
        solarW: st.solarW, vocMax: st.voc[1], vminIn: st.voc[0], inputs: st.inputs, price: pr(st) + (opt ? n * pr(opt) : 0),
        ctrl: 'Built-in MPPT', est: st.est || (n && opt.est), limitCont: 'inverter', limitSurge: 'inverter'
      };
    }
    const b = byId(D.banks, s.bankId) || D.banks[0];
    const nom = nominalV(b.v);
    let inv = byId(D.inverters, s.invId);
    if (!inv || inv.sysV !== nom) inv = D.inverters.find(i => i.sysV === nom);
    const n = clamp(s.bankN || 1, 1, b.maxP);
    const battCont = n * b.contA * b.v * 0.92, battPeak = n * b.peakA * b.v * 0.92;
    const mp = byId(D.mppts, s.mpptId) || D.mppts[1];
    const usesMppt = !inv.pv;
    return {
      kind: 'bank', bank: b, inv, n, nom, mppt: usesMppt ? mp : null,
      name: `${n}× ${b.brand} ${b.model}`, sub: `${inv.brand} ${inv.model}${usesMppt ? ' + ' + mp.model : ''}`,
      wh: n * b.v * b.ah, contW: Math.min(inv.out, battCont), surgeW: Math.min(inv.surge, battPeak),
      limitCont: inv.out <= battCont ? 'inverter' : 'battery BMS', limitSurge: inv.surge <= battPeak ? 'inverter' : 'battery BMS',
      battCont, battPeak, ac240: inv.ac240,
      solarW: usesMppt ? Math.round(mp.amps * nom * 1.15) : inv.pv, vocMax: usesMppt ? mp.voc : inv.voc, vminIn: nom * 1.25,
      ctrl: usesMppt ? mp.model : `${inv.model} built-in MPPT`,
      price: n * pr(b) + pr(inv) + (usesMppt ? pr(mp) : 0), est: b.est || inv.est
    };
  }

  function analyze(p, sys) {
    const cfg = p.cfg;
    let runAC = 0, runDC = 0, avgAC = 0, avgDC = 0, dayAC = 0, dayDC = 0, has240 = [], bigDC = [];
    let soloRun = 0, soloItem = null, dcSolo = 0;
    const acItems = [];
    p.loads.forEach(l => {
      const q = +l.qty || 0; if (!q) return;
      const w = l.w * q;
      if (l.v === 12) { if (l.solo) dcSolo = Math.max(dcSolo, l.w); else runDC += w; avgDC += w * l.d; dayDC += w * l.d * l.h; if (l.w > 120) bigDC.push(l); return; }
      avgAC += w * l.d; dayAC += w * l.d * l.h; if (l.v === 240) has240.push(l);
      acItems.push(l);
      if (l.solo) { if (l.w > soloRun) { soloRun = l.w; soloItem = l; } } else runAC += w;
    });
    // tools flagged "one at a time" only count the biggest one toward the running load
    const baseRun = runAC; runAC += soloRun; runDC += dcSolo;
    let startAC = runAC, bump = 0, bumpItem = null;
    acItems.forEach(l => {
      const pk = l.solo ? baseRun + l.s : runAC + (l.s - l.w);
      if (pk > startAC) { startAC = pk; bumpItem = l; bump = l.solo ? l.s - (l === soloItem ? l.w : 0) - (soloItem && l !== soloItem ? -0 : 0) : l.s - l.w; }
    });
    if (bumpItem) bump = startAC - runAC;
    const effAC = cfg.effAC, effDC = 0.95;
    const usable = sys.wh * cfg.dod;
    const drawAvg = avgAC / effAC + avgDC / effDC;
    const drawPeak = runAC / effAC + runDC / effDC;
    const drawDay = dayAC / effAC + dayDC / effDC;
    const issues = [];
    let canRun = runAC <= sys.contW, canStart = startAC <= sys.surgeW;
    if (has240.length && !sys.ac240) { canRun = false; canStart = false; issues.push({ t: 'red', m: `${has240.map(l => l.n).join(', ')} needs 240V — this system only outputs 120V. Choose a 120/240V unit (F3800 Plus, DELTA Pro 3, Explorer 5000 Plus) or a split-phase inverter.` }); }
    if (sys.kind === 'bank') {
      const battA = drawPeak / sys.bank.v, maxA = sys.n * sys.bank.contA;
      if (battA > maxA) { canRun = false; issues.push({ t: 'red', m: `Battery current ${fmt(battA)} A exceeds the ${fmt(maxA)} A the BMS allows. Add modules.` }); }
    }
    if (sys.kind === 'station' && bigDC.length) issues.push({ t: 'warn', m: `${bigDC.map(l => l.n).join(', ')} draws over 120 W at 12V. Most stations' 12V car port tops out around 10 A (120 W) — check the unit's DC output rating or run it through the AC side.` });
    if (sys.kind === 'station' && runDC > 0) issues.push({ t: 'info', m: `12V devices run from the station's DC ports (${fmtW(runDC)} total) and don't count against the AC inverter limit.` });
    if (!canStart && canRun && bumpItem) issues.push({ t: 'warn', m: `It can run everything, but ${bumpItem.n}'s startup kick (+${fmtW(bump)}) pushes the peak past ${fmtW(sys.surgeW)}. Start it first with other loads off, or add a soft starter.` });
    if (sys.est) issues.push({ t: 'info', m: 'Some specs or prices for this system are estimates — confirm on the spec sheet.' });
    return {
      runAC, runDC, run: runAC + runDC, avgAC, avgDC, dayAC, dayDC, bump, bumpItem, startAC, usable, drawAvg, drawPeak, drawDay,
      runtime: usable / drawAvg, runtimeMax: usable / drawPeak, autonomy: usable / drawDay * 24,
      canRun, canStart, issues, loadPct: runAC / sys.contW, startPct: startAC / sys.surgeW
    };
  }

  function roofFit(sp, pan) {
    const g = 1, Wi = sp.roofW * 12 - 2 * sp.setback, Li = sp.roofL * 12 - 2 * sp.setback;
    const a = { cols: Math.floor((Li + g) / (pan.W + g)), rows: Math.floor((Wi + g) / (pan.L + g)), pw: pan.W, ph: pan.L, o: 'portrait' };
    const b = { cols: Math.floor((Li + g) / (pan.L + g)), rows: Math.floor((Wi + g) / (pan.W + g)), pw: pan.L, ph: pan.W, o: 'landscape' };
    [a, b].forEach(x => { x.cols = Math.max(0, x.cols); x.rows = Math.max(0, x.rows); x.fit = x.cols * x.rows; });
    return a.fit >= b.fit ? a : b;
  }

  function solar(p, sys, an) {
    const sp = p.solar, pan = byId(D.panels, sp.panelId) || D.panels[0], n = Math.max(0, sp.count);
    const arrayW = n * pan.w;
    const psh = D.sun[sp.mount];
    const kCold = 1 + 0.0029 * (25 - sp.tmin);
    const vocC = pan.voc * kCold;
    const inputs = sys.inputs || [{ name: sys.ctrl, vmin: sys.vminIn, vmax: sys.vocMax, w: sys.solarW, a: Infinity }];
    // fill each solar input in turn: best series × parallel layout within its voltage, current and watt limits
    let left = n; const plan = [];
    inputs.forEach(inp => {
      if (left <= 0) return plan.push({ inp, S: 0, P: 0, used: 0, eff: 0 });
      const maxS = Math.min(left, Math.floor(inp.vmax / vocC));
      const minS = Math.max(1, Math.ceil(inp.vmin / pan.vmp));
      const maxP = isFinite(inp.a) ? Math.floor(inp.a / pan.isc) : left;
      let best = { inp, S: 0, P: 0, used: 0, eff: 0 };
      for (let S = minS; S <= maxS; S++) for (let P = 1; P <= maxP && S * P <= left; P++) {
        const used = S * P, eff = Math.min(used * pan.w, inp.w);
        // more usable watts wins; then use more panels (oversizing is fine); then fewer parallel strings
        if (eff > best.eff || (eff === best.eff && (used > best.used || (used === best.used && P < best.P)))) best = { inp, S, P, used, eff };
      }
      // with unlimited current, any remaining panels just add parallel strings (clipped)
      if (!isFinite(inp.a) && best.S && left > best.used) { best.P = Math.floor(left / best.S); best.used = best.S * best.P; }
      left -= best.used; plan.push(best);
    });
    const unused = left;
    const inW = Math.min(plan.reduce((s, x) => s + x.eff, 0), sys.solarW);
    const daily = psh.map(h => inW * h * sp.derate);
    const fit = roofFit(sp, pan);
    const notes = [];
    if (n && vocC > Math.max(...inputs.map(i => i.vmax))) notes.push({ t: 'red', m: `A single ${pan.model} hits ${fmt(vocC, 1)} V in the cold — above every solar input's limit. Pick a lower-voltage panel.` });
    if (unused > 0) notes.push({ t: 'red', m: `${unused} panel${unused > 1 ? 's' : ''} can't be connected — ${inputs.length > 1 ? 'both solar inputs are' : 'the solar input is'} at ${isFinite(inputs[0].a) ? 'their voltage/current limits' : 'its limit'} with ${pan.w} W panels. Use higher-voltage panels or add a second charger.` });
    if (n && plan.some(x => x.used && x.used * pan.w > x.inp.w)) notes.push({ t: 'warn', m: `Some inputs get more panel watts than they accept — the extra is clipped (oversizing ~20–30% helps in winter).` });
    if (n > fit.fit) notes.push({ t: 'red', m: `${n} panels won't fit — the roof holds ${fit.fit} of these in ${fit.o}.` });
    if (pan.frame !== 'Black' || pan.back !== 'Black') notes.push({ t: 'info', m: `${pan.model} is not all-black (${pan.frame} frame, ${pan.back.toLowerCase()} back).` });
    const charge = inW * sp.derate;
    const main = plan.find(x => x.used) || { S: 0, P: 0 };
    return {
      pan, n, arrayW, inW, psh, daily, kCold, vocC, plan, unused, fit, notes, S: main.S, P: main.P,
      cost: n * pr(pan), area: n * pan.L * pan.W / 144,
      cover: daily.map(d => an.drawDay ? Math.min(1, d * 0.95 / an.drawDay) : 1),
      rechargeH: charge ? an.usable / (charge * 0.95) : Infinity
    };
  }

  function simulate(p, an, sol, m) {
    const usable = an.usable, D0 = D.sun.daylight[m], rise = 13 - D0 / 2;
    const prod = [];
    for (let h = 0; h < 24; h++) { const t = h + 0.5; prod.push(t > rise && t < rise + D0 ? Math.sin(Math.PI * (t - rise) / D0) : 0); }
    const ps = prod.reduce((a, b) => a + b, 0) || 1;
    const solDay = sol.daily[m] * 0.95;
    let a = usable, b = usable; const A = [100], B = [100];
    let emptyA = null, emptyB = null;
    for (let h = 0; h < 72; h++) {
      const hr = h % 24, w = hr >= 7 && hr < 23 ? 1.25 : 0.5;
      const load = an.drawDay / 24 * w, sun = solDay * prod[hr] / ps;
      a = clamp(a - load + sun, 0, usable); b = clamp(b - load, 0, usable);
      if (a <= 0 && emptyA === null) emptyA = h + 1; if (b <= 0 && emptyB === null) emptyB = h + 1;
      A.push(usable ? a / usable * 100 : 0); B.push(usable ? b / usable * 100 : 0);
    }
    return { A, B, emptyA, emptyB, rise, set: rise + D0 };
  }

  /* ---------------- shell ---------------- */
  function shell() {
    const nav = VIEWS.map(([v, l]) => `<button class="nav-btn ${S.view === v ? 'on' : ''}" data-act="nav" data-v="${v}">${IC[v]}<span>${l}</span></button>`).join('');
    $('#sideNav').innerHTML = nav;
    $('#tabBar').innerHTML = VIEWS.map(([v, l]) => `<button class="${S.view === v ? 'on' : ''}" data-act="nav" data-v="${v}">${IC[v]}<span>${l}</span></button>`).join('');
    $('#sideProjects').innerHTML = Object.entries(PMETA).map(([k, m]) => `<button class="proj-btn ${S.project === k ? 'on' : ''}" data-act="proj" data-p="${k}"><span class="proj-dot" style="background:${m.color}"></span>${m.name}</button>`).join('');
    $('#topProjects').innerHTML = Object.entries(PMETA).map(([k, m]) => `<button class="${S.project === k ? 'on' : ''}" data-act="proj" data-p="${k}">${m.name}</button>`).join('');
  }

  const prevMorph = {};
  function render(anim) {
    shell();
    const v = $('#view');
    const html = { power: vPower, batteries: vBatteries, solar: vSolar, compare: vCompare }[S.view]();
    v.innerHTML = html;
    v.classList.toggle('still', !anim);
    if (anim) { v.classList.remove('view-enter'); void v.offsetWidth; v.classList.add('view-enter'); }
    morph();
    save();
  }

  /* animate numbers / bars from their previous value */
  function morph() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const k = el.dataset.k, to = +el.dataset.count, f = el.dataset.f || 'n'; let from = prevMorph[k] ?? 0; if (!isFinite(from)) from = to;
      prevMorph[k] = to;
      const out = x => f === 'dur' ? fmtDur(x) : f === 'w' ? fmtW(x) : f === 'wh' ? fmtWh(x) : f === 'money' ? money(Math.round(x)) : fmt(x, +el.dataset.d || 0);
      if (!isFinite(to) || from === to) { el.textContent = out(to); return; }
      const t0 = performance.now(), dur = 700;
      const step = now => { const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3); el.textContent = out(from + (to - from) * e); if (t < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    document.querySelectorAll('[data-mw]').forEach(el => {
      const k = el.dataset.k, to = +el.dataset.mw, from = prevMorph[k];
      prevMorph[k] = to;
      if (from === undefined) { el.style.width = to + '%'; return; }
      el.style.animation = 'none'; el.style.transition = 'none'; el.style.width = from + '%'; void el.offsetWidth;
      el.style.transition = 'width .8s cubic-bezier(.2,.8,.2,1)'; el.style.width = to + '%';
    });
  }
  const cnt = (k, v, f, d = 0) => `<span data-k="${k}" data-count="${v}" data-f="${f}" data-d="${d}"></span>`;

  /* ---------------- product media ---------------- */
  function media(kind, x, opt = {}) {
    const svg = kind === 'station' ? R.station(x, opt) : kind === 'bank' ? R.bank(x, opt.count || 1) : kind === 'inv' ? R.inverter(x) : R.panel(x, opt);
    const ph = S.photos[x.id];
    if (!ph) return svg;
    return `<img src="${esc(ph)}" alt="${esc(x.model)}" loading="lazy" onerror="this.nextElementSibling.style.display='block';this.remove()"><div style="display:none;width:100%">${svg}</div>`;
  }
  const links = x => {
    const q = encodeURIComponent(`${x.brand} ${x.model}`);
    return { store: x.url || (D.brands[x.brand] || {}).site, amazon: `https://www.amazon.com/s?k=${q}`, shop: `https://www.google.com/search?tbm=shop&q=${q}` };
  };

  function priceHtml(x, per) {
    const list = S.ui.priceMode === 'list';
    let h = `<div class="price"><b>${money(pr(x))}</b>`;
    if (onSale(x)) h += list ? `<span class="chip">deal ${money(x.price)}</span>` : `<s>${money(x.msrp)}</s><span class="chip sale">Sale</span>`;
    else if (!x.msrp) h += `<span class="chip" title="No list price on file">typical</span>`;
    return h + (per ? `<span class="per">${per}</span>` : '') + '</div>';
  }
  const saleFlag = x => onSale(x) ? `<span class="chip sale">Sale −${Math.round((1 - x.price / x.msrp) * 100)}%</span>` : '';
  const priceBar = () => `<div class="pricebar"><div class="seg">${[['deal', 'Deal price'], ['list', 'List price']].map(([k, l]) => `<button class="${S.ui.priceMode === k ? 'on' : ''}" data-act="pmode" data-m="${k}">${l}</button>`).join('')}</div>
    <span class="muted small">${S.ui.priceMode === 'deal' ? 'Prices marked <b class="saletxt">Sale</b> were seen around Black Friday 2026 and may end soon. Switch to List price to see what they normally cost.' : 'Showing regular list (MSRP) prices. Items marked “typical” have no separate list price on file.'}</span></div>`;


  const SOLAR_STEPS = [200, 400, 600, 800, 1000, 1200, 1400, 1600];
  function solarChips(p) {
    const pan = byId(D.panels, p.solar.panelId) || D.panels[0], cur = p.solar.count * pan.w;
    return `<div class="solar-pick"><span class="muted small">Solar array</span><div class="chips" style="margin:0">${SOLAR_STEPS.map(w => {
      const n = Math.max(1, Math.round(w / pan.w)), real = n * pan.w;
      return `<button class="chip ${cur === w ? 'on' : ''}" data-act="solar-w" data-w="${w}" ${real !== w ? `data-tip="${esc(`${pan.w} W panels → ${n} panel${n > 1 ? 's' : ''} = ${fmtW(real)}`)}"` : ''}>${fmtW(w)}</button>`;
    }).join('')}<button class="chip ${cur === 0 ? 'on' : ''}" data-act="solar-w" data-w="0">None</button></div></div>`;
  }

  /* ---------------- POWER view ---------------- */
  function vPower() {
    const p = P(), sys = system(p), an = analyze(p, sys), sol = solar(p, sys, an), m = S.month;
    const sim = simulate(p, an, sol, m);
    const gaugeFrac = clamp(an.autonomy / 72, 0, 1);
    const runPct = clamp(an.loadPct * 100, 0, 100), startPct = clamp(an.startPct * 100, 0, 100);
    const v1 = an.canRun ? 'ok' : 'bad', v2 = an.canStart ? 'ok' : an.canRun ? 'warn' : 'bad';
    const sysImg = sys.kind === 'station' ? media('station', sys.prod, { exp: sys.expN }) : media('bank', sys.bank, { count: sys.n });
    const totalDay = an.drawDay;
    const net = sol.daily[m] * 0.95 - an.drawDay, withSolar = net >= 0 ? Infinity : an.usable / -net * 24;

    // energy breakdown
    const segs = p.loads.filter(l => l.qty).map(l => ({ label: `${l.qty > 1 ? l.qty + '× ' : ''}${l.n}`, v: l.w * l.qty * l.d * l.h / (l.v === 12 ? 0.95 : p.cfg.effAC), color: CAT_COLORS[l.c] || '#9aa4b2' })).sort((a, b) => b.v - a.v);
    const top = segs.slice(0, 7);

    const loadsHtml = p.loads.map(l => {
      const wh = l.w * l.qty * l.d * l.h;
      const amps = l.v === 12 ? `${fmt(l.w / 12, 1)} A @12V` : `${fmt(l.w / l.v, 1)} A @${l.v}V`;
      return `<div class="load">
        <div class="load-ico" style="color:${CAT_COLORS[l.c] || '#9aa4b2'};background:${(CAT_COLORS[l.c] || '#9aa4b2')}18">${IC[l.c] || IC.Custom}</div>
        <div style="min-width:0;cursor:pointer" data-act="edit" data-uid="${l.uid}"><div class="load-name">${esc(l.n)}</div><div class="load-sub">${fmtW(l.w)} run · ${fmtW(l.s)} start · ${amps}${l.d < 1 ? ` · ${Math.round(l.d * 100)}% duty` : ''}${l.solo ? ' · one at a time' : ''}${l.src === '26RBPR' ? ' · <span style="color:var(--cyan)">26RBPR factory</span>' : ''}${l.qty === 0 ? ' · <span style="color:var(--gold)">off — set qty to 1 to use</span>' : ''}</div></div>
        <div class="stepper"><button data-act="qty" data-uid="${l.uid}" data-d="-1">−</button><span>${l.qty}</span><button data-act="qty" data-uid="${l.uid}" data-d="1">+</button></div>
        <div class="unit"><input class="num" type="number" min="0" value="${l.w}" data-in="load" data-f="w" data-uid="${l.uid}" aria-label="Running watts"><i>W</i></div>
        <div><div class="range-val"><span>Hours/day</span><b id="h-${l.uid}">${fmt(l.h, l.h < 1 ? 2 : 1)} h</b></div><input type="range" min="0" max="24" step="0.25" value="${l.h}" style="--p:${l.h / 24 * 100}%" data-in="load" data-f="h" data-uid="${l.uid}" aria-label="Hours per day"></div>
        <div style="text-align:right"><b>${fmtWh(wh)}</b><div class="load-sub">per day</div></div>
        <button class="btn ghost icon" data-act="del" data-uid="${l.uid}" aria-label="Remove">${IC.trash}</button>
      </div>`;
    }).join('') || `<div class="empty">No devices yet — add some to see runtime.</div>`;

    return `<div class="stagger">
      <div class="page-head" style="--i:0">
        <div><div class="eyebrow">${PMETA[S.project].name} project</div><h1>Will it run — and for how long?</h1></div>
        <div class="row wrap"><button class="btn" data-act="sys-open">${IC.batteries} Change system</button><button class="btn primary" data-act="add-device">${IC.plus} Add device</button></div>
      </div>

      <div class="hero" style="--i:1">
        <div class="card glow">
          <div class="hero-main">
            ${R.gauge(gaugeFrac, { label: fmtDur(an.autonomy), sub: 'on your daily schedule' })}
            <div>
              <div class="stat-label">Runtime with everything on</div>
              <div class="big">${cnt('rt', an.runtime, 'dur')}</div>
              <div class="muted small" style="margin-top:6px">${fmtWh(an.usable)} usable of ${fmtWh(sys.wh)} · ${fmtDur(an.runtimeMax)} if every device ran flat-out</div>
              <div class="stats mt">
                <div class="stat"><div class="stat-label">Daily use</div><div class="stat-v">${cnt('day', totalDay, 'wh')}</div></div>
                <div class="stat"><div class="stat-label">Running load</div><div class="stat-v">${cnt('run', an.run, 'w')}<small>${fmt(an.runAC / 120, 1)} A</small></div></div>
                <div class="stat"><div class="stat-label">Startup peak</div><div class="stat-v">${cnt('st', an.startAC, 'w')}<small>${fmt(an.startAC / 120, 1)} A</small></div></div>
                <div class="stat"><div class="stat-label">With ${fmtW(sol.arrayW)} solar</div><div class="stat-v">${withSolar === Infinity ? '<span style="color:var(--green)">Indefinite</span>' : fmtDur(withSolar)}<small>${MONTHS[m]}</small></div></div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="system">
            <div data-act="detail" data-kind="${sys.kind === 'station' ? 'station' : 'bank'}" data-id="${sys.kind === 'station' ? sys.prod.id : sys.bank.id}" style="cursor:pointer">${sysImg}</div>
            <div>
              <div class="stat-label">Battery system</div>
              <div class="system-name">${esc(sys.name)}</div>
              <div class="muted small">${esc(sys.sub)}</div>
              <div class="chips"><span class="chip gold">${fmtWh(sys.wh)}</span><span class="chip">${fmtW(sys.contW)} cont.</span><span class="chip">${fmtW(sys.surgeW)} surge</span><span class="chip">${sys.ac240 ? '120/240V' : '120V'}</span><span class="chip cyan">${money(sys.price)}${S.ui.priceMode === 'list' ? ' list' : ''}</span></div>
            </div>
          </div>
          <div class="verdicts mt">
            <div class="verdict ${v1}">
              <div class="v-top"><span class="v-ico">${an.canRun ? '✓' : '✕'}</span>${an.canRun ? 'Can run it' : 'Can’t run it'}</div>
              <div class="meter ${an.loadPct > 1 ? 'red' : 'green'}"><i data-k="m-run" data-mw="${runPct}"></i></div>
              <div class="meter-legend"><span>${fmtW(an.runAC)} AC · ${fmt(an.runAC / 120, 1)} A</span><span>limit ${fmtW(sys.contW)} · ${fmt(sys.contW / 120, 1)} A</span></div>
            </div>
            <div class="verdict ${v2}">
              <div class="v-top"><span class="v-ico">${an.canStart ? '✓' : '!'}</span>${an.canStart ? 'Can start it' : 'Startup too big'}</div>
              <div class="meter ${an.startPct > 1 ? 'red' : 'green'}"><i data-k="m-st" data-mw="${startPct}"></i></div>
              <div class="meter-legend"><span>${fmtW(an.startAC)} · ${fmt(an.startAC / 120, 1)} A</span><span>surge ${fmtW(sys.surgeW)} · ${fmt(sys.surgeW / 120, 1)} A</span></div>
            </div>
          </div>
          <p class="muted small" style="margin:12px 0 0">Startup peak = all running loads + the biggest single motor kick${an.bumpItem ? ` (${esc(an.bumpItem.n)}, +${fmtW(an.bump)})` : ''}.${sys.kind === 'bank' ? ` Limits set by the ${sys.limitCont} (continuous) and ${sys.limitSurge} (surge).` : ''}</p>
          ${an.issues.length ? `<div class="issues mt-s">${an.issues.map(i => `<div class="note ${i.t === 'red' ? 'red' : ''}">${esc(i.m)}</div>`).join('')}</div>` : ''}
        </div>
      </div>

      <div class="card mt" style="--i:2">
        <div class="card-head"><h2>Devices <span class="dim">(${p.loads.length})</span></h2><div class="row">${S.project === 'camper' ? '<button class="btn sm" data-act="rbpr">Load 26RBPR baseline</button>' : ''}<button class="btn sm ghost" data-act="reset">Reset project</button><button class="btn sm" data-act="add-device">${IC.plus} Add</button></div></div>
        <div class="load-head"><span></span><span>Device</span><span>Qty</span><span>Watts</span><span>Use per day</span><span style="text-align:right">Energy</span><span></span></div>
        <div class="loads">${loadsHtml}</div>
      </div>

      <div class="grid g2 mt" style="--i:3">
        <div class="card">
          <div class="card-head"><div><h2>Battery over 3 days</h2><div class="muted small">${MONTHS[m]} sun in Salem, UT · ${fmtW(sol.arrayW)} of ${esc(sol.pan.brand)} panels</div></div>
            <select class="num" style="width:auto" data-in="month" aria-label="Month">${MONTHS.map((x, i) => `<option value="${i}" ${i === m ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          ${solarChips(p)}
          ${R.line({ series: [{ name: 'With solar', data: sim.A, color: '#f6c66b', area: true, suffix: '%' }, { name: 'No solar', data: sim.B, color: '#5fe1ff', dash: '5 5', width: 1.8, suffix: '%' }],
            labels: sim.A.map((_, i) => i % 12 === 0 ? (i % 24 === 0 ? `Day ${i / 24 + 1}` : 'noon') : ''), yMax: 100, ySuffix: '%', H: 250,
            bands: [0, 1, 2].map(d => ({ from: d * 24 + sim.rise, to: d * 24 + sim.set, color: '#f6c66b', op: .06 })),
            tipLabel: i => `Day ${Math.floor(i / 24) + 1}, ${((i % 24) + '').padStart(2, '0')}:00` })}
          <div class="legend mt-s"><span><i style="background:#f6c66b"></i>With solar</span><span><i style="background:#5fe1ff"></i>No solar</span><span><i style="background:#f6c66b33"></i>Daylight</span></div>
        </div>
        <div class="card">
          <div class="card-head"><h2>Where the energy goes</h2><span class="muted small">per day</span></div>
          <div class="donut-wrap">
            ${R.donut(segs, { center: fmtWh(totalDay), sub: 'per day from battery' })}
            <div class="donut-list">${top.map(s => `<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${s.color};margin-right:7px"></i>${esc(s.label)}</span><b>${fmtWh(s.v)}</b></div>`).join('')}${segs.length > 7 ? `<div class="dim small">+ ${segs.length - 7} more</div>` : ''}</div>
          </div>
        </div>
      </div>

      <div class="card mt" style="--i:4">
        <div class="card-head"><div><h2>Every power station vs this load</h2><div class="muted small">Tap one to switch to it · green = runs & starts, amber = runs but can't start, red = can't run</div></div></div>
        ${rankHtml(p)}
      </div>
    </div>`;
  }

  function rankHtml(p) {
    const cur = p.system;
    const rows = D.stations.map(st => {
      const tp = { ...p, system: { ...cur, type: 'station', stationId: st.id, expN: 0 } };
      const sy = system(tp), a = analyze(tp, sy);
      return { st, a, score: (a.canRun ? 2 : 0) + (a.canStart ? 1 : 0) };
    }).sort((x, y) => y.score - x.score || y.a.runtime - x.a.runtime);
    const max = Math.max(...rows.map(r => isFinite(r.a.runtime) ? r.a.runtime : 0), 1);
    return `<div class="rank">${rows.map((r, i) => {
      const c = r.a.canRun && r.a.canStart ? 'linear-gradient(90deg,#3ee08f,#5fe1ff)' : r.a.canRun ? 'linear-gradient(90deg,#f6c66b,#ff9a3c)' : 'linear-gradient(90deg,#ff9a3c,#ff5d6c)';
      const sel = cur.type === 'station' && cur.stationId === r.st.id;
      return `<div class="rank-row ${sel ? 'sel' : ''}" data-act="use-station" data-id="${r.st.id}" data-tip="${esc(`<b>${r.st.brand} ${r.st.model}</b><br>${fmtWh(r.st.wh)} · ${fmtW(r.st.out)} / ${fmtW(r.st.surge)} surge<br>${money(pr(r.st))}`)}">
        <div class="rank-name">${esc(r.st.model)}<small>${esc(r.st.brand)} · ${money(pr(r.st))}</small></div>
        <div class="rank-bar"><i style="width:${clamp(r.a.runtime / max * 100, 2, 100)}%;background:${c};animation-delay:${i * 25}ms"></i></div>
        <div class="rank-val">${fmtDur(r.a.runtime)}</div></div>`;
    }).join('')}</div>`;
  }

  /* ---------------- BATTERIES view ---------------- */
  function vBatteries() {
    const u = S.ui;
    const tabs = [['station', 'Power stations'], ['bank', 'Server rack & banks'], ['inv', 'Inverters']];
    const list = u.batTab === 'station' ? D.stations : u.batTab === 'bank' ? D.banks : D.inverters;
    const brands = ['All', ...new Set(list.map(x => x.brand))];
    return `<div class="stagger">
      <div class="page-head" style="--i:0"><div><div class="eyebrow">Catalog</div><h1>Batteries & solar generators</h1></div>
        <div class="seg">${tabs.map(([k, l]) => `<button class="${u.batTab === k ? 'on' : ''}" data-act="bat-tab" data-t="${k}">${l}</button>`).join('')}</div></div>
      <div class="toolbar" style="--i:1">
        <div class="search">${IC.search}<input type="search" placeholder="Search models…" value="${esc(u.q)}" data-in="q"></div>
        <select class="num" style="width:auto" data-in="sort">${[['price', 'Price: low → high'], ['ppk', '$ per kWh'], ['wh', 'Capacity'], ['out', 'Output']].map(([k, l]) => `<option value="${k}" ${u.sort === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      </div>
      <div style="--i:2">${priceBar()}</div>
      <div class="chips" style="--i:2;margin-bottom:18px">${brands.map(b => `<button class="chip ${u.brand === b ? 'on' : ''}" data-act="brand" data-b="${esc(b)}">${esc(b)}</button>`).join('')}</div>
      ${u.batTab === 'bank' ? `<div class="note" style="--i:2;margin-bottom:16px">Server-rack and 12V banks are sold per module and need an inverter (and sometimes a charge controller). Prices shown are per module; the system builder on the Power tab adds the inverter for you.</div>` : ''}
      <div class="products" id="prodList" style="--i:3">${batList()}</div>
    </div>`;
  }
  function batList() {
    const u = S.ui, q = u.q.toLowerCase();
    let list = u.batTab === 'station' ? D.stations : u.batTab === 'bank' ? D.banks : D.inverters;
    list = list.filter(x => (u.brand === 'All' || x.brand === u.brand) && (!q || `${x.brand} ${x.model}`.toLowerCase().includes(q)));
    const whOf = x => u.batTab === 'bank' ? x.v * x.ah : x.wh || 0;
    const sorts = { price: (a, b) => pr(a) - pr(b), ppk: (a, b) => pr(a) / (whOf(a) || 1) - pr(b) / (whOf(b) || 1), wh: (a, b) => whOf(b) - whOf(a), out: (a, b) => (b.out || b.contA * b.v) - (a.out || a.contA * a.v) };
    list = [...list].sort(sorts[u.sort] || sorts.price);
    if (!list.length) return `<div class="empty">Nothing matches.</div>`;
    return list.map((x, i) => {
      const kind = u.batTab, col = brandColor(x.brand), inCmp = S.compare.bat.includes(x.id);
      const l = links(x);
      let specs = '', flags = '', useAct = '';
      if (kind === 'station') {
        const maxWh = x.wh + (x.exp[0] ? Math.max(...x.exp.map(e => e.wh * e.max)) : 0);
        specs = `<div class="spec"><b>${fmtWh(x.wh)}</b><span>Capacity</span></div><div class="spec"><b>${fmtW(x.out)}</b><span>Output</span></div><div class="spec"><b>${fmtW(x.surge)}</b><span>Surge</span></div>
          <div class="spec"><b>${fmtW(x.solarW)}</b><span>Solar in</span></div><div class="spec"><b>${x.lb} lb</b><span>Weight</span></div><div class="spec"><b>${x.exp.length ? fmtWh(maxWh) : '—'}</b><span>Expands to</span></div>`;
        flags = `${x.ac240 ? '<span class="chip gold">120/240V</span>' : ''}${x.exp.length ? '<span class="chip cyan">Expandable</span>' : ''}${x.est ? '<span class="chip">est.</span>' : ''}`;
        useAct = `data-act="use-station" data-id="${x.id}"`;
      } else if (kind === 'bank') {
        const wh = x.v * x.ah;
        specs = `<div class="spec"><b>${fmtWh(wh)}</b><span>Per module</span></div><div class="spec"><b>${nominalV(x.v)}V · ${x.ah}Ah</b><span>Battery</span></div><div class="spec"><b>${x.contA} A</b><span>BMS cont.</span></div>
          <div class="spec"><b>${x.maxP}×</b><span>Parallel</span></div><div class="spec"><b>${fmtWh(wh * x.maxP)}</b><span>Max bank</span></div><div class="spec"><b>${x.warranty}</b><span>Warranty</span></div>`;
        flags = `<span class="chip">${x.form === 'rack' ? 'Server rack' : x.form === 'wall' ? 'Wall mount' : 'Drop-in'}</span>${x.est ? '<span class="chip">est.</span>' : ''}`;
        useAct = `data-act="use-bank" data-id="${x.id}"`;
      } else {
        specs = `<div class="spec"><b>${fmtW(x.out)}</b><span>Output</span></div><div class="spec"><b>${fmtW(x.surge)}</b><span>Surge</span></div><div class="spec"><b>${x.sysV}V</b><span>Battery</span></div>
          <div class="spec"><b>${x.ac240 ? '120/240' : '120'}V</b><span>AC out</span></div><div class="spec"><b>${x.pv ? fmtW(x.pv) : 'None'}</b><span>Solar MPPT</span></div><div class="spec"><b>${x.voc || '—'}${x.voc ? ' V' : ''}</b><span>Max PV V</span></div>`;
        flags = x.est ? '<span class="chip">est.</span>' : '';
        useAct = `data-act="use-inv" data-id="${x.id}"`;
      }
      const whv = kind === 'station' ? x.wh : kind === 'bank' ? x.v * x.ah : 0;
      return `<article class="card prod" style="--i:${Math.min(i, 12)}" data-act="detail" data-kind="${kind}" data-id="${x.id}">
        <div class="prod-img">${media(kind, x)}<div class="prod-flags">${saleFlag(x)}${flags}</div></div>
        <div class="prod-body">
          <div><div class="prod-brand" style="color:${col}">${esc(x.brand)}</div><div class="prod-model">${esc(x.model)}</div></div>
          <div class="specs">${specs}</div>
          ${priceHtml(x, whv ? money(Math.round(pr(x) / whv * 1000)) + '/kWh' : '')}
          <div class="prod-actions">
            <button class="btn sm primary" ${useAct}>Use</button>
            ${kind !== 'inv' ? `<button class="btn sm ${inCmp ? 'on' : ''}" data-act="cmp-bat" data-id="${x.id}">${inCmp ? '✓ Comparing' : 'Compare'}</button>` : ''}
            <a class="btn sm" href="${l.store}" target="_blank" rel="noopener" data-stop>${IC.ext.replace('<svg', '<svg width="14" height="14"')} Shop</a>
          </div>
        </div></article>`;
    }).join('');
  }

  /* ---------------- SOLAR view ---------------- */
  function vSolar() {
    const p = P(), sp = p.solar, sys = system(p), an = analyze(p, sys), sol = solar(p, sys, an), m = S.month;
    const pan = sol.pan, f = sol.fit;
    const avgCover = sol.cover.reduce((a, b) => a + b, 0) / 12;
    const winter = Math.min(sol.cover[11], sol.cover[0]);
    return `<div class="stagger">
      <div class="page-head" style="--i:0"><div><div class="eyebrow">${PMETA[S.project].name} · solar planner</div><h1>Design the array</h1></div>
        <div class="seg">${[['tilted', 'Tilted mount'], ['flat', 'Flat (RV roof)']].map(([k, l]) => `<button class="${sp.mount === k ? 'on' : ''}" data-act="mount" data-m="${k}">${l}</button>`).join('')}</div></div>

      <div class="grid g4" style="--i:1">
        <div class="card"><div class="stat-label">Array</div><div class="stat-v" style="font-size:28px">${cnt('arr', sol.arrayW, 'w')}</div><div class="muted small">${sol.n} × ${pan.w} W · ${fmt(sol.area)} ft²</div></div>
        <div class="card"><div class="stat-label">${MONTHS[m]} production</div><div class="stat-v" style="font-size:28px">${cnt('prod', sol.daily[m], 'wh')}</div><div class="muted small">per day · use is ${fmtWh(an.drawDay)}</div></div>
        <div class="card"><div class="stat-label">Covers daily use</div><div class="stat-v" style="font-size:28px">${cnt('cov', avgCover * 100, 'n')}%</div><div class="muted small">year avg · ${Math.round(winter * 100)}% in winter</div></div>
        <div class="card"><div class="stat-label">Panel cost</div><div class="stat-v" style="font-size:28px">${cnt('pc', sol.cost, 'money')}</div><div class="muted small">Recharge from empty ≈ ${isFinite(sol.rechargeH) ? fmt(sol.rechargeH / sol.psh[m], 1) + ' days' : '—'} (${MONTHS[m]})</div></div>
      </div>

      <div class="grid g3 mt" style="--i:2">
        <div class="card">
          <div class="card-head"><h2>Panel</h2><button class="btn sm" data-act="scroll-panels">Change</button></div>
          <div class="row" style="align-items:flex-start;gap:14px">
            <div style="width:110px;flex:none;cursor:pointer" data-act="detail" data-kind="panel" data-id="${pan.id}">${media('panel', pan)}</div>
            <div><div class="prod-brand" style="color:${brandColor(pan.brand)}">${esc(pan.brand)}</div><div style="font-weight:680">${esc(pan.model)}</div>
              <div class="chips">${pan.frame === 'Black' && pan.back === 'Black' ? '<span class="chip green">All black</span>' : `<span class="chip red">${pan.frame} frame · ${esc(pan.back)} back</span>`}<span class="chip">${fmt(pan.L, 1)}×${fmt(pan.W, 1)}"</span><span class="chip">${pan.lb} lb</span></div></div>
          </div>
          <hr class="sep">
          ${solarChips(p)}
          <div class="row between"><div><div class="stat-label">Panels</div><div class="muted small">roof fits ${f.fit} (${f.o})</div></div>
            <div class="row"><div class="stepper"><button data-act="pcount" data-d="-1">−</button><span>${sp.count}</span><button data-act="pcount" data-d="1">+</button></div><button class="btn sm" data-act="fill-roof">Fill roof</button></div></div>
        </div>
        <div class="card">
          <div class="card-head"><h2>Roof & site</h2></div>
          <div class="grid g2" style="gap:12px">
            <div class="field"><label>Roof width (ft)</label><div class="unit"><input class="num" type="number" step="0.5" min="1" value="${sp.roofW}" data-in="solar" data-f="roofW"><i>ft</i></div></div>
            <div class="field"><label>Roof length (ft)</label><div class="unit"><input class="num" type="number" step="0.5" min="1" value="${sp.roofL}" data-in="solar" data-f="roofL"><i>ft</i></div></div>
            <div class="field"><label>Edge setback</label><div class="unit"><input class="num" type="number" step="1" min="0" value="${sp.setback}" data-in="solar" data-f="setback"><i>in</i></div></div>
            <div class="field"><label>Coldest temp</label><div class="unit"><input class="num" type="number" step="1" value="${sp.tmin}" data-in="solar" data-f="tmin"><i>°C</i></div></div>
          </div>
          <div class="mt-s"><div class="range-val"><span>System losses (derate)</span><b>${Math.round(sp.derate * 100)}%</b></div><input type="range" min="0.6" max="0.9" step="0.01" value="${sp.derate}" style="--p:${(sp.derate - 0.6) / 0.3 * 100}%" data-in="solar" data-f="derate"></div>
        </div>
        <div class="card">
          <div class="card-head"><h2>Wiring</h2><span class="chip cyan">${fmtW(sol.inW)} usable</span></div>
          ${sol.plan.map((x, i) => `<div class="${i ? 'mt' : ''}">
            <div class="row between"><b class="small">${esc(x.inp.name)}</b><span class="chip ${x.used ? 'cyan' : ''}">${x.used ? `${x.S}S${x.P}P · ${x.used} panel${x.used > 1 ? 's' : ''}` : 'unused'}</span></div>
            <div class="muted small">${x.inp.vmin}–${x.inp.vmax} V · ${fmtW(x.inp.w)}${isFinite(x.inp.a) ? ` · ${x.inp.a} A max` : ''}</div>
            ${x.used ? `<div class="meter mt-s green"><i data-k="m-voc${i}" data-mw="${clamp(x.S * sol.vocC / x.inp.vmax * 100, 0, 100)}"></i></div>
            <div class="meter-legend"><span>Cold Voc ${fmt(x.S * sol.vocC, 1)} V${isFinite(x.inp.a) ? ` · ${fmt(x.P * sol.pan.isc, 1)} A` : ''}</span><span>${fmtW(Math.min(x.used * sol.pan.w, x.inp.w))} of ${fmtW(x.inp.w)}</span></div>` : ''}
          </div>`).join('')}
          <div class="muted small mt-s">Cold factor ×${fmt(sol.kCold, 2)} at ${sp.tmin} °C${sol.unused ? ` · <span style="color:var(--red)">${sol.unused} not connected</span>` : ''}</div>
        </div>
      </div>

      ${sol.notes.length ? `<div class="issues mt" style="--i:3">${sol.notes.map(n => `<div class="note ${n.t === 'red' ? 'red' : ''}">${esc(n.m)}</div>`).join('')}</div>` : ''}

      <div class="grid g2 mt" style="--i:4">
        <div class="card">
          <div class="card-head"><div><h2>Production vs. use</h2><div class="muted small">Daily average by month · Salem / Elk Ridge, UT estimates</div></div></div>
          ${R.bars({ labels: MONTHS.map(x => x[0]), groups: [{ name: 'Solar', data: sol.daily.map(d => d / 1000), color: '#f6c66b' }, { name: 'Use', data: MONTHS.map(() => an.drawDay / 1000), color: '#5fe1ff88' }], ySuffix: ' kWh', H: 250 })}
          <div class="legend mt-s"><span><i style="background:#f6c66b"></i>Solar into battery</span><span><i style="background:#5fe1ff88"></i>Your daily use</span></div>
        </div>
        <div class="card">
          <div class="card-head"><div><h2>Roof layout</h2><div class="muted small">${sp.roofL}′ × ${sp.roofW}′ · ${f.cols} × ${f.rows} ${f.o}</div></div></div>
          ${roofSvg(sp, pan, f, sol.n)}
        </div>
      </div>

      <div id="panels" class="page-head mt" style="--i:5;margin-top:34px"><div><div class="eyebrow">Catalog</div><h1 style="font-size:28px">Solar panels</h1></div>
        <div class="row wrap"><label class="toggle"><input type="checkbox" ${S.ui.black ? 'checked' : ''} data-in="black"><span class="sw"></span>All-black only</label>
        <select class="num" style="width:auto" data-in="panSort">${[['w', 'Watts'], ['ppw', '$ per watt'], ['eff', 'Efficiency'], ['size', 'Smallest']].map(([k, l]) => `<option value="${k}" ${S.ui.panSort === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
      <div style="--i:6">${priceBar()}</div>
      <div class="products" style="--i:6">${panelList(sp.panelId)}</div>
    </div>`;
  }

  function panelList(cur) {
    let list = D.panels.filter(p => !S.ui.black || (p.frame === 'Black' && p.back === 'Black'));
    const s = { w: (a, b) => b.w - a.w, ppw: (a, b) => pr(a) / a.w - pr(b) / b.w, eff: (a, b) => b.eff - a.eff, size: (a, b) => a.L * a.W - b.L * b.W }[S.ui.panSort];
    list = [...list].sort(s);
    return list.map((x, i) => {
      const allB = x.frame === 'Black' && x.back === 'Black', inCmp = S.compare.pan.includes(x.id), l = links(x);
      return `<article class="card prod" style="--i:${Math.min(i, 12)}${x.id === cur ? ';border-color:rgba(246,198,107,.55)' : ''}" data-act="detail" data-kind="panel" data-id="${x.id}">
        <div class="prod-img">${media('panel', x)}<div class="prod-flags">${allB ? '<span class="chip green">All black</span>' : `<span class="chip red">${x.frame} / ${esc(x.back)}</span>`}${x.id === cur ? '<span class="chip gold">In use</span>' : ''}</div></div>
        <div class="prod-body">
          <div><div class="prod-brand" style="color:${brandColor(x.brand)}">${esc(x.brand)}</div><div class="prod-model">${esc(x.model)}</div><div class="muted small">${esc(x.type)}</div></div>
          <div class="specs"><div class="spec"><b>${x.w} W</b><span>Power</span></div><div class="spec"><b>${x.eff}%</b><span>Efficiency</span></div><div class="spec"><b>${x.voc} V</b><span>Voc</span></div>
            <div class="spec"><b>${fmt(x.L, 1)}×${fmt(x.W, 1)}"</b><span>Size</span></div><div class="spec"><b>${x.lb} lb</b><span>Weight</span></div><div class="spec"><b>${x.colors.length > 1 ? x.colors.length + ' colors' : esc(x.colors[0])}</b><span>Colors</span></div></div>
          ${priceHtml(x, money(pr(x) / x.w) + '/W')}
          <div class="prod-actions"><button class="btn sm primary" data-act="use-panel" data-id="${x.id}">Use</button><button class="btn sm ${inCmp ? 'on' : ''}" data-act="cmp-pan" data-id="${x.id}">${inCmp ? '✓ Comparing' : 'Compare'}</button>
            <a class="btn sm" href="${l.store}" target="_blank" rel="noopener" data-stop>${IC.ext.replace('<svg', '<svg width="14" height="14"')} Shop</a></div>
        </div></article>`;
    }).join('') || `<div class="empty">No panels match.</div>`;
  }

  function roofSvg(sp, pan, f, n) {
    const Wv = 720, Lin = sp.roofL * 12, Win = sp.roofW * 12, sc = (Wv - 20) / Lin, Hv = Win * sc + 20;
    const frame = pan.frame === 'Black' ? '#08090c' : '#c3c8cf';
    let s = `<svg viewBox="0 0 ${Wv} ${Hv}" class="roof"><defs><pattern id="shg" width="18" height="10" patternUnits="userSpaceOnUse"><rect width="18" height="10" fill="#1b1f27"/><path d="M0 9.5h18M9 0v10" stroke="#252a34" stroke-width="1"/></pattern>
      <linearGradient id="pcell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c2436"/><stop offset="1" stop-color="#0a0e15"/></linearGradient></defs>
      <rect x="10" y="10" width="${Lin * sc}" height="${Win * sc}" rx="6" fill="url(#shg)" stroke="#333a46"/>
      <rect x="${10 + sp.setback * sc}" y="${10 + sp.setback * sc}" width="${(Lin - 2 * sp.setback) * sc}" height="${(Win - 2 * sp.setback) * sc}" fill="none" stroke="#f6c66b55" stroke-dasharray="5 5"/>`;
    const usedW = f.cols * (f.pw + 1) - 1, usedH = f.rows * (f.ph + 1) - 1;
    const ox = 10 + (Lin - usedW) / 2 * sc, oy = 10 + (Win - usedH) / 2 * sc;
    let k = 0;
    for (let r = 0; r < f.rows; r++) for (let c = 0; c < f.cols; c++) {
      const x = ox + c * (f.pw + 1) * sc, y = oy + r * (f.ph + 1) * sc, w = f.pw * sc, h = f.ph * sc, on = k < n;
      s += `<g style="opacity:${on ? 1 : .18};animation:fadeIn .5s ${k * 40}ms both"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on ? 'url(#pcell)' : 'none'}" stroke="${on ? frame : '#ffffff55'}" stroke-width="${on ? 2.5 : 1}" stroke-dasharray="${on ? '' : '4 4'}" rx="1.5"/>`;
      if (on) { const cols = f.o === 'portrait' ? 6 : 10, rows = f.o === 'portrait' ? 10 : 6; for (let i = 1; i < cols; i++) s += `<line x1="${x + w * i / cols}" y1="${y}" x2="${x + w * i / cols}" y2="${y + h}" stroke="${pan.back === 'Black' ? '#05060a' : '#cfd6df55'}" stroke-width=".8"/>`; for (let i = 1; i < rows; i++) s += `<line x1="${x}" y1="${y + h * i / rows}" x2="${x + w}" y2="${y + h * i / rows}" stroke="${pan.back === 'Black' ? '#05060a' : '#cfd6df55'}" stroke-width=".8"/>`; }
      s += `</g>`; k++;
    }
    if (n > f.fit) s += `<text x="${Wv / 2}" y="${Hv / 2}" text-anchor="middle" font-size="16" font-weight="700" fill="#ff5d6c">${n - f.fit} panel${n - f.fit > 1 ? 's' : ''} won't fit</text>`;
    return s + '</svg>';
  }

  /* ---------------- COMPARE view ---------------- */
  function vCompare() {
    const t = S.ui.cmpTab;
    return `<div class="stagger">
      <div class="page-head" style="--i:0"><div><div class="eyebrow">Side by side</div><h1>Compare</h1></div>
        <div class="seg">${[['bat', 'Batteries'], ['pan', 'Solar panels']].map(([k, l]) => `<button class="${t === k ? 'on' : ''}" data-act="cmp-tab" data-t="${k}">${l}</button>`).join('')}</div></div>
      <div style="--i:1">${priceBar()}</div>
      ${t === 'bat' ? cmpBat() : cmpPan()}</div>`;
  }
  function findBat(id) { const s = byId(D.stations, id); if (s) return { k: 'station', x: s, wh: s.wh, out: s.out, surge: s.surge, solar: s.solarW, lb: s.lb }; const b = byId(D.banks, id); if (b) return { k: 'bank', x: b, wh: b.v * b.ah, out: Math.round(b.contA * b.v), surge: Math.round(b.peakA * b.v), solar: null, lb: b.lb }; return null; }

  function hbars(items, key, fmtF, lowBest) {
    const vals = items.map(i => i[key] ?? 0), max = Math.max(...vals, 1);
    const best = lowBest ? Math.min(...vals.filter(v => v > 0)) : Math.max(...vals);
    return items.map((i, n) => `<div class="rank-row" style="grid-template-columns:minmax(80px,1fr) 1.2fr auto;cursor:default"><div class="rank-name">${esc(i.x.model)}<small>${esc(i.x.brand)}</small></div>
      <div class="rank-bar"><i style="width:${clamp((i[key] || 0) / max * 100, 1, 100)}%;background:${i[key] === best ? 'linear-gradient(90deg,#3ee08f,#5fe1ff)' : brandColor(i.x.brand)};animation-delay:${n * 60}ms"></i></div><div class="rank-val">${i[key] == null ? '—' : fmtF(i[key])}</div></div>`).join('');
  }

  function cmpBat() {
    const items = S.compare.bat.map(findBat).filter(Boolean);
    items.forEach(i => { i.ppk = pr(i.x) / i.wh * 1000; i.whlb = i.wh / i.lb; });
    const rows = [
      ['Price', i => money(pr(i.x)), i => pr(i.x), true], ['Capacity', i => fmtWh(i.wh), i => i.wh], ['Continuous output', i => fmtW(i.out), i => i.out], ['Surge', i => fmtW(i.surge), i => i.surge],
      ['Solar input', i => i.solar ? fmtW(i.solar) : 'via inverter', i => i.solar || 0], ['$ per kWh', i => money(Math.round(i.ppk)), i => i.ppk, true], ['Weight', i => i.lb + ' lb', i => i.lb, true], ['Wh per lb', i => fmt(i.whlb, 1), i => i.whlb],
      ['Expandable', i => i.k === 'station' ? (i.x.exp.length ? 'to ' + fmtWh(i.wh + Math.max(...i.x.exp.map(e => e.wh * e.max))) : 'No') : `${i.x.maxP}× → ${fmtWh(i.wh * i.x.maxP)}`, i => 0], ['120/240V', i => i.k === 'station' ? (i.x.ac240 ? 'Yes' : 'No') : 'Depends on inverter', () => 0]
    ];
    const table = items.length ? `<div class="table-wrap"><table class="ctable"><tr><th></th>${items.map(i => `<td style="text-align:center"><div data-act="detail" data-kind="${i.k}" data-id="${i.x.id}" style="cursor:pointer">${media(i.k, i.x)}</div><div class="prod-brand" style="color:${brandColor(i.x.brand)}">${esc(i.x.brand)}</div><b>${esc(i.x.model)}</b><div><button class="btn sm ghost" data-act="cmp-bat" data-id="${i.x.id}">Remove</button></div></td>`).join('')}</tr>
      ${rows.map(([l, f, v, low]) => { const vals = items.map(v); const best = low ? Math.min(...vals) : Math.max(...vals); return `<tr><th>${l}</th>${items.map(i => `<td class="${items.length > 1 && v(i) === best && best ? 'best' : ''}">${f(i)}</td>`).join('')}</tr>`; }).join('')}</table></div>` : `<div class="empty">Add batteries with “Compare” in the catalog or tap dots on the chart below.</div>`;

    const pts = D.stations.map(s => ({ x: s.wh / 1000, y: pr(s), r: 5 + Math.sqrt(s.out) / 9, color: brandColor(s.brand), hl: S.compare.bat.includes(s.id), click: `cmpdot:${s.id}`, tip: `<b>${s.brand} ${s.model}</b><br>${fmtWh(s.wh)} · ${fmtW(s.out)}<br>${money(pr(s))} · ${money(Math.round(pr(s) / s.wh * 1000))}/kWh` }));
    const brands = [...new Set(D.stations.map(s => s.brand))];
    return `<div class="card" style="--i:1">${table}</div>
      ${items.length ? `<div class="grid g3 mt" style="--i:2">
        <div class="card"><h3>Capacity</h3><div class="mt-s">${hbars(items, 'wh', fmtWh)}</div></div>
        <div class="card"><h3>Continuous output</h3><div class="mt-s">${hbars(items, 'out', fmtW)}</div></div>
        <div class="card"><h3>Value ($/kWh, lower is better)</h3><div class="mt-s">${hbars(items, 'ppk', v => money(Math.round(v)), true)}</div></div></div>` : ''}
      <div class="card mt" style="--i:3"><div class="card-head"><div><h2>Price vs. capacity — every power station</h2><div class="muted small">Dot size = output power · dashed lines = $ per kWh · tap a dot to add/remove it</div></div></div>
        ${R.scatter({ pts, xLabel: 'Capacity (kWh)', yLabel: 'Price', ySuffix: '$', guides: [{ slope: 300, label: '$300/kWh' }, { slope: 600, label: '$600/kWh' }, { slope: 1000, label: '$1,000/kWh' }] })}
        <div class="legend mt-s">${brands.map(b => `<span><i style="background:${brandColor(b)}"></i>${esc(b)}</span>`).join('')}</div></div>
      <div class="card mt" style="--i:4"><div class="card-head"><h2>Server-rack value</h2><span class="muted small">5 kWh-class modules</span></div>${hbars(D.banks.filter(b => b.form === 'rack' && b.v > 40).map(b => ({ x: b, ppk: pr(b) / (b.v * b.ah) * 1000 })), 'ppk', v => money(Math.round(v)) + '/kWh', true)}</div>`;
  }

  function cmpPan() {
    const items = S.compare.pan.map(id => byId(D.panels, id)).filter(Boolean).map(x => ({ x, ppw: pr(x) / x.w, wft: x.w / (x.L * x.W / 144), w: x.w, eff: x.eff }));
    const rows = [['Price', i => money(pr(i.x)), i => pr(i.x), true], ['Power', i => i.x.w + ' W', i => i.x.w], ['$ per watt', i => money(i.ppw), i => i.ppw, true], ['Efficiency', i => i.x.eff + '%', i => i.x.eff], ['Watts per ft²', i => fmt(i.wft, 1), i => i.wft],
      ['Size', i => `${fmt(i.x.L, 1)} × ${fmt(i.x.W, 1)} × ${i.x.D}"`, () => 0], ['Weight', i => i.x.lb + ' lb', i => i.x.lb, true], ['Voc / Vmp', i => `${i.x.voc} / ${i.x.vmp} V`, () => 0], ['Isc', i => i.x.isc + ' A', () => 0], ['Frame / back', i => `${i.x.frame} / ${i.x.back}`, () => 0], ['All black', i => i.x.frame === 'Black' && i.x.back === 'Black' ? '✓ Yes' : 'No', () => 0]];
    const table = items.length ? `<div class="table-wrap"><table class="ctable"><tr><th></th>${items.map(i => `<td style="text-align:center"><div style="width:110px;margin:auto;cursor:pointer" data-act="detail" data-kind="panel" data-id="${i.x.id}">${media('panel', i.x)}</div><div class="prod-brand" style="color:${brandColor(i.x.brand)}">${esc(i.x.brand)}</div><b>${esc(i.x.model)}</b><div><button class="btn sm ghost" data-act="cmp-pan" data-id="${i.x.id}">Remove</button></div></td>`).join('')}</tr>
      ${rows.map(([l, f, v, low]) => { const vals = items.map(v); const best = low ? Math.min(...vals) : Math.max(...vals); return `<tr><th>${l}</th>${items.map(i => `<td class="${items.length > 1 && v(i) === best && best ? 'best' : ''}">${f(i)}</td>`).join('')}</tr>`; }).join('')}</table></div>` : `<div class="empty">Add panels from the Solar tab.</div>`;
    const pts = D.panels.map(x => ({ x: x.eff, y: pr(x) / x.w, r: 4 + x.w / 50, color: x.frame === 'Black' && x.back === 'Black' ? '#f6c66b' : '#9aa4b2', hl: S.compare.pan.includes(x.id), click: `cmppan:${x.id}`, tip: `<b>${x.brand} ${x.model}</b><br>${x.w} W · ${x.eff}%<br>${money(pr(x) / x.w)}/W` }));
    return `<div class="card" style="--i:1">${table}</div>
      ${items.length ? `<div class="grid g3 mt" style="--i:2"><div class="card"><h3>$ per watt</h3><div class="mt-s">${hbars(items, 'ppw', v => money(v), true)}</div></div><div class="card"><h3>Efficiency</h3><div class="mt-s">${hbars(items, 'eff', v => v + '%')}</div></div><div class="card"><h3>Watts per ft²</h3><div class="mt-s">${hbars(items, 'wft', v => fmt(v, 1))}</div></div></div>` : ''}
      <div class="card mt" style="--i:3"><div class="card-head"><div><h2>Cost vs. efficiency</h2><div class="muted small">Gold = all black · dot size = watts</div></div></div>
        ${R.scatter({ pts, xLabel: 'Efficiency (%)', yLabel: '$ per watt', xSuffix: '%', xMin: 19, yDec: 2 })}</div>`;
  }

  /* ---------------- sheets ---------------- */
  const sheet = $('#sheet'), sheetBody = $('#sheetBody');
  function openSheet(html) { sheetBody.innerHTML = html; sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); sheetBody.scrollTop = 0; morph(); }
  function closeSheet() { sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); }

  function deviceForm(l, isNew) {
    l = l || { n: '', c: 'Custom', w: 100, s: 100, d: 1, h: 2, v: 120, qty: 1, solo: false };
    return `<div class="grid g2" style="gap:12px" id="devForm">
      <div class="field span2"><label>Name</label><input class="num" id="f-n" value="${esc(l.n)}" placeholder="e.g. Well pump"></div>
      <div class="field"><label>Voltage</label><div class="seg" id="f-v">${[120, 240, 12].map(v => `<button type="button" class="${l.v === v ? 'on' : ''}" data-act="fv" data-v="${v}">${v === 12 ? '12V DC' : v + 'V AC'}</button>`).join('')}</div></div>
      <div class="field"><label>Category</label><select class="num" id="f-c">${[...CATS, 'Custom'].map(c => `<option ${c === l.c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <div class="field"><label>Enter as</label><div class="seg" id="f-mode"><button type="button" class="on" data-act="fmode" data-m="w">Watts</button><button type="button" data-act="fmode" data-m="a">Amps</button></div></div>
      <div class="field"><label>Quantity</label><input class="num" id="f-q" type="number" min="1" value="${l.qty || 1}"></div>
      <div class="field"><label id="lw">Running watts</label><input class="num" id="f-w" type="number" min="0" step="any" value="${l.w}"></div>
      <div class="field"><label id="ls">Startup / surge watts</label><input class="num" id="f-s" type="number" min="0" step="any" value="${l.s}"></div>
      <div class="field"><label>Duty cycle — share of time actually drawing power (%)</label><input class="num" id="f-d" type="number" min="1" max="100" value="${Math.round(l.d * 100)}"></div>
      <div class="field"><label>Hours per day</label><input class="num" id="f-h" type="number" min="0" max="24" step="0.25" value="${l.h}"></div>
      <label class="toggle span2"><input type="checkbox" id="f-solo" ${l.solo ? 'checked' : ''}><span class="sw"></span>Used one at a time (like power tools) — only the biggest of these counts toward running load</label>
      <div class="span2 muted small">Tip: the nameplate lists running amps (FLA/RLA) and sometimes locked-rotor amps (LRA) — LRA is the startup current. Watts = amps × volts.</div>
      <div class="span2 row" style="justify-content:flex-end">${!isNew ? `<button class="btn ghost" data-act="del" data-uid="${l.uid}">${IC.trash} Remove</button>` : ''}<button class="btn primary" data-act="${isNew ? 'custom-add' : 'save-load'}" data-uid="${l.uid || ''}">${isNew ? 'Add device' : 'Save'}</button></div>
    </div>`;
  }
  function readForm() {
    const v = +($('#f-v .on')?.dataset.v || 120), amps = $('#f-mode .on')?.dataset.m === 'a';
    let w = +$('#f-w').value || 0, s = +$('#f-s').value || 0;
    if (amps) { w *= v; s *= v; }
    return { n: $('#f-n').value.trim() || 'Custom device', c: $('#f-c').value, v, w: Math.round(w), s: Math.round(Math.max(s, w)), d: clamp((+$('#f-d').value || 100) / 100, 0.01, 1), h: clamp(+$('#f-h').value || 0, 0, 24), qty: Math.max(1, Math.round(+$('#f-q').value || 1)), solo: $('#f-solo').checked };
  }

  function addSheet(cat = 'All', q = '') {
    const list = D.devices.filter(d => (cat === 'All' || d.c === cat) && (!q || d.n.toLowerCase().includes(q.toLowerCase())));
    return `<h2>Add a device</h2><p class="muted small">Typical watts are pre-filled — tap a device, then fine-tune it in your list.</p>
      <div class="toolbar mt-s"><div class="search">${IC.search}<input type="search" id="libq" placeholder="Search devices…" value="${esc(q)}"></div></div>
      <div class="chips" style="margin-bottom:12px">${['All', ...CATS].map(c => `<button class="chip ${c === cat ? 'on' : ''}" data-act="lib-cat" data-c="${c}">${c}</button>`).join('')}</div>
      <div class="lib" id="libList">${list.map(d => `<button class="lib-item" data-act="lib-add" data-id="${d.id}"><span class="load-ico" style="color:${CAT_COLORS[d.c]};background:${CAT_COLORS[d.c]}18">${IC[d.c]}</span><span><b>${esc(d.n)}</b><span>${fmtW(d.w)} · start ${fmtW(d.s)}${d.v !== 120 ? ` · ${d.v === 12 ? '12V DC' : '240V'}` : ''}</span></span></button>`).join('') || '<div class="empty">No matches</div>'}</div>
      <hr class="sep"><h3 style="margin-bottom:12px">Or add a custom device</h3>${deviceForm(null, true)}`;
  }
  let libCat = 'All';

  function detailSheet(kind, id) {
    const x = kind === 'station' ? byId(D.stations, id) : kind === 'bank' ? byId(D.banks, id) : kind === 'inv' ? byId(D.inverters, id) : byId(D.panels, id);
    if (!x) return '';
    const l = links(x); let kv = '', extra = '', use = '';
    if (kind === 'station') {
      kv = [['Capacity', fmtWh(x.wh)], ['Continuous AC', `${fmtW(x.out)} · ${fmt(x.out / 120, 1)} A`], ['Surge', `${fmtW(x.surge)} · ${fmt(x.surge / 120, 1)} A`], ['AC voltage', x.ac240 ? '120 / 240 V' : '120 V'], ['Solar input', `${fmtW(x.solarW)} · ${x.voc[0]}–${x.voc[1]} V`], ['Weight', x.lb + ' lb'], ['$ per kWh', money(Math.round(pr(x) / x.wh * 1000))], ['Wh per lb', fmt(x.wh / x.lb, 1)]];
      extra = x.exp.length ? `<h3 class="mt">Expansion batteries</h3><table class="ctable mt-s"><tr><th>Model</th><th>Each</th><th>Price</th><th>Max</th><th>Total</th></tr>${x.exp.map(e => `<tr><td>${esc(e.model)}${e.est ? ' <span class="dim">est.</span>' : ''}</td><td>${fmtWh(e.wh)}</td><td>${money(e.price)}${onSale(e) ? ` <span class="dim">(list ${money(e.msrp)})</span>` : ''}</td><td>${e.max}</td><td>${fmtWh(x.wh + e.wh * e.max)}</td></tr>`).join('')}</table>` : `<div class="note mt">Not expandable — capacity is fixed.</div>`;
      use = `data-act="use-station" data-id="${x.id}"`;
    } else if (kind === 'bank') {
      const wh = x.v * x.ah;
      kv = [['Per module', fmtWh(wh)], ['Voltage', `${x.v} V (${nominalV(x.v)}V nominal)`], ['BMS continuous', `${x.contA} A · ${fmtW(x.contA * x.v)}`], ['BMS peak', `${x.peakA} A (est.)`], ['Max parallel', `${x.maxP} → ${fmtWh(wh * x.maxP)}`], ['Weight', x.lb + ' lb'], ['Warranty', x.warranty], ['$ per kWh', money(Math.round(pr(x) / wh * 1000))]];
      extra = `<div class="note mt">${esc(x.feat)}. Pair with a ${nominalV(x.v)}V inverter — e.g. ${D.inverters.filter(i => i.sysV === nominalV(x.v)).map(i => i.brand + ' ' + i.model).join(', ')}.</div>`;
      use = `data-act="use-bank" data-id="${x.id}"`;
    } else if (kind === 'inv') {
      kv = [['Continuous', fmtW(x.out)], ['Surge', fmtW(x.surge)], ['Battery bus', x.sysV + ' V'], ['AC output', x.ac240 ? '120/240 V split phase' : '120 V'], ['Solar MPPT', x.pv ? fmtW(x.pv) : 'None — add a charge controller'], ['Max PV voltage', x.voc ? x.voc + ' V' : '—']];
      use = `data-act="use-inv" data-id="${x.id}"`;
    } else {
      kv = [['Power', x.w + ' W'], ['Efficiency', x.eff + '%'], ['Voc / Vmp', `${x.voc} / ${x.vmp} V`], ['Isc / Imp', `${x.isc} / ${x.imp} A`], ['Size', `${fmt(x.L, 1)} × ${fmt(x.W, 1)} × ${x.D} in`], ['Size (mm)', `${Math.round(x.L * 25.4)} × ${Math.round(x.W * 25.4)}`], ['Weight', x.lb + ' lb'], ['$ per watt', money(pr(x) / x.w)], ['Frame', x.frame], ['Backsheet', x.back], ['Cells', x.cells], ['Color options', x.colors.join(', ')]];
      use = `data-act="use-panel" data-id="${x.id}"`;
    }
    const cmpKey = kind === 'panel' ? 'pan' : 'bat', inCmp = S.compare[cmpKey].includes(x.id);
    return `<div class="detail">
      <div><div class="detail-img">${media(kind, x)}</div>
        <div class="field mt"><label>Product photo URL (optional — paste an image link to show the real photo)</label><div class="row"><input class="num" id="photoUrl" placeholder="https://…jpg" value="${esc(S.photos[x.id] || '')}"><button class="btn sm" data-act="photo" data-id="${x.id}">Save</button></div></div></div>
      <div>
        <div class="prod-brand" style="color:${brandColor(x.brand)}">${esc(x.brand)}</div><h2 style="font-size:24px;margin:4px 0 8px">${esc(x.model)}</h2>
        <div class="price"><b>${money(x.price)}</b>${onSale(x) ? `<s>${money(x.msrp)}</s><span class="chip sale">Sale −${Math.round((1 - x.price / x.msrp) * 100)}%</span>` : ''}${x.est ? '<span class="chip">estimate</span>' : ''}</div>
        <div class="muted small" style="margin:4px 0 14px">${onSale(x) ? `Sale price seen around Black Friday 2026 — the regular list price is ${money(x.msrp)}.` : x.msrp ? 'Selling at list price.' : 'Typical street price; no separate list price on file.'}</div>
        <div class="kv">${kv.map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>
        ${x.note ? `<div class="note mt">${esc(x.note)}</div>` : ''}
        ${extra}
        <div class="row wrap mt"><button class="btn primary" ${use}>Use in ${PMETA[S.project].name}</button>${kind !== 'inv' ? `<button class="btn ${inCmp ? 'on' : ''}" data-act="cmp-${cmpKey}" data-id="${x.id}">${inCmp ? '✓ Comparing' : 'Compare'}</button>` : ''}</div>
        <div class="row wrap mt-s"><a class="btn sm" href="${l.store}" target="_blank" rel="noopener">${IC.ext.replace('<svg', '<svg width="14" height="14"')} Store</a><a class="btn sm" href="${l.amazon}" target="_blank" rel="noopener">Amazon</a><a class="btn sm" href="${l.shop}" target="_blank" rel="noopener">Compare prices</a></div>
      </div></div>`;
  }

  function systemSheet() {
    const p = P(), s = p.system, sys = system(p);
    const st = byId(D.stations, s.stationId) || D.stations[0], b = byId(D.banks, s.bankId) || D.banks[0];
    const invs = D.inverters.filter(i => i.sysV === nominalV(b.v));
    const opt = st.exp[s.expIdx || 0];
    return `<h2>Battery system</h2><p class="muted small">${PMETA[S.project].name} project</p>
      <div class="seg mt-s">${[['station', 'Power station'], ['bank', 'Battery bank + inverter']].map(([k, l]) => `<button class="${s.type === k ? 'on' : ''}" data-act="sys-type" data-t="${k}">${l}</button>`).join('')}</div>
      <div class="grid g2 mt" style="align-items:start">
        <div class="detail-img">${s.type === 'station' ? media('station', st, { exp: sys.expN }) : media('bank', b, { count: sys.n })}</div>
        <div>${s.type === 'station' ? `
          <div class="field"><label>Power station</label><select class="num" data-in="sys" data-f="stationId">${D.stations.map(x => `<option value="${x.id}" ${x.id === st.id ? 'selected' : ''}>${esc(x.brand + ' ' + x.model)} — ${fmtWh(x.wh)}</option>`).join('')}</select></div>
          ${st.exp.length ? `<div class="field mt-s"><label>Expansion battery</label><select class="num" data-in="sys" data-f="expIdx">${st.exp.map((e, i) => `<option value="${i}" ${i === (s.expIdx || 0) ? 'selected' : ''}>${esc(e.model)} — ${fmtWh(e.wh)} · ${money(pr(e))}</option>`).join('')}</select></div>
          <div class="row between mt-s"><span class="muted">Expansion units (max ${opt.max})</span><div class="stepper"><button data-act="exp-n" data-d="-1">−</button><span>${sys.expN}</span><button data-act="exp-n" data-d="1">+</button></div></div>` : '<div class="note mt-s">This unit isn’t expandable.</div>'}` : `
          <div class="field"><label>Battery module</label><select class="num" data-in="sys" data-f="bankId">${D.banks.map(x => `<option value="${x.id}" ${x.id === b.id ? 'selected' : ''}>${esc(x.brand + ' ' + x.model)}</option>`).join('')}</select></div>
          <div class="row between mt-s"><span class="muted">Modules in parallel (max ${b.maxP})</span><div class="stepper"><button data-act="bank-n" data-d="-1">−</button><span>${sys.n}</span><button data-act="bank-n" data-d="1">+</button></div></div>
          <div class="field mt-s"><label>Inverter (${nominalV(b.v)}V)</label><select class="num" data-in="sys" data-f="invId">${invs.map(x => `<option value="${x.id}" ${x.id === sys.inv.id ? 'selected' : ''}>${esc(x.brand + ' ' + x.model)} — ${fmtW(x.out)}</option>`).join('')}</select></div>
          ${!sys.inv.pv ? `<div class="field mt-s"><label>Solar charge controller</label><select class="num" data-in="sys" data-f="mpptId">${D.mppts.map(x => `<option value="${x.id}" ${x.id === (sys.mppt || {}).id ? 'selected' : ''}>${esc(x.brand + ' ' + x.model)} — ${money(pr(x))}</option>`).join('')}</select></div>` : ''}`}
          <div class="kv mt">${[['Capacity', fmtWh(sys.wh)], ['Continuous', fmtW(sys.contW)], ['Surge', fmtW(sys.surgeW)], ['System price', money(sys.price)]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
          <button class="btn primary mt" style="width:100%" data-close>Done</button>
        </div></div>`;
  }

  /* ---------------- events ---------------- */
  let toastT;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1800); }
  const loadBy = uid => P().loads.find(l => l.uid === uid);
  const refreshSheetSystem = () => { if (sheet.classList.contains('open') && sheetBody.querySelector('[data-act="sys-type"]')) sheetBody.innerHTML = systemSheet(); };

  document.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) { closeSheet(); render(false); return; }
    if (e.target.closest('[data-stop]')) { e.stopPropagation(); return; }
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act, p = P();
    // buttons inside clickable cards should not also open the card
    if (el.tagName === 'BUTTON' || el.tagName === 'circle') e.stopPropagation();
    switch (a) {
      case 'nav': S.view = el.dataset.v; render(true); window.scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'proj': S.project = el.dataset.p; render(true); toast(`${PMETA[S.project].name} project`); break;
      case 'add-device': libCat = 'All'; openSheet(addSheet()); break;
      case 'lib-cat': libCat = el.dataset.c; $('#libList') && (sheetBody.innerHTML = addSheet(libCat, $('#libq')?.value || '')); break;
      case 'lib-add': p.loads.push(Lo(el.dataset.id)); closeSheet(); render(false); toast(`Added ${byId(D.devices, el.dataset.id).n}`); break;
      case 'custom-add': { const f = readForm(); p.loads.push({ uid: rid(), ref: 'custom', ...f }); closeSheet(); render(false); toast(`Added ${f.n}`); break; }
      case 'edit': openSheet(`<h2>Edit device</h2><p class="muted small">Adjust watts, startup surge, duty cycle and hours.</p>${deviceForm(loadBy(el.dataset.uid), false)}`); break;
      case 'save-load': { const l = loadBy(el.dataset.uid); Object.assign(l, readForm()); closeSheet(); render(false); break; }
      case 'del': p.loads = p.loads.filter(l => l.uid !== el.dataset.uid); closeSheet(); render(false); break;
      case 'qty': { const l = loadBy(el.dataset.uid); l.qty = Math.max(0, l.qty + +el.dataset.d); render(false); break; }
      case 'fv': el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); break;
      case 'fmode': {
        if (el.classList.contains('on')) break;
        el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el));
        const amps = el.dataset.m === 'a', v = +($('#f-v .on')?.dataset.v || 120);
        $('#lw').textContent = amps ? 'Running amps' : 'Running watts'; $('#ls').textContent = amps ? 'Startup amps (LRA)' : 'Startup / surge watts';
        ['#f-w', '#f-s'].forEach(s => { const i = $(s); i.value = amps ? +(i.value / v).toFixed(2) : Math.round(i.value * v); });
        break;
      }
      case 'reset': if (confirm(`Reset the ${PMETA[S.project].name} project to its starting devices?`)) { S.projects[S.project] = defaults().projects[S.project]; render(false); } break;
      case 'sys-open': openSheet(systemSheet()); break;
      case 'sys-type': p.system.type = el.dataset.t; sheetBody.innerHTML = systemSheet(); render(false); break;
      case 'exp-n': { const st = byId(D.stations, p.system.stationId), o = st.exp[p.system.expIdx || 0]; p.system.expN = clamp((p.system.expN || 0) + +el.dataset.d, 0, o.max); refreshSheetSystem(); render(false); break; }
      case 'bank-n': { const b = byId(D.banks, p.system.bankId); p.system.bankN = clamp((p.system.bankN || 1) + +el.dataset.d, 1, b.maxP); refreshSheetSystem(); render(false); break; }
      case 'use-station': p.system.type = 'station'; if (p.system.stationId !== el.dataset.id) { p.system.stationId = el.dataset.id; p.system.expN = 0; p.system.expIdx = 0; } closeSheet(); render(false); toast(`Using ${byId(D.stations, el.dataset.id).model}`); break;
      case 'use-bank': { const b = byId(D.banks, el.dataset.id); p.system.type = 'bank'; p.system.bankId = b.id; p.system.bankN = clamp(p.system.bankN || 1, 1, b.maxP); const inv = byId(D.inverters, p.system.invId); if (!inv || inv.sysV !== nominalV(b.v)) p.system.invId = D.inverters.find(i => i.sysV === nominalV(b.v)).id; closeSheet(); render(false); toast(`Using ${b.model}`); break; }
      case 'use-inv': { const inv = byId(D.inverters, el.dataset.id); p.system.type = 'bank'; p.system.invId = inv.id; const b = byId(D.banks, p.system.bankId); if (nominalV(b.v) !== inv.sysV) p.system.bankId = D.banks.find(x => nominalV(x.v) === inv.sysV).id; closeSheet(); render(false); toast(`Using ${inv.model}`); break; }
      case 'use-panel': p.solar.panelId = el.dataset.id; closeSheet(); render(false); toast(`Using ${byId(D.panels, el.dataset.id).model}`); break;
      case 'cmp-bat': case 'cmp-pan': { const k = a === 'cmp-bat' ? 'bat' : 'pan', arr = S.compare[k], i = arr.indexOf(el.dataset.id); if (i >= 0) arr.splice(i, 1); else { arr.push(el.dataset.id); if (arr.length > 5) arr.shift(); } if (sheet.classList.contains('open')) { const d = sheetBody.querySelector('.detail [data-act^="use-"]'); if (d) sheetBody.innerHTML = detailSheet(k === 'pan' ? 'panel' : (byId(D.stations, el.dataset.id) ? 'station' : 'bank'), el.dataset.id); } render(false); toast(i >= 0 ? 'Removed from compare' : 'Added to compare'); break; }
      case 'detail': openSheet(detailSheet(el.dataset.kind, el.dataset.id)); break;
      case 'photo': { const u = $('#photoUrl').value.trim(); if (u) S.photos[el.dataset.id] = u; else delete S.photos[el.dataset.id]; save(); render(false); const k = el.closest('.detail'); openSheet(detailSheet(byId(D.stations, el.dataset.id) ? 'station' : byId(D.banks, el.dataset.id) ? 'bank' : byId(D.inverters, el.dataset.id) ? 'inv' : 'panel', el.dataset.id)); toast(u ? 'Photo saved' : 'Photo removed'); break; }
      case 'rbpr': if (confirm('Replace the Camper device list with the 2015 Bullet Premier 26RBPR factory baseline?')) { p.loads = RBPR(); render(false); toast('Loaded 26RBPR factory baseline'); } break;
      case 'pmode': S.ui.priceMode = el.dataset.m; render(false); toast(S.ui.priceMode === 'list' ? 'Showing list prices' : 'Showing deal prices'); break;
      case 'bat-tab': S.ui.batTab = el.dataset.t; S.ui.brand = 'All'; render(false); break;
      case 'brand': S.ui.brand = el.dataset.b; render(false); break;
      case 'cmp-tab': S.ui.cmpTab = el.dataset.t; render(false); break;
      case 'mount': p.solar.mount = el.dataset.m; render(false); break;
      case 'solar-w': {
        const w = +el.dataset.w, pan = byId(D.panels, p.solar.panelId);
        const n = w ? Math.max(1, Math.round(w / pan.w)) : 0;
        p.solar.count = n; render(false);
        toast(!w ? 'No solar' : n * pan.w === w ? `${fmtW(w)} = ${n} × ${pan.w} W panels` : `Closest with ${pan.w} W panels: ${n} = ${fmtW(n * pan.w)}`);
        break;
      }
      case 'pcount': p.solar.count = Math.max(0, p.solar.count + +el.dataset.d); render(false); break;
      case 'fill-roof': { const f = roofFit(p.solar, byId(D.panels, p.solar.panelId)); p.solar.count = f.fit; render(false); toast(`${f.fit} panels fit`); break; }
      case 'scroll-panels': document.getElementById('panels')?.scrollIntoView({ behavior: 'smooth' }); break;
    }
  });

  // scatter dots carry "cmpdot:id" in data-act
  document.addEventListener('click', e => {
    const c = e.target.closest('circle[data-act]'); if (!c) return;
    const [k, id] = c.dataset.act.split(':'); if (!id) return;
    const arr = S.compare[k === 'cmpdot' ? 'bat' : 'pan'], i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1); else { arr.push(id); if (arr.length > 5) arr.shift(); }
    render(false);
  }, true);

  document.addEventListener('input', e => {
    const el = e.target, p = P();
    if (el.type === 'range') {
      const min = +el.min, max = +el.max; el.style.setProperty('--p', ((el.value - min) / (max - min) * 100) + '%');
      if (el.dataset.f === 'h') { const lbl = document.getElementById('h-' + el.dataset.uid); if (lbl) lbl.textContent = fmt(+el.value, +el.value < 1 ? 2 : 1) + ' h'; }
    }
    if (el.dataset.in === 'q') { S.ui.q = el.value; $('#prodList').innerHTML = batList(); }
    if (el.id === 'libq') { const pos = el.selectionStart; sheetBody.innerHTML = addSheet(libCat, el.value); const n = $('#libq'); n.focus(); n.setSelectionRange(pos, pos); }
  });

  document.addEventListener('change', e => {
    const el = e.target, p = P(), k = el.dataset.in; if (!k) return;
    if (k === 'load') { const l = loadBy(el.dataset.uid); if (!l) return; const v = +el.value; if (el.dataset.f === 'w') { const ratio = l.s / (l.w || 1); l.w = Math.max(0, v); l.s = Math.round(Math.max(l.w, l.w * ratio)); } else l[el.dataset.f] = v; render(false); }
    else if (k === 'month') { S.month = +el.value; render(false); }
    else if (k === 'sort') { S.ui.sort = el.value; render(false); }
    else if (k === 'panSort') { S.ui.panSort = el.value; render(false); }
    else if (k === 'black') { S.ui.black = el.checked; render(false); }
    else if (k === 'solar') { p.solar[el.dataset.f] = +el.value; render(false); }
    else if (k === 'sys') { const f = el.dataset.f; p.system[f] = f === 'expIdx' ? +el.value : el.value; if (f === 'stationId') { p.system.expN = 0; p.system.expIdx = 0; } if (f === 'bankId') { const b = byId(D.banks, el.value); p.system.bankN = clamp(p.system.bankN, 1, b.maxP); } sheetBody.innerHTML = systemSheet(); render(false); }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) { closeSheet(); render(false); } });

  // tooltips
  const tip = $('#tooltip');
  document.addEventListener('pointermove', e => {
    const t = e.target.closest && e.target.closest('[data-tip]');
    if (!t) { tip.classList.remove('on'); return; }
    tip.innerHTML = t.dataset.tip; tip.classList.add('on');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = e.clientX + 14, y = e.clientY - h - 12;
    if (x + w > innerWidth - 8) x = e.clientX - w - 14; if (y < 8) y = e.clientY + 16;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
  document.addEventListener('pointerleave', () => tip.classList.remove('on'));
  window.addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });

  render(true);
})();
