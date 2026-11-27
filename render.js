/* Product illustrations + SVG chart helpers */
window.R = (() => {
  let uid = 0;
  const id = p => `${p}${++uid}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d });

  const tones = {
    'Jackery':     { body: ['#3a3f4a', '#1b1e25'], face: '#14161b', trim: '#f26b1d' },
    'Anker SOLIX': { body: ['#4a515e', '#23272f'], face: '#15181e', trim: '#18a0fb' },
    'EcoFlow':     { body: ['#d6dae0', '#8d95a2'], face: '#16191f', trim: '#2a2f38' },
    'Bluetti':     { body: ['#363c47', '#181b22'], face: '#121419', trim: '#00b7d4' }
  };

  /* ---------- Power station ---------- */
  function station(p, opt = {}) {
    const t = tones[p.brand] || { body: ['#3a3f4a', '#1b1e25'], face: '#14161b', trim: '#f6c66b' };
    const g = id('st'), sh = id('sh'), sc = id('sc');
    const size = p.wh < 600 ? 's' : p.wh < 2600 ? 'm' : 'l';
    const W = size === 's' ? 120 : size === 'm' ? 150 : 150;
    const H = size === 's' ? 92 : size === 'm' ? 104 : 128;
    const x = 120 - W / 2 - (opt.exp ? 22 : 0), y = 168 - H;
    let s = `<svg viewBox="0 0 240 190" class="prod-svg" role="img" aria-label="${esc(p.brand + ' ' + p.model)}">
    <defs>
      <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.body[0]}"/><stop offset="1" stop-color="${t.body[1]}"/></linearGradient>
      <linearGradient id="${sh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${sc}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f3346"/><stop offset="1" stop-color="#0a1018"/></linearGradient>
    </defs>
    <ellipse cx="${x + W / 2}" cy="176" rx="${W * 0.55}" ry="7" fill="#000" opacity=".45"/>`;
    // handle
    if (size === 's') {
      s += `<path d="M${x + 22} ${y + 4} Q${x + W / 2} ${y - 26} ${x + W - 22} ${y + 4}" fill="none" stroke="${t.body[1]}" stroke-width="9" stroke-linecap="round"/>`;
    } else if (size === 'm') {
      s += `<rect x="${x + 8}" y="${y - 12}" width="${W * 0.3}" height="16" rx="6" fill="${t.body[1]}"/><rect x="${x + W - 8 - W * 0.3}" y="${y - 12}" width="${W * 0.3}" height="16" rx="6" fill="${t.body[1]}"/>`;
    } else {
      s += `<rect x="${x + W - 30}" y="${y - 34}" width="6" height="40" fill="#555b66"/><rect x="${x + W - 14}" y="${y - 34}" width="6" height="40" fill="#555b66"/><rect x="${x + W - 34}" y="${y - 40}" width="30" height="9" rx="4" fill="${t.trim}"/>`;
    }
    s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="14" fill="url(#${g})"/>
      <rect x="${x}" y="${y}" width="${W}" height="${H}" rx="14" fill="url(#${sh})"/>
      <rect x="${x + 8}" y="${y + 10}" width="${W - 16}" height="${H - 20}" rx="9" fill="${t.face}"/>
      <rect x="${x}" y="${y + H - 6}" width="${W}" height="3" fill="${t.trim}" opacity=".9"/>`;
    // screen
    const sw = W * 0.42, shh = H * 0.32;
    s += `<rect x="${x + 16}" y="${y + 18}" width="${sw}" height="${shh}" rx="5" fill="url(#${sc})" stroke="#2c4255"/>
      <text x="${x + 22}" y="${y + 18 + shh * 0.55}" font-size="${size === 's' ? 9 : 11}" font-weight="700" fill="#7fe7ff" font-family="system-ui">100%</text>
      <text x="${x + 22}" y="${y + 18 + shh * 0.88}" font-size="6.5" fill="#9fb3c8" font-family="system-ui">${fmt(p.wh)} Wh</text>`;
    // USB ports
    for (let i = 0; i < 3; i++) s += `<rect x="${x + 16 + i * 12}" y="${y + 24 + shh}" width="8" height="5" rx="1.5" fill="#05070a" stroke="#3b414c" stroke-width=".7"/>`;
    // AC outlets
    const outN = size === 's' ? 1 : size === 'm' ? 2 : 3;
    for (let i = 0; i < outN; i++) {
      const ox = x + W - 20 - (i % 2) * 26 - 14, oy = y + 18 + Math.floor(i / 2) * 30;
      s += `<rect x="${ox}" y="${oy}" width="20" height="24" rx="5" fill="#0b0d11" stroke="#3b414c" stroke-width=".8"/>
        <rect x="${ox + 5}" y="${oy + 6}" width="2.2" height="7" fill="#454c58"/><rect x="${ox + 12.8}" y="${oy + 6}" width="2.2" height="7" fill="#454c58"/><circle cx="${ox + 10}" cy="${oy + 18}" r="1.8" fill="#454c58"/>`;
    }
    // power button + brand
    s += `<circle cx="${x + W - 24}" cy="${y + H - 22}" r="5" fill="none" stroke="${t.trim}" stroke-width="1.6"/>
      <text x="${x + 16}" y="${y + H - 16}" font-size="7.5" font-weight="700" letter-spacing=".6" fill="${t.trim === '#2a2f38' ? '#c9ced6' : t.trim}" font-family="system-ui">${esc(p.brand.toUpperCase())}</text>`;
    if (size === 'l') s += `<circle cx="${x + 18}" cy="${y + H + 2}" r="7" fill="#0c0e12" stroke="#333" /><circle cx="${x + W - 18}" cy="${y + H + 2}" r="7" fill="#0c0e12" stroke="#333"/>`;
    // expansion battery
    if (opt.exp) {
      const ex = x + W + 10, eh = H * 0.82, ey = 168 - eh;
      s += `<rect x="${ex}" y="${ey}" width="40" height="${eh}" rx="9" fill="url(#${g})"/><rect x="${ex}" y="${ey}" width="40" height="${eh}" rx="9" fill="url(#${sh})"/>
        <rect x="${ex + 6}" y="${ey + 8}" width="28" height="${eh - 16}" rx="6" fill="${t.face}"/>
        <text x="${ex + 20}" y="${ey + eh / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${t.trim === '#2a2f38' ? '#c9ced6' : t.trim}" font-family="system-ui">+${opt.exp}</text>`;
    }
    return s + '</svg>';
  }

  /* ---------- Battery bank (rack / wall / drop-in) ---------- */
  function bank(b, count = 1) {
    const color = (SB_DATA.brands[b.brand] || {}).color || '#f6c66b';
    const g = id('rk');
    let s = `<svg viewBox="0 0 240 190" class="prod-svg" role="img" aria-label="${esc(b.brand + ' ' + b.model)}"><defs>
      <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#191c23"/></linearGradient></defs>
      <ellipse cx="120" cy="178" rx="90" ry="7" fill="#000" opacity=".45"/>`;
    if (b.form === 'wall') {
      s += `<rect x="78" y="14" width="84" height="160" rx="14" fill="#e9ecf0"/><rect x="78" y="14" width="84" height="160" rx="14" fill="url(#${g})" opacity=".12"/>
        <rect x="90" y="30" width="60" height="4" rx="2" fill="${color}"/><rect x="104" y="60" width="32" height="16" rx="3" fill="#10151c"/>
        <text x="120" y="71.5" text-anchor="middle" font-size="7" fill="#7fe7ff" font-family="system-ui">100%</text>
        <text x="120" y="160" text-anchor="middle" font-size="8" font-weight="800" fill="#333" font-family="system-ui">${esc(b.brand)}</text>`;
      if (count > 1) s += badge(count);
      return s + '</svg>';
    }
    if (b.form === 'dropin') {
      const n = Math.min(count, 4), bw = 70, gap = 8, total = n * bw + (n - 1) * gap, sx = 120 - total / 2;
      for (let i = 0; i < n; i++) {
        const bx = sx + i * (bw + gap);
        s += `<rect x="${bx}" y="74" width="${bw}" height="96" rx="8" fill="url(#${g})"/>
          <rect x="${bx + 10}" y="64" width="12" height="12" rx="2" fill="#c0392b"/><rect x="${bx + bw - 22}" y="64" width="12" height="12" rx="2" fill="#20242b" stroke="#555"/>
          <rect x="${bx + 8}" y="96" width="${bw - 16}" height="22" rx="4" fill="${color}" opacity=".92"/>
          <text x="${bx + bw / 2}" y="111" text-anchor="middle" font-size="8" font-weight="800" fill="#0b0d11" font-family="system-ui">${esc(b.brand.split(' ')[0].toUpperCase())}</text>
          <text x="${bx + bw / 2}" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#cfd6e0" font-family="system-ui">${b.v < 13 ? '12V' : b.v < 26 ? '24V' : '48V'} ${b.ah}Ah</text>`;
      }
      if (count > 4) s += badge(count);
      return s + '</svg>';
    }
    // rack
    const shown = Math.min(count, 6), mh = Math.min(shown <= 2 ? 44 : 26, 140 / shown), top = 172 - shown * (mh + 3) - 6;
    s += `<rect x="40" y="${top - 6}" width="160" height="${172 - top + 6}" rx="6" fill="#0d0f14" stroke="#2b303a"/>`;
    for (let i = 0; i < shown; i++) {
      const my = top + i * (mh + 3);
      s += `<rect x="46" y="${my}" width="148" height="${mh}" rx="3" fill="url(#${g})"/>
        <rect x="50" y="${my + 3}" width="5" height="${mh - 6}" rx="2" fill="#6b7280"/><rect x="185" y="${my + 3}" width="5" height="${mh - 6}" rx="2" fill="#6b7280"/>
        <rect x="62" y="${my + mh / 2 - 1.5}" width="34" height="3" rx="1.5" fill="${color}"/>
        <circle cx="160" cy="${my + mh / 2}" r="2" fill="#3ee08f"/><circle cx="167" cy="${my + mh / 2}" r="2" fill="#3ee08f"/><circle cx="174" cy="${my + mh / 2}" r="2" fill="#3ee08f" opacity=".4"/>
        <rect x="120" y="${my + mh / 2 - 4}" width="24" height="8" rx="1.5" fill="#0a1220"/>`;
    }
    s += `<text x="120" y="${top - 12}" text-anchor="middle" font-size="9" font-weight="800" letter-spacing=".8" fill="${color}" font-family="system-ui">${esc(b.brand.toUpperCase())}</text>`;
    if (count > 6) s += badge(count);
    return s + '</svg>';
  }
  const badge = n => `<g><rect x="186" y="14" width="44" height="24" rx="12" fill="#f6c66b"/><text x="208" y="30.5" text-anchor="middle" font-size="12" font-weight="800" fill="#1a1205" font-family="system-ui">×${n}</text></g>`;

  function inverter(inv) {
    const color = (SB_DATA.brands[inv.brand] || {}).color || '#f6c66b';
    return `<svg viewBox="0 0 240 190" class="prod-svg" role="img" aria-label="${esc(inv.model)}">
      <ellipse cx="120" cy="178" rx="70" ry="6" fill="#000" opacity=".4"/>
      <rect x="66" y="18" width="108" height="150" rx="12" fill="${inv.brand === 'Victron' ? '#2a5bb8' : '#e8ebef'}"/>
      <rect x="82" y="40" width="76" height="34" rx="5" fill="#0d141d"/>
      <text x="120" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#7fe7ff" font-family="system-ui">${fmt(inv.out / 1000, 1)} kW</text>
      <rect x="66" y="140" width="108" height="5" fill="${color}"/>
      <text x="120" y="122" text-anchor="middle" font-size="9" font-weight="800" fill="${inv.brand === 'Victron' ? '#fff' : '#333'}" font-family="system-ui">${esc(inv.brand.toUpperCase())}</text></svg>`;
  }

  /* ---------- Solar panel ---------- */
  function panel(p, opt = {}) {
    const portrait = opt.portrait !== false;
    const ratio = p.W / p.L;
    const H = 168, W = Math.round(H * ratio);
    const x = 120 - W / 2, y = 10;
    const frame = p.frame === 'Black' ? '#0b0c0f' : '#c3c8cf';
    const back = p.back === 'Black' ? '#08090c' : p.back === 'White' ? '#e9edf2' : 'rgba(170,200,230,.55)';
    const cg = id('cell');
    const cols = p.w <= 220 ? 4 : 6, rows = p.w <= 220 ? 9 : 11;
    const pad = 5, gap = 1.6;
    const cw = (W - pad * 2 - gap * (cols - 1)) / cols, ch = (H - pad * 2 - gap * (rows - 1)) / rows;
    let s = `<svg viewBox="0 0 240 190" class="prod-svg" role="img" aria-label="${esc(p.brand + ' ' + p.model)}"><defs>
      <linearGradient id="${cg}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a2233"/><stop offset=".55" stop-color="#0b0f17"/><stop offset="1" stop-color="#131a28"/></linearGradient></defs>
      <rect x="${x - 3}" y="${y - 3}" width="${W + 6}" height="${H + 6}" rx="3" fill="${frame}"/>
      <rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${back}"/>`;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const cx = x + pad + c * (cw + gap), cy = y + pad + r * (ch + gap);
      s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="url(#${cg})"/>`;
    }
    // busbars
    const bus = p.frame === 'Black' && p.back === 'Black' ? '#1e2430' : '#6b7480';
    for (let c = 0; c < cols; c++) {
      const cx = x + pad + c * (cw + gap);
      s += `<line x1="${cx + cw * 0.33}" y1="${y + pad}" x2="${cx + cw * 0.33}" y2="${y + H - pad}" stroke="${bus}" stroke-width=".5"/><line x1="${cx + cw * 0.66}" y1="${y + pad}" x2="${cx + cw * 0.66}" y2="${y + H - pad}" stroke="${bus}" stroke-width=".5"/>`;
    }
    s += `<line x1="${x}" y1="${y + H / 2}" x2="${x + W}" y2="${y + H / 2}" stroke="${back}" stroke-width="2"/>
      <path d="M${x} ${y} L${x + W * 0.55} ${y} L${x} ${y + H * 0.45} Z" fill="#fff" opacity=".06"/></svg>`;
    return s;
  }

  /* ---------- Charts ---------- */
  function line(opts) {
    const { series, labels, W = 720, H = 260, yMax, yMin = 0, ySuffix = '', bands = [], markers = [] } = opts;
    const pl = 44, pr = 14, pt = 16, pb = 30;
    const n = series[0].data.length;
    const max = yMax ?? Math.max(...series.flatMap(s => s.data), 1);
    const xs = i => pl + (i / (n - 1)) * (W - pl - pr);
    const ys = v => pt + (1 - (v - yMin) / (max - yMin || 1)) * (H - pt - pb);
    let s = `<svg viewBox="0 0 ${W} ${H}" class="chart" preserveAspectRatio="xMidYMid meet">`;
    bands.forEach(b => s += `<rect x="${xs(b.from)}" y="${pt}" width="${xs(b.to) - xs(b.from)}" height="${H - pt - pb}" fill="${b.color}" opacity="${b.op ?? .07}"/>`);
    for (let i = 0; i <= 4; i++) {
      const v = yMin + (max - yMin) * i / 4, yy = ys(v);
      s += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="gl"/><text x="${pl - 8}" y="${yy + 4}" text-anchor="end" class="axis">${fmt(v)}${ySuffix}</text>`;
    }
    if (labels) labels.forEach((l, i) => { if (l) s += `<text x="${xs(i)}" y="${H - 8}" text-anchor="middle" class="axis">${esc(l)}</text>`; });
    series.forEach(se => {
      const gid = id('lg');
      const pts = se.data.map((v, i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`);
      if (se.area) s += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${se.color}" stop-opacity=".38"/><stop offset="1" stop-color="${se.color}" stop-opacity="0"/></linearGradient></defs>
        <path d="M${xs(0)},${ys(yMin)} L${pts.join(' L')} L${xs(n - 1)},${ys(yMin)} Z" fill="url(#${gid})" class="area-in"/>`;
      s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${se.color}" stroke-width="${se.width || 2.4}" stroke-linejoin="round" stroke-linecap="round" ${se.dash ? `stroke-dasharray="${se.dash}"` : 'class="draw" pathLength="1"'}/>`;
    });
    markers.forEach(m => s += `<line x1="${xs(m.i)}" x2="${xs(m.i)}" y1="${pt}" y2="${H - pb}" stroke="${m.color || '#ffffff22'}" stroke-dasharray="3 4"/><text x="${xs(m.i) + 4}" y="${pt + 10}" class="axis">${esc(m.label)}</text>`);
    // invisible hover columns
    const step = (W - pl - pr) / (n - 1);
    for (let i = 0; i < n; i++) {
      const tip = series.map(se => `${se.name}: ${fmt(se.data[i], se.dec || 0)}${se.suffix || ySuffix}`).join('<br>');
      s += `<rect x="${xs(i) - step / 2}" y="${pt}" width="${step}" height="${H - pt - pb}" fill="transparent" data-tip="${esc((opts.tipLabel ? opts.tipLabel(i) + '<br>' : '') + tip)}"/>`;
    }
    return s + '</svg>';
  }

  function bars(opts) {
    const { groups, labels, W = 720, H = 260, ySuffix = '', colors } = opts;
    const pl = 44, pr = 10, pt = 16, pb = 30;
    const n = labels.length, k = groups.length;
    const max = Math.max(...groups.flatMap(g => g.data), 1) * 1.08;
    const bw = (W - pl - pr) / n;
    const ys = v => pt + (1 - v / max) * (H - pt - pb);
    let s = `<svg viewBox="0 0 ${W} ${H}" class="chart">`;
    for (let i = 0; i <= 4; i++) { const v = max * i / 4; s += `<line x1="${pl}" x2="${W - pr}" y1="${ys(v)}" y2="${ys(v)}" class="gl"/><text x="${pl - 8}" y="${ys(v) + 4}" text-anchor="end" class="axis">${fmt(v, v < 10 ? 1 : 0)}${ySuffix}</text>`; }
    labels.forEach((l, i) => {
      s += `<text x="${pl + bw * i + bw / 2}" y="${H - 8}" text-anchor="middle" class="axis">${esc(l)}</text>`;
      const inner = bw * 0.72, each = inner / k;
      groups.forEach((g, j) => {
        const v = g.data[i], bx = pl + bw * i + (bw - inner) / 2 + j * each, by = ys(v);
        s += `<rect x="${bx + 1}" y="${by}" width="${each - 2}" height="${Math.max(0, H - pb - by)}" rx="3" fill="${g.color}" class="bar-in" style="--d:${i * 30}ms" data-tip="${esc(`${l} · ${g.name}<br><b>${fmt(v, v < 10 ? 2 : 0)}${ySuffix}</b>`)}"/>`;
      });
    });
    return s + '</svg>';
  }

  function donut(segs, { size = 200, thick = 26, center = '', sub = '' } = {}) {
    const total = segs.reduce((a, s) => a + s.v, 0) || 1, r = (size - thick) / 2, c = 2 * Math.PI * r;
    let off = 0, s = `<svg viewBox="0 0 ${size} ${size}" class="donut"><g transform="rotate(-90 ${size / 2} ${size / 2})">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="${thick}"/>`;
    segs.forEach(sg => {
      const len = sg.v / total * c;
      s += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${sg.color}" stroke-width="${thick}" stroke-dasharray="${Math.max(len - 2, 0.1)} ${c}" stroke-dashoffset="${-off}" class="seg" data-tip="${esc(`${sg.label}<br><b>${fmt(sg.v)} Wh/day</b> · ${fmt(sg.v / total * 100)}%`)}"/>`;
      off += len;
    });
    return s + `</g><text x="50%" y="47%" text-anchor="middle" class="donut-c">${esc(center)}</text><text x="50%" y="60%" text-anchor="middle" class="donut-s">${esc(sub)}</text></svg>`;
  }

  function gauge(frac, { color = 'url(#gg)', label = '', sub = '' } = {}) {
    const f = Math.max(0, Math.min(1, frac)), r = 80, c = Math.PI * r;
    return `<svg viewBox="0 0 200 120" class="gauge"><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#ff6b5d"/><stop offset=".45" stop-color="#f6c66b"/><stop offset="1" stop-color="#3ee08f"/></linearGradient></defs>
      <path d="M20 105 A80 80 0 0 1 180 105" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="14" stroke-linecap="round"/>
      <path d="M20 105 A80 80 0 0 1 180 105" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}" class="gauge-arc" style="--c:${c}"/>
      <text x="100" y="88" text-anchor="middle" class="gauge-v">${esc(label)}</text><text x="100" y="108" text-anchor="middle" class="gauge-s">${esc(sub)}</text></svg>`;
  }

  function scatter(opts) {
    const { pts, W = 720, H = 320, xLabel, yLabel, xSuffix = '', ySuffix = '' } = opts;
    const pl = 70, pr = 16, pt = 16, pb = 40;
    const xMin = opts.xMin || 0, xMax = Math.max(...pts.map(p => p.x)) * 1.04 + (xMin ? 0.3 : 0), yMax = Math.max(...pts.map(p => p.y)) * 1.08;
    const xs = v => pl + (v - xMin) / (xMax - xMin) * (W - pl - pr), ys = v => pt + (1 - v / yMax) * (H - pt - pb);
    let s = `<svg viewBox="0 0 ${W} ${H}" class="chart">`;
    for (let i = 0; i <= 4; i++) {
      const yv = yMax * i / 4, xv = xMin + (xMax - xMin) * i / 4;
      s += `<line x1="${pl}" x2="${W - pr}" y1="${ys(yv)}" y2="${ys(yv)}" class="gl"/><text x="${pl - 8}" y="${ys(yv) + 4}" text-anchor="end" class="axis">${ySuffix === '$' ? '$' + fmt(yv) : fmt(yv, opts.yDec || 0) + ySuffix}</text>
        <text x="${xs(xv)}" y="${H - 20}" text-anchor="middle" class="axis">${fmt(xv, xMin || (xv < 10 && xv > 0) ? 1 : 0)}${xSuffix}</text>`;
    }
    s += `<text x="${(W + pl) / 2}" y="${H - 4}" text-anchor="middle" class="axis strong">${esc(xLabel)}</text>
      <text x="12" y="${H / 2}" text-anchor="middle" class="axis strong" transform="rotate(-90 12 ${H / 2})">${esc(yLabel)}</text>`;
    // $/kWh guide lines
    (opts.guides || []).forEach(gd => {
      const x2 = Math.min(xMax, yMax / gd.slope);
      s += `<line x1="${xs(0)}" y1="${ys(0)}" x2="${xs(x2)}" y2="${ys(x2 * gd.slope)}" stroke="#ffffff1c" stroke-dasharray="4 5"/><text x="${xs(x2) - 4}" y="${ys(x2 * gd.slope) + 12}" text-anchor="end" class="axis">${esc(gd.label)}</text>`;
    });
    pts.forEach((p, i) => {
      s += `<circle cx="${xs(p.x)}" cy="${ys(p.y)}" r="${p.r || 7}" fill="${p.color}" fill-opacity=".8" stroke="${p.hl ? '#fff' : p.color}" stroke-width="${p.hl ? 2.5 : 1}" class="dot" style="--d:${i * 18}ms" data-tip="${esc(p.tip)}" ${p.click ? `data-act="${p.click}"` : ''}/>`;
    });
    return s + '</svg>';
  }

  return { station, bank, inverter, panel, line, bars, donut, gauge, scatter, fmt, esc };
})();
