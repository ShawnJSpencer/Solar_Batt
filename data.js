/* Solar_Batt catalog — prices are typical US street prices seen Nov 2026 and change with sales.
   est:true marks specs or prices that are estimates; always confirm on the spec sheet before buying. */
window.SB_DATA = (() => {
  const brands = {
    'Jackery':     { site: 'https://www.jackery.com', color: '#f26b1d' },
    'Anker SOLIX': { site: 'https://www.ankersolix.com', color: '#18a0fb' },
    'EcoFlow':     { site: 'https://us.ecoflow.com', color: '#9aa4b2' },
    'Bluetti':     { site: 'https://www.bluettipower.com', color: '#00b7d4' },
    'EG4':         { site: 'https://signaturesolar.com', color: '#e2343c' },
    'SOK':         { site: 'https://us.sokbattery.com', color: '#2f6bff' },
    'Jakiper':     { site: 'https://shopsolarkits.com', color: '#ff9f1a' },
    'RUiXU':       { site: 'https://shopsolarkits.com', color: '#18b6a6' },
    'LiTime':      { site: 'https://litime.com', color: '#3dbb5a' },
    'WattCycle':   { site: 'https://www.wattcycle.com', color: '#8b6cff' },
    'Battle Born': { site: 'https://battlebornbatteries.com', color: '#f4c20d' },
    'Victron':     { site: 'https://www.victronenergy.com', color: '#2e6fd8' },
    'Renogy':      { site: 'https://www.renogy.com', color: '#1f8fff' },
    'Sol-Ark':     { site: 'https://www.sol-ark.com', color: '#f0a020' },
    'REC':         { site: 'https://www.recgroup.com', color: '#d71920' },
    'Aptos':       { site: 'https://www.aptossolar.com', color: '#6a7bff' },
    'JA Solar':    { site: 'https://www.jasolar.com', color: '#3b82f6' },
    'Silfab':      { site: 'https://silfabsolar.com', color: '#e05a2a' },
    'Qcells':      { site: 'https://us.qcells.com', color: '#ff2f55' },
    'Rich Solar':  { site: 'https://richsolar.com', color: '#f59e0b' },
    'CertainTeed': { site: 'https://www.certainteed.com', color: '#0e7490' },
    'Peimar':      { site: 'https://www.peimar.com', color: '#16a34a' },
    'Pecron':      { site: 'https://www.pecron.com', color: '#ef4444' }
  };

  /* Devices: w = running watts, s = startup (surge) watts, d = duty cycle (share of time the motor/element is actually on),
     h = default hours per day, v = 120 / 240 AC or 12 DC */
  const devices = [
    // Kitchen
    { id: 'fridge', n: 'Refrigerator (full size)', c: 'Kitchen', w: 150, s: 1200, d: 0.35, h: 24, v: 120 },
    { id: 'fridge-mini', n: 'Mini fridge', c: 'Kitchen', w: 70, s: 500, d: 0.4, h: 24, v: 120 },
    { id: 'freezer', n: 'Chest freezer', c: 'Kitchen', w: 80, s: 700, d: 0.35, h: 24, v: 120 },
    { id: 'fridge-12v', n: '12V compressor fridge', c: 'Kitchen', w: 45, s: 90, d: 0.35, h: 24, v: 12 },
    { id: 'microwave', n: 'Microwave (1000W cook)', c: 'Kitchen', w: 1500, s: 1800, d: 1, h: 0.25, v: 120 },
    { id: 'coffee', n: 'Drip coffee maker', c: 'Kitchen', w: 900, s: 900, d: 1, h: 0.25, v: 120 },
    { id: 'keurig', n: 'Pod coffee maker', c: 'Kitchen', w: 1400, s: 1400, d: 1, h: 0.15, v: 120 },
    { id: 'kettle', n: 'Electric kettle', c: 'Kitchen', w: 1500, s: 1500, d: 1, h: 0.1, v: 120 },
    { id: 'toaster', n: 'Toaster', c: 'Kitchen', w: 1100, s: 1100, d: 1, h: 0.1, v: 120 },
    { id: 'airfryer', n: 'Air fryer', c: 'Kitchen', w: 1700, s: 1700, d: 0.8, h: 0.4, v: 120 },
    { id: 'instapot', n: 'Pressure cooker', c: 'Kitchen', w: 1000, s: 1000, d: 0.6, h: 0.75, v: 120 },
    { id: 'induction', n: 'Induction burner', c: 'Kitchen', w: 1800, s: 1800, d: 0.7, h: 0.5, v: 120 },
    { id: 'blender', n: 'Blender', c: 'Kitchen', w: 800, s: 1600, d: 1, h: 0.05, v: 120 },
    { id: 'dishwasher', n: 'Dishwasher', c: 'Kitchen', w: 1500, s: 1800, d: 0.5, h: 1.5, v: 120 },
    // Climate
    { id: 'rv-ac-13', n: 'RV A/C 13.5k BTU', c: 'Climate', w: 1500, s: 3500, d: 0.6, h: 8, v: 120 },
    { id: 'rv-ac-13-ss', n: 'RV A/C 13.5k + soft start', c: 'Climate', w: 1450, s: 1900, d: 0.6, h: 8, v: 120 },
    { id: 'rv-ac-15', n: 'RV A/C 15k BTU', c: 'Climate', w: 1800, s: 4000, d: 0.6, h: 8, v: 120 },
    { id: 'window-ac', n: 'Window A/C 5,000 BTU', c: 'Climate', w: 450, s: 1200, d: 0.6, h: 8, v: 120 },
    { id: 'minisplit', n: 'Mini-split 12k (inverter)', c: 'Climate', w: 900, s: 1100, d: 0.6, h: 8, v: 120 },
    { id: 'heater', n: 'Space heater (high)', c: 'Climate', w: 1500, s: 1500, d: 0.6, h: 4, v: 120 },
    { id: 'heater-low', n: 'Space heater (low)', c: 'Climate', w: 750, s: 750, d: 0.7, h: 6, v: 120 },
    { id: 'blanket', n: 'Electric blanket', c: 'Climate', w: 100, s: 100, d: 0.6, h: 8, v: 120 },
    { id: 'fan', n: 'Box / pedestal fan', c: 'Climate', w: 60, s: 120, d: 1, h: 8, v: 120 },
    { id: 'dehumid', n: 'Dehumidifier', c: 'Climate', w: 500, s: 900, d: 0.6, h: 8, v: 120 },
    { id: 'furnace', n: 'Gas furnace blower (½ HP)', c: 'Climate', w: 600, s: 1200, d: 0.4, h: 12, v: 120 },
    { id: 'rv-furnace', n: 'RV furnace fan (12V)', c: 'Climate', w: 60, s: 120, d: 0.5, h: 10, v: 12 },
    { id: 'maxxfan', n: 'Roof vent fan (12V)', c: 'Climate', w: 36, s: 40, d: 1, h: 6, v: 12 },
    // Shop & tools
    { id: 'circsaw', n: 'Circular saw 7¼"', c: 'Shop & Tools', w: 1400, s: 2300, d: 0.3, h: 1, v: 120 },
    { id: 'mitersaw', n: 'Miter saw 10–12"', c: 'Shop & Tools', w: 1800, s: 3600, d: 0.2, h: 1, v: 120 },
    { id: 'tablesaw', n: 'Table saw 10"', c: 'Shop & Tools', w: 1800, s: 4500, d: 0.3, h: 1, v: 120 },
    { id: 'drill', n: 'Corded drill', c: 'Shop & Tools', w: 600, s: 900, d: 0.3, h: 1, v: 120 },
    { id: 'charger', n: 'Cordless tool charger', c: 'Shop & Tools', w: 150, s: 150, d: 1, h: 2, v: 120 },
    { id: 'compressor', n: 'Air compressor (pancake)', c: 'Shop & Tools', w: 1000, s: 3000, d: 0.4, h: 1, v: 120 },
    { id: 'shopvac', n: 'Shop vac', c: 'Shop & Tools', w: 1000, s: 2000, d: 1, h: 0.25, v: 120 },
    { id: 'grinder', n: 'Angle grinder', c: 'Shop & Tools', w: 900, s: 1300, d: 0.5, h: 0.5, v: 120 },
    { id: 'router', n: 'Wood router', c: 'Shop & Tools', w: 1200, s: 2000, d: 0.5, h: 0.5, v: 120 },
    { id: 'jigsaw', n: 'Jigsaw', c: 'Shop & Tools', w: 600, s: 900, d: 0.5, h: 0.5, v: 120 },
    { id: 'benchgrinder', n: 'Bench grinder', c: 'Shop & Tools', w: 400, s: 900, d: 0.5, h: 0.5, v: 120 },
    { id: 'welder', n: 'Flux-core welder 120V', c: 'Shop & Tools', w: 2000, s: 3000, d: 0.3, h: 0.5, v: 120 },
    { id: 'shoplight', n: 'LED shop lights (×4)', c: 'Lighting', w: 160, s: 160, d: 1, h: 4, v: 120 },
    // Lighting
    { id: 'ledbulb', n: 'LED bulb (60W equiv)', c: 'Lighting', w: 9, s: 9, d: 1, h: 5, v: 120 },
    { id: 'rv-lights', n: 'RV LED lights (12V)', c: 'Lighting', w: 30, s: 30, d: 1, h: 5, v: 12 },
    { id: 'string-lights', n: 'Patio string lights', c: 'Lighting', w: 40, s: 40, d: 1, h: 4, v: 120 },
    { id: 'floodlight', n: 'LED flood light', c: 'Lighting', w: 50, s: 50, d: 1, h: 2, v: 120 },
    // Electronics
    { id: 'phone', n: 'Phone charging', c: 'Electronics', w: 15, s: 15, d: 1, h: 3, v: 120 },
    { id: 'tablet', n: 'iPad charging', c: 'Electronics', w: 30, s: 30, d: 1, h: 3, v: 120 },
    { id: 'laptop', n: 'Laptop', c: 'Electronics', w: 65, s: 65, d: 1, h: 4, v: 120 },
    { id: 'desktop', n: 'Desktop PC + monitor', c: 'Electronics', w: 350, s: 400, d: 1, h: 4, v: 120 },
    { id: 'tv', n: 'TV 55" LED', c: 'Electronics', w: 100, s: 100, d: 1, h: 4, v: 120 },
    { id: 'tv-rv', n: 'RV TV 32" (12V)', c: 'Electronics', w: 40, s: 40, d: 1, h: 3, v: 12 },
    { id: 'console', n: 'Game console', c: 'Electronics', w: 150, s: 150, d: 1, h: 2, v: 120 },
    { id: 'wifi', n: 'Modem + Wi-Fi router', c: 'Electronics', w: 20, s: 20, d: 1, h: 24, v: 120 },
    { id: 'starlink-mini', n: 'Starlink Mini', c: 'Electronics', w: 30, s: 40, d: 1, h: 12, v: 12 },
    { id: 'starlink', n: 'Starlink Standard', c: 'Electronics', w: 75, s: 100, d: 1, h: 12, v: 120 },
    { id: 'speaker', n: 'Bluetooth speaker / radio', c: 'Electronics', w: 20, s: 20, d: 1, h: 4, v: 120 },
    { id: 'camera', n: 'Security camera', c: 'Electronics', w: 6, s: 6, d: 1, h: 24, v: 120 },
    { id: 'cpap', n: 'CPAP (no humidifier)', c: 'Electronics', w: 40, s: 60, d: 1, h: 8, v: 120 },
    // Home
    { id: 'well', n: 'Well pump 1 HP (240V)', c: 'Home', w: 1000, s: 4000, d: 0.2, h: 24, v: 240 },
    { id: 'sump', n: 'Sump pump ½ HP', c: 'Home', w: 800, s: 2100, d: 0.15, h: 24, v: 120 },
    { id: 'washer', n: 'Washing machine', c: 'Home', w: 500, s: 1200, d: 0.8, h: 1, v: 120 },
    { id: 'dryer-gas', n: 'Gas dryer (motor)', c: 'Home', w: 400, s: 1800, d: 1, h: 1, v: 120 },
    { id: 'dryer-elec', n: 'Electric dryer (240V)', c: 'Home', w: 5000, s: 6000, d: 0.8, h: 1, v: 240 },
    { id: 'garage', n: 'Garage door opener ½ HP', c: 'Home', w: 600, s: 1400, d: 1, h: 0.05, v: 120 },
    { id: 'vacuum', n: 'Vacuum', c: 'Home', w: 1200, s: 1500, d: 1, h: 0.3, v: 120 },
    { id: 'hairdryer', n: 'Hair dryer', c: 'Home', w: 1800, s: 1800, d: 1, h: 0.15, v: 120 },
    { id: 'iron', n: 'Clothes iron', c: 'Home', w: 1200, s: 1200, d: 0.5, h: 0.3, v: 120 },
    { id: 'waterheater', n: 'Electric water heater (240V)', c: 'Home', w: 4500, s: 4500, d: 0.25, h: 24, v: 240 },
    { id: 'ev-l1', n: 'EV charger Level 1', c: 'Home', w: 1440, s: 1440, d: 1, h: 6, v: 120 },
    { id: 'aquarium', n: 'Aquarium pump + heater', c: 'Home', w: 150, s: 200, d: 0.5, h: 24, v: 120 },
    // RV & Camper
    { id: 'rv-pump', n: 'RV water pump (12V)', c: 'RV & Camper', w: 60, s: 120, d: 1, h: 0.4, v: 12 },
    { id: 'rv-fridge-ac', n: 'RV absorption fridge on AC', c: 'RV & Camper', w: 325, s: 325, d: 0.5, h: 24, v: 120 },
    { id: 'rv-awning', n: 'Power awning motor (12V)', c: 'RV & Camper', w: 180, s: 300, d: 1, h: 0.02, v: 12 },
    { id: 'rv-jack', n: 'Electric tongue jack (12V)', c: 'RV & Camper', w: 600, s: 900, d: 1, h: 0.03, v: 12 },
    { id: 'rv-detector', n: 'LP/CO detector + parasitic', c: 'RV & Camper', w: 3, s: 3, d: 1, h: 24, v: 12 },
    { id: 'rv-tanks', n: 'Tank heater pads (12V)', c: 'RV & Camper', w: 100, s: 100, d: 0.4, h: 12, v: 12 },
    { id: 'rv-micro', n: 'RV microwave', c: 'RV & Camper', w: 1300, s: 1600, d: 1, h: 0.2, v: 120 }
  ];

  /* Power stations ("solar generators"). wh capacity, out continuous AC W, surge W, solarW max solar input,
     voc [min,max] solar input volts, ac240 = native 120/240V split phase, lb = weight */
  const stations = [
    { id: 'j-e1000v2', brand: 'Jackery', model: 'Explorer 1000 v2', wh: 1070, out: 1500, surge: 3000, solarW: 400, voc: [12, 60], lb: 23.8, price: 449, msrp: 799, exp: [] },
    { id: 'j-e2000v2', brand: 'Jackery', model: 'Explorer 2000 v2', wh: 2042, out: 2200, surge: 4400, solarW: 400, voc: [12, 60], lb: 39.5, price: 749, msrp: 1499, exp: [] },
    { id: 'j-hp3000', brand: 'Jackery', model: 'HomePower 3000 (Explorer 3000 v2)', wh: 3072, out: 3600, surge: 7200, solarW: 1200, voc: [12, 60], lb: 61.9, price: 1299, msrp: 2999, est: true, exp: [] },
    { id: 'j-e1000pv2', brand: 'Jackery', model: 'Explorer 1000 Plus v2', wh: 1024, out: 1800, surge: 3600, solarW: 400, voc: [12, 60], lb: 23.8, price: 749, msrp: 999, est: true, note: 'Launched Oct 2026 — US price is an estimate.',
      exp: [{ model: 'Battery Pack 2000', wh: 2048, price: 999, max: 5, est: true }] },
    { id: 'j-e2000pv2', brand: 'Jackery', model: 'Explorer 2000 Plus v2', wh: 2048, out: 2400, surge: 4800, solarW: 800, voc: [12, 60], lb: 41.4, price: 1249, msrp: 1599, est: true, note: 'Launched Oct 2026 — US price is an estimate. Expands to 12 kWh.',
      exp: [{ model: 'Battery Pack 2000', wh: 2048, price: 999, max: 5, est: true }] },
    { id: 'j-e2000p', brand: 'Jackery', model: 'Explorer 2000 Plus', wh: 2042, out: 3000, surge: 6000, solarW: 1400, voc: [12, 60], lb: 61.5, price: 1499, msrp: 2199, est: true,
      exp: [{ model: 'Battery Pack 2000 Plus', wh: 2042, price: 1099, max: 5, est: true }] },
    { id: 'j-e5000p', brand: 'Jackery', model: 'Explorer 5000 Plus', wh: 5040, out: 7200, surge: 10800, solarW: 4000, voc: [60, 500], ac240: true, lb: 134, price: 2699, msrp: 4299, est: true,
      exp: [{ model: 'Battery Pack 5000 Plus', wh: 5040, price: 2499, max: 11, est: true }] },

    { id: 'a-c800p', brand: 'Anker SOLIX', model: 'C800 Plus', wh: 768, out: 1200, surge: 1600, solarW: 300, voc: [12, 60], lb: 23.8, price: 649, msrp: 649, url: 'https://www.anker.com/collections/portable-power-stations', exp: [] },
    { id: 'a-c1000g2', brand: 'Anker SOLIX', model: 'C1000 Gen 2', wh: 1024, out: 2000, surge: 2400, solarW: 600, voc: [12, 60], lb: 24.9, price: 449, msrp: 799, url: 'https://ankersolix.com/collections/portable-power-stations', exp: [] },
    { id: 'a-c2000g2', brand: 'Anker SOLIX', model: 'C2000 Gen 2', wh: 2048, out: 2400, surge: 4000, solarW: 800, voc: [11, 60], lb: 41.7, price: 799, msrp: 1498, url: 'https://ankersolix.com/collections/portable-power-stations',
      exp: [{ model: 'BP2000 Gen 2', wh: 2048, price: 599, max: 1, est: true }] },
    { id: 'a-f2000', brand: 'Anker SOLIX', model: 'F2000 (767)', wh: 2048, out: 2400, surge: 3000, solarW: 1000, voc: [11, 60], lb: 67.3, price: 849, msrp: 1999, url: 'https://www.anker.com/collections/portable-power-stations',
      exp: [{ model: 'BP2000', wh: 2048, price: 649, max: 1, est: true }, { model: 'BP2600', wh: 2560, price: 999, max: 1, est: true }] },
    { id: 'a-f3000', brand: 'Anker SOLIX', model: 'F3000', wh: 3072, out: 3600, surge: 6000, solarW: 2400, voc: [11, 150], lb: 90, price: 1599, msrp: 2499, est: true,
      exp: [{ model: 'BP3000', wh: 3072, price: 840, max: 1, est: true }] },
    { id: 'a-f3800', brand: 'Anker SOLIX', model: 'F3800', wh: 3840, out: 6000, surge: 6000, solarW: 2400, voc: [11, 60], inputs: [{ name: 'XT-60 input 1', vmin: 11, vmax: 60, w: 1200, a: 25 }, { name: 'XT-60 input 2', vmin: 11, vmax: 60, w: 1200, a: 25 }], ac240: true, lb: 132.3, price: 1899, msrp: 3999, note: 'Anker does not publish a separate surge figure; 6,000 W is used here.',
      exp: [{ model: 'BP3800', wh: 3840, price: 1499, max: 6, est: true }] },
    { id: 'a-f3800p', brand: 'Anker SOLIX', model: 'F3800 Plus', wh: 3840, out: 6000, surge: 6000, solarW: 3200, voc: [11, 165], ac240: true, lb: 132, price: 2499, msrp: 4799, url: 'https://www.ankersolix.com/collections/f3800-plus', note: 'Expands to 26.9 kWh. No separate surge figure published.',
      exp: [{ model: 'BP3800', wh: 3840, price: 1499, max: 6 }] },

    { id: 'e-river3', brand: 'EcoFlow', model: 'RIVER 3', wh: 245, out: 300, surge: 600, solarW: 110, voc: [12, 30], lb: 7.8, price: 189, msrp: 239, exp: [] },
    { id: 'e-river3p', brand: 'EcoFlow', model: 'RIVER 3 Plus', wh: 286, out: 600, surge: 1200, solarW: 220, voc: [12, 30], lb: 10.4, price: 279, msrp: 329,
      exp: [{ model: 'EB600 Smart Extra Battery', wh: 572, price: 249, max: 1, est: true }, { model: 'EB300 Smart Extra Battery', wh: 286, price: 149, max: 1, est: true }] },
    { id: 'e-delta3', brand: 'EcoFlow', model: 'DELTA 3', wh: 1024, out: 1800, surge: 2700, solarW: 500, voc: [11, 60], lb: 27.6, price: 499, msrp: 699, est: true, exp: [] },
    { id: 'e-delta3p', brand: 'EcoFlow', model: 'DELTA 3 Plus', wh: 1024, out: 1800, surge: 2700, solarW: 1000, voc: [11, 60], lb: 27.5, price: 599, msrp: 799, url: 'https://www.rei.com/product/226838', est: true,
      exp: [{ model: 'DELTA 3 Series Smart Extra Battery', wh: 1024, price: 499, max: 4, est: true }] },
    { id: 'e-dp3', brand: 'EcoFlow', model: 'DELTA Pro 3', wh: 4096, out: 4000, surge: 8000, solarW: 2600, voc: [11, 150], ac240: true, lb: 113, price: 2799, msrp: 3699, url: 'https://www.bestbuy.com/site/ecoflow-delta-pro-3-portable-whole-home-power-station-expandable-up-to-12kw-48kwh-4096-wh-capacity-galactic-silver/6602939.p',
      exp: [{ model: 'DELTA Pro 3 Smart Extra Battery', wh: 4096, price: 2599, max: 2 }] },
    { id: 'e-dpu', brand: 'EcoFlow', model: 'DELTA Pro Ultra', wh: 6144, out: 7200, surge: 10800, solarW: 5600, voc: [11, 150], ac240: true, lb: 179, price: 4199, msrp: 5799, est: true,
      exp: [{ model: 'DELTA Pro Ultra Battery', wh: 6144, price: 3399, max: 4, est: true }] },

    { id: 'b-ac180', brand: 'Bluetti', model: 'AC180', wh: 1152, out: 1800, surge: 2700, solarW: 500, voc: [12, 60], lb: 35.3, price: 449, msrp: 699, url: 'https://bluettipower.com/collections/bluetti-elite-series', exp: [] },
    { id: 'b-elite200', brand: 'Bluetti', model: 'Elite 200 V2', wh: 2073.6, out: 2600, surge: 3900, solarW: 1000, voc: [12, 60], lb: 52.9, price: 949, msrp: 1699, est: true, exp: [] },
    { id: 'b-ac200l', brand: 'Bluetti', model: 'AC200L', wh: 2048, out: 2400, surge: 3600, solarW: 1200, voc: [12, 60], lb: 62.6, price: 749, msrp: 1599,
      exp: [{ model: 'B300K', wh: 2764.8, price: 999, max: 2 }, { model: 'B500K', wh: 5120, price: 1999, max: 2 }] },
    { id: 'b-ac300', brand: 'Bluetti', model: 'AC300 + B300K', wh: 2764.8, out: 3000, surge: 6000, solarW: 2400, voc: [12, 150], lb: 81, price: 1599, msrp: 2499, note: 'AC300 is an inverter module — price includes one B300K battery.',
      exp: [{ model: 'B300K', wh: 2764.8, price: 999, max: 3 }, { model: 'B500K', wh: 5120, price: 1999, max: 3 }] },
    { id: 'b-apex300', brand: 'Bluetti', model: 'Apex 300', wh: 2764.8, out: 3840, surge: 7680, solarW: 2400, voc: [12, 150], lb: 85, price: 1999, msrp: 2999, est: true,
      exp: [{ model: 'B300K', wh: 2764.8, price: 999, max: 6, est: true }, { model: 'B500K', wh: 5120, price: 1999, max: 6, est: true }] },
    { id: 'a-s5000', brand: 'Anker SOLIX', model: 'S5000', wh: 5024, out: 4500, surge: 8000, solarW: 3000, voc: [11, 165], inputs: [{ name: 'High-voltage input (MC4)', vmin: 16, vmax: 165, w: 2000, a: 17 }, { name: 'Low-voltage XT-60i input', vmin: 11, vmax: 60, w: 1000, a: 17 }], ac240: true, lb: 97, price: 2499.99, msrp: 3599.99, url: 'https://www.ankersolix.com/products/s5000-portable-power-station', note: 'Launched Oct 27, 2026. $2,499.99 is the launch/holiday price; list is $3,599.99. 120/240V from one unit, 314Ah LFP cells, 5-yr warranty.',
      exp: [{ model: 'S5000 Expansion Battery', wh: 5024, price: 1995, msrp: 2500, max: 5, est: true }] },
    { id: 'a-e10', brand: 'Anker SOLIX', model: 'E10 Whole-Home (1× B6000)', wh: 6144, out: 7680, surge: 22800, solarW: 9000, voc: [30, 450], ac240: true, lb: 190.6, price: 3999, msrp: 4299, url: 'https://www.ankersolix.com/products/e10', note: 'Installed whole-home system (power module + battery). 10 kW turbo output with 2+ batteries; transfer switch / Power Dock sold separately. Up to 90 kWh with three E10s.',
      exp: [{ model: 'B6000 Battery Module', wh: 6144, price: 2000, msrp: 2499, max: 4 }] },
    { id: 'e-dpux', brand: 'EcoFlow', model: 'DELTA Pro Ultra X (2 batteries)', wh: 12288, out: 12000, surge: 18000, solarW: 10000, voc: [60, 500], ac240: true, lb: 298, price: 7899, msrp: 9083.99, est: true, url: 'https://offgridstores.com/collections/globo-basis-collection/products/ecoflow-delta-pro-ultra-x-inverter-2-x-batteries', note: 'Installed whole-home system. Surge and solar-input figures here are estimates. Up to 36 kW / 184 kWh with three inverters.',
      exp: [{ model: 'DELTA Pro Ultra X Battery', wh: 6144, price: 3399, max: 8, est: true }] },
    { id: 'p-f5000', brand: 'Pecron', model: 'F5000LFP', wh: 5120, out: 7200, surge: 10800, solarW: 4000, voc: [60, 450], ac240: true, lb: 120, price: 2199, est: true, url: 'https://shopsolarkits.com/products/pecron-f5000', note: '120/240V from a single unit with built-in battery heaters. Surge, solar and weight are estimates.',
      exp: [{ model: 'EXP5000 Battery', wh: 5120, price: 1299, max: 4, est: true }] },
    { id: 'b-elite300', brand: 'Bluetti', model: 'Elite 300', wh: 3014, out: 2400, surge: 4800, solarW: 1200, voc: [12, 60], lb: 58, price: 1439, msrp: 1599, est: true, note: '4,800 W is Bluetti\'s power-lifting figure for resistive loads; motor surge may be lower. Has a TT-30 RV outlet.', exp: [] }
  ];

  /* Battery banks: server-rack / wall / 12V modules. contA = continuous BMS amps, peakA = short surge amps, maxP = max in parallel */
  const banks = [
    { id: 'eg4-lp4v2', brand: 'EG4', model: 'LifePower4 V2 48V 100Ah', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 16, lb: 92, price: 1249.99, msrp: 1349, warranty: '10 yr', url: 'https://signaturesolar.com/eg4-lifepower4-v2-lithium-battery-48v-100ah-server-rack-battery-ul1973-ul9540a-10-year-warranty', feat: 'UL1973 / UL9540A, auto-addressing, closed-loop comms with EG4 inverters' },
    { id: 'eg4-lls', brand: 'EG4', model: 'LL-S 48V 100Ah', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 16, lb: 99.6, price: 1299, msrp: 1599, warranty: '10 yr', url: 'https://signaturesolar.com/all-products/batteries/server-rack', feat: 'UL1973 / UL9540A, rugged steel case' },
    { id: 'sok-48', brand: 'SOK', model: 'SK48V100N 48V 100Ah', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 16, lb: 88, price: 1199, msrp: 1499, warranty: '10 yr', url: 'https://us.sokbattery.com/product-page/sk48v100n-48v100ah-server-rack-lifepo4-battery', feat: '3U compact, Bluetooth, self-heating, user-serviceable', est: true },
    { id: 'jakiper-48', brand: 'Jakiper', model: 'PRO V2 48V 100Ah', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 15, lb: 99, price: 999, msrp: 1499, warranty: '10 yr', url: 'https://shopsolarkits.com/products/jakiper-48v-1st-gen', feat: 'UL1642 / UL1973, smart BMS', est: true },
    { id: 'ruixu-48', brand: 'RUiXU', model: 'RX-LFP48100 48V 100Ah', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 16, lb: 92, price: 1099, msrp: 1399, warranty: '10 yr', url: 'https://shopsolarkits.com/products/ruixu-battery-rx-lfp48100', feat: 'Ultra-thin 3U, UL9540A', est: true },
    { id: 'litime-48', brand: 'LiTime', model: '48V 100Ah Server Rack', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 15, lb: 92, price: 999.99, msrp: 1299.99, warranty: '5 yr', url: 'https://litime.com/products/48v-100ah-lifepo4-deep-cycle-battery', feat: 'EV-grade cells, 4000+ cycles at 100% DoD', est: true },
    { id: 'wattcycle-48', brand: 'WattCycle', model: '48V 100Ah Server Rack', form: 'rack', v: 51.2, ah: 100, contA: 100, peakA: 200, maxP: 16, lb: 90, price: 699.99, msrp: 1599.99, warranty: '10 yr', url: 'https://www.wattcycle.com/products/48v-100ah-server-rack-battery', feat: 'Active balancing, LCD, Bluetooth — pre-order pricing', est: true },
    { id: 'eg4-wall', brand: 'EG4', model: 'WallMount Indoor 48V 280Ah', form: 'wall', v: 51.2, ah: 280, contA: 200, peakA: 250, maxP: 10, lb: 260, price: 3299, msrp: 3765, warranty: '10 yr', url: 'https://signaturesolar.com/all-products/batteries/shop-by-brand/eg4-electronics', feat: '14.3 kWh, heated, UL9540A', est: true },
    { id: 'eg4-lp4-12', brand: 'EG4', model: 'LifePower4 12V 400Ah', form: 'rack', v: 12.8, ah: 400, contA: 200, peakA: 300, maxP: 4, lb: 104, price: 999, msrp: 1499, warranty: '5 yr', url: 'https://www.signaturesolar.com/collections/eg4-lifepower', feat: '5.12 kWh in one 12V module — big RV bank', est: true },
    { id: 'eg4-ll-12', brand: 'EG4', model: 'LL V2 12V 400Ah', form: 'rack', v: 12.8, ah: 400, contA: 200, peakA: 300, maxP: 4, lb: 105, price: 1299, msrp: 1599, warranty: '10 yr', url: 'https://signaturesolar.com/all-products/batteries/server-rack', feat: '5.12 kWh 12V rack module', est: true },
    { id: 'eg4-ll-24', brand: 'EG4', model: 'LL V2 24V 200Ah', form: 'rack', v: 25.6, ah: 200, contA: 200, peakA: 300, maxP: 4, lb: 105, price: 1299, msrp: 1599, warranty: '10 yr', url: 'https://signaturesolar.com/all-products/batteries/server-rack', feat: '5.12 kWh 24V rack module', est: true },
    { id: 'litime-12', brand: 'LiTime', model: '12V 100Ah', form: 'dropin', v: 12.8, ah: 100, contA: 100, peakA: 200, maxP: 4, lb: 22.1, price: 279, msrp: 359, warranty: '5 yr', url: 'https://litime.com', feat: 'Group-31 drop-in, budget pick', est: true },
    { id: 'bb-12', brand: 'Battle Born', model: 'BB10012 12V 100Ah', form: 'dropin', v: 12.8, ah: 100, contA: 100, peakA: 200, maxP: 8, lb: 31, price: 749, msrp: 925, warranty: '10 yr', url: 'https://battlebornbatteries.com', feat: 'US-assembled, RV favorite', est: true },
    { id: 'sok-12-206', brand: 'SOK', model: '12V 206Ah', form: 'dropin', v: 12.8, ah: 206, contA: 200, peakA: 300, maxP: 4, lb: 48, price: 629, msrp: 799, warranty: '7 yr', url: 'https://us.sokbattery.com', feat: 'Serviceable case, Bluetooth, heated option', est: true }
  ];

  /* Inverter / inverter-chargers for banks. pv = built-in MPPT watts (0 = needs a separate charge controller), voc = max PV volts */
  const inverters = [
    { id: 'eg4-3000ehv', brand: 'EG4', model: '3000EHV-48', sysV: 48, out: 3000, surge: 6000, ac240: false, pv: 5000, voc: 500, price: 699, est: true, url: 'https://signaturesolar.com' },
    { id: 'eg4-6000xp', brand: 'EG4', model: '6000XP', sysV: 48, out: 6000, surge: 10000, ac240: true, pv: 8000, voc: 480, price: 1299, est: true, url: 'https://signaturesolar.com' },
    { id: 'eg4-18kpv', brand: 'EG4', model: '18kPV Hybrid', sysV: 48, out: 12000, surge: 17000, ac240: true, pv: 18000, voc: 500, price: 4199, est: true, url: 'https://signaturesolar.com' },
    { id: 'solark-15k', brand: 'Sol-Ark', model: '15K-2P', sysV: 48, out: 12000, surge: 20000, ac240: true, pv: 15000, voc: 500, price: 7999, est: true, url: 'https://www.sol-ark.com' },
    { id: 'vic-mp2-48', brand: 'Victron', model: 'MultiPlus-II 48/5000', sysV: 48, out: 4000, surge: 9000, ac240: false, pv: 0, voc: 0, price: 1699, est: true, url: 'https://www.victronenergy.com' },
    { id: 'vic-mp-12', brand: 'Victron', model: 'MultiPlus 12/3000/120', sysV: 12, out: 2400, surge: 6000, ac240: false, pv: 0, voc: 0, price: 1349, est: true, url: 'https://www.victronenergy.com' },
    { id: 'renogy-12-3000', brand: 'Renogy', model: '3000W 12V Inverter Charger', sysV: 12, out: 3000, surge: 9000, ac240: false, pv: 0, voc: 0, price: 749, est: true, url: 'https://www.renogy.com' },
    { id: 'vic-mp-24', brand: 'Victron', model: 'MultiPlus 24/3000/70', sysV: 24, out: 2400, surge: 6000, ac240: false, pv: 0, voc: 0, price: 1299, est: true, url: 'https://www.victronenergy.com' }
  ];

  /* Charge controllers for inverters without built-in solar. watts are approx max array W per system voltage */
  const mppts = [
    { id: 'vic-100-50', brand: 'Victron', model: 'SmartSolar MPPT 100/50', voc: 100, amps: 50, price: 299, est: true },
    { id: 'vic-150-45', brand: 'Victron', model: 'SmartSolar MPPT 150/45', voc: 150, amps: 45, price: 389, est: true },
    { id: 'vic-150-70', brand: 'Victron', model: 'SmartSolar MPPT 150/70', voc: 150, amps: 70, price: 649, est: true },
    { id: 'vic-250-100', brand: 'Victron', model: 'SmartSolar MPPT 250/100', voc: 250, amps: 100, price: 1149, est: true },
    { id: 'renogy-rover-40', brand: 'Renogy', model: 'Rover 40A MPPT', voc: 100, amps: 40, price: 169, est: true }
  ];

  /* Panels. dims in inches L×W×D, lb weight. frame/back colors; allBlack = black frame + black backsheet + black cells. */
  const panels = [
    { id: 'rec-np3-b', brand: 'REC', model: 'N-Peak 3 Black 400W (REC400NP3 Black)', w: 400, voc: 45.6, vmp: 37.6, isc: 11.2, imp: 10.64, L: 74.8, W: 40.9, D: 1.18, lb: 48, eff: 20.3, frame: 'Black', back: 'Black', cells: 'Black N-type mono', colors: ['All black'], price: 255, url: 'https://ussolarsupplier.com/products/rec-rec400np3-black-400w-solar-panel', est: true, type: 'Residential' },
    { id: 'rec-alpha-b', brand: 'REC', model: 'Alpha Pure Black 400W (REC400AA Pure)', w: 400, voc: 48.9, vmp: 41.9, isc: 10.4, imp: 9.55, L: 71.7, W: 40.0, D: 1.18, lb: 45, eff: 21.6, frame: 'Black', back: 'Black', cells: 'Black HJT', colors: ['All black'], price: 445, url: 'https://www.energysage.com/equipment/solar-panels/rec-group/rec-alpha-pure-400w-all-black-0f3095ba/', est: true, type: 'Premium residential' },
    { id: 'qcells-blk', brand: 'Qcells', model: 'Q.PEAK DUO BLK ML-G10+ 400W', w: 400, voc: 45.3, vmp: 37.13, isc: 11.14, imp: 10.77, L: 74.0, W: 41.1, D: 1.26, lb: 48.5, eff: 20.4, frame: 'Black', back: 'Black', cells: 'Black mono', colors: ['All black'], price: 260, est: true, type: 'Residential' },
    { id: 'silfab-400', brand: 'Silfab', model: 'SIL-400 HC+', w: 400, voc: 44.8, vmp: 37.4, isc: 11.4, imp: 10.7, L: 75.3, W: 40.8, D: 1.37, lb: 47, eff: 20.2, frame: 'Black', back: 'Black', cells: 'Black mono', colors: ['All black'], price: 290, url: 'https://a1solarstore.com/silfab-400w-solar-panel-132-cell-sil-400-hc-plus.html', est: true, type: 'Residential (North America made)' },
    { id: 'aptos-400', brand: 'Aptos', model: 'DNA-108-MF10-400W Black', w: 400, voc: 37.04, vmp: 31.0, isc: 13.79, imp: 12.9, L: 67.7, W: 44.6, D: 1.3, lb: 48.5, eff: 20.5, frame: 'Black', back: 'Black', cells: 'Black mono', colors: ['All black'], price: 152, url: 'https://signaturesolar.com/aptos-400w-monofacial-solar-panels-black', note: 'Signature Solar price requires 10-panel minimum.', est: true, type: 'Residential value' },
    { id: 'aptos-440', brand: 'Aptos', model: 'DNA-120-MF10-440W Black', w: 440, voc: 40.9, vmp: 34.2, isc: 13.7, imp: 12.9, L: 74.4, W: 44.6, D: 1.3, lb: 53, eff: 20.6, frame: 'Black', back: 'Black', cells: 'Black mono', colors: ['All black'], price: 150, url: 'https://a1solarstore.com/solar-panels/black-solar-panels.html', est: true, type: 'Residential value' },
    { id: 'ja-405', brand: 'JA Solar', model: 'JAM54S31-405/MR All-Black', w: 405, voc: 37.23, vmp: 31.0, isc: 13.87, imp: 13.06, L: 67.8, W: 44.6, D: 1.18, lb: 47.6, eff: 20.7, frame: 'Black', back: 'Black', cells: 'Black mono PERC', colors: ['All black'], price: 147, url: 'https://a1solarstore.com/solar-panels/black-solar-panels.html', est: true, type: 'Residential value' },
    { id: 'ct-400', brand: 'CertainTeed', model: 'Solstice 400W All-Black', w: 400, voc: 37.15, vmp: 31.1, isc: 13.7, imp: 12.9, L: 67.8, W: 44.6, D: 1.18, lb: 47, eff: 20.5, frame: 'Black', back: 'Black', cells: 'Black mono', colors: ['All black'], price: 170, url: 'https://a1solarstore.com/solar-panels/black-solar-panels.html', est: true, type: 'Residential' },
    { id: 'peimar-450', brand: 'Peimar', model: 'DR10H450MB All-Black 450W', w: 450, voc: 41.5, vmp: 34.6, isc: 13.8, imp: 13.0, L: 75.2, W: 44.6, D: 1.38, lb: 54, eff: 20.8, frame: 'Black', back: 'Black', cells: 'Black mono PERC', colors: ['All black'], price: 190, url: 'https://a1solarstore.com/solar-panels/black-solar-panels.html', est: true, type: 'Residential' },
    { id: 'rich-200-b', brand: 'Rich Solar', model: 'MEGA 200 Black (RS-M200B)', w: 200, voc: 21.8, vmp: 18.4, isc: 11.6, imp: 10.9, L: 58.7, W: 26.8, D: 1.2, lb: 23.6, eff: 20.2, frame: 'Black', back: 'Black', cells: 'Black mono PERC', colors: ['Silver', 'All black'], price: 210, url: 'https://www.currentconnected.com/product/rs-m200b', est: true, type: '12V RV / small off-grid' },
    { id: 'rich-200', brand: 'Rich Solar', model: 'MEGA 200 (RS-M200, silver)', w: 200, voc: 21.8, vmp: 18.4, isc: 11.6, imp: 10.9, L: 58.7, W: 26.8, D: 1.2, lb: 23.6, eff: 19.7, frame: 'Silver', back: 'White', cells: 'Black mono PERC', colors: ['Silver', 'All black'], price: 191.99, url: 'https://renewableoutdoors.com/products/rich-solar-mega-200-watt-12-volt-solar-panel', type: '12V RV / small off-grid' },
    { id: 'rich-200p', brand: 'Rich Solar', model: 'MEGA 200 PRO 24V (RS-M200P)', w: 200, voc: 43.6, vmp: 36.3, isc: 5.8, imp: 5.5, L: 58.7, W: 26.8, D: 1.2, lb: 23.6, eff: 20.0, frame: 'Silver', back: 'White', cells: 'Black mono', colors: ['Silver'], price: 199.99, url: 'https://offgridstores.com/collections/top-selling-products/products/rich-solar-mega-200-pro-200-watt-24-volt-monocrystalline-solar-panel', est: true, type: '24V RV / small off-grid' },
    { id: 'aptos-400-bf', brand: 'Aptos', model: 'DNA-108-BF10-400W Bifacial', w: 400, voc: 37.18, vmp: 31.0, isc: 13.8, imp: 12.9, L: 67.8, W: 44.6, D: 1.3, lb: 48.5, eff: 20.48, frame: 'Black', back: 'Clear glass', cells: 'Black mono', colors: ['Black frame / clear back'], price: 160, url: 'https://a1solarstore.com/aptos-solar-400w-solar-panel-108-cell-bifacial-dna-108-bf10-400w-clearance.html', est: true, type: 'Ground mount (bifacial)', note: 'Black frame but transparent back — light shows between cells, so it is not truly all black.' }
  ];

  /* Peak sun hours by month for Salem / Elk Ridge, UT (approx. PVWatts-style estimates). */
  const sun = {
    tilted: [3.4, 4.3, 5.3, 6.0, 6.5, 7.0, 7.0, 6.8, 6.4, 5.3, 3.8, 3.1],
    flat:   [2.2, 3.1, 4.4, 5.6, 6.6, 7.3, 7.2, 6.4, 5.3, 3.9, 2.6, 2.0],
    daylight: [9.4, 10.4, 11.8, 13.2, 14.4, 15.0, 14.7, 13.6, 12.3, 10.9, 9.7, 9.1]
  };

  return { brands, devices, stations, banks, inverters, mppts, panels, sun };
})();
