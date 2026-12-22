/*
 * Écran mural — carte Home Assistant plein écran (design « haut de gamme »)
 * Une seule carte : alarme (Alarmo), caméras (3), scènes, volets, thermostat,
 * météo, EDF Tempo, consommations, appel visio, écran de veille.
 * Licence MIT.
 */
const EM_VERSION = '0.9.16';

const EM_STRIP = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const EM_W = 1280;
const EM_H = 800;

const EM_ICONS = {
  school: '<path d="M3 10l9-5 9 5-9 5-9-5z"></path><path d="M7 12.2V17c1.6 1.4 3.2 2 5 2s3.4-.6 5-2v-4.8"></path><path d="M21 10v5"></path>',
  office: '<rect x="4" y="3" width="11" height="18" rx="1.5"></rect><path d="M15 9h4.5a.5.5 0 0 1 .5.5V21"></path><path d="M8 7h3M8 11h3M8 15h3"></path><path d="M3 21h18"></path>',
  fan: '<circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4C12 6 13.5 3.5 16 3.5c2 0 2.6 2.2 1.2 3.6-1.3 1.3-3.4 2.2-5.2 3.3z"></path><path d="M13.6 12c4.4 0 6.9 1.5 6.9 4 0 2-2.2 2.6-3.6 1.2-1.3-1.3-2.2-3.4-3.3-5.2z"></path><path d="M12 13.6c0 4.4-1.5 6.9-4 6.9-2 0-2.6-2.2-1.2-3.6 1.3-1.3 3.4-2.2 5.2-3.3z"></path><path d="M10.4 12C6 12 3.5 10.5 3.5 8c0-2 2.2-2.6 3.6-1.2 1.3 1.3 2.2 3.4 3.3 5.2z"></path>',
  snow: '<path d="M12 2.5v19M4 7l16 10M4 17L20 7"></path><path d="M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2M3.6 10.2l3.2-.6-1-3M20.4 13.8l-3.2.6 1 3M3.6 13.8l3.2.6-1 3M20.4 10.2l-3.2-.6 1-3"></path>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"></rect><path d="M3.5 10h17M8 3v4M16 3v4"></path>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"></path><circle cx="12" cy="10" r="2.3"></circle>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path><path d="M12 15v2.5"></path>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"></path><path d="M9.5 12l1.8 1.8L15 10"></path>',
  away: '<path d="M3 11l9-7 9 7"></path><path d="M5 10v10h14V10"></path><path d="M10 20v-5h4v5"></path>',
  pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"></path>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"></path><circle cx="4.5" cy="6" r="1"></circle><circle cx="4.5" cy="12" r="1"></circle><circle cx="4.5" cy="18" r="1"></circle>',
  lamp: '<path d="M9 18h6M10 21h4"></path><path d="M12 3l6 9H6z"></path>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path>',
  video: '<rect x="3" y="6" width="12" height="12" rx="2"></rect><path d="M15 10l6-3v10l-6-3"></path>',
  thermo: '<path d="M14 14.76V4a2 2 0 1 0-4 0v10.76a4 4 0 1 0 4 0z"></path>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"></path>',
  power: '<path d="M12 3v9"></path><path d="M6.3 6.3a8 8 0 1 0 11.4 0"></path>',
  up: '<path d="M6 15l6-6 6 6"></path>',
  down: '<path d="M6 9l6 6 6-6"></path>',
  close: '<path d="M6 6l12 12M18 6L6 18"></path>',
  minus: '<path d="M5 12h14"></path>',
  plus: '<path d="M12 5v14M5 12h14"></path>',
  flame: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3 0-5.5 1-8.5z"></path>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V7.5a4 4 0 0 1 7.6-1.7"></path>',
  plug: '<path d="M9 3v5M15 3v5"></path><path d="M6 8h12v3a6 6 0 0 1-12 0z"></path><path d="M12 17v4"></path>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"></path>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"></path>',
  back: '<path d="M9 6h11v12H9l-6-6 6-6z"></path><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"></path>',
  gear: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="16" cy="7" r="2.2"></circle><circle cx="10" cy="17" r="2.2"></circle>',
  garage: '<path d="M3 10.5L12 4l9 6.5V20H3z"></path><path d="M7 20v-7.5h10V20M7 15h10M7 17.5h10"></path>',
  hangup: '<path d="M3 15c5-4.5 13-4.5 18 0l-2.5 2.5-3.5-1.5v-2.5c-2-.7-4-.7-6 0V16l-3.5 1.5z"></path>',
  speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"></path><path d="M15.5 9a4 4 0 0 1 0 6M18.2 6.3a7.8 7.8 0 0 1 0 11.4"></path>',
  tablet: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"></rect><path d="M11 16.5h2"></path>'
};

function emIcon(name, size, stroke, sw) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke || 'currentColor'}" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EM_ICONS[name] || ''}</svg>`;
}

function emEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function emWeatherIcon(cond, h) {
  const night = h < 7 || h >= 19;
  const sun = '<circle cx="12" cy="12" r="4" stroke="#F2B544"></circle><path stroke="#F2B544" d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path>';
  const moon = '<path stroke="#A9B5FF" d="M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5z"></path>';
  const cloud = (col) => `<path stroke="${col}" d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18z"></path>`;
  const small = (n) => (night ? '<path stroke="#A9B5FF" d="M11 6.5A3.5 3.5 0 0 1 6.5 2 3.5 3.5 0 1 0 11 6.5z"></path>' : '<circle cx="7" cy="7" r="2.6" stroke="#F2B544"></circle><path stroke="#F2B544" d="M7 1.8v1M1.8 7h1M3.3 3.3l.7.7M10.7 3.3l-.7.7"></path>');
  let body;
  switch (cond) {
    case 'sunny': body = night ? moon : sun; break;
    case 'clear-night': body = moon; break;
    case 'partlycloudy': body = small() + '<g transform="translate(3 3) scale(.85)">' + cloud('#C9CBD0') + '</g>'; break;
    case 'cloudy': case 'fog': body = cloud('#C9CBD0') + (cond === 'fog' ? '<path stroke="#8A8E97" d="M5 21h14"></path>' : ''); break;
    case 'rainy': case 'pouring': body = '<g transform="translate(0 -3)">' + cloud('#C9CBD0') + '</g><path stroke="#7FB0FF" d="M9 18.5l-1 2.5M13 18.5l-1 2.5' + (cond === 'pouring' ? 'M17 18.5l-1 2.5' : '') + '"></path>'; break;
    case 'snowy': case 'snowy-rainy': body = '<g transform="translate(0 -3)">' + cloud('#C9CBD0') + '</g><path stroke="#E8F0FF" d="M9 19.5h.01M13 21h.01M16 19.5h.01"></path>'; break;
    case 'lightning': case 'lightning-rainy': body = '<g transform="translate(0 -3)">' + cloud('#C9CBD0') + '</g><path stroke="#F2B544" d="M12.5 15.5l-2 3.5h3l-2 3.5"></path>'; break;
    case 'windy': case 'windy-variant': body = '<path stroke="#C9CBD0" d="M3 9h11a2.5 2.5 0 1 0-2.5-2.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h8"></path>'; break;
    default: body = cloud('#8A8E97');
  }
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

/* « mouvement entrée », « ouverture porte d’entrée », « manipulation fenêtre du dressing »… */
function emSensorLabel(st, id) {
  const a = (st && st.attributes) || {};
  const dc = a.device_class || '';
  const kind = dc === 'motion' || dc === 'occupancy' || dc === 'presence' ? 'mouvement' : dc === 'tamper' ? 'manipulation' : 'ouverture';
  let place = String(a.friendly_name || id || '').replace(/hue (outdoor |indoor )?motion sensor \d*/i, '')
    .replace(/\b(mouvement|ouverture|manipulation|motion|contact|capteur)\b/gi, '').replace(/\s+/g, ' ').trim();
  if (!place) place = String(id || '').replace(/^binary_sensor\./, '').replace(/_/g, ' ');
  return `${kind} ${place.charAt(0).toLowerCase()}${place.slice(1)}`;
}

/* Moteur de sons de l'écran mural : tout est synthétisé (Web Audio), aucun fichier audio.
   Trois ambiances : lounge (piano électrique feutré), jarvis (interface futuriste), cristal (verre).
   Événements : ring, tap, arm, disarm, error, arming, pending, pending_fast, alarm. */
class EmSound {
  constructor(theme, lite) { this.theme = theme || 'lounge'; this.lite = !!lite; }

  // ctx : contexte audio fourni (ex. OfflineAudioContext pour enregistrer les sons), sinon créé au premier son.
  _ctx(ctx) {
    if (ctx && this.c !== ctx) { this.c = ctx; this.out = null; }
    if (!this.c) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.c = new AC();
    }
    if (!this.out) {
      const c = this.c;
      this.out = c.createGain(); this.out.gain.value = 0.9;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.2;
      this.out.connect(comp); comp.connect(c.destination);
      // Réverbération de salle (réponse impulsionnelle générée)
      // Tablette peu puissante : réverbération courte (la convolution tourne en continu tant que le contexte audio est actif).
      this.rev = c.createConvolver(); this.rev.buffer = this._ir(this.lite ? 1.2 : 3.2, 2.6);
      const rg = c.createGain(); rg.gain.value = 0.55; this.rev.connect(rg); rg.connect(this.out);
      // Écho ping-pong filtré
      this.dly = c.createDelay(1.5); this.dly.delayTime.value = 0.27;
      const fb = c.createGain(); fb.gain.value = 0.35;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      this.dly.connect(lp); lp.connect(fb); fb.connect(this.dly);
      const dg = c.createGain(); dg.gain.value = 0.5; lp.connect(dg); dg.connect(this.out); dg.connect(this.rev);
    }
    if (this.c.state === 'suspended' && this.c.resume) this.c.resume();
    return this.c;
  }

  _ir(sec, decay) {
    const c = this.c, n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay) * (i < 200 ? i / 200 : 1);
    }
    return b;
  }

  // Bus de sortie : niveau sec, envoi réverbération, envoi écho
  _bus(t, wet, echo) {
    const c = this.c, g = c.createGain();
    g.connect(this.out);
    const r = c.createGain(); r.gain.value = wet || 0; g.connect(r); r.connect(this.rev);
    if (echo) { const e = c.createGain(); e.gain.value = echo; g.connect(e); e.connect(this.dly); }
    if (!(c instanceof (window.OfflineAudioContext || Object))) setTimeout(() => { try { g.disconnect(); r.disconnect(); } catch (x) { /* noop */ } }, (t - c.currentTime + 8) * 1000);
    return g;
  }

  _env(g, t, a, peak, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  /* Piano électrique (FM type Rhodes) */
  ep(f, t, dur, vol, bus, bright) {
    const c = this.c;
    const car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain(), lp = c.createBiquadFilter();
    car.frequency.value = f; mod.frequency.value = f;
    mg.gain.setValueAtTime(f * (bright || 1.6), t); mg.gain.exponentialRampToValueAtTime(f * 0.08, t + 0.6);
    mod.connect(mg); mg.connect(car.frequency);
    lp.type = 'lowpass'; lp.frequency.value = bright ? 2600 * bright : 2600;
    car.connect(lp); lp.connect(g); g.connect(bus);
    // « tine » : petite attaque métallique
    const tine = c.createOscillator(), tg = c.createGain();
    tine.frequency.value = f * 7.1; tine.connect(tg); tg.connect(bus);
    this._env(tg, t, 0.002, vol * 0.08, 0.12);
    this._env(g, t, 0.006, vol, dur);
    [car, mod, tine].forEach((o) => { o.start(t); o.stop(t + dur + 0.05); });
  }

  /* Verre / bol chantant : partiels inharmoniques */
  glass(f, t, dur, vol, bus) {
    const c = this.c;
    [[1, 1, 1], [2.76, 0.45, 0.6], [5.4, 0.22, 0.35], [8.93, 0.1, 0.2]].forEach(([r, a, d]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f * r; o.connect(g); g.connect(bus);
      this._env(g, t, 0.003, vol * a, dur * d);
      o.start(t); o.stop(t + dur * d + 0.05);
    });
  }

  /* Bip d'interface avec glissando */
  blip(f, t, dur, vol, bus, to) {
    const c = this.c, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur * 0.6);
    o.connect(g); g.connect(bus);
    this._env(g, t, 0.004, vol, dur);
    o.start(t); o.stop(t + dur + 0.05);
  }

  /* Nappe : dents de scie désaccordées, filtrées, attaque lente */
  pad(freqs, t, dur, vol, bus, cutoff) {
    const c = this.c, lp = c.createBiquadFilter(), g = c.createGain();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(cutoff || 1400, t); lp.Q.value = 0.7;
    lp.connect(g); g.connect(bus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.5, dur * 0.35));
    g.gain.setValueAtTime(vol, t + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    freqs.forEach((f) => [-6, 6].forEach((dt) => {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
      o.connect(lp); o.start(t); o.stop(t + dur + 0.05);
    }));
  }

  /* Souffle filtré qui balaie (montée / descente) */
  sweep(t, dur, vol, bus, from, to) {
    const c = this.c, n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; bp.type = 'bandpass'; bp.Q.value = 3;
    bp.frequency.setValueAtTime(from, t); bp.frequency.exponentialRampToValueAtTime(to, t + dur);
    s.connect(bp); bp.connect(g); g.connect(bus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.start(t); s.stop(t + dur);
  }

  /* Impact grave feutré */
  thump(t, vol, bus) {
    const c = this.c, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.3);
    o.connect(g); g.connect(bus || this.out);
    this._env(g, t, 0.004, vol, 0.45);
    o.start(t); o.stop(t + 0.5);
  }

  /* Petit clic boisé */
  tick(t, vol, bus, f) {
    const c = this.c, o = c.createOscillator(), g = c.createGain(), hp = c.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(f || 2200, t); o.frequency.exponentialRampToValueAtTime((f || 2200) * 0.6, t + 0.03);
    hp.type = 'highpass'; hp.frequency.value = 900;
    o.connect(hp); hp.connect(g); g.connect(bus);
    this._env(g, t, 0.001, vol, 0.05);
    o.start(t); o.stop(t + 0.08);
  }

  /* Sirène d'alarme sérieuse (commune aux ambiances, timbre adapté) */
  siren(t, vol, warm) {
    const c = this.c, bus = this._bus(t, 0.15);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 6;
    lp.frequency.setValueAtTime(warm ? 900 : 1400, t);
    lp.frequency.linearRampToValueAtTime(warm ? 3200 : 4200, t + 0.45);
    lp.frequency.linearRampToValueAtTime(warm ? 900 : 1400, t + 0.95);
    const g = c.createGain(); lp.connect(g); g.connect(bus);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.05);
    g.gain.setValueAtTime(vol, t + 0.85); g.gain.linearRampToValueAtTime(0.0001, t + 0.98);
    [[1, 'sawtooth'], [1.5, 'square'], [0.5, 'sine']].forEach(([m, type]) => {
      const o = c.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(440 * m, t);
      o.frequency.exponentialRampToValueAtTime(660 * m, t + 0.45);
      o.frequency.exponentialRampToValueAtTime(440 * m, t + 0.95);
      o.connect(lp); o.start(t); o.stop(t + 1);
    });
    this.thump(t, vol * 1.4, bus);
  }

  play(ev, vol, at, ctx) {
    const c = this._ctx(ctx);
    if (!c) return;
    // Mise en veille du moteur audio après 15 s de silence : sinon la réverbération et la boucle d'écho
    // tournent indéfiniment et occupent le processeur de la tablette (clavier qui rame).
    if (!ctx && c.suspend) { clearTimeout(this._sleepT); this._sleepT = setTimeout(() => { try { c.suspend(); } catch (e) { /* noop */ } }, 15000); }
    const t = c.currentTime + 0.03 + (at || 0), v = vol == null ? 1 : vol, th = this.theme;
    const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // numéro MIDI → Hz
    if (th === 'jarvis') {
      if (ev === 'ring') {
        const b = this._bus(t, 0.5, 0.35);
        this.sweep(t, 0.45, 0.08 * v, b, 1500, 7000);
        this.blip(N(81), t + 0.4, 0.5, 0.26 * v, b, N(88));
        this.blip(N(88), t + 0.62, 0.7, 0.21 * v, b, N(93));
        this.pad([N(57), N(64), N(69), N(76)], t + 0.4, 2.6, 0.05 * v, b, 2400);
        this.blip(N(88), t + 1.7, 0.45, 0.16 * v, b, N(93));
        this.blip(N(93), t + 1.9, 0.9, 0.15 * v, b, N(100));
      } else if (ev === 'tap') {
        this.blip(2600, t, 0.05, 0.05 * v, this._bus(t, 0.1, 0.12), 3000);
      } else if (ev === 'arm') {
        const b = this._bus(t, 0.4, 0.25);
        this.sweep(t, 0.5, 0.05 * v, b, 6000, 600);
        this.blip(1200, t, 0.45, 0.12 * v, b, 300);
        this.thump(t + 0.32, 0.4 * v, b);
        this.pad([N(45), N(52)], t + 0.3, 1.4, 0.04 * v, b, 900);
      } else if (ev === 'disarm') {
        const b = this._bus(t, 0.45, 0.25);
        this.blip(300, t, 0.4, 0.1 * v, b, 1200);
        this.pad([N(57), N(64), N(73)], t + 0.15, 1.8, 0.045 * v, b, 2200);
        this.blip(N(85), t + 0.3, 0.6, 0.08 * v, b);
      } else if (ev === 'error') {
        const b = this._bus(t, 0.2);
        this.blip(260, t, 0.16, 0.12 * v, b, 220);
        this.blip(220, t + 0.2, 0.28, 0.12 * v, b, 180);
      } else if (ev === 'arming') {
        this.blip(1480, t, 0.08, 0.05 * v, this._bus(t, 0.25, 0.2), 1500);
      } else if (ev === 'pending' || ev === 'pending_fast') {
        const b = this._bus(t, 0.2, 0.15);
        this.blip(ev === 'pending' ? 1760 : 2093, t, 0.09, 0.11 * v, b, ev === 'pending' ? 1760 : 2200);
      } else if (ev === 'alarm') this.siren(t, 0.2 * v, false);
      return;
    }
    if (th === 'cristal') {
      if (ev === 'ring') {
        const b = this._bus(t, 0.6);
        [[N(88), 0], [N(83), 0.32], [N(80), 0.64], [N(76), 1.05]].forEach(([f, d]) => this.glass(f, t + d, 3.2, 0.14 * v, b));
        this.glass(N(64), t + 1.05, 4, 0.08 * v, b);
      } else if (ev === 'tap') {
        this.glass(N(96), t, 0.4, 0.035 * v, this._bus(t, 0.2));
      } else if (ev === 'arm') {
        const b = this._bus(t, 0.55);
        [N(83), N(76), N(71)].forEach((f, i) => this.glass(f, t + i * 0.16, 2.4, 0.11 * v, b));
      } else if (ev === 'disarm') {
        const b = this._bus(t, 0.55);
        [N(76), N(80), N(83), N(88)].forEach((f, i) => this.glass(f, t + i * 0.11, 2.4, 0.1 * v, b));
      } else if (ev === 'error') {
        const b = this._bus(t, 0.3);
        this.glass(N(58), t, 1, 0.12 * v, b); this.glass(N(59), t + 0.02, 1, 0.1 * v, b);
      } else if (ev === 'arming') {
        this.glass(N(88), t, 0.6, 0.04 * v, this._bus(t, 0.4));
      } else if (ev === 'pending' || ev === 'pending_fast') {
        this.glass(ev === 'pending' ? N(93) : N(100), t, 0.5, 0.12 * v, this._bus(t, 0.25));
      } else if (ev === 'alarm') this.siren(t, 0.2 * v, true);
      return;
    }
    // lounge (par défaut)
    if (ev === 'ring') {
      const b = this._bus(t, 0.5, 0.12);
      // Accord Ré maj9 arpégé, puis réponse Si m11 : un « ding-dong » de bar d'hôtel
      [N(62), N(66), N(69), N(73), N(76)].forEach((f, i) => this.ep(f, t + i * 0.055, 2.4, 0.13 * v, b));
      [N(59), N(62), N(66), N(69), N(76)].forEach((f, i) => this.ep(f, t + 1.0 + i * 0.05, 3.0, 0.12 * v, b));
      this.pad([N(38), N(45)], t + 1.0, 2.6, 0.03 * v, b, 500);
    } else if (ev === 'tap') {
      this.tick(t, 0.05 * v, this._bus(t, 0.12), 1900);
    } else if (ev === 'arm') {
      const b = this._bus(t, 0.45, 0.1);
      this.ep(N(69), t, 1.2, 0.13 * v, b); this.ep(N(62), t + 0.18, 2, 0.14 * v, b);
      this.pad([N(38), N(45)], t + 0.18, 1.8, 0.04 * v, b, 600);
      this.thump(t + 0.18, 0.25 * v, b);
    } else if (ev === 'disarm') {
      const b = this._bus(t, 0.45, 0.1);
      [N(62), N(66), N(69), N(73)].forEach((f, i) => this.ep(f, t + i * 0.075, 2.2, 0.12 * v, b));
    } else if (ev === 'error') {
      const b = this._bus(t, 0.25);
      this.ep(N(58), t, 0.6, 0.12 * v, b, 0.5); this.ep(N(57), t + 0.18, 0.9, 0.12 * v, b, 0.5);
    } else if (ev === 'arming') {
      this.ep(N(81), t, 0.5, 0.05 * v, this._bus(t, 0.35));
    } else if (ev === 'pending' || ev === 'pending_fast') {
      const b = this._bus(t, 0.25);
      this.ep(N(88), t, 0.4, 0.11 * v, b, 1.4);
      if (ev === 'pending_fast') this.ep(N(93), t + 0.12, 0.4, 0.09 * v, b, 1.4);
    } else if (ev === 'alarm') this.siren(t, 0.2 * v, true);
  }
}

function emFr(n, d) {
  if (n == null || isNaN(n)) return '–';
  return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
}

const EM_DEFAULT_CONFIG = {
  alarm: 'alarm_control_panel.alarmo',
  weather: 'weather.maison',
  outdoor_temperature: null,
  code_length: 4,
  idle_timeout: 60,
  sounds: true,
  accent: '#F2B544',
  moment: 'auto',
  doors: [],
  cameras: [],
  doorbell_camera: null,
  scenes: [],
  covers: [],
  thermostat: null,
  tempo: null,
  energy: [],
  call: null,
  announce: null,
  theme: 'nuit',
  sound_theme: 'lounge'
};

class EcranMuralCard extends HTMLElement {
  static getStubConfig() {
    return { alarm: 'alarm_control_panel.alarmo', weather: 'weather.maison' };
  }

  setConfig(config) {
    this._watch = null; this._seen = null;
    if (!config) throw new Error('Configuration manquante');
    this._config = Object.assign({}, EM_DEFAULT_CONFIG, config);
    this._built = false;
    if (this._hass) this._build();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._config) return;
    if (!this._built) this._build();
    // Ne redessiner que si une entité utilisée par la carte a changé (HA envoie des mises à jour
    // pour toute la maison plusieurs fois par seconde : sur une petite tablette ça fige l'écran).
    if (this._changed(hass)) { this._update(); if (this.$ && this.$.dayOv && !this.$.dayOv.hidden) { this._renderRoutes(); this._renderTesla(); } }
    this._checkSignal();
    if (first) this._initAsync();
  }

  /* Signal par entité (input_text) : marche aussi pour un utilisateur non administrateur,
     qui n'a pas le droit d'écouter les événements personnalisés. Format « type|horodatage|texte ». */
  _checkSignal() {
    const ent = this._config.signal_entity || 'input_text.ecran_mural_signal';
    const s = this._hass && this._hass.states[ent];
    if (!s || s.state === this._lastSignal) return;
    const firstSeen = this._lastSignal === undefined;
    this._lastSignal = s.state;
    if (firstSeen || s.state === this._sentSignal) return;   // pas ses propres signaux
    const [type, ts, ...rest] = String(s.state).split('|');
    if (!ts || Math.abs(Date.now() / 1000 - Number(ts)) > 90) return;
    const texte = rest.join('|');
    if (type === 'sonnette' && this._config.doorbell_camera) this._doorbell(/^https:\/\//.test(texte) ? texte : '');
    else if (type === 'visage') this._showVisitor(texte);
    else if (type === 'decroche') { this._ringing = false; clearTimeout(this._ringTimer); clearTimeout(this._noAnswerT); if (this.$ && this.$.callText && !this.$.callOv.hidden) this.$.callText.textContent = 'En ligne'; }
    // Appel du téléphone vers la tablette : « appel|horodatage|salle|nom de l'appelant ».
    else if (type === 'appel') { const [room, ...who] = texte.split('|'); if (this._isTablet() && room) this._incomingCall(room, who.join('|')); }
    else if (type === 'refuse' || type === 'raccroche') this._remoteHangup(type, texte);
  }

  /* La tablette murale : utilisateur Home Assistant dont le nom contient « tablette » (réglable). */
  _isTablet() {
    const h = this._hass, call = (this._config && this._config.call) || {};
    const re = new RegExp(call.tablet_user || 'tablette', 'i');
    return !!(h && h.user && re.test(h.user.name || ''));
  }

  _slug(n) { return String(n || 'invite').normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase() || 'invite'; }

  /* « Julien Hautin » est Julien, mais pas Julie : on compare des mots entiers. */
  _samePerson(userName, targetName) {
    const t = this._slug(targetName);
    return this._slug(userName) === t || String(userName || '').split(/[\s._-]+/).some((w) => w && this._slug(w) === t);
  }

  /* Destinataires iPhone, sans le téléphone de la personne qui appelle. */
  _callList() {
    const call = this._config.call || {}, h = this._hass;
    return (call.targets || []).filter((t) => {
      if (!h || !h.user || this._isTablet()) return true;
      return !this._samePerson(h.user.name, t.user || t.name);
    });
  }

  /* Bouton « Tablette » : depuis un autre appareil que la tablette, si l'entité de signal existe. */
  _tabletTarget() {
    const call = this._config.call || {};
    if (!this._config.call || call.tablet === false || this._isTablet()) return null;
    const ent = this._config.signal_entity || 'input_text.ecran_mural_signal';
    if (!this._hass || !this._hass.states[ent]) return null;
    const t = typeof call.tablet === 'object' ? call.tablet : {};
    // Écran de la tablette (intégration Fully Kiosk) : réglable, sinon cherché d'après son nom.
    const screen = t.screen || Object.keys(this._hass.states).find((e) => /^switch\.[a-z0-9_]*tablette[a-z0-9_]*_(ecran|screen)$/.test(e)) || null;
    return { name: t.name || 'Tablette', sub: t.sub || 'Écran mural', color: t.color || '#6FCF97', screen };
  }

  _signal(type, texte) {
    const ent = this._config.signal_entity || 'input_text.ecran_mural_signal';
    if (!this._hass || !this._hass.states[ent]) return Promise.resolve(false);
    const value = `${type}|${Math.floor(Date.now() / 1000)}|${texte || ''}`.slice(0, 255);
    this._sentSignal = value;
    return this._call('input_text', 'set_value', { entity_id: ent, value });
  }

  _watched() {
    if (this._watch) return this._watch;
    const set = new Set();
    const walk = (v) => {
      if (typeof v === 'string') { if (/^[a-z_]+\.[a-z0-9_]+$/.test(v)) set.add(v); }
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object') Object.values(v).forEach(walk);
    };
    walk(this._config);
    this._watch = [...set];
    return this._watch;
  }

  _changed(hass) {
    const list = this._watched();
    let changed = !this._seen;
    this._seen = this._seen || {};
    for (const e of list) {
      const st = hass.states[e];
      if (this._seen[e] !== st) { this._seen[e] = st; changed = true; }
    }
    const now = Date.now();
    if (!changed && now - (this._lastFull || 0) > 60000) changed = true;
    if (changed) this._lastFull = now;
    return changed;
  }

  get hass() { return this._hass; }

  getCardSize() { return 14; }

  connectedCallback() {
    this._last = Date.now();
    this._clock = setInterval(() => this._tickClock(), 5000);
    this._idleTimer = setInterval(() => this._checkIdle(), 3000);
    this._camTimer = setInterval(() => this._refreshCams(), 10000);
    // Battement de cœur de la tablette : si la page se fige, Home Assistant redémarre le navigateur.
    clearInterval(this._hbTimer);
    this._hbTimer = setInterval(() => { this._unblockSidebar(); this._heartbeat(); }, 60000);
    setTimeout(() => this._heartbeat(), 5000);
    [500, 2000, 6000].forEach((ms) => setTimeout(() => this._unblockSidebar(), ms));
    // Écran éteint (Fully) ou onglet caché : plus aucun rafraîchissement, pour économiser la batterie.
    this._onVis = () => { if (!document.hidden) { this._tickClock(); this._refreshCams(); } };
    document.addEventListener('visibilitychange', this._onVis);
    this._onDown = () => { this._last = Date.now(); };
    window.addEventListener('pointerdown', this._onDown, true);
    if (this._ro && this._viewport) this._ro.observe(this._viewport);
    if (this._hass && this._built) this._initAsync();
  }

  /* Sur la tablette, Home Assistant masque la barre latérale (ha-sidebar en display:none) mais laisse son cadre
     (.sidebar-shell, 256 px de large) par-dessus la gauche de l'écran : invisible, il captait les touchers
     (la carte horloge ne réagissait que sur sa droite). Dans ce cas seulement, on laisse passer les touchers
     à travers ce cadre vide ; une barre latérale visible n'est pas touchée. */
  _unblockSidebar() {
    try {
      const ha = document.querySelector('home-assistant');
      const main = ha && ha.shadowRoot && ha.shadowRoot.querySelector('home-assistant-main');
      const root = main && main.shadowRoot;
      const drawer = root && root.querySelector('ha-drawer');
      const side = root && root.querySelector('ha-sidebar');
      const shell = drawer && drawer.shadowRoot && drawer.shadowRoot.querySelector('.sidebar-shell');
      if (!shell || !side) return;
      const hidden = getComputedStyle(side).display === 'none';
      const want = hidden ? 'none' : '';
      if (shell.style.pointerEvents !== want) shell.style.pointerEvents = want;
    } catch (e) { /* structure de Home Assistant différente : on ne fait rien */ }
  }

  /* DIAGNOSTIC TEMPORAIRE (à retirer) : sur la tablette seulement, chaque série de touchers est notée
     dans le journal de Home Assistant (« Diag tablette ») : type d'événement, élément touché, position.
     Le message commence par « CTX » (taille de l'écran, position de la carte horloge) au premier envoi. */
  _diagInit() {
    if (window.__emDiag) return;
    window.__emDiag = true;
    const buf = [];
    let t0 = 0, timer = null, ctxSent = false;
    const desc = (el) => {
      if (!el || !el.tagName) return String(el && el.nodeName);
      const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      const a = el.closest && el.closest('[data-act]');
      return el.tagName.toLowerCase() + cls + (a ? '>' + a.dataset.act : '');
    };
    const flush = () => {
      const h = this._hass;
      if (!buf.length || !h) return;
      let msg = buf.join(' | ');
      buf.length = 0;
      if (!ctxSent && this.$ && this.$.time) {
        ctxSent = true;
        const sec = this.shadowRoot.querySelector('section.clock');
        const r = sec ? sec.getBoundingClientRect() : { x: 0, y: 0, width: 0, height: 0 };
        const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
        const top = this.shadowRoot.elementFromPoint ? this.shadowRoot.elementFromPoint(cx, cy) : null;
        msg = `CTX v${EM_VERSION} ${innerWidth}x${innerHeight} dpr=${devicePixelRatio} mobile=${this._isMobile()} lite=${this._lite} carte=${Math.round(r.x)},${Math.round(r.y)},${Math.round(r.width)}x${Math.round(r.height)} centre=${desc(top)} || ` + msg;
      }
      h.callService('logbook', 'log', { name: 'Diag tablette', message: msg.slice(0, 1000), domain: 'ecran_mural' }).catch(() => {});
      if (!frameSent) { frameSent = true; h.callService('logbook', 'log', { name: 'Diag tablette cadre', message: frameInfo().slice(0, 1500), domain: 'ecran_mural' }).catch(() => {}); }
    };
    // Cadre de Home Assistant tel que la tablette le voit : barre latérale, styles ou scripts injectés.
    let frameSent = false;
    const deep = (root, sel, acc = []) => { root.querySelectorAll(sel).forEach((e) => acc.push(e)); root.querySelectorAll('*').forEach((e) => { if (e.shadowRoot) deep(e.shadowRoot, sel, acc); }); return acc; };
    const frameInfo = () => {
      const st = (el) => { if (!el) return 'absent'; const c = getComputedStyle(el), r = el.getBoundingClientRect(); return `${Math.round(r.x)},${Math.round(r.y)},${Math.round(r.width)}x${Math.round(r.height)} disp=${c.display} vis=${c.visibility} op=${c.opacity} pe=${c.pointerEvents} tr=${c.transform} z=${c.zIndex}`; };
      const drawer = deep(document, 'ha-drawer')[0];
      const shell = deep(document, '.sidebar-shell')[0];
      const side = deep(document, 'ha-sidebar')[0];
      const styles = [...document.querySelectorAll('style')].map((s) => s.textContent).filter((t) => /sidebar|drawer|header|toolbar/i.test(t)).map((t) => t.replace(/\s+/g, ' ').slice(0, 160));
      const scripts = [...document.querySelectorAll('script')].map((s) => s.src || ('inline:' + s.textContent.replace(/\s+/g, ' ').slice(0, 80))).filter((s) => !/frontend_(latest|es5)|community\//.test(s));
      const deepAt = (x, y) => { let el = document.elementFromPoint(x, y); while (el && el.shadowRoot) { const inner = el.shadowRoot.elementFromPoint(x, y); if (!inner || inner === el) break; el = inner; } return el; };
      const hit = [[60, 150], [150, 170], [240, 200]].map(([x, y]) => { const e = deepAt(x, y); return `${x},${y}=${e ? e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '') : '?'}`; }).join(' ');
      return `v${EM_VERSION} touche: ${hit} || url=${location.pathname}${location.search} ua=${navigator.userAgent.replace(/.*Android/, 'Android').slice(0, 60)} drawer=${drawer ? (drawer.getAttribute('type') || 'docked') + (drawer.hasAttribute('open') ? ' open' : '') : 'absent'} || shell=${st(shell)} || sidebar=${st(side)} || styles=${styles.join(' ## ') || 'aucun'} || scripts=${scripts.join(' ## ') || 'aucun'} || ls=${(() => { try { return localStorage.getItem('dockedSidebar'); } catch (e) { return '?'; } })()}`;
    };
    const rec = (e) => {
      if (!this._isTablet()) return;
      const now = Date.now();
      if (!buf.length) t0 = now;
      const p = e.touches || e.changedTouches;
      const x = e.clientX != null ? e.clientX : (p && p[0] ? p[0].clientX : 0), y = e.clientY != null ? e.clientY : (p && p[0] ? p[0].clientY : 0);
      const tgt = e.composedPath ? e.composedPath()[0] : e.target;
      if (buf.length < 30) buf.push(`${e.type}${e.pointerType ? '/' + e.pointerType : ''} ${desc(tgt)} ${Math.round(x)},${Math.round(y)} +${now - t0}${e.defaultPrevented ? ' PREVENTED' : ''}`);
      clearTimeout(timer);
      timer = setTimeout(flush, 1500);
    };
    ['pointerdown', 'pointerup', 'pointercancel', 'click', 'touchstart', 'touchend', 'touchcancel', 'contextmenu'].forEach((t) => window.addEventListener(t, rec, { capture: true, passive: true }));
    // Le cadre est aussi envoyé seul 15 s après le chargement, sans attendre un toucher.
    setTimeout(() => {
      const h = this._hass;
      if (frameSent || !h || !this._isTablet()) return;
      frameSent = true;
      h.callService('logbook', 'log', { name: 'Diag tablette cadre', message: frameInfo().slice(0, 1500), domain: 'ecran_mural' }).catch(() => {});
    }, 15000);
  }

  _heartbeat() {
    const ent = this._config && (this._config.heartbeat_entity || 'input_datetime.tablette_heartbeat');
    const h = this._hass;
    if (!h || !h.user || !/tablette/i.test(h.user.name || '') || !h.states[ent]) return;
    h.callService('input_datetime', 'set_datetime', { entity_id: ent, timestamp: Math.floor(Date.now() / 1000) }).catch(() => {});
    // Diagnostic de fluidité : retard maximal de la boucle d'événements et mémoire JS sur la dernière minute.
    if (!this._perf) {
      this._perf = { max: 0, sum: 0, n: 0, last: performance.now() };
      setInterval(() => {
        const t = performance.now(), lag = Math.max(0, t - this._perf.last - 1000);
        this._perf.last = t;
        if (document.hidden || (this._state && this._state.idle)) return;
        this._perf.max = Math.max(this._perf.max, lag); this._perf.sum += lag; this._perf.n++;
      }, 1000);
    }
    const p = this._perf, mem = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : -1;
    const dom = this.shadowRoot ? this.shadowRoot.querySelectorAll('*').length : 0;
    const txt = `v${EM_VERSION} lagmax=${Math.round(p.max)} lagmoy=${p.n ? Math.round(p.sum / p.n) : 0} mem=${mem}Mo dom=${dom} cam=${this._state && this._state.cam != null ? 'ouverte' : 'non'} appel=${this.$ && !this.$.callOv.hidden ? 'oui' : 'non'}`;
    p.max = 0; p.sum = 0; p.n = 0;
    if (h.states['input_text.tablette_perf']) h.callService('input_text', 'set_value', { entity_id: 'input_text.tablette_perf', value: txt.slice(0, 250) }).catch(() => {});
  }

  disconnectedCallback() {
    clearInterval(this._hbTimer);
    clearInterval(this._clock);
    clearInterval(this._idleTimer);
    clearInterval(this._camTimer);
    clearInterval(this._energyTimer);
    clearTimeout(this._coverTimer);
    clearTimeout(this._beepTimer);
    this._beepState = null;
    window.removeEventListener('pointerdown', this._onDown, true);
    if (this._ro) this._ro.disconnect();
    this._unsubAll();
  }

  /* ------------------------------------------------------------------ */
  /* Construction                                                        */
  /* ------------------------------------------------------------------ */

  _build() {
    const c = this._config;
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this._state = this._state || {
      pad: false, code: '', padMode: 'armed_away', padError: '', cam: null, camRing: false,
      idle: false, call: null, period: 'month', scene: this._loadScene(), pulse: null
    };

    const doorsHTML = (c.doors || []).map((d, i) => `<span class="chip" data-ref="door${i}"><span class="dot"></span>${emEsc(d.name || d.entity)}</span>`).join('');

    const camsHTML = [0, 1, 2].map((i) => {
      const cam = (c.cameras || [])[i];
      if (!cam) return '';
      return `<button class="cam press" data-act="cam" data-i="${i}" aria-label="Agrandir ${emEsc(cam.name)}">
        <img data-ref="camimg${i}" data-i="${i}" alt="" onload="this.style.display='block';this.nextElementSibling.style.display='none'" />
        <span class="cam-live" data-ref="camlive${i}"></span>
        <span class="cam-empty" data-ref="camempty${i}">${emIcon('video', 34, 'rgba(255,255,255,0.22)', 1.5)}<span>${emEsc(cam.empty || 'Caméra non connectée')}</span></span>
        <span class="cam-tag">${cam.live === false ? 'Dernière image' : '<span class="live"></span>Direct'}</span>
        <span class="cam-time" data-ref="camtime${i}"></span>
        <span class="cam-priv" data-ref="campriv${i}" hidden><span class="cam-priv-bg" data-ref="camprivbg${i}"></span><span class="cam-priv-in">${emIcon('lock', 30, 'currentColor', 1.7)}</span><span class="cam-tag cam-priv-tag">Caméra éteinte</span></span>
        <span class="cam-label"><b>${emEsc(cam.name)}</b><span>${emEsc(cam.sub || '')}</span></span>
      </button>`;
    }).join('');

    const scenesHTML = (c.scenes || []).slice(0, 3).map((s, i) => `<button class="scene press" data-act="scene" data-i="${i}" data-ref="scene${i}" aria-pressed="false">
        ${emIcon(s.icon || 'bulb', 26, 'currentColor', 1.7)}
        <span><b>${emEsc(s.name)}</b><span>${emEsc(s.sub || '')}</span></span>
      </button>`).join('');

    const coversHTML = (c.covers || []).slice(0, 5).map((g, i) => `<div class="cv">
        <div class="cv-pill" role="group" aria-label="Volets ${emEsc(g.name)}" data-ref="cvpill${i}">
          <span class="cv-sweep" data-ref="cvsweep${i}" aria-hidden="true"></span>
          <button class="cv-btn" data-act="cover" data-i="${i}" data-dir="up" data-ref="cvup${i}" aria-label="Ouvrir les volets ${emEsc(g.name)}">${emIcon('up', 22, 'currentColor', 2)}</button>
          <span class="cv-sep" aria-hidden="true"></span>
          <button class="cv-btn" data-act="cover" data-i="${i}" data-dir="down" data-ref="cvdown${i}" aria-label="Fermer les volets ${emEsc(g.name)}">${emIcon('down', 22, 'currentColor', 2)}</button>
        </div>
        <span class="cv-label" data-ref="cvlabel${i}" aria-live="polite">${emEsc(g.name)}</span>
      </div>`).join('');

    const energyHTML = (c.energy || []).slice(0, 3).map((e, i) => {
      const kind = e.kind || ['elec', 'gas', 'water'][i] || 'elec';
      const meta = { elec: ['bolt', '#F2B544', 'rgba(242,181,68,0.14)'], gas: ['flame', '#FF8A6E', 'rgba(255,138,110,0.14)'], water: ['drop', '#7FB0FF', 'rgba(127,176,255,0.14)'] }[kind] || ['bolt', '#F2B544', 'rgba(242,181,68,0.14)'];
      return `<div class="en-row">
        <span class="en-ico" style="background:${meta[2]};box-shadow:0 0 22px -8px ${meta[1]}">${emIcon(meta[0], 18, meta[1], 1.8)}</span>
        <span class="en-txt"><span class="en-name">${emEsc(e.name)}</span><span class="en-cost" data-ref="encost${i}">–</span><span class="en-delta" data-ref="endelta${i}"></span></span>
        <span class="en-side"><span class="en-bars" data-ref="enbars${i}" data-color="${meta[1]}" aria-hidden="true"></span><span class="en-vol" data-ref="envol${i}">non connecté</span></span>
      </div>`;
    }).join('') || '<p class="muted small">Ajoutez vos compteurs (électricité, gaz, eau) dans la configuration.</p>';

    const keysHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'cancel', '0', 'back'].map((k) => {
      if (k === 'back') return `<button class="key key-ghost press" data-act="key" data-k="back" aria-label="Effacer le dernier chiffre">${emIcon('back', 30, 'currentColor', 1.6)}</button>`;
      if (k === 'cancel') return `<button class="key key-ghost key-small press" data-act="key" data-k="cancel">Annuler</button>`;
      return `<button class="key press" data-act="key" data-k="${k}">${k}</button>`;
    }).join('');

    const dots = Array.from({ length: c.code_length }, (_, i) => `<span class="pin-dot" data-ref="dot${i}"></span>`).join('');

    const ann = this._annConf();
    this._annSel = ann ? ann.speakers.map((sp) => sp.entity) : [];
    const annHTML = ann ? `
  <div class="overlay" data-ref="annOv" hidden>
    <div class="dialog annbox" role="dialog" aria-modal="true" aria-label="Annonce">
      <button class="xbtn press" data-act="closeann" aria-label="Fermer">${emIcon('close', 20, 'currentColor', 2)}</button>
      <p class="eyebrow">Annonce</p>
      <h2 class="big">Que dire ?</h2>
      <p class="muted lg">${ann.speakers.length > 1 ? 'Lu à voix haute sur :' : `Lu à voix haute sur ${emEsc(ann.speakers[0].name)}.`}</p>
      ${ann.speakers.length > 1 ? `<div class="ann-sp">${ann.speakers.map((sp, i) => `<button class="ann-chip on press" data-act="annsp" data-i="${i}" aria-pressed="true">${emIcon('speaker', 16)}${emEsc(sp.name)}</button>`).join('')}</div>` : ''}
      <div class="ann-row">
        <textarea class="ann-text" data-ref="annText" rows="2" maxlength="300" placeholder="Écrivez le message…" enterkeyhint="send"></textarea>
        <button class="pill pill-blue press" data-act="annsend">${emIcon('speaker', 22, 'currentColor', 1.8)}Diffuser</button>
      </div>
      ${ann.messages.length ? `<div class="ann-msgs">${ann.messages.map((m, i) => `<button class="ann-chip press" data-act="annmsg" data-i="${i}">${emEsc(m)}</button>`).join('')}</div>` : ''}
    </div>
  </div>` : '';
    const allTargets = (c.call && c.call.targets) || [];
    const shown = this._callList();
    const tab = this._tabletTarget();
    const callTargets = allTargets.map((t, i) => shown.includes(t) ? `<button class="call-target press" data-act="calltarget" data-i="${i}">
        <span class="avatars"><span class="avatar" style="background:${t.color || '#F2B544'};box-shadow:0 0 30px -8px ${t.color || '#F2B544'}">${emEsc(t.initial || (t.name || '?')[0])}</span></span>
        <span><b>${emEsc(t.name)}</b><span>${emEsc(t.sub || 'iPhone')}</span></span>
      </button>` : '').join('') + (tab ? `<button class="call-target press" data-act="calltarget" data-i="tablet">
        <span class="avatars"><span class="avatar avatar-ico" style="background:${tab.color};box-shadow:0 0 30px -8px ${tab.color}">${emIcon('tablet', 26, '#0B0C0E', 2)}</span></span>
        <span><b>${emEsc(tab.name)}</b><span>${emEsc(tab.sub)}</span></span>
      </button>` : '') + (shown.length > 1 ? `<button class="call-target press" data-act="calltarget" data-i="all">
        <span class="avatars">${shown.map((t, j) => `<span class="avatar" style="background:${t.color || '#F2B544'};margin-left:${j ? '-18px' : '0'}">${emEsc(t.initial || t.name[0])}</span>`).join('')}</span>
        <span><b>Tout le monde</b><span>Le premier qui répond</span></span>
      </button>` : '');

    const lite = this._lite = c.lite === true || (c.lite !== false && (/Android/i.test(navigator.userAgent) || /[?&]lite\b/.test(location.search)));
    this.shadowRoot.innerHTML = `<style data-ref="css"></style>
<div class="viewport" data-ref="viewport">
 <div class="stage" data-ref="stage" style="--accent:${emEsc(c.accent)}">
  <div class="bg" aria-hidden="true">
    <div class="blob b1" data-ref="b1"></div><div class="blob b2" data-ref="b2"></div><div class="blob b3" data-ref="b3"></div>
    <div class="tint" data-ref="tint"></div>
  </div>

  <div class="grid">
    <div class="col">
      <section class="card clock" data-act="day">
        <div class="clock-head">
          <p class="muted" data-ref="date"></p>
          <div class="clock-btns">
            <button class="sq press" data-act="sleep" aria-label="Mettre en veille">${emIcon('moon', 19)}</button>
            ${ann ? `<button class="sq sq-blue press" data-act="announce" aria-label="Annonce sur le haut-parleur">${emIcon('speaker', 20)}</button>` : ''}
            ${c.call ? `<button class="sq sq-green press" data-act="call" aria-label="Appel visio">${emIcon('video', 20)}</button>` : ''}
          </div>
        </div>
        <button type="button" class="time time-btn" data-ref="time" data-act="day" aria-label="Ma journée"></button>
        <div class="outdoor">${emIcon('thermo', 17, '#F2B544')}<span class="outdoor-t" data-ref="outT">–</span><span class="muted small" data-ref="outF">Extérieur</span><button class="sq sq-set press" data-act="settings" aria-label="Réglages">${emIcon('gear', 18, 'currentColor', 1.8)}</button></div>
      </section>

      <section class="card weather">
        <div class="row-between"><h2 data-ref="wTitle">Aujourd’hui</h2><p class="small"><span class="warm" data-ref="wmax"></span>  <span class="cool" data-ref="wmin"></span></p></div>
        <div class="wicons" data-ref="wicons" aria-hidden="true"></div>
        <svg viewBox="0 0 248 108" width="100%" height="108" style="overflow:visible;display:block" data-ref="wchart" role="img" aria-label="Température heure par heure"></svg>
        <div class="row-between"><h3>Précipitations</h3><p class="small cool" data-ref="rainTotal"></p></div>
        <div class="rain" data-ref="rain" role="img" aria-label="Précipitations heure par heure"></div>
        <div class="axis" data-ref="axis"></div>
      </section>

      <section class="card tempo">
        <div class="row-between"><h2>EDF Tempo</h2><p class="small faint">HC 22h – 6h</p></div>
        <div class="tempo-grid">
          <div class="tempo-tile" data-ref="tempo0"><p class="small muted">Aujourd’hui</p><p class="tempo-v"><span class="tdot"></span><span data-ref="tempo0v">–</span></p></div>
          <div class="tempo-tile" data-ref="tempo1"><p class="small muted">Demain</p><p class="tempo-v"><span class="tdot"></span><span data-ref="tempo1v">–</span></p></div>
        </div>
      </section>
    </div>

    <div class="col span2">
      <section class="card alarm">
        <button class="alarm-btn press" data-act="pad" data-ref="alarmBtn">
          <span class="ring" data-ref="alarmRing" aria-hidden="true"></span>
          ${emIcon('shield', 44, 'currentColor', 1.6)}
          <span class="alarm-action" data-ref="alarmAction">Armer</span>
        </button>
        <div class="alarm-info">
          <p class="eyebrow">Alarme</p>
          <h1 data-ref="alarmLabel">–</h1>
          <p class="muted" data-ref="alarmSub"></p>
          <div class="chips">${doorsHTML}</div>
        </div>
      </section>

      <div class="scenes">${scenesHTML}</div>

      <section class="card covers">
        <div class="row-between"><h2>Volets</h2><p class="small faint">Haut : ouvrir · Bas : fermer</p></div>
        <div class="cv-grid" style="grid-template-columns:repeat(${Math.max(1, Math.min(5, (c.covers || []).length)) + (c.garage ? 1 : 0)},minmax(0,1fr))">${coversHTML}${c.garage ? `<div class="cv cv-garage">
          <button class="gar-pill press" data-act="garage" data-ref="garBtn" aria-label="${emEsc(c.garage.name || 'Garage')}">
            <span class="gar-dot" data-ref="garDot" aria-hidden="true"></span>
            ${emIcon('garage', 30, 'currentColor', 1.7)}
            <span class="gar-state" data-ref="garState">–</span>
            <span class="gar-hint" data-ref="garHint"></span>
          </button>
          <span class="cv-label">${emEsc(c.garage.name || 'Garage')}</span>
        </div>` : ''}</div>
      </section>

      <section class="card energy">
        <div class="row-between en-head"><h2>Consommations</h2><p class="en-total" data-ref="enTotal">–</p>
          <div class="seg" role="group" aria-label="Période">
            <button data-act="period" data-p="month" data-ref="perMonth">Mois</button>
            <button data-act="period" data-p="year" data-ref="perYear">Année</button>
          </div></div>
        <p class="sr" data-ref="enCaption">Depuis le 1er du mois</p>
        <div class="en-list">${energyHTML}</div>
      </section>
    </div>

    <div class="col">
      <section class="card thermo">
        <div class="thermo-glow" data-ref="thermoGlow" aria-hidden="true"></div>
        <span class="chip-s thermo-flame" data-ref="thermoChip" role="img" aria-label="${emEsc((c.thermostat && c.thermostat.name) || 'Thermostat')}">${emIcon('flame', 16, 'currentColor', 2)}<span class="sr" data-ref="thermoStatus">–</span></span>
        <div class="dial">
          <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true">
            <path data-ref="ticks" stroke="rgba(255,255,255,0.14)" stroke-width="2" stroke-linecap="round"></path>
            <circle cx="100" cy="100" r="84" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="12" stroke-linecap="round" stroke-dasharray="395.84 527.79" transform="rotate(135 100 100)"></circle>
            <circle data-ref="arc" cx="100" cy="100" r="84" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 527.79" transform="rotate(135 100 100)" class="arc"></circle>
            <circle data-ref="cur" cx="100" cy="100" r="7" fill="#F2F1EE" stroke="rgba(10,12,16,0.9)" stroke-width="3"></circle>
            <text x="22" y="186" class="svgt">15°</text><text x="178" y="186" class="svgt" text-anchor="end">28°</text>
          </svg>
          <div class="dial-center">
            <span class="small faint">Consigne</span>
            <span class="odo setp" data-ref="setp"></span>
            <span class="small muted" data-ref="curT">–</span>
          </div>
        </div>
        <button class="th-half th-up" data-act="temp" data-d="0.5" data-ref="tUp" aria-label="Augmenter la consigne"><svg class="th-tri" width="16" height="9" viewBox="0 0 16 9" aria-hidden="true"><path d="M1.5 8 8 1.5 14.5 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button class="th-half th-down" data-act="temp" data-d="-0.5" aria-label="Baisser la consigne"><svg class="th-tri" width="16" height="9" viewBox="0 0 16 9" aria-hidden="true"><path d="M1.5 1 8 7.5 14.5 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </section>

      <div class="cams">${camsHTML || '<p class="muted small">Ajoutez vos caméras dans la configuration.</p>'}</div>
    </div>

    <section class="card m-only m-sec" data-tabs="securite">
      <div class="eb-row"><span class="eb"><span class="eb-ico">${emIcon('shield', 15, 'currentColor', 1.8)}</span>ALARME</span><span class="eb faint" data-ref="secCount"></span></div>
      <div class="row-between"><div><h2 class="sec-title" data-ref="secTitle">–</h2><p class="small muted" data-ref="secSince"></p></div></div>
      <div class="sec-modes">
        <button class="sec-mode press" data-act="secmode" data-m="disarmed" data-ref="smDis"><b>Désarmée</b><span>CODE PIN</span></button>
        <button class="sec-mode press" data-act="secmode" data-m="armed_night" data-ref="smNight"><b>Nuit</b><span>PÉRIMÈTRE</span></button>
        <button class="sec-mode press" data-act="secmode" data-m="armed_away" data-ref="smAway"><b>Absent</b><span>TOUT</span></button>
      </div>
      <div class="sec-doors" data-ref="secDoors"></div>
      <div class="row-between eb faint"><span data-ref="secFoot1"></span><span data-ref="secFoot2"></span></div>
    </section>

    <section class="card m-only m-sys" data-tabs="securite">
      <div class="eb-row"><span class="eb"><span class="eb-ico">${emIcon('pulse', 15, 'currentColor', 1.8)}</span>ÉTAT DU SYSTÈME</span><span class="eb" data-ref="sysHead"></span></div>
      <div class="sys-list" data-ref="sysList"></div>
      <div class="row-between eb faint"><span data-ref="sysTime"></span><span>Home Assistant <span data-ref="sysVer"></span></span></div>
    </section>

    <section class="card m-only m-cam" data-tabs="cameras">
      <div class="eb-row"><span class="eb"><span class="eb-ico">${emIcon('video', 15, 'currentColor', 1.8)}</span>CAMÉRAS</span><span class="eb faint" data-ref="camLast"></span></div>
      <div class="cam-tools" data-ref="camTools"></div>
    </section>

    <section class="card m-only m-journal" data-tabs="journal securite">
      <div class="eb-row"><span class="eb"><span class="eb-ico">${emIcon('list', 15, 'currentColor', 1.8)}</span>JOURNAL</span><span class="eb faint" data-ref="jHead"></span></div>
      <div class="j-list" data-ref="jList"><p class="small faint">Chargement…</p></div>
      <button class="j-more press" data-act="tab" data-t="journal" data-ref="jMore">Tout le journal</button>
    </section>
  </div>

  <nav class="tabbar m-only" aria-label="Sections">
    <button data-act="tab" data-t="maison" data-ref="tb_maison">${emIcon('away', 22, 'currentColor', 1.8)}<span>Maison</span></button>
    <button data-act="tab" data-t="cameras" data-ref="tb_cameras">${emIcon('video', 22, 'currentColor', 1.8)}<span>Caméras</span></button>
    <button data-act="tab" data-t="securite" data-ref="tb_securite">${emIcon('shield', 22, 'currentColor', 1.8)}<span>Alarme</span></button>
    <button data-act="tab" data-t="journal" data-ref="tb_journal">${emIcon('list', 22, 'currentColor', 1.8)}<span>Journal</span></button>
  </nav>

  <div class="halo" data-ref="halo" aria-hidden="true"></div>

  <div class="overlay" data-ref="padOv" hidden>
    <div class="dialog pad" data-ref="padDialog" role="dialog" aria-modal="true" aria-label="Code alarme">
      <button class="xbtn press" data-act="closepad" aria-label="Fermer">${emIcon('close', 20, 'currentColor', 2)}</button>
      <div class="pad-left">
        <p class="eyebrow" data-ref="padEyebrow">Alarme</p>
        <h2 class="big" data-ref="padTitle">Armer la maison</h2>
        <p class="muted lg" data-ref="padSub"></p>
        <div class="modes" data-ref="padModes">
          <button class="mode press" data-act="mode" data-m="armed_away" data-ref="modeAway">Absent</button>
          <button class="mode press" data-act="mode" data-m="armed_night" data-ref="modeNight">Nuit</button>
        </div>
        <div class="pin" data-ref="pin" aria-live="polite">${dots}</div>
        <p class="pin-err" data-ref="padErr"></p>
      </div>
      <div class="keys" data-ref="keys">${keysHTML}</div>
      <div class="arm-choices" data-ref="armChoices" hidden>
        <button class="arm-tile arm-night press" data-act="mode" data-m="armed_night">
          <span class="arm-ico">${emIcon('moon', 56, 'currentColor', 1.6)}</span>
          <span class="arm-name">Nuit</span>
          <span class="arm-sub">Périmètre seulement</span>
        </button>
        <button class="arm-tile arm-away press" data-act="mode" data-m="armed_away">
          <span class="arm-ico">${emIcon('away', 56, 'currentColor', 1.6)}</span>
          <span class="arm-name">Absent</span>
          <span class="arm-sub">Toute la maison</span>
        </button>
      </div>
    </div>
  </div>

  <div class="overlay" data-ref="camOv" hidden>
    <div class="dialog camfull" role="dialog" aria-modal="true">
      <div class="camfull-media" data-ref="camMedia"></div>
      <div class="camfull-head">
        <span class="ringing" data-ref="camRing" hidden><span class="dot warm-bg"></span>On sonne à la porte</span>
        <p class="camfull-title" data-ref="camTitle"></p>
        <p class="muted" data-ref="camSub"></p>
      </div>
      <button class="xbtn xbtn-lg press" data-act="closecam" aria-label="Fermer">${emIcon('close', 22, 'currentColor', 2)}</button>
      <div class="camfull-actions">
        <button class="pill pill-ghost press" data-act="closecam">Retour</button>
      </div>
    </div>
  </div>

  <div class="overlay day-ov" data-ref="dayOv" hidden>
    <div class="dialog daybox" role="dialog" aria-modal="true" aria-label="Ma journée">
      <button class="xbtn press" data-act="closeday" aria-label="Fermer">${emIcon('close', 20, 'currentColor', 2)}</button>
      <div class="day-left">
        <p class="eyebrow" data-ref="dayDate"></p>
        <h2 class="day-hello" data-ref="dayHello"></h2>
        <div class="ribbon" data-ref="dayRibbon" aria-hidden="true"></div>
        <div class="day-events" data-ref="dayEvents"></div>
      </div>
      <div class="day-right">
        <div class="routes" data-ref="dayRoutes"></div>
        <div class="tesla" data-ref="dayTesla"></div>
      </div>
      <figure class="quote" data-ref="dayQuote"></figure>
    </div>
  </div>

  <div class="overlay" data-ref="callOv" hidden>
    <div class="dialog callbox" role="dialog" aria-modal="true" aria-label="Appel visio">
      <button class="xbtn press" data-act="hangup" aria-label="Fermer">${emIcon('close', 20, 'currentColor', 2)}</button>
      <div data-ref="callPick">
        <p class="eyebrow">Appel visio</p>
        <h2 class="big">Qui appeler ?</h2>
        <p class="muted lg">${tab ? 'Ça sonne sur l’iPhone ou la tablette, il suffit de répondre.' : 'Ça sonne sur l’iPhone, il suffit de répondre.'}</p>
        <div class="call-grid">${callTargets}</div>
      </div>
      <div class="call-in" data-ref="callIn" hidden>
        <p class="eyebrow">Appel entrant</p>
        <span class="avatar call-in-av" data-ref="callInAv"></span>
        <h2 class="big" data-ref="callInName"></h2>
        <p class="muted lg">vous appelle en visio</p>
        <div class="call-in-btns">
          <button class="pill pill-red press" data-act="declinein">${emIcon('hangup', 22, 'currentColor', 1.8)}Refuser</button>
          <button class="pill pill-green press" data-act="answerin">${emIcon('video', 22, 'currentColor', 1.8)}Décrocher</button>
        </div>
      </div>
      <div class="call-live" data-ref="callLive" hidden>
        <div class="call-frame" data-ref="callFrame"></div>
        <div class="call-bar"><span class="muted" data-ref="callText"></span><button class="pill pill-red press" data-act="hangup">${emIcon('hangup', 22, 'currentColor', 1.8)}Raccrocher</button></div>
      </div>
    </div>
  </div>

  <div class="overlay" data-ref="setOv" hidden>
    <div class="dialog setbox" role="dialog" aria-modal="true" aria-label="Réglages">
      <button class="xbtn press" data-act="closeset" aria-label="Fermer">${emIcon('close', 20, 'currentColor', 2)}</button>
      <p class="eyebrow">Réglages</p>
      <h2 class="big">Apparence</h2>
      <p class="muted lg">Le choix est gardé sur cet appareil.</p>
      <div class="theme-grid">
        <button class="theme-pick press" data-act="theme" data-t="nuit" data-ref="thNuit">
          <span class="th-prev th-nuit" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
          <b>Nuit</b><span>Verre dépoli et lueurs selon l’heure</span>
        </button>
        <button class="theme-pick press" data-act="theme" data-t="editorial" data-ref="thEd">
          <span class="th-prev th-ed" aria-hidden="true"><i>11:07</i><i></i><i></i><i></i><i></i><i></i><i></i></span>
          <b>Éditorial</b><span>Aplats colorés et grande typographie</span>
        </button>
      </div>
    </div>
  </div>

  <button class="idle" data-ref="idleOv" data-act="wake" aria-label="Réveiller l’écran" hidden>
    <span class="idle-glow" data-ref="idleGlow" aria-hidden="true"></span>
    <span class="idle-in">
      <span class="idle-time" data-ref="idleTime"></span>
      <span class="idle-date" data-ref="idleDate"></span>
      <span class="idle-alarm" data-ref="idleAlarm"><span class="dot" data-ref="idleDot"></span><span data-ref="idleAlarmTxt"></span></span>
    </span>
  </button>

  <div class="intrusion" data-ref="intrOv" hidden role="alertdialog" aria-label="Alerte intrusion">
    <div class="intr-flash" aria-hidden="true"></div>
    <div class="intr-in">
      <p class="intr-title">ALERTE INTRUSION</p>
      <p class="intr-sub" data-ref="intrSub">Agent en route</p>
      <button class="intr-lock press" data-act="intrpad" aria-label="Afficher le clavier pour désarmer">${emIcon('lock', 64, 'currentColor', 1.6)}<span>Désarmer</span></button>
    </div>
  </div>

${annHTML}
  <div class="toast" data-ref="toast" hidden></div>
 </div>
</div>`;

    this.$ = {};
    this.shadowRoot.querySelectorAll('[data-ref]').forEach((el) => { this.$[el.dataset.ref] = el; });
    this._viewport = this.$.viewport;
    this._timeOdo = new EmOdo(this.$.time);
    this._setOdo = new EmOdo(this.$.setp);

    if (!this._bound) {
      this._diagInit();
      // Réaction immédiate au toucher : l'action part au relâchement du doigt (pointerup) au lieu
      // d'attendre l'événement « click », que le navigateur de la tablette retarde (~300-500 ms).
      this.shadowRoot.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const el = e.target.closest && e.target.closest('[data-act]');
        this._tap = el ? { el, x: e.clientX, y: e.clientY, t: Date.now() } : null;
      });
      this.shadowRoot.addEventListener('pointerup', (e) => {
        const tp = this._tap; this._tap = null;
        if (!tp || e.pointerType === 'mouse') return;
        const el = e.target.closest && e.target.closest('[data-act]');
        if (el !== tp.el || el.disabled || Math.hypot(e.clientX - tp.x, e.clientY - tp.y) > 12 || Date.now() - tp.t > 900) return;
        this._skipClick = { el, t: Date.now() };
        this._onClick({ target: el });
      });
      this.shadowRoot.addEventListener('pointercancel', () => { this._tap = null; });
      this.shadowRoot.addEventListener('click', (e) => {
        const sk = this._skipClick;
        if (sk && Date.now() - sk.t < 800) { this._skipClick = null; return; }
        this._onClick(e);
      });
      this._bound = true;
    }
    if (this._ro) this._ro.disconnect();
    this._ro = new ResizeObserver(() => this._fit());
    this._ro.observe(this._viewport);

    [0, 1, 2].forEach((i) => { const im = this.$['camimg' + i]; if (im) im.addEventListener('error', () => this._camFallback(i)); });
    // Onglets du mode téléphone
    const tabs = { '.clock': 'maison', '.alarm': 'maison', '.scenes': 'maison', '.covers': 'maison', '.thermo': 'maison', '.energy': 'maison', '.weather': 'maison', '.tempo': 'maison', '.cams': 'cameras' };
    Object.entries(tabs).forEach(([sel, t]) => { const el = this.shadowRoot.querySelector('.grid ' + sel); if (el) el.dataset.tabs = t; });
    let savedTab = 'maison';
    try { savedTab = localStorage.getItem('ecran-mural-tab') || 'maison'; } catch (e) { /* noop */ }
    this._setTab(savedTab, true);
    this._buildTicks();
    this._applyTheme();
    this._built = true;
    this._tickClock();
  }

  /* Thème : « nuit » (verre dépoli) ou « editorial » (aplats colorés). Choix gardé par appareil. */
  _theme() {
    let t = null;
    try { t = localStorage.getItem('ecran-mural-theme'); } catch (e) { /* noop */ }
    t = t || this._config.theme || 'nuit';
    return t === 'editorial' ? 'editorial' : 'nuit';
  }

  _applyTheme() {
    const ed = this._theme() === 'editorial';
    if (ed) emLoadFonts();
    const base = this._lite ? emLiteCss(EM_CSS) + EM_LITE_CSS : EM_CSS;
    const css = base + (ed ? EM_ED_CSS : '');
    if (this.$.css.textContent !== css) this.$.css.textContent = css;
    this.$.viewport.classList.toggle('ed', ed);
    this.$.thNuit.classList.toggle('on', !ed);
    this.$.thEd.classList.toggle('on', ed);
    if (this._built && this._hass) { this._updateTempo(); this._renderWeather(); }
  }

  _setTheme(t) {
    try { localStorage.setItem('ecran-mural-theme', t); } catch (e) { /* noop */ }
    this._applyTheme();
  }

  _buildTicks() {
    const lo = 15, hi = 28, cx = 100, cy = 100;
    let d = '';
    for (let t = lo; t <= hi; t++) {
      const a = (135 + 270 * (t - lo) / (hi - lo)) * Math.PI / 180;
      const r1 = t % 5 === 0 ? 62 : 66, r2 = 71;
      d += `M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}`;
    }
    this.$.ticks.setAttribute('d', d);
  }

  _isMobile() {
    const l = this._config.layout || 'auto';
    if (l === 'mobile') return true;
    if (l === 'wall') return false;
    return (this.clientWidth || window.innerWidth) < 760;
  }

  _fit() {
    const vp = this._viewport;
    if (!vp) return;
    const mobile = this._isMobile();
    if (vp.classList.contains('mobile') !== mobile) vp.classList.toggle('mobile', mobile);
    if (this.$.wchart && this._forecast && Math.round(this.$.wchart.clientWidth) !== this._wW) this._renderWeather();
    if (mobile) { this.$.stage.style.transform = 'none'; return; }
    const w = vp.clientWidth, h = vp.clientHeight;
    if (!w || !h) return;
    const s = Math.min(w / EM_W, h / EM_H);
    const x = (w - EM_W * s) / 2, y = (h - EM_H * s) / 2;
    this.$.stage.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  }

  /* ------------------------------------------------------------------ */
  /* Abonnements asynchrones                                             */
  /* ------------------------------------------------------------------ */

  async _initAsync() {
    if (this._initDone || !this._hass || !this.isConnected) return;
    this._initDone = true;
    this._unsubs = [];
    const c = this._config;
    const conn = this._hass.connection;
    if (c.weather && this._hass.states[c.weather]) {
      try {
        const un = await conn.subscribeMessage((msg) => { this._forecast = msg.forecast || []; this._renderWeather(); },
          { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: c.weather });
        this._unsubs.push(un);
      } catch (e) { this._forecast = []; this._renderWeather(); }
    }
    // Home Assistant n'autorise l'abonnement aux événements (netatmo_event, ecran_mural_*) qu'aux administrateurs.
    // Les autres comptes (la tablette) reçoivent la sonnette, les visages et le décroché par input_text.ecran_mural_signal
    // (voir _checkSignal) : on ne tente pas l'abonnement, qui serait refusé et remplirait le journal d'erreurs.
    const admin = !!(this._hass.user && this._hass.user.is_admin);
    if (c.doorbell_camera && admin) {
      try {
        const un = await conn.subscribeEvents((ev) => {
          const d = (ev.data && ev.data.data) || {};
          const push = String(d.push_type || ev.data.push_type || '');
          if (/NDB/i.test(push) && /incoming_call|rtc/i.test(push + (d.type || ''))) this._doorbell();
        }, 'netatmo_event');
        this._unsubs.push(un);
        const un2 = await conn.subscribeEvents(() => this._doorbell(), 'ecran_mural_sonnette');
        this._unsubs.push(un2);
        const un3 = await conn.subscribeEvents((ev) => this._showVisitor((ev.data && ev.data.texte) || ''), 'ecran_mural_visage');
        this._unsubs.push(un3);
      } catch (e) { /* netatmo absent */ }
    }
    if (admin) try {
      const un = await conn.subscribeEvents(() => { this._ringing = false; clearTimeout(this._ringTimer); if (this.$ && this.$.callText && !this.$.callOv.hidden) this.$.callText.textContent = 'En ligne'; }, 'ecran_mural_decroche');
      this._unsubs.push(un);
    } catch (e) { /* noop */ }
    this._loadWeatherHistory();
    this._loadEnergy();
    clearInterval(this._energyTimer);
    // Les compteurs (Linky, Gazpar, Iléo) ne remontent qu'une fois par jour : rechargement toutes les 24 h.
    this._energyTimer = setInterval(() => this._loadEnergy(), (Number(this._config.energy_refresh_hours) || 24) * 3600 * 1000);
    this._refreshCams();
  }

  _unsubAll() {
    (this._unsubs || []).forEach((u) => { try { u(); } catch (e) { /* noop */ } });
    this._unsubs = [];
    this._initDone = false;
  }

  /* ------------------------------------------------------------------ */
  /* Mise à jour à chaque changement d'état                              */
  /* ------------------------------------------------------------------ */

  _st(id) { return id && this._hass ? this._hass.states[id] : undefined; }

  _update() {
    if (!this.$) return;
    this._updateMoment();
    this._updateAlarm();
    this._updateDoors();
    this._updateOutdoor();
    this._updateThermo();
    this._updateTempo();
    this._updateScenes();
    this._updateGarage();
    this._updateCams();
    if (this._isMobile && this._isMobile()) { this._updateSecurity(); this._updateCamTools(); this._scheduleSys(); this._journalOnChange(); }
  }

  _moment() {
    const m = this._config.moment;
    if (m && m !== 'auto') return m;
    const h = new Date().getHours();
    return h < 6 || h >= 21 ? 'nuit' : h < 10 ? 'matin' : h < 18 ? 'jour' : 'soir';
  }

  _updateMoment() {
    const pal = {
      nuit: ['#05070E', 'rgba(242,150,60,0.20)', 'rgba(60,80,200,0.34)', 'rgba(120,70,190,0.18)'],
      matin: ['#0B0E15', 'rgba(255,165,120,0.28)', 'rgba(120,175,255,0.26)', 'rgba(255,210,150,0.14)'],
      jour: ['#0C1017', 'rgba(242,181,68,0.18)', 'rgba(100,170,255,0.34)', 'rgba(80,200,190,0.14)'],
      soir: ['#0A0910', 'rgba(255,120,70,0.30)', 'rgba(130,80,210,0.30)', 'rgba(242,181,68,0.16)']
    }[this._moment()];
    const sc0 = (this._config.scenes || [])[this._activeScene()];
    const key = this._moment() + '|' + (sc0 && sc0.tint || '');
    if (this._momentKey === key) return;
    this._momentKey = key;
    this.$.stage.style.background = pal[0];
    this.$.viewport.style.background = pal[0];
    this.$.b1.style.background = `radial-gradient(circle, ${pal[1]} 0%, transparent 62%)`;
    this.$.b2.style.background = `radial-gradient(circle, ${pal[2]} 0%, transparent 62%)`;
    this.$.b3.style.background = `radial-gradient(circle, ${pal[3]} 0%, transparent 65%)`;
    const sc = (this._config.scenes || [])[this._activeScene()];
    const tint = sc && sc.tint ? sc.tint : 'transparent';
    this.$.tint.style.background = tint;
  }

  _alarmInfo() {
    const s = this._st(this._config.alarm);
    const state = s ? s.state : 'unavailable';
    const map = {
      disarmed: { label: 'Désarmée', sub: 'Appuyer pour armer', action: 'Armer', bg: 'rgba(61,214,140,0.12)', border: '#3DD68C', fg: '#3DD68C', glow: 'rgba(61,214,140,0.35)', title: '#F2F1EE', halo: null, ring: false },
      arming: { label: 'Armement…', sub: 'Vous pouvez sortir', action: 'Annuler', bg: 'rgba(242,181,68,0.16)', border: '#F2B544', fg: '#F2B544', glow: 'rgba(242,181,68,0.5)', title: '#F2B544', halo: 'rgba(242,181,68,0.22)', ring: true },
      armed_away: { label: 'Absent', sub: 'Délai d’entrée · sirène active', action: 'Désarmer', bg: '#FF6B4A', border: '#FF6B4A', fg: '#1A0B07', glow: 'rgba(255,107,74,0.75)', title: '#FF8A6E', halo: 'rgba(255,107,74,0.30)', ring: true },
      armed_night: { label: 'Nuit', sub: 'Périmètre protégé · intérieur libre', action: 'Désarmer', bg: '#8B9CFF', border: '#8B9CFF', fg: '#0D1030', glow: 'rgba(139,156,255,0.75)', title: '#A9B5FF', halo: 'rgba(139,156,255,0.28)', ring: true },
      armed_home: { label: 'Présence', sub: 'Périmètre protégé', action: 'Désarmer', bg: '#8B9CFF', border: '#8B9CFF', fg: '#0D1030', glow: 'rgba(139,156,255,0.75)', title: '#A9B5FF', halo: 'rgba(139,156,255,0.28)', ring: true },
      armed_vacation: { label: 'Vacances', sub: 'Maison protégée', action: 'Désarmer', bg: '#FF6B4A', border: '#FF6B4A', fg: '#1A0B07', glow: 'rgba(255,107,74,0.75)', title: '#FF8A6E', halo: 'rgba(255,107,74,0.30)', ring: true },
      pending: { label: 'Ouverture détectée', sub: 'Désarmez maintenant', action: 'Désarmer', bg: '#F2B544', border: '#F2B544', fg: '#1A1305', glow: 'rgba(242,181,68,0.85)', title: '#F2B544', halo: 'rgba(242,181,68,0.40)', ring: true },
      triggered: { label: 'ALARME', sub: 'Intrusion détectée', action: 'Désarmer', bg: '#E5484D', border: '#E5484D', fg: '#FFFFFF', glow: 'rgba(229,72,77,0.9)', title: '#FF6B6E', halo: 'rgba(229,72,77,0.50)', ring: true }
    };
    return Object.assign({ state }, map[state] || { label: 'Indisponible', sub: 'Alarmo ne répond pas', action: '–', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.2)', fg: '#A3A6AD', glow: 'transparent', title: '#A3A6AD', halo: null, ring: false });
  }

  _updateAlarm() {
    const a = this._alarmInfo();
    const b = this.$.alarmBtn;
    this.$.stage.dataset.alarm = a.state;
    b.style.background = a.bg;
    b.style.borderColor = a.border;
    b.style.color = a.fg;
    b.style.boxShadow = `0 0 70px -10px ${a.glow}, inset 0 1px 0 rgba(255,255,255,0.25)`;
    b.setAttribute('aria-label', `${a.action} l’alarme`);
    this.$.alarmRing.style.display = a.ring ? 'block' : 'none';
    this.$.alarmRing.style.borderColor = a.bg;
    this.$.alarmAction.textContent = a.action;
    this.$.alarmLabel.textContent = a.label;
    this.$.alarmLabel.style.color = a.title;
    this.$.alarmSub.textContent = a.state === 'disarmed' ? this._openSummary() : a.sub;
    this.$.halo.style.opacity = a.halo ? '1' : '0';
    if (a.halo) this.$.halo.style.boxShadow = `inset 0 0 180px 20px ${a.halo}`;
    this.$.halo.classList.toggle('fast', a.state === 'triggered' || a.state === 'pending');
    this.$.idleAlarmTxt.textContent = `Alarme · ${a.label}`;
    this.$.idleAlarm.style.color = a.title;
    this.$.idleDot.style.background = a.border;
    this.$.idleDot.style.boxShadow = `0 0 10px ${a.border}`;
    if (a.state === 'pending' && this._prevAlarm !== 'pending') { this._wake(); this._openPad(); }
    if (a.state === 'triggered' && this._prevAlarm !== 'triggered') {
      this._wake();
      if (this._isMobile()) this._openPad();
      else { this._closePad(); this.$.intrOv.hidden = false; }
    }
    if (a.state !== 'triggered' && !this.$.intrOv.hidden) this.$.intrOv.hidden = true;
    if (this._prevAlarm && this._prevAlarm !== a.state && this._state.pad && a.state === 'disarmed' && this._prevAlarm !== 'disarmed') this._closePad();
    this._beepFor(a.state);
    this._countdown(a);
    this._prevAlarm = a.state;
    if (this._state.pad && !this._submitting) this._renderPad();
  }

  /* Décompte pendant l'armement (temps pour sortir) et le délai d'entrée. */
  _countdown(a) {
    const s = this._st(this._config.alarm);
    const active = (a.state === 'arming' || a.state === 'pending') && s && Number(s.attributes.delay) > 0;
    if (!active) {
      if (this._cdTimer) { clearInterval(this._cdTimer); this._cdTimer = null; }
      this.$.alarmBtn.classList.remove('counting');
      return;
    }
    const end = Date.parse(s.last_changed) + Number(s.attributes.delay) * 1000;
    if (this._cdEnd === end && this._cdTimer) return;
    this._cdEnd = end;
    clearInterval(this._cdTimer);
    const tick = () => {
      const left = Math.max(0, Math.ceil((this._cdEnd - Date.now()) / 1000));
      const cur = this._alarmInfo();
      if (cur.state !== 'arming' && cur.state !== 'pending') return;
      this.$.alarmAction.textContent = `${left}`;
      this.$.alarmBtn.classList.add('counting');
      this.$.alarmSub.textContent = `${cur.sub} · ${left} s`;
      if (this.$.idleAlarmTxt) this.$.idleAlarmTxt.textContent = `Alarme · ${cur.label} ${left} s`;
      if (this._state.pad && this.$.padEyebrow) this.$.padEyebrow.textContent = `Alarme · ${cur.label} · ${left} s`;
    };
    tick();
    this._cdTimer = setInterval(tick, 250);
  }

  _openSummary() {
    const doors = this._config.doors || [];
    const open = doors.filter((d) => { const s = this._st(d.entity); return s && s.state === (d.open_state || 'on'); });
    if (!doors.length) return 'Appuyer pour armer';
    if (!open.length) return 'Toutes les ouvertures sont fermées';
    return `Ouvert : ${open.map((d) => d.name).join(', ')}`;
  }

  _updateDoors() {
    (this._config.doors || []).forEach((d, i) => {
      const el = this.$['door' + i];
      if (!el) return;
      const s = this._st(d.entity);
      const dot = el.querySelector('.dot');
      if (!s || s.state === 'unavailable' || s.state === 'unknown') { dot.style.background = '#6B6F78'; dot.style.boxShadow = 'none'; el.title = 'Indisponible'; return; }
      const open = s.state === (d.open_state || 'on');
      const col = open ? '#FF6B4A' : '#3DD68C';
      dot.style.background = col;
      dot.style.boxShadow = `0 0 8px ${col}`;
      el.classList.toggle('chip-open', open);
      el.title = open ? 'Ouvert' : 'Fermé';
    });
  }

  _updateOutdoor() {
    const c = this._config;
    let t = null, feel = null;
    const os = this._st(c.outdoor_temperature);
    if (os && !isNaN(parseFloat(os.state))) t = parseFloat(os.state);
    const w = this._st(c.weather);
    if (w) {
      if (t == null && w.attributes.temperature != null) t = w.attributes.temperature;
      if (w.attributes.apparent_temperature != null) feel = w.attributes.apparent_temperature;
    }
    this.$.outT.textContent = t == null ? '–' : `${emFr(t, 1)}°`;
    this.$.outF.textContent = feel == null ? 'Extérieur' : `Extérieur · ressenti ${emFr(feel, 0)}°`;
  }

  _updateThermo() {
    const tc = this._config.thermostat;
    const s = tc ? this._st(tc.entity) : null;
    const lo = 15, hi = 28;
    const frac = (t) => Math.min(1, Math.max(0, (t - lo) / (hi - lo)));
    if (!s || s.state === 'unavailable') {
      this._setOdo.set('–');
      this.$.curT.textContent = tc ? 'Thermostat indisponible' : 'Netatmo non connecté';
      this.$.thermoStatus.textContent = 'Inactif';
      this.$.arc.setAttribute('stroke-dasharray', '0 527.79');
      this.$.cur.style.display = 'none';
      this.$.thermoGlow.style.opacity = '0';
      return;
    }
    const cur = parseFloat(s.attributes.current_temperature);
    if (this._pendingSetpoint != null && this._pendingSince && (Math.abs(parseFloat(s.attributes.temperature) - this._pendingSetpoint) < 0.05 || Date.now() - this._pendingSince > 180000)) { this._pendingSetpoint = null; this._pendingSince = null; }
    const sp = this._pendingSetpoint != null ? this._pendingSetpoint : parseFloat(s.attributes.temperature);
    const heating = s.attributes.hvac_action === 'heating' || (!isNaN(sp) && !isNaN(cur) && sp > cur + 0.2 && s.state !== 'off');
    this._setOdo.set(isNaN(sp) ? '–' : `${emFr(sp, 1)}°`);
    this.$.curT.textContent = isNaN(cur) ? '' : `Intérieur ${emFr(cur, 1)}°`;
    this.$.thermoStatus.textContent = s.state === 'off' ? 'Arrêt' : heating ? 'En chauffe' : 'Stable';
    this.$.thermoChip.classList.toggle('chip-warm', heating);
    this.$.thermoGlow.style.opacity = heating ? '1' : '0';
    this.$.tUp.classList.toggle('tbtn-warm', heating);
    this.$.arc.setAttribute('stroke-dasharray', `${(395.84 * frac(isNaN(sp) ? lo : sp)).toFixed(2)} 527.79`);
    if (!isNaN(cur)) {
      const a = (135 + 270 * frac(cur)) * Math.PI / 180;
      this.$.cur.style.display = '';
      this.$.cur.setAttribute('cx', (100 + 84 * Math.cos(a)).toFixed(1));
      this.$.cur.setAttribute('cy', (100 + 84 * Math.sin(a)).toFixed(1));
    } else this.$.cur.style.display = 'none';
  }

  _tempoColor(v) {
    const s = String(v || '').toLowerCase();
    if (this._theme() === 'editorial') {
      if (/bleu|blue/.test(s)) return ['Bleu', '#2F2DB8', '#2F2DB8', '#FFFFFF', '#FFFFFF'];
      if (/blanc|white/.test(s)) return ['Blanc', '#EFE8CF', '#EFE8CF', '#11131A', '#11131A'];
      if (/rouge|red/.test(s)) return ['Rouge', '#E5484D', '#E5484D', '#FFFFFF', '#FFFFFF'];
      return ['–', 'rgba(255,255,255,0.05)', 'transparent', '#A2A8BF', '#5B6178'];
    }
    if (/bleu|blue/.test(s)) return ['Bleu', 'rgba(76,128,255,0.12)', 'rgba(76,128,255,0.35)', '#A9C3FF', '#4C80FF'];
    if (/blanc|white/.test(s)) return ['Blanc', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.30)', '#F2F1EE', '#F2F1EE'];
    if (/rouge|red/.test(s)) return ['Rouge', 'rgba(229,72,77,0.11)', 'rgba(229,72,77,0.35)', '#FF9EA1', '#E5484D'];
    return ['–', 'rgba(255,255,255,0.04)', 'rgba(255,255,255,0.10)', '#A3A6AD', '#6B6F78'];
  }

  _updateTempo() {
    const t = this._config.tempo || {};
    [t.today, t.tomorrow].forEach((id, i) => {
      const s = this._st(id);
      const c = this._tempoColor(s ? s.state : null);
      const tile = this.$['tempo' + i];
      tile.style.background = c[1];
      tile.style.borderColor = c[2];
      tile.style.color = c[3];
      const ed = this._theme() === 'editorial';
      tile.style.boxShadow = c[0] === '–' || ed ? 'none' : `0 0 30px -12px ${c[4]}`;
      const dot = tile.querySelector('.tdot');
      dot.style.background = c[4];
      dot.style.boxShadow = c[0] === '–' || ed ? 'none' : `0 0 10px ${c[4]}`;
      this.$['tempo' + i + 'v'].textContent = c[0];
    });
  }

  _updateScenes() {
    (this._config.scenes || []).slice(0, 3).forEach((s, i) => {
      const el = this.$['scene' + i];
      if (!el) return;
      const on = this._activeScene() === i;
      el.classList.toggle('scene-on', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  _camIndex(entity) { return Math.max(0, (this._config.cameras || []).findIndex((c) => c.entity === entity)); }

  /* Mode confidentialité (ex. Reolink) : `privacy: switch.xxx`, image floutée facultative `privacy_image: /local/...` */
  _camPrivate(cam) { const p = cam && cam.privacy && this._st(cam.privacy); return !!(p && p.state === 'on'); }

  _updateCams() {
    (this._config.cameras || []).slice(0, 3).forEach((cam, i) => {
      const s = this._st(cam.entity);
      const img = this.$['camimg' + i];
      const empty = this.$['camempty' + i];
      if (!img) return;
      const priv = this._camPrivate(cam), ov = this.$['campriv' + i];
      if (ov) {
        if (priv && ov.hidden) {
          const bg = this.$['camprivbg' + i];
          const src = cam.privacy_image ? `${cam.privacy_image}${cam.privacy_image.includes('?') ? '&' : '?'}_=${Math.floor(Date.now() / 60000)}` : img.src;
          bg.style.backgroundImage = src ? `url("${src}")` : '';
          if (this._liveThumb && this._liveThumb[i]) { const l = this.$['camlive' + i]; if (l) l.innerHTML = ''; }
        }
        ov.hidden = !priv;
        ov.parentElement.classList.toggle('cam-off', priv);
        if (priv) return;
      }
      const ok = s && s.state !== 'unavailable' && s.attributes.entity_picture;
      if (!ok) { img.style.display = 'none'; empty.style.display = ''; }
      else if (!img.src) this._refreshCam(i);
    });
  }

  _refreshCams() { if (document.hidden) return; if (this._state && this._state.pad) return; if (this.$ && this.$.callOv && !this.$.callOv.hidden) return; (this._config && this._config.cameras || []).slice(0, 3).forEach((_, i) => this._refreshCam(i)); }

  /* Image fixe indisponible (ex. Netatmo extérieure) : vignette en direct, coupée pendant la veille. */
  _camFallback(i) {
    const cam = (this._config.cameras || [])[i];
    const s = cam && this._st(cam.entity);
    const img = this.$['camimg' + i], empty = this.$['camempty' + i], live = this.$['camlive' + i];
    img.style.display = 'none';
    const canStream = cam.live_thumb && s && (s.attributes.supported_features & 2) && customElements.get('ha-camera-stream');
    if (!canStream) { empty.style.display = ''; empty.lastElementChild.textContent = 'Image indisponible · touchez pour le direct'; return; }
    this._liveThumb = this._liveThumb || {};
    this._liveThumb[i] = true;
    this._startLiveThumb(i);
  }

  _startLiveThumb(i) {
    const cam = (this._config.cameras || [])[i];
    const s = cam && this._st(cam.entity);
    const live = this.$['camlive' + i], empty = this.$['camempty' + i];
    if (!live || !s || this._state.idle || this._state.pad) return;
    empty.style.display = 'none';
    if (live.firstChild) return;
    const st = document.createElement('ha-camera-stream');
    st.hass = this._hass; st.stateObj = s; st.muted = true; st.controls = false; st.className = 'stream';
    live.appendChild(st);
    empty.style.display = 'none';
    this.$['camtime' + i].textContent = '';
  }

  _stopLiveThumbs() { [0, 1, 2].forEach((i) => { const l = this.$ && this.$['camlive' + i]; if (l) l.innerHTML = ''; }); }

  _refreshCam(i) {
    const cam = (this._config.cameras || [])[i];
    const s = cam && this._st(cam.entity);
    const img = this.$ && this.$['camimg' + i];
    if (this._camPrivate(cam)) return;
    if (this._liveThumb && this._liveThumb[i]) { this._startLiveThumb(i); return; }
    if (!img || !s || !s.attributes.entity_picture || this._state.idle) return;
    // Sonnette sur transformateur : on la sollicite moins (1 image/min par défaut) pour ne pas la surcharger.
    const every = (cam.refresh != null ? cam.refresh : (cam.entity === this._config.doorbell_camera ? 60 : 10)) * 1000;
    this._camLast = this._camLast || {};
    if (img.src && Date.now() - (this._camLast[i] || 0) < every - 500) return;
    this._camLast[i] = Date.now();
    const url = s.attributes.entity_picture;
    img.src = `${url}${url.includes('?') ? '&' : '?'}_=${Date.now()}`;
    const d = new Date();
    this.$['camtime' + i].textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  /* ------------------------------------------------------------------ */
  /* Horloge, météo, énergie                                             */
  /* ------------------------------------------------------------------ */

  _tickClock() {
    if (document.hidden) return;
    if (!this.$) return;
    const d = new Date();
    const t = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    let date = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    date = date.charAt(0).toUpperCase() + date.slice(1);
    this._timeOdo.set(t);
    this.$.time.setAttribute('aria-label', `${t} · Ma journée`);
    this.$.date.textContent = date;
    this.$.idleTime.textContent = t;
    const out = this.$.outT.textContent;
    this.$.idleDate.textContent = out && out !== '–' ? `${date} · ${out} dehors` : date;
    if (this._lastHour !== d.getHours()) { this._lastHour = d.getHours(); if (this._hass) { this._updateMoment(); this._loadWeatherHistory(); } }
  }

  /* Fenêtre fixe 6h → minuit : aujourd'hui (demain à partir de 21h). Heures passées = historique, à venir = prévisions. */
  _weatherDay() {
    // Axe fixe : aujourd'hui, de 6h à minuit.
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  async _loadWeatherHistory() {
    const c = this._config;
    if (!c.weather || !this._hass) return;
    const now = new Date();
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 5);
    if (now <= start) { this._wHist = {}; return; }
    try {
      const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: now.toISOString(), entity_ids: [c.weather], minimal_response: false, no_attributes: false, significant_changes_only: false });
      const list = (r && r[c.weather]) || [];
      const pts = list.map((x) => ({ t: (x.lu || x.lc || 0) * 1000, v: x.a && x.a.temperature != null ? Number(x.a.temperature) : null, c: x.s })).filter((x) => x.v != null);
      const out = {};
      const cond = {};
      for (let h = 6; h <= 24; h++) {
        const t = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h).getTime();
        if (t > now.getTime()) break;
        let v = null;
        let cc = null;
        pts.forEach((p) => { if (p.t <= t) { v = p.v; cc = p.c; } });
        if (v != null) out[t] = v;
        if (cc) cond[t] = cc;
      }
      this._wHist = out;
      this._wHistCond = cond;
    } catch (e) { this._wHist = this._wHist || {}; }
    this._renderWeather();
  }

  _renderWeather() {
    const svg = this.$.wchart;
    const day = this._weatherDay();
    const now = Date.now();
    const isToday = day.getDate() === new Date().getDate();
    this.$.wTitle.textContent = 'Aujourd’hui';
    const fcMap = {};
    (this._forecast || []).forEach((f) => { const t = new Date(f.datetime); t.setMinutes(0, 0, 0); fcMap[t.getTime()] = f; });
    const hist = this._wHist || {};
    const slots = [];
    for (let h = 6; h <= 24; h++) {
      const t = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h).getTime();
      const f = fcMap[t];
      const past = t + 3600000 <= now;
      let temp = f ? Number(f.temperature) : (hist[t] != null ? hist[t] : null);
      if (temp == null && !f && t <= now + 3600000) {
        const cur = this._st(this._config.weather);
        if (cur && t > now - 3600000) temp = Number(cur.attributes.temperature);
      }
      let cond = f ? f.condition : (this._wHistCond || {})[t];
      if (!cond && t <= now + 3600000 && t > now - 3600000) { const cur = this._st(this._config.weather); if (cur) cond = cur.state; }
      slots.push({ h, t, temp, cond, rain: f ? Number(f.precipitation || 0) : null, past: past && !f });
    }
    const known = slots.filter((x) => x.temp != null);
    if (known.length < 2) {
      svg.innerHTML = '<text x="124" y="58" class="svgt" text-anchor="middle">Prévisions indisponibles</text>';
      this.$.wicons.innerHTML = '';
      this.$.rain.innerHTML = '';
      this.$.axis.innerHTML = '';
      this.$.wmax.textContent = '';
      this.$.wmin.textContent = '';
      this.$.rainTotal.textContent = '';
      return;
    }
    const curSt = this._st(this._config.weather);
    const curT = curSt && curSt.attributes.temperature != null ? Number(curSt.attributes.temperature) : null;
    const temps = known.map((x) => x.temp).concat(isToday && curT != null ? [curT] : []);
    const tmin = Math.min(...temps), tmax = Math.max(...temps);
    const span = Math.max(1, tmax - tmin);
    // Largeur réelle du graphique : 6h collé à gauche, minuit collé à droite, comme les précipitations.
    const W = Math.max(160, Math.round(svg.clientWidth || 248));
    if (svg.getAttribute('viewBox') !== `0 0 ${W} 108`) svg.setAttribute('viewBox', `0 0 ${W} 108`);
    this._wW = W;
    const x0 = 0, x1 = W, yT = 22, yB = 86, n = slots.length - 1;
    const LX = (x) => Math.min(W - 10, Math.max(10, x));
    const X = (i) => x0 + i * (x1 - x0) / n;
    const Y = (v) => yT + (tmax - v) / span * (yB - yT);
    const idx = slots.map((x, i) => (x.temp != null ? i : -1)).filter((i) => i >= 0);
    const iMax = idx.find((i) => slots[i].temp === tmax), iMin = idx.find((i) => slots[i].temp === tmin);
    const nowX = isToday && now > slots[0].t && now < slots[n].t ? x0 + ((now - slots[0].t) / (slots[n].t - slots[0].t)) * (x1 - x0) : null;
    const nowTemp = nowX != null ? curT : null;
    const P = (i) => [X(i), Y(slots[i].temp)];
    const nowPt = nowX != null && nowTemp != null ? [nowX, Y(nowTemp)] : null;
    let pastPts = idx.filter((i) => slots[i].t <= now).map(P);
    let futPts = idx.filter((i) => slots[i].t > now).map(P);
    if (nowPt) { pastPts = pastPts.concat([nowPt]); futPts = [nowPt].concat(futPts); } else if (pastPts.length && futPts.length) futPts.unshift(pastPts[pastPts.length - 1]);
    const line = (arr) => arr.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
    svg.innerHTML = `${futPts.length > 1 ? `<polygon points="${line(futPts)} ${futPts[futPts.length - 1][0].toFixed(1)},96 ${futPts[0][0].toFixed(1)},96" fill="rgba(242,181,68,0.08)"></polygon>` : ''}
      ${pastPts.length > 1 ? `<polyline points="${line(pastPts)}" fill="none" stroke="rgba(242,181,68,0.45)" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" stroke-linejoin="round"></polyline>` : ''}
      ${futPts.length > 1 ? `<polyline points="${line(futPts)}" fill="none" stroke="#F2B544" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></polyline>` : ''}
      ${nowX != null ? `<line x1="${nowX.toFixed(1)}" x2="${nowX.toFixed(1)}" y1="14" y2="96" stroke="rgba(255,255,255,0.22)" stroke-width="1" stroke-dasharray="2 3"></line>` : ''}
      ${nowPt ? `<circle cx="${nowPt[0].toFixed(1)}" cy="${nowPt[1].toFixed(1)}" r="8" fill="rgba(255,255,255,0.18)"></circle><circle cx="${nowPt[0].toFixed(1)}" cy="${nowPt[1].toFixed(1)}" r="4.5" fill="#F2F1EE"></circle>` : ''}
      <circle cx="${X(iMax).toFixed(1)}" cy="${Y(tmax).toFixed(1)}" r="4.5" fill="#F2B544"></circle>
      <text x="${LX(X(iMax)).toFixed(1)}" y="${(Y(tmax) - 9).toFixed(1)}" fill="#F2B544" class="svgt" text-anchor="middle">${emFr(tmax, 0)}°</text>
      <circle cx="${X(iMin).toFixed(1)}" cy="${Y(tmin).toFixed(1)}" r="4.5" fill="#7FB0FF"></circle>
      <text x="${LX(X(iMin)).toFixed(1)}" y="${(Y(tmin) + 18).toFixed(1)}" fill="#7FB0FF" class="svgt" text-anchor="middle">${emFr(tmin, 0)}°</text>`;
    svg.setAttribute('aria-label', `Température de 6 heures à minuit, maximum ${emFr(tmax, 0)} degrés, minimum ${emFr(tmin, 0)} degrés`);
    this.$.wmax.textContent = `↑ ${emFr(tmax, 0)}°`;
    this.$.wmin.textContent = `↓ ${emFr(tmin, 0)}°`;
    const bars = slots.slice(0, n);
    const rmax = Math.max(0.8, ...bars.map((x) => x.rain || 0));
    this.$.rain.innerHTML = bars.map((x) => {
      const v = x.rain;
      const bg = v == null ? 'rgba(255,255,255,0.04)' : v > 0 ? '#7FB0FF' : 'rgba(255,255,255,0.08)';
      return `<span style="height:${Math.max(3, Math.round((v || 0) / rmax * 56))}px;background:${bg}"></span>`;
    }).join('');
    const tot = bars.reduce((a, x) => a + (x.rain || 0), 0);
    this.$.rainTotal.textContent = `${emFr(tot, 1)} mm`;
    this.$.axis.innerHTML = ['6h', '12h', '18h', '24h'].map((l) => `<span>${l}</span>`).join('');
    this.$.wicons.innerHTML = slots.map((x, i) => (x.h % 2 === 0 && x.h < 24 && x.cond ? `<span style="left:${(X(i) / W * 100).toFixed(2)}%;opacity:${x.past ? 0.45 : 1}" title="${x.h}h">${emWeatherIcon(x.cond, x.h)}</span>` : '')).join('');
  }

  async _statChange(id, period) {
    const msg = { type: 'recorder/statistic_during_period', statistic_id: id, types: ['change'] };
    if (period.calendar) msg.calendar = period.calendar;
    if (period.fixed) msg.fixed_period = period.fixed;
    const r = await this._hass.callWS(msg);
    return r && r.change != null ? r.change : null;
  }

  async _loadEnergy() {
    // En veille ou écran éteint : on reporte au réveil.
    if (this._state && this._state.idle || document.hidden) { this._energyStale = true; return; }
    this._energyLoaded = Date.now();
    const list = (this._config.energy || []).slice(0, 3);
    if (!list.length || !this._hass) { this._renderEnergy(); return; }
    const now = new Date();
    const lastYear = new Date(now); lastYear.setFullYear(now.getFullYear() - 1);
    const monthStartLY = new Date(lastYear.getFullYear(), lastYear.getMonth(), 1);
    const yearStartLY = new Date(lastYear.getFullYear(), 0, 1);
    const weekAgo = new Date(now); weekAgo.setDate(now.getDate() - 7); weekAgo.setHours(0, 0, 0, 0);
    const res = [];
    for (const e of list) {
      const stat = e.statistic || e.entity;
      const r = { month: null, year: null, monthLY: null, yearLY: null, days: [] };
      if (e.source === 'gazpar') {
        const a = (this._st(e.entity || 'sensor.gazpar') || {}).attributes || {};
        const kwh = (x) => (x && x.energy_kwh != null ? Number(x.energy_kwh) : null);
        const monthly = a.monthly || [], yearly = a.yearly || [], daily = a.daily || [];
        const pad = (n) => String(n).padStart(2, '0');
        const mKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-01`;
        const mKeyLY = `${now.getFullYear() - 1}-${pad(now.getMonth() + 1)}-01`;
        r.month = kwh(monthly.find((x) => x.start_date === mKey));
        r.year = kwh(yearly.find((x) => String(x.time_period) === String(now.getFullYear())));
        const ly = kwh(monthly.find((x) => x.start_date === mKeyLY));
        if (ly != null) r.monthLY = ly * now.getDate() / new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const yly = kwh(yearly.find((x) => String(x.time_period) === String(now.getFullYear() - 1)));
        if (yly != null) r.yearLY = yly * ((now - new Date(now.getFullYear(), 0, 1)) / 31536000000);
        r.days = daily.slice(0, 7).map((x) => kwh(x) || 0).reverse();
      } else if (stat) {
        try {
          const rows = ((await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: yearStartLY.toISOString(), statistic_ids: [stat], period: 'month', types: ['change'] })) || {})[stat] || [];
          const t0 = (x) => (typeof x.start === 'number' ? x.start : Date.parse(x.start));
          const firstInside = rows.length && t0(rows[0]) > yearStartLY.getTime() + 86400000;
          const clean = rows.map((x, j) => ({ t: t0(x), v: firstInside && j === 0 ? null : Number(x.change || 0) }));
          const yStart = new Date(now.getFullYear(), 0, 1).getTime();
          const mStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
          const cur = clean.find((x) => x.t === mStart);
          r.month = cur ? cur.v : 0;
          const yr = clean.filter((x) => x.t >= yStart && x.v != null);
          r.year = yr.length ? yr.reduce((acc, x) => acc + x.v, 0) : null;
          if (!firstInside) {
            try { r.monthLY = await this._statChange(stat, { fixed: { start_time: monthStartLY.toISOString(), end_time: lastYear.toISOString() } }); } catch (x) { /* noop */ }
            try { r.yearLY = await this._statChange(stat, { fixed: { start_time: yearStartLY.toISOString(), end_time: lastYear.toISOString() } }); } catch (x) { /* noop */ }
          }
        } catch (x) { /* noop */ }
        try {
          const d = await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: weekAgo.toISOString(), statistic_ids: [stat], period: 'day', types: ['change'] });
          r.days = ((d && d[stat]) || []).map((x) => Number(x.change || 0)).slice(-7);
        } catch (x) { /* noop */ }
      }
      if (e.tempo && stat && e.source !== 'gazpar') {
        try { Object.assign(r, await this._tempoCost(stat, e.tempo, Number(e.price) || 0, Number(e.scale) || 1)); } catch (x) { /* noop */ }
      }
      const k = Number(e.scale) || 1;
      if (k !== 1) { ['month', 'year', 'monthLY', 'yearLY'].forEach((key) => { if (r[key] != null) r[key] *= k; }); r.days = r.days.map((x) => x * k); }
      res.push(r);
    }
    this._energy = res;
    this._renderEnergy();
  }

  /* Coût Tempo exact : chaque heure consommée × prix de la couleur du jour (6h→6h) et de la plage HP/HC. */
  async _tempoCost(stat, t, fallback, scale) {
    const now = new Date();
    const yStart = new Date(now.getFullYear(), 0, 1);
    const mStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const rows = ((await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: yStart.toISOString(), statistic_ids: [stat], period: 'hour', types: ['change'] })) || {})[stat] || [];
    const colors = {};
    if (t.calendar) {
      const evs = await this._hass.callApi('GET', `calendars/${t.calendar}?start=${encodeURIComponent(new Date(yStart.getTime() - 86400000).toISOString())}&end=${encodeURIComponent(new Date(now.getTime() + 86400000).toISOString())}`);
      (evs || []).forEach((ev) => {
        const sm = String(ev.summary || '');
        const c = /🔴|rouge|red/i.test(sm) ? 'rouge' : /⚪|blanc|white/i.test(sm) ? 'blanc' : /🔵|bleu|blue/i.test(sm) ? 'bleu' : null;
        const d = ev.start && (ev.start.date || String(ev.start.dateTime || ev.start).slice(0, 10));
        if (c && d) colors[d] = c;
      });
    }
    const hcStart = t.hc_start != null ? t.hc_start : 22, hcEnd = t.hc_end != null ? t.hc_end : 6;
    const pad = (n) => String(n).padStart(2, '0');
    let costYear = 0, costMonth = 0;
    const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const perDay = {};
    rows.forEach((x) => { if (Number(x.change || 0)) { const k = dayKey(new Date(typeof x.start === 'number' ? x.start : Date.parse(x.start))); perDay[k] = (perDay[k] || 0) + 1; } });
    const hcShare = t.hc_share != null ? Number(t.hc_share) : 0.42;
    rows.forEach((x) => {
      const kwh = Number(x.change || 0) * scale;
      if (!kwh) return;
      const d = new Date(typeof x.start === 'number' ? x.start : Date.parse(x.start));
      if (perDay[dayKey(d)] <= 2) {
        // Donnée journalière (pas de détail horaire) : prix moyen HC/HP de la couleur du jour.
        const col = colors[dayKey(d)] || 'bleu';
        const pz = (t.prices && t.prices[col]) || [fallback, fallback];
        const c = kwh * (hcShare * Number(pz[0]) + (1 - hcShare) * Number(pz[1]));
        costYear += c;
        if (d >= mStart) costMonth += c;
        return;
      }
      const h = d.getHours();
      const tempoDay = new Date(d.getTime() - (h < 6 ? 86400000 : 0));
      const key = `${tempoDay.getFullYear()}-${pad(tempoDay.getMonth() + 1)}-${pad(tempoDay.getDate())}`;
      const col = colors[key] || 'bleu';
      const hc = hcStart > hcEnd ? (h >= hcStart || h < hcEnd) : (h >= hcStart && h < hcEnd);
      const pr = (t.prices && t.prices[col]) ? Number(t.prices[col][hc ? 0 : 1]) : fallback;
      const c = kwh * pr;
      costYear += c;
      if (d >= mStart) costMonth += c;
    });
    return rows.length ? { costMonth, costYear } : {};
  }

  _fixedShare(e, per) {
    const f = Number(e.fixed_month) || 0;
    if (!f) return 0;
    const now = new Date();
    if (per === 'month') return f * now.getDate() / new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return f * 12 * (now - new Date(now.getFullYear(), 0, 1)) / (new Date(now.getFullYear() + 1, 0, 1) - new Date(now.getFullYear(), 0, 1));
  }

  _renderEnergy() {
    const list = (this._config.energy || []).slice(0, 3);
    const per = this._state.period;
    this.$.perMonth.classList.toggle('on', per === 'month');
    this.$.perYear.classList.toggle('on', per === 'year');
    this.$.perMonth.setAttribute('aria-pressed', per === 'month' ? 'true' : 'false');
    this.$.perYear.setAttribute('aria-pressed', per === 'year' ? 'true' : 'false');
    this.$.enCaption.textContent = per === 'month' ? 'Depuis le 1er du mois' : 'Depuis le 1er janvier';
    let total = 0, hasCost = false;
    list.forEach((e, i) => {
      const r = (this._energy || [])[i];
      const v = r ? (per === 'month' ? r.month : r.year) : null;
      const ly = r ? (per === 'month' ? r.monthLY : r.yearLY) : null;
      const unit = e.unit || (e.kind === 'water' ? 'm³' : 'kWh');
      const costEl = this.$['encost' + i], volEl = this.$['envol' + i], dEl = this.$['endelta' + i], barsEl = this.$['enbars' + i];
      if (v == null) { costEl.textContent = '–'; volEl.textContent = (e.statistic || e.entity) ? 'Pas encore de données' : 'Non connecté'; dEl.textContent = ''; dEl.style.display = 'none'; barsEl.innerHTML = ''; return; }
      const varCost = r && (per === 'month' ? r.costMonth : r.costYear) != null ? (per === 'month' ? r.costMonth : r.costYear) : (e.price != null ? v * Number(e.price) : null);
      const cost = varCost != null ? varCost + this._fixedShare(e, per) : null;
      if (cost != null) { total += cost; hasCost = true; }
      costEl.textContent = cost != null ? `${emFr(cost, 0)} €` : `${emFr(v, v < 100 ? 1 : 0)} ${unit}`;
      volEl.textContent = cost != null ? `${emFr(v, v < 100 ? 1 : 0)} ${unit}` : '';
      if (ly && ly > 0) {
        const pct = Math.round((v - ly) / ly * 100);
        const down = pct < 0;
        dEl.style.display = '';
        dEl.textContent = `${down ? '↓' : '↑'} ${Math.abs(pct)} %`; dEl.title = 'par rapport à N-1';
        dEl.style.background = down ? 'rgba(127,176,255,0.12)' : 'rgba(245,165,36,0.14)';
        dEl.style.color = down ? '#7FB0FF' : '#F5A524';
      } else { dEl.textContent = ''; dEl.style.display = 'none'; }
      const days = (r && r.days) || [];
      const mx = Math.max(0.0001, ...days);
      const col = barsEl.dataset.color;
      barsEl.innerHTML = days.map((x, j) => `<span style="height:${Math.max(3, Math.round(x / mx * 26))}px;background:${j === days.length - 1 ? col : 'rgba(255,255,255,0.16)'}"></span>`).join('');
    });
    this.$.enTotal.textContent = hasCost ? `${emFr(total, 0)} €` : '';
  }

  /* ------------------------------------------------------------------ */
  /* Interactions                                                        */
  /* ------------------------------------------------------------------ */

  _onClick(e) {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    this._last = Date.now();
    const act = el.dataset.act;
    const i = el.dataset.i;
    switch (act) {
      case 'pad': this._openPad(); break;
      case 'intrpad': this.$.intrOv.hidden = true; this._openPad(); break;
      case 'tab': this._setTab(el.dataset.t); break;
      case 'secmode': this._secMode(el.dataset.m); break;
      case 'camlight': this._call('light', 'toggle', { entity_id: el.dataset.e }); break;
      case 'camfull': this._openCam(Number(el.dataset.i), false); break;
      case 'closepad': this._closePad(); break;
      case 'mode':
        this._state.padMode = el.dataset.m;
        if (this._alarmInfo().state === 'disarmed' && !this._armNeedsCode()) { this._state.code = ''; this._submitCode(); } else this._renderPad();
        break;
      case 'key': this._key(el.dataset.k); break;
      case 'scene': this._scene(Number(i)); break;
      case 'garage': this._garage(); break;
      case 'cover': this._cover(Number(i), el.dataset.dir); break;
      case 'temp': this._temp(Number(el.dataset.d)); break;
      case 'period': this._state.period = el.dataset.p; this._renderEnergy(); break;
      case 'cam': if (this._camPrivate((this._config.cameras || [])[Number(i)])) { this._toast && this._toast('Caméra éteinte : elle se rallume quand l\u2019alarme est armée'); break; } this._openCam(Number(i), false); break;
      case 'closecam': this._closeCam(); break;
      case 'camlive': this._openCam(Number(i), this.$.camRing && !this.$.camRing.hidden); break;
      case 'sleep': this._sleep(); break;
      case 'wake': this._wake(); break;
      case 'call': this._openCall(); break;
      case 'calltarget': this._startCall(i); break;
      case 'hangup': this._hangup(); break;
      case 'answerin': this._answerIncoming(); break;
      case 'announce': this._openAnn(); break;
      case 'closeann': this.$.annOv.hidden = true; break;
      case 'annsp': this._toggleAnnSpeaker(Number(i), el); break;
      case 'annmsg': this._announce(this._annConf().messages[Number(i)]); break;
      case 'annsend': this._announce(this.$.annText.value); break;
      case 'declinein': this._declineIncoming(); break;
      case 'day': this._openDay(); break;
      case 'closeday': this._closeDay(); break;
      case 'settings': this.$.setOv.hidden = false; break;
      case 'closeset': this.$.setOv.hidden = true; break;
      case 'theme': this._setTheme(el.dataset.t); setTimeout(() => { if (this.$) this.$.setOv.hidden = true; }, 350); break;
      case 'tesla': this._teslaAct(el.dataset.a); break;
      default: break;
    }
  }

  /* ---------- Ma journée (clic sur l'horloge) ---------- */
  _openDay() {
    const ov = this.$.dayOv;
    ov.hidden = false;
    this._renderDay();
    this._loadDayEvents();
    clearInterval(this._dayTimer);
    this._dayTimer = setInterval(() => { if (ov.hidden) { clearInterval(this._dayTimer); return; } this._renderDay(true); }, 20000);
  }

  _closeDay() { this.$.dayOv.hidden = true; clearInterval(this._dayTimer); }

  _renderDay(partial) {
    const d = this._config.day || {};
    const now = new Date();
    const h = now.getHours();
    const who = d.name || 'Julien';
    this.$.dayDate.textContent = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    this.$.dayHello.innerHTML = `${h < 5 ? 'Bonne nuit' : h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir'}, <em>${emEsc(who)}</em>`;
    this._renderRoutes();
    this._renderTesla();
    if (!partial) this._renderQuote();
    if (this._dayEvents) this._renderEvents();
  }

  async _loadDayEvents() {
    const cals = (this._config.day || {}).calendars || [];
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setDate(end.getDate() + 1);
    if (!cals.length) { this._dayEvents = []; this._renderEvents('Aucun agenda configuré'); return; }
    if (!this._dayEvents) this.$.dayEvents.innerHTML = '<p class="muted day-empty">Chargement de l’agenda…</p>';
    const all = [];
    let missing = 0;
    await Promise.all(cals.map(async (cal, ci) => {
      if (!this._hass.states[cal.entity]) { missing++; return; }
      try {
        const evs = await this._hass.callApi('GET', `calendars/${cal.entity}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`);
        for (const ev of evs || []) {
          const allDay = !!(ev.start && ev.start.date && !ev.start.dateTime);
          const s0 = new Date(allDay ? ev.start.date + 'T00:00:00' : ev.start.dateTime);
          const e0 = new Date(allDay ? ev.end.date + 'T00:00:00' : ev.end.dateTime);
          all.push({ title: ev.summary || '(sans titre)', loc: ev.location || '', start: s0, end: e0, allDay, cal: ci });
        }
      } catch (e) { missing++; }
    }));
    all.sort((a, b) => (b.allDay - a.allDay) || (a.start - b.start));
    this._dayEvents = all;
    this._dayMissing = missing;
    this._renderEvents();
  }

  _renderEvents(msg) {
    const d = this._config.day || {};
    const cals = d.calendars || [];
    const colors = ['#F2B544', '#8FB4FF', '#5BC98A', '#E58BD0'];
    const col = (i) => (cals[i] && cals[i].color) || colors[i % colors.length];
    const evs = this._dayEvents || [];
    const now = new Date();
    const fmt = (t) => t.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    // Ruban de la journée 7h → 22h
    const H0 = d.ribbon_start != null ? d.ribbon_start : 7, H1 = d.ribbon_end != null ? d.ribbon_end : 22;
    const pos = (t) => Math.max(0, Math.min(100, ((t.getHours() + t.getMinutes() / 60) - H0) / (H1 - H0) * 100));
    let rib = '';
    for (let hh = H0; hh <= H1; hh += 3) rib += `<span class="rib-tick" style="left:${(hh - H0) / (H1 - H0) * 100}%">${hh}h</span>`;
    for (const ev of evs.filter((e) => !e.allDay)) {
      const a = pos(ev.start), b = pos(ev.end);
      if (b <= 0 || a >= 100) continue;
      rib += `<span class="rib-ev" style="left:${a}%;width:${Math.max(1.2, b - a)}%;--c:${col(ev.cal)}"></span>`;
    }
    rib += `<span class="rib-now" style="left:${pos(now)}%"><i></i></span>`;
    this.$.dayRibbon.innerHTML = `<div class="rib-track"></div>${rib}`;
    // Liste
    const list = evs;
    if (!list.length) {
      const m = msg || (this._dayMissing && this._dayMissing === cals.length ? 'Agenda non connecté' : (evs.length ? 'Plus rien aujourd’hui · profite' : 'Journée libre · rien à l’agenda'));
      this.$.dayEvents.innerHTML = `<p class="muted day-empty">${emEsc(m)}</p>`;
      return;
    }
    const nextIdx = list.findIndex((e) => !e.allDay && e.start > now);
    // Si la journée est chargée, on masque d'abord les rendez-vous passés.
    const shown = list.length > 7 ? list.filter((e) => e.allDay || e.end > now).slice(0, 7) : list;
    this.$.dayEvents.innerHTML = shown.map((e, k) => {
      const live = !e.allDay && e.start <= now && e.end > now;
      const past = !e.allDay && e.end <= now;
      const mins = Math.round((e.start - now) / 60000);
      const badge = live ? '<span class="ev-badge live">En cours</span>' : (list.indexOf(e) === nextIdx && mins <= 120 ? `<span class="ev-badge">dans ${mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h ' + String(mins % 60).padStart(2, '0')}</span>` : '');
      return `<div class="ev ${live ? 'ev-live' : ''} ${past ? 'ev-past' : ''}" style="--c:${col(e.cal)}">
        <div class="ev-time">${e.allDay ? '<span>Journée</span>' : `<span>${fmt(e.start)}</span><small>${fmt(e.end)}</small>`}</div>
        <div class="ev-body"><p class="ev-title"><span class="ev-t">${emEsc(e.title)}</span>${badge}</p>
        <p class="ev-sub">${emEsc((cals[e.cal] && cals[e.cal].name) || '')}${e.loc ? ` · ${emIcon('pin', 13)} ${emEsc(e.loc.split(',')[0])}` : ''}</p></div>
      </div>`;
    }).join('') + (list.length > 7 ? `<p class="muted small">+ ${list.length - 7} autre${list.length > 8 ? 's' : ''}</p>` : '');
  }

  _renderRoutes() {
    const routes = (this._config.day || {}).routes || [];
    const now = new Date();
    this.$.dayRoutes.innerHTML = routes.map((r, i) => {
      const s = this._st(r.entity);
      const ok = s && !isNaN(parseFloat(s.state));
      const min = ok ? Math.round(parseFloat(s.state)) : null;
      const usual = r.usual || null;
      const ratio = usual && min ? min / usual : 1;
      const tone = !ok ? 'off' : ratio > 1.35 ? 'red' : ratio > 1.12 ? 'amber' : 'green';
      const arr = ok ? new Date(now.getTime() + min * 60000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
      const km = ok && s.attributes.distance ? `${Math.round(s.attributes.distance * 10) / 10} km` : '';
      const via = ok && s.attributes.route ? String(s.attributes.route).split(/[;,]/)[0].trim() : '';
      return `<div class="route tone-${tone}">
        <svg class="route-line" viewBox="0 0 220 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8 46 C 60 46, 70 14, 120 22 S 190 42, 212 14" class="rl-base"></path>
          <path d="M8 46 C 60 46, 70 14, 120 22 S 190 42, 212 14" class="rl-flow"></path>
          <circle cx="8" cy="46" r="4" class="rl-home"></circle><circle cx="212" cy="14" r="5" class="rl-dest"></circle>
        </svg>
        <div class="route-head"><span class="route-ico">${emIcon(r.icon || (i ? 'office' : 'school'), 18)}</span><span class="route-name">${emEsc(r.name || '')}</span></div>
        <div class="route-main">${ok ? `<span class="route-min">${min}</span><span class="route-unit">min</span>` : '<span class="muted">non connecté</span>'}</div>
        <p class="route-sub">${ok ? `Arrivée <b>${arr}</b>${km ? ` · ${km}` : ''}${via ? ` · ${emEsc(via)}` : ''}` : ''}</p>
      </div>`;
    }).join('');
  }

  _renderTesla() {
    const t = (this._config.day || {}).tesla;
    const box = this.$.dayTesla;
    if (!t) { box.hidden = true; return; }
    box.hidden = false;
    const num = (e) => { const s = this._st(e); return s && !isNaN(parseFloat(s.state)) ? parseFloat(s.state) : null; };
    const bat = num(t.battery), range = num(t.range);
    const linked = !!this._st(t.battery) || !!this._st(t.climate);
    const cl = this._st(t.climate);
    const climOn = cl && cl.state && cl.state !== 'off' && cl.state !== 'unavailable';
    const target = cl && cl.attributes.temperature != null ? Number(cl.attributes.temperature) : null;
    const inside = cl && cl.attributes.current_temperature != null ? Math.round(cl.attributes.current_temperature) : null;
    const df = this._st(t.defrost);
    const defOn = df && df.state === 'on';
    const chg = this._st(t.charging);
    const charging = chg && (chg.state === 'on' || /charging|en charge/i.test(chg.state));
    const pct = bat == null ? 0 : Math.max(0, Math.min(100, bat));
    const batCol = pct < 20 ? '#E5675B' : pct < 40 ? '#F2B544' : '#5BC98A';
    const busy = this._teslaBusy;
    const lk = this._st(t.lock);
    const locked = lk && lk.state === 'locked';
    const cab = this._st(t.cable);
    const plugged = cab ? cab.state === 'on' : (chg ? !/disconnected|unavailable|unknown/i.test(chg.state) : null);
    const cs = this._st(t.charge_switch);
    const chargeOn = cs ? cs.state === 'on' : charging;
    const chgLabel = !plugged ? 'Câble débranché' : charging ? 'Arrêter la charge' : chg && /complete/i.test(chg.state) ? 'Charge terminée' : 'Lancer la charge';
    box.innerHTML = `
      <div class="tesla-top">
        <div><p class="eyebrow">${emEsc(t.name || 'Voiture')}</p>
          <p class="tesla-pct">${bat == null ? '–' : Math.round(bat)}<span>%</span>${charging ? `<span class="tesla-chg">${emIcon('bolt', 16)} en charge</span>` : ''}</p>
          <p class="muted">${!linked ? 'Voiture pas encore connectée' : range == null ? 'autonomie –' : `${Math.round(range)} km d’autonomie`}${inside != null ? `<br>${inside}° à bord` : ''}</p></div>
        ${this._teslaCar(pct, batCol, charging)}
        ${plugged == null ? '' : `<p class="tcable ${plugged ? 'in' : ''}">${emIcon('plug', 15)}${plugged ? 'Câble branché' : 'Câble débranché'}</p>`}
      </div>
      <div class="tbar" style="--p:${pct}%;--bc:${batCol}"><i></i>${[20, 40, 60, 80].map((x) => `<b style="left:${x}%"></b>`).join('')}</div>
      <div class="tesla-ctl">
        <button class="tbtn press ${climOn ? 'on' : ''} ${busy === 'clim' ? 'busy' : ''}" data-act="tesla" data-a="clim" ${this._st(t.climate) ? '' : 'disabled'}>${emIcon('fan', 22)}<span>Ventilation</span></button>
        <button class="tbtn press ${defOn ? 'on' : ''} ${busy === 'defrost' ? 'busy' : ''}" data-act="tesla" data-a="defrost" ${this._st(t.defrost) ? '' : 'disabled'}>${emIcon('snow', 22)}<span>Dégivrage</span></button>
        <div class="tt-pill ${busy === 'tm' ? 'tilt-dn' : busy === 'tp' ? 'tilt-up' : ''}" role="group" aria-label="Température voiture">
          <button class="tt-btn ${busy === 'tm' ? 'cv-on-down' : ''}" data-act="tesla" data-a="tm" ${this._st(t.climate) ? '' : 'disabled'} aria-label="Moins chaud">${emIcon('down', 20, 'currentColor', 2)}</button>
          <span class="tt-sep" aria-hidden="true"></span>
          <span class="ttemp-v">${target == null ? '–' : target.toFixed(1).replace('.0', '')}°</span>
          <span class="tt-sep" aria-hidden="true"></span>
          <button class="tt-btn ${busy === 'tp' ? 'cv-on-up' : ''}" data-act="tesla" data-a="tp" ${this._st(t.climate) ? '' : 'disabled'} aria-label="Plus chaud">${emIcon('up', 20, 'currentColor', 2)}</button></div>
      </div>
      <div class="tesla-ctl2">
        <button class="tbtn2 press ${locked ? '' : 'warn'} ${busy === 'lock' ? 'busy' : ''}" data-act="tesla" data-a="lock" ${lk ? '' : 'disabled'}>${emIcon(locked ? 'lock' : 'unlock', 22)}<span><b>${!lk ? 'Verrou' : locked ? 'Verrouillée' : 'Déverrouillée'}</b></span></button>
        <button class="tbtn2 press ${charging ? 'chg' : ''} ${busy === 'charge' ? 'busy' : ''}" data-act="tesla" data-a="charge" ${cs && plugged ? '' : 'disabled'}>${emIcon('bolt', 22)}<span><b>${charging ? 'En charge' : 'Charge'}</b><small>${chgLabel}</small></span></button>
      </div>`;
  }

  /* Silhouette Model 3 (profil, avant à droite) qui se remplit avec la batterie, effet glow. */
  _teslaCar(pct, col, charging) {
    const body = 'M24 82C20 79 19 72 19.5 64C20 55 23 47 28 42.5L34 41C42 40.5 48 39.5 52 38.5C74 28 104 20 140 19.5C160 19.5 176 23 190 30C202 37 212 45 222 51C240 54 258 57.5 270 61C279 63.5 284 68 284.5 74C284.5 79 283 83 280 85L275 87L254 87A22 22 0 0 0 210 87L94 87A22 22 0 0 0 50 87L31 87C27 87 25 85 24 82Z';
    const u = 'm3' + Math.random().toString(36).slice(2, 7);
    const x0 = 18, w = 268, fx = x0 + (pct / 100) * w;
    const wheel = (cx) => `<g class="m3-wheel"><circle cx="${cx}" cy="83" r="18.5" class="m3-tire"></circle><circle cx="${cx}" cy="83" r="13.5" fill="url(#${u}rim)" class="m3-rim"></circle>${[0, 72, 144, 216, 288].map((a) => `<path d="M${cx} ${83 - 12}a12 12 0 0 1 6 1.6" transform="rotate(${a} ${cx} 83)" class="m3-slot"></path>`).join('')}<circle cx="${cx}" cy="83" r="7" class="m3-rim-ring"></circle><circle cx="${cx}" cy="83" r="2.4" class="m3-hub"></circle></g>`;
    return `<svg class="car m3 ${charging ? 'charging' : ''}" viewBox="0 0 300 108" style="--cc:${col}" aria-hidden="true">
      <defs>
        <clipPath id="${u}clip"><path d="${body}"></path></clipPath>
        <linearGradient id="${u}fill" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity=".2"></stop><stop offset=".75" stop-color="${col}" stop-opacity=".55"></stop><stop offset="1" stop-color="${col}" stop-opacity=".95"></stop></linearGradient>
        <linearGradient id="${u}sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"></stop><stop offset=".42" stop-color="#fff" stop-opacity=".05"></stop><stop offset=".62" stop-color="#fff" stop-opacity="0"></stop><stop offset="1" stop-color="#000" stop-opacity=".35"></stop></linearGradient>
        <linearGradient id="${u}glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#323B4A"></stop><stop offset="1" stop-color="#090B10"></stop></linearGradient>
        <radialGradient id="${u}rim"><stop offset="0" stop-color="#4A4F58"></stop><stop offset=".8" stop-color="#262A30"></stop><stop offset="1" stop-color="#16181C"></stop></radialGradient>
        <radialGradient id="${u}floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${col}" stop-opacity=".55"></stop><stop offset="1" stop-color="${col}" stop-opacity="0"></stop></radialGradient>
        <linearGradient id="${u}shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"></stop><stop offset=".5" stop-color="#fff" stop-opacity=".45"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></linearGradient>
        <filter id="${u}glow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="4.5"></feGaussianBlur></filter>
      </defs>
      <ellipse cx="152" cy="100" rx="${70 + pct * 0.85}" ry="6" fill="url(#${u}floor)" class="m3-floor"></ellipse>
      <path d="${body}" class="m3-halo" filter="url(#${u}glow)"></path>
      <path d="${body}" class="m3-body"></path>
      <g clip-path="url(#${u}clip)">
        <rect x="0" y="0" width="${fx}" height="108" fill="url(#${u}fill)" class="m3-fill"></rect>
        ${pct > 0 ? `<rect x="${fx - 1.5}" y="0" width="3" height="108" fill="${col}" class="m3-edge" filter="url(#${u}glow)"></rect><rect x="${fx - 0.75}" y="0" width="1.5" height="108" fill="${col}"></rect>` : ''}
        ${charging ? `<rect x="-60" y="0" width="60" height="108" fill="url(#${u}shine)" class="m3-shine" style="--fx:${fx + 60}px"></rect>` : ''}
        <path d="${body}" fill="url(#${u}sheen)"></path>
      </g>
      <path d="M53.5 39.4C74 28.8 104 20.7 140 20.2C160 20.2 176 23.7 189.5 30.7C201 37.4 210.5 44.6 219.5 50.4C180 48.9 120 46.2 53.5 39.4Z" fill="url(#${u}glass)" class="m3-glass"></path>
      <path d="M84 29.5C104 23.5 124 21.8 146 22.2M160 23.2C170 24.5 178 27 186 31" class="m3-reflect"></path>
      <path d="M146 20.4L144.5 48M88 27.6L86.5 44.7" class="m3-pillar"></path>
      <path d="M213 50.5C213 62 211 74 207 86.5M144.5 48L144.8 87M86.5 44.8C89 51 91.5 58 92 66" class="m3-line"></path>
      <path d="M34 55C90 53.5 170 55 266 62" class="m3-crease"></path>
      <rect x="184" y="56.4" width="12" height="2.2" rx="1.1" class="m3-handle"></rect><rect x="122" y="54.4" width="12" height="2.2" rx="1.1" class="m3-handle"></rect>
      <path d="M264 60C272 61.5 279 64.5 283 69C277 68.5 269 66 264 60Z" class="m3-head"></path>
      <path d="M21 50C25 45.5 31 42.5 40 41.5L39.5 44.8C31 45.5 26 48 21.3 54Z" class="m3-tail"></path>
      <circle cx="226" cy="61" r="1.1" class="m3-cam"></circle>
      ${wheel(72)}${wheel(232)}
    </svg>`;
  }

  async _teslaAct(a) {
    const t = (this._config.day || {}).tesla || {};
    const cl = this._st(t.climate);
    if (this._teslaBusy) return;
    this._teslaBusy = a;
    this._renderTesla();
    if (a === 'clim' && t.climate) {
      const on = cl && cl.state !== 'off';
      await this._call('climate', on ? 'turn_off' : 'turn_on', { entity_id: t.climate });
    } else if (a === 'defrost' && t.defrost) {
      const dom = t.defrost.split('.')[0];
      if (dom === 'button') await this._call('button', 'press', { entity_id: t.defrost });
      else await this._call(dom === 'switch' ? 'switch' : 'homeassistant', 'toggle', { entity_id: t.defrost });
    } else if (a === 'lock' && t.lock) {
      const lk = this._st(t.lock);
      await this._call('lock', lk && lk.state === 'locked' ? 'unlock' : 'lock', { entity_id: t.lock });
    } else if (a === 'charge' && t.charge_switch) {
      const cs = this._st(t.charge_switch);
      await this._call('switch', cs && cs.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: t.charge_switch });
    } else if ((a === 'tm' || a === 'tp') && t.climate && cl) {
      const cur = Number(cl.attributes.temperature) || 20;
      const v = Math.max(15, Math.min(28, cur + (a === 'tp' ? 0.5 : -0.5)));
      await this._call('climate', 'set_temperature', { entity_id: t.climate, temperature: v });
    }
    this._teslaBusy = null;
    this._renderTesla();
    setTimeout(() => this._renderTesla(), 1500);
  }

  _renderQuote() {
    const q = EM_QUOTES;
    const now = new Date();
    const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const [txt, who] = q[day % q.length];
    this.$.dayQuote.innerHTML = `<svg class="q-mark" viewBox="0 0 48 36" aria-hidden="true"><path d="M2 34V20C2 9 8 3 19 1l2 5c-6 2-9 6-9 11h8v17zm26 0V20c0-11 6-17 17-19l2 5c-6 2-9 6-9 11h8v17z"></path></svg><blockquote>${emEsc(txt)}</blockquote><figcaption>${emEsc(who)}</figcaption>`;
  }

  _toast(msg) {
    const t = this.$.toast;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => { t.hidden = true; }, 3500);
  }

  async _call(domain, service, data) {
    try {
      await this._hass.callService(domain, service, data);
      return true;
    } catch (err) {
      this._toast((err && err.message) || 'Commande refusée');
      return false;
    }
  }

  /* Alarme */
  _openPad() {
    this._state.pad = true;
    this._state.code = '';
    this._state.padError = '';
    this.$.padOv.hidden = false;
    // Clavier ouvert : on coupe les vignettes vidéo et les rafraîchissements des caméras (cachés de toute façon)
    // pour laisser tout le processeur à la saisie du code, et on prépare le moteur audio dès maintenant.
    this._stopLiveThumbs();
    if (this._config.sounds !== false && !this._classicSounds()) { try { this._snd()._ctx(); } catch (e) { /* noop */ } }
    this._renderPad();
  }

  _closePad() {
    const wasOpen = this._state.pad;
    this._state.pad = false;
    this._state.code = '';
    this.$.padOv.hidden = true;
    if (wasOpen) this._refreshCams();
    // Alarme toujours déclenchée : on revient sur le bandeau d'intrusion.
    if (this.$.intrOv && !this._isMobile() && this._alarmInfo().state === 'triggered') this.$.intrOv.hidden = false;
  }

  _armNeedsCode() {
    if (this._config.code_to_arm === false) return false;
    const st = this._st(this._config.alarm);
    if (st && st.attributes.code_arm_required === false) return false;
    return true;
  }

  _renderPad() {
    const a = this._alarmInfo();
    const disarmed = a.state === 'disarmed';
    this.$.padEyebrow.textContent = a.state === 'triggered' ? 'Alarme déclenchée' : `Alarme · ${a.label}`;
    this.$.padTitle.textContent = disarmed ? 'Armer la maison' : (a.state === 'arming' ? 'Annuler l’armement' : 'Désarmer');
    const noCode = disarmed && !this._armNeedsCode();
    this.$.padSub.textContent = noCode ? 'Touchez un mode : l’alarme s’arme tout de suite.' : disarmed ? 'Choisissez le mode, puis saisissez votre code.' : `Saisissez votre code à ${this._config.code_length} chiffres.`;
    this.$.keys.hidden = noCode;
    this.$.armChoices.hidden = !noCode;
    this.$.padDialog.classList.toggle('pad-nocode', noCode);
    this.$.pin.style.display = noCode ? 'none' : '';
    this.$.padModes.style.display = disarmed && !noCode ? '' : 'none';
    this.$.modeAway.classList.toggle('on', this._state.padMode === 'armed_away');
    this.$.modeNight.classList.toggle('on', this._state.padMode === 'armed_night');
    for (let k = 0; k < this._config.code_length; k++) this.$['dot' + k].classList.toggle('on', k < this._state.code.length);
    this.$.padErr.textContent = this._state.padError;
  }

  _key(k) {
    const s = this._state;
    if (k === 'cancel') { this._closePad(); return; }
    if (k === 'back') { s.code = s.code.slice(0, -1); s.padError = ''; this._renderPad(); return; }
    if (s.code.length >= this._config.code_length) return;
    this._chime('tap');
    s.code += k;
    s.padError = '';
    this._renderPad();
    if (s.code.length === this._config.code_length) this._submitCode();
  }

  async _submitCode() {
    const s = this._state;
    const a = this._alarmInfo();
    const entity = this._config.alarm;
    const code = s.code;
    let service;
    if (a.state === 'disarmed') service = s.padMode === 'armed_night' ? 'alarm_arm_night' : 'alarm_arm_away';
    else service = 'alarm_disarm';
    try {
      const before = a.state;
      this._submitting = true;
      await this._hass.callService('alarm_control_panel', service, code ? { entity_id: entity, code } : { entity_id: entity });
      // Alarmo ne renvoie pas d'erreur sur un mauvais code : on vérifie que l'état change vraiment.
      const ok = await new Promise((resolve) => {
        const t0 = Date.now();
        const tick = () => {
          const st = this._st(entity);
          if (st && st.state !== before) return resolve(true);
          if (Date.now() - t0 > 2500) return resolve(false);
          setTimeout(tick, 150);
        };
        tick();
      });
      if (!ok) throw new Error('refused');
      this._chime(service === 'alarm_disarm' ? 'disarm' : 'arm');
      this._submitting = false;
      this._closePad();
    } catch (err) {
      this._submitting = false;
      this._chime('error');
      s.code = '';
      s.padError = code ? 'Code refusé par l’alarme, réessayez' : 'L’alarme ne s’est pas armée : une porte est peut-être ouverte';
      this._renderPad();
      this.$.pin.classList.remove('shake');
      void this.$.pin.offsetWidth;
      this.$.pin.classList.add('shake');
    }
  }

  /* Scènes */
  _scene(i) {
    const sc = (this._config.scenes || [])[i];
    if (!sc) return;
    const [domain, service] = String(sc.service || 'scene.turn_on').split('.');
    this._call(domain, service, Object.assign({}, sc.data || {}, sc.target ? { entity_id: sc.target } : {}));
    // Allumage immédiat du bouton, en attendant le retour d'état réel des lumières (quelques secondes au plus).
    this._sceneTap = { i, until: Date.now() + 6000 };
    clearTimeout(this._sceneTapTimer);
    this._sceneTapTimer = setTimeout(() => { this._updateScenes(); this._updateMoment(); }, 6100);
    this._updateScenes();
    this._updateMoment();
  }

  /* Bouton de lumière qui correspond à l'état réel (retour d'état Hue) :
     - scène (scene.turn_on) : la dernière scène lancée sur ce groupe, groupe allumé depuis ;
     - « Tout éteindre » (light.turn_off) : groupe éteint ;
     - « Tout allumer » (light.turn_on) : groupe allumé, sans scène en cours. */
  _activeScene() {
    const list = (this._config.scenes || []).slice(0, 3);
    if (this._sceneTap && Date.now() < this._sceneTap.until) return this._sceneTap.i;
    const svc = (sc) => String(sc.service || 'scene.turn_on');
    const sceneIdx = list.findIndex((sc) => svc(sc) === 'scene.turn_on' && this._hueSceneActive(sc.target));
    if (sceneIdx >= 0) return sceneIdx;
    const offIdx = list.findIndex((sc) => svc(sc) === 'light.turn_off' && sc.target && (this._st(sc.target) || {}).state === 'off');
    if (offIdx >= 0) return offIdx;
    return list.findIndex((sc) => svc(sc) === 'light.turn_on' && sc.target && (this._st(sc.target) || {}).state === 'on');
  }

  _hueSceneActive(id) {
    const s = this._st(id);
    if (!s || !this._hass) return false;
    const t = Date.parse(s.state);
    if (isNaN(t)) return false;
    const gname = s.attributes.group_name;
    const states = this._hass.states;
    const ents = Object.entries(states);
    const grpE = ents.find(([k, o]) => k.startsWith('light.') && o.attributes && o.attributes.is_hue_group && o.attributes.friendly_name === gname);
    const grp = grpE && grpE[1];
    if (!grp || grp.state !== 'on') return false;
    // Groupe rallumé après la scène (éteint puis allumé autrement) : la scène n'est plus en cours.
    if (t < Date.parse(grp.last_changed) - 5000) return false;
    // Une autre scène du même groupe lancée après.
    if (ents.some(([k, o]) => k !== id && k.startsWith('scene.') && o.attributes && o.attributes.group_name === gname && Date.parse(o.state) > t)) return false;
    return true;
  }

  _loadScene() { return -1; }

  /* Porte de garage : une seule commande « pas à pas » (ouvrir → stop → fermer) et un capteur ouvert / fermé. */
  _garageState() {
    const g = this._config.garage;
    if (!g) return null;
    const s = this._st(g.sensor);
    const act = this._st(g.action);
    if (!s || s.state === 'unavailable' || s.state === 'unknown' || (act && act.state === 'unavailable')) return 'off';
    return s.state === (g.closed_state || 'on') ? 'closed' : 'open';
  }

  _updateGarage() {
    if (!this._config.garage || !this.$.garBtn) return;
    const st = this._garageState();
    // Porte arrivée en bas : le mouvement est terminé.
    if (st === 'closed' && this._garPrev && this._garPrev !== 'closed') this._garMoving = 0;
    this._garPrev = st;
    const moving = this._garMoving && Date.now() < this._garMoving;
    const txt = { closed: 'Fermée', open: 'Ouverte', off: 'Hors ligne' }[st];
    this.$.garState.textContent = moving ? 'En mouvement' : txt;
    this.$.garHint.textContent = st === 'off' ? 'Module injoignable' : moving ? 'Toucher : stop' : st === 'closed' ? 'Toucher : ouvrir' : 'Toucher : fermer';
    this.$.garBtn.dataset.state = moving ? 'moving' : st;
    this.$.garBtn.dataset.door = st;
    this.$.garBtn.disabled = st === 'off';
  }

  _garage() {
    const g = this._config.garage;
    if (!g || this._garageState() === 'off') return;
    this._chime('tap');
    const id = g.action || '';
    const [dom] = id.split('.');
    if (dom === 'script') this._call('script', 'turn_on', { entity_id: id });
    else if (dom === 'button') this._call('button', 'press', { entity_id: id });
    else if (dom === 'switch') { this._call('switch', 'turn_on', { entity_id: id }); setTimeout(() => this._call('switch', 'turn_off', { entity_id: id }), 600); }
    // Un nouvel appui pendant le mouvement met en pause : on oublie alors le mouvement.
    const wasMoving = this._garMoving && Date.now() < this._garMoving;
    this._garMoving = wasMoving ? 0 : Date.now() + (Number(g.travel_time) || 20) * 1000;
    clearTimeout(this._garTimer);
    if (!wasMoving) this._garTimer = setTimeout(() => this._updateGarage(), (Number(g.travel_time) || 20) * 1000 + 200);
    this._updateGarage();
  }

  /* Volets */
  _cover(i, dir) {
    const g = (this._config.covers || [])[i];
    if (!g) return;
    const ents = [].concat(g.entities || g.entity || []);
    if (!ents.length) { this._toast(`Aucun volet associé à « ${g.name} »`); return; }
    this._chime('tap');
    this._call('cover', dir === 'up' ? 'open_cover' : 'close_cover', { entity_id: ents });
    this._pulseCover(i, dir);
  }

  _pulseCover(i, dir) {
    const prev = this._state.pulse;
    if (prev) this._resetCover(prev.i);
    this._state.pulse = { i, dir };
    const pill = this.$['cvpill' + i];
    const sweep = this.$['cvsweep' + i];
    const up = this.$['cvup' + i], down = this.$['cvdown' + i];
    const label = this.$['cvlabel' + i];
    pill.style.transform = `perspective(420px) rotateX(${dir === 'up' ? 9 : -9}deg)`;
    pill.style.borderColor = dir === 'up' ? 'rgba(242,181,68,0.45)' : 'rgba(127,176,255,0.45)';
    (dir === 'up' ? up : down).classList.add(dir === 'up' ? 'cv-on-up' : 'cv-on-down');
    sweep.className = `cv-sweep ${dir === 'up' ? 'sweep-up' : 'sweep-down'}`;
    label.textContent = dir === 'up' ? 'Ouverture' : 'Fermeture';
    label.style.color = dir === 'up' ? 'var(--accent)' : '#7FB0FF';
    clearTimeout(this._coverTimer);
    this._coverTimer = setTimeout(() => { this._resetCover(i); this._state.pulse = null; }, 2400);
  }

  _resetCover(i) {
    const g = (this._config.covers || [])[i];
    if (!g) return;
    this.$['cvpill' + i].style.transform = 'perspective(420px) rotateX(0deg)';
    this.$['cvpill' + i].style.borderColor = '';
    this.$['cvup' + i].classList.remove('cv-on-up');
    this.$['cvdown' + i].classList.remove('cv-on-down');
    this.$['cvsweep' + i].className = 'cv-sweep';
    this.$['cvlabel' + i].textContent = g.name;
    this.$['cvlabel' + i].style.color = '';
  }

  /* Thermostat */
  _temp(delta) {
    const tc = this._config.thermostat;
    const s = tc && this._st(tc.entity);
    if (!s || s.state === 'unavailable') { this._toast('Thermostat non connecté'); return; }
    const step = s.attributes.target_temp_step || 0.5;
    const base = this._pendingSetpoint != null ? this._pendingSetpoint : parseFloat(s.attributes.temperature);
    const min = s.attributes.min_temp != null ? s.attributes.min_temp : 7;
    const max = s.attributes.max_temp != null ? s.attributes.max_temp : 30;
    const next = Math.min(max, Math.max(min, Math.round((base + delta) / step) * step));
    this._pendingSetpoint = next;
    this._updateThermo();
    clearTimeout(this._tempTimer);
    this._tempTimer = setTimeout(async () => {
      await this._call('climate', 'set_temperature', { entity_id: tc.entity, temperature: next });
      this._pendingSince = Date.now();
    }, 900);
  }

  /* Sonnette : ouvre la caméra en grand, fait sonner l'écran, affiche qui est là. */
  /* snap : photo prise par la sonnette au moment de l'appui (transmise par l'automatisation).
     Netatmo prévient Home Assistant avec 20 à 30 s de retard : l'image en direct ne montre souvent plus personne. */
  _doorbell(snap) {
    const now = Date.now();
    if (this._lastRing && now - this._lastRing < 20000) return;
    this._lastRing = now;
    this._visitor = '';
    this._openCam(this._camIndex(this._config.doorbell_camera), true, snap);
    this._ringDing();
  }

  _ringDing() {
    clearTimeout(this._dingTimer);
    if (this._config.sounds === false || this._isMobile()) return;
    let n = 0;
    const loop = () => {
      if (!this.$ || this.$.camOv.hidden || !this.$.camRing || this.$.camRing.hidden) return;
      if (this._classicSounds()) {
        this._tone([659.25], 0.55, 0, 'sine', 0.32);
        setTimeout(() => this._tone([523.25], 0.9, 0, 'sine', 0.3), 480);
        if (++n < 4) this._dingTimer = setTimeout(loop, 4000);
      } else {
        this._snd().play('ring');
        if (++n < 3) this._dingTimer = setTimeout(loop, 5000);
      }
    };
    loop();
  }

  _showVisitor(texte) {
    if (!texte || !this.$ || this.$.camOv.hidden) return;
    this._visitor = texte;
    const known = !/inconnu|non visible|sonne/i.test(texte);
    this.$.camSub.innerHTML = `<span class="visitor ${known ? 'known' : ''}">${known ? '🙂 ' : ''}${emEsc(texte)}</span>`;
  }

  /* Caméras */
  _openCam(i, ringing, snap) {
    const cam = (this._config.cameras || [])[i];
    if (!cam) return;
    const s = this._st(cam.entity);
    this._state.cam = i;
    this.$.camTitle.textContent = cam.name || '';
    if (!this._visitor) this.$.camSub.textContent = ringing ? 'Analyse du visiteur…' : (cam.sub || '');
    this.$.camRing.hidden = !ringing;
    const media = this.$.camMedia;
    clearInterval(this._fullCamTimer);
    media.querySelectorAll('video').forEach((v) => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { /* noop */ } });
    media.innerHTML = '';
    if (snap) {
      // Photo de l'appui, fixe ; le direct seulement à la demande.
      const u = emEsc(snap);
      media.innerHTML = `<div class="camfull-blur" style="background-image:url('${u}')"></div><img class="stream still" src="${u}" alt="Photo prise au moment de l’appui">
        <span class="snap-tag">Photo prise à l’appui</span>
        <button class="pill pill-ghost snap-live press" data-act="camlive" data-i="${i}">${emIcon('video', 20, 'currentColor', 1.8)}Voir le direct</button>`;
      const im = media.querySelector('img.still');
      im.onerror = () => { if (!this.$.camOv.hidden && this._state.cam === i) this._openCam(i, ringing); };
      this._wake();
      this.$.camOv.hidden = false;
      return;
    }
    if (s && s.attributes.entity_picture) {
      // Direct vidéo seulement si la caméra le permet (la sonnette Netatmo n'a qu'une image fixe).
      const vpn = s.attributes.vpn_url;
      const nativeHls = !this._liteNoHls && this._lite && vpn && /^https:/.test(vpn) && cam.live !== false && (s.attributes.supported_features & 2)
        && document.createElement('video').canPlayType('application/vnd.apple.mpegurl');
      if (nativeHls) {
        // Tablette : flux Netatmo « medium » lu directement par Android (décodage matériel, bien plus fluide que le 1080p).
        const v = document.createElement('video');
        v.className = 'stream'; v.muted = true; v.autoplay = true; v.playsInline = true;
        v.src = `${vpn}/live/files/${cam.quality || 'medium'}/index.m3u8`;
        v.onerror = () => { if (!this.$.camOv.hidden) { this._liteNoHls = true; this._openCam(i, ringing); } };
        media.appendChild(v);
        v.play().catch(() => {});
      } else if (customElements.get('ha-camera-stream') && cam.live !== false && (s.attributes.supported_features & 2)) {
        const st = document.createElement('ha-camera-stream');
        st.hass = this._hass;
        st.stateObj = s;
        st.muted = true;
        st.controls = false;
        st.className = 'stream';
        media.appendChild(st);
      } else {
        // Image entière (toute la hauteur), fond flouté de la même image pour remplir les côtés.
        const url = `${s.attributes.entity_picture}${s.attributes.entity_picture.includes('?') ? '&' : '?'}_=${Date.now()}`;
        media.innerHTML = `<div class="camfull-blur" style="background-image:url('${url}')"></div><img class="stream still" src="${url}" alt="">`;
        const first = media.querySelector('img.still');
        first.onerror = () => { if (!first.dataset.ok) media.innerHTML = `<span class="cam-empty big-empty">${emIcon('video', 64, 'rgba(255,255,255,0.16)', 1.3)}<span>Image indisponible pour le moment</span></span>`; };
        first.onload = () => { first.dataset.ok = '1'; };
        clearInterval(this._fullCamTimer);
        this._fullCamTimer = setInterval(() => {
          const im = media.querySelector('img.still');
          if (!im || this.$.camOv.hidden) { clearInterval(this._fullCamTimer); return; }
          const u2 = `${s.attributes.entity_picture}${s.attributes.entity_picture.includes('?') ? '&' : '?'}_=${Date.now()}`;
          const pre = new Image();
          pre.onload = () => { im.src = u2; const b = media.querySelector('.camfull-blur'); if (b) b.style.backgroundImage = `url('${u2}')`; };
          pre.src = u2;
        }, ringing ? 2000 : (cam.entity === this._config.doorbell_camera ? 5000 : 3000));
      }
    } else {
      media.innerHTML = `<span class="cam-empty big-empty">${emIcon('video', 64, 'rgba(255,255,255,0.16)', 1.3)}<span>${emEsc(cam.empty || 'Caméra non connectée')}</span></span>`;
    }
    if (ringing) this._wake();
    this.$.camOv.hidden = false;
  }

  _closeCam() {
    this._visitor = '';
    clearInterval(this._fullCamTimer);
    this.$.camMedia.querySelectorAll('video').forEach((v) => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { /* noop */ } });
    clearTimeout(this._dingTimer);
    this._state.cam = null;
    this.$.camMedia.innerHTML = '';
    this.$.camOv.hidden = true;
  }

  /* Annonce : message écrit lu à voix haute par le Google Home (synthèse vocale de Home Assistant). */
  _annConf() {
    const a = this._config.announce;
    const h = this._hass;
    if (a === false || !h) return null;
    const o = a && typeof a === 'object' ? a : {};
    const nameOf = (e) => { const st = h.states[e]; return (st && st.attributes.friendly_name) || e.split('.')[1].replace(/_/g, ' '); };
    let list = o.media_player || o.speakers;
    if (!list) {
      // Sans réglage : enceintes Google trouvées d'après leur nom (Home Mini, Nest Mini, Nest Audio, Google Home…).
      list = Object.keys(h.states).filter((e) => e.startsWith('media_player.')
        && /google|home_?mini|nest|mini|enceinte/i.test(e + ' ' + (h.states[e].attributes.friendly_name || '')));
    }
    const speakers = (Array.isArray(list) ? list : [list]).filter(Boolean)
      .map((x) => (typeof x === 'string' ? { entity: x, name: nameOf(x) } : { entity: x.entity, name: x.name || nameOf(x.entity) }))
      .filter((sp) => sp.entity && h.states[sp.entity]);
    const ttsList = Object.keys(h.states).filter((e) => e.startsWith('tts.'));
    const tts = o.tts || ttsList.find((e) => /home_assistant_cloud|cloud/.test(e)) || ttsList.find((e) => /google/.test(e)) || ttsList[0] || null;
    if (!speakers.length || (!tts && !o.service)) return null;
    const messages = Array.isArray(o.messages) ? o.messages : ['À table !', 'On part dans cinq minutes', 'Le repas est prêt', 'Venez voir s’il vous plaît'];
    return { speakers, tts, service: o.service || null, language: o.language || null, voice: o.voice || null, volume: o.volume, prefix: o.prefix || '', messages };
  }

  _openAnn() {
    this.$.annOv.hidden = false;
    this._last = Date.now();
    if (!this._isMobile()) setTimeout(() => { try { this.$.annText.focus(); } catch (e) { /* noop */ } }, 350);
    if (!this._annKeys) {
      this._annKeys = true;
      this.$.annText.addEventListener('keydown', (e) => {
        this._last = Date.now();
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this._announce(this.$.annText.value); }
      });
    }
  }

  _toggleAnnSpeaker(i, el) {
    const sp = this._annConf().speakers[i];
    if (!sp) return;
    const on = this._annSel.includes(sp.entity);
    if (on && this._annSel.length === 1) return;   // au moins une enceinte
    this._annSel = on ? this._annSel.filter((e) => e !== sp.entity) : [...this._annSel, sp.entity];
    el.classList.toggle('on', !on);
    el.setAttribute('aria-pressed', String(!on));
  }

  async _announce(text) {
    const a = this._annConf();
    const msg = String(text || '').trim();
    if (!a) return;
    if (!msg) { this._toast('Écrivez d’abord un message'); return; }
    const targets = a.speakers.map((sp) => sp.entity).filter((e) => this._annSel.includes(e));
    if (!targets.length) return;
    const message = a.prefix ? `${a.prefix} ${msg}` : msg;
    if (a.volume != null && a.volume !== '') await this._call('media_player', 'volume_set', { entity_id: targets, volume_level: Number(a.volume) });
    let ok;
    if (a.service) {
      // Ancien service (ex. tts.google_translate_say).
      const [d, s] = a.service.split('.');
      ok = await this._call(d, s, Object.assign({ entity_id: targets, message }, a.language ? { language: a.language } : {}));
    } else {
      ok = await this._call('tts', 'speak', Object.assign({ entity_id: a.tts, media_player_entity_id: targets, message, cache: true },
        a.language ? { language: a.language } : {}, a.voice ? { options: { voice: a.voice } } : {}));
    }
    if (!ok) return;
    this._chime('tap');
    this.$.annText.value = '';
    this.$.annOv.hidden = true;
    const names = a.speakers.filter((sp) => targets.includes(sp.entity)).map((sp) => sp.name);
    this._toast(`Annonce diffusée sur ${names.join(', ')}`);
  }

  /* Visio */
  _openCall() {
    this.$.callPick.hidden = false;
    this.$.callIn.hidden = true;
    this.$.callLive.hidden = true;
    this.$.callOv.classList.remove('incall');
    this.$.callOv.hidden = false;
  }

  /* Identifiant de salle unique à chaque appel (un ancien onglet resté ouvert ne bloque pas le suivant). */
  _newRoom() {
    const call = this._config.call || {};
    const callId = Date.now().toString(36).slice(-5);
    return ((String(call.room || '').match(/[?&]room=([^&#]+)/) || [])[1] || 'maison').replace(/[^A-Za-z0-9_]/g, '_') + '_' + callId;
  }

  /* Lien d'un des deux bouts d'un appel en tête-à-tête : on envoie « me », on reçoit « peer ». */
  _peerLink(roomId, me, peer, label, phone) {
    const call = this._config.call || {};
    if (!/vdo\.ninja/.test(call.room || '')) {
      return `${call.room}#config.prejoinConfig.enabled=false&config.prejoinPageEnabled=false&config.disableDeepLinking=true&config.startWithAudioMuted=false&config.startWithVideoMuted=false&userInfo.displayName=${encodeURIComponent(JSON.stringify(label))}`;
    }
    return `https://vdo.ninja/?push=${roomId}_${me}&view=${roomId}_${peer}&webcam&autostart&nopreview&facingmode=user`
      + (phone ? '&quality=1&fps=30' : '&audiodevice=1&videodevice=1&quality=2&fps=15') + `&label=${encodeURIComponent(label)}`;
  }

  _showCallFrame(url, text) {
    const call = this._config.call || {};
    this.$.callPick.hidden = true;
    this.$.callIn.hidden = true;
    this.$.callLive.hidden = false;
    this.$.callOv.classList.add('incall');
    this.$.callOv.hidden = false;
    this.$.callText.textContent = text;
    if (window.isSecureContext && !call.external) {
      this.$.callFrame.innerHTML = `<iframe src="${emEsc(url)}" allow="camera *; microphone *; fullscreen; display-capture; autoplay; screen-wake-lock" title="Appel visio"></iframe>`;
    } else {
      this.$.callFrame.innerHTML = '<div class="call-ext">La visio s’ouvre dans une fenêtre à part.<br>Revenez ici pour raccrocher.</div>';
      window.open(url, '_blank');
    }
  }

  /* Téléphone → tablette : la tablette reçoit le signal, sonne et affiche « Décrocher / Refuser ». */
  async _callTablet() {
    const call = this._config.call || {};
    const tab = this._tabletTarget();
    if (!call.room) { this._toast('Aucune salle de visio configurée (call.room)'); return; }
    if (!tab) { this._toast('Tablette injoignable (entité de signal absente)'); return; }
    const me = (this._hass.user && this._hass.user.name) || 'Invité';
    const roomId = this._newRoom();
    this._peerRoom = roomId;
    this._callTargets = [];
    // Écran de la tablette éteint par Fully Kiosk : on le rallume avant de sonner.
    if (tab.screen) this._call('homeassistant', 'turn_on', { entity_id: tab.screen });
    const ok = await this._signal('appel', `${roomId}|${me}`);
    if (!ok) { this._peerRoom = null; return; }
    this._ringing = true;
    this._showCallFrame(this._peerLink(roomId, this._slug(me), 'maison', me, true), `Ça sonne sur la ${tab.name.toLowerCase()}`);
    clearTimeout(this._noAnswerT);
    this._noAnswerT = setTimeout(() => {
      if (!this._ringing || this._peerRoom !== roomId) return;
      this._toast(`La ${tab.name.toLowerCase()} ne répond pas`);
      this._hangup();
    }, (Number(call.ring_seconds) || 45) * 1000);
  }

  /* Tablette : appel entrant depuis un téléphone. */
  _incomingCall(roomId, who) {
    if (!this.$ || this._peerRoom === roomId) return;
    if (this._incoming || this.$.callOv.classList.contains('incall')) { this._signal('refuse', roomId); return; }   // déjà en ligne
    if (this._state.cam != null) this._closeCam();
    const call = this._config.call || {};
    const name = who || 'Quelqu’un';
    this._incoming = { roomId, name };
    this._wake();
    try { if (window.fully && window.fully.turnScreenOn) window.fully.turnScreenOn(); } catch (e) { /* noop */ }
    const t = (call.targets || []).find((x) => this._samePerson(name, x.user || x.name));
    const color = (t && t.color) || '#F2B544';
    this.$.callInAv.textContent = (t && t.initial) || name[0];
    this.$.callInAv.style.background = color;
    this.$.callInAv.style.boxShadow = `0 0 60px -10px ${color}`;
    this.$.callInName.textContent = name;
    this.$.callPick.hidden = true;
    this.$.callLive.hidden = true;
    this.$.callIn.hidden = false;
    this.$.callOv.classList.remove('incall');
    this.$.callOv.hidden = false;
    if (call.auto_answer) { this._answerIncoming(); return; }
    this._ringIncoming();
    clearTimeout(this._noAnswerT);
    this._noAnswerT = setTimeout(() => { if (this._incoming && this._incoming.roomId === roomId) this._declineIncoming(); }, (Number(call.ring_seconds) || 45) * 1000);
  }

  _ringIncoming() {
    clearTimeout(this._inRingT);
    if (this._config.sounds === false) return;
    const loop = () => {
      if (!this._incoming || !this.$ || this.$.callIn.hidden) return;
      if (this._classicSounds()) {
        this._tone([659.25, 783.99, 659.25, 783.99], 0.18, 0.06, 'sine', 0.25);
        this._inRingT = setTimeout(loop, 2500);
      } else {
        this._snd().play('ring');
        this._inRingT = setTimeout(loop, 4000);
      }
    };
    loop();
  }

  _answerIncoming() {
    const inc = this._incoming;
    if (!inc) return;
    this._incoming = null;
    clearTimeout(this._inRingT); clearTimeout(this._noAnswerT);
    this._peerRoom = inc.roomId;
    this._callTargets = [];
    this._signal('decroche', inc.roomId);
    this._showCallFrame(this._peerLink(inc.roomId, 'maison', this._slug(inc.name), (this._config.call || {}).name || 'Maison', false), `En ligne avec ${inc.name}`);
  }

  _declineIncoming() {
    const inc = this._incoming;
    this._incoming = null;
    clearTimeout(this._inRingT); clearTimeout(this._noAnswerT);
    if (inc) this._signal('refuse', inc.roomId);
    this.$.callIn.hidden = true;
    this.$.callOv.hidden = true;
  }

  /* L'autre bout a refusé ou raccroché. */
  _remoteHangup(type, roomId) {
    if (this._incoming && this._incoming.roomId === roomId) {
      this._incoming = null;
      clearTimeout(this._inRingT); clearTimeout(this._noAnswerT);
      this.$.callIn.hidden = true;
      this.$.callOv.hidden = true;
      return;
    }
    if (!roomId || this._peerRoom !== roomId) return;
    this._peerRoom = null;   // pas de signal en retour
    if (type === 'refuse') this._toast('Appel refusé');
    this._hangup();
  }

  async _startCall(which) {
    if (which === 'tablet') { this._callTablet(); return; }
    const call = this._config.call || {};
    const targets = which === 'all' ? this._callList() : [(call.targets || [])[Number(which)]].filter(Boolean);
    if (!call.room) { this._toast('Aucune salle de visio configurée (call.room)'); return; }
    // Liens Jitsi : pas d'écran « Entrez votre nom », pas de renvoi vers l'appli, nom affiché pré-rempli.
    // VDO.Ninja : salle sans compte, s'intègre dans l'écran, démarre caméra + micro sans clic.
    const isVdo = /vdo\.ninja/.test(call.room);
    // Téléphone : caméra frontale (facingmode=user). Écran : premier périphérique trouvé.
    // Liaison directe (push / view) plutôt qu'une salle : chacun ne reçoit QUE la vidéo de l'autre,
    // sans sa propre image ; un même téléphone ouvert deux fois est refusé (identifiant déjà utilisé).
    // Identifiants uniques à chaque appel : un ancien onglet resté ouvert sur le téléphone
    // ne peut plus bloquer le nouvel appel (« stream ID already in use »).
    const callId = Date.now().toString(36).slice(-5);
    const roomId = ((call.room.match(/[?&]room=([^&#]+)/) || [])[1] || 'maison').replace(/[^A-Za-z0-9_]/g, '_') + '_' + callId;
    const slug = (n) => String(n || 'invite').normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase() || 'invite';
    const vdoBase = 'https://vdo.ninja/?';
    const vdo = (name, phone) => phone
      ? `${vdoBase}push=${roomId}_${slug(name)}&view=${roomId}_maison&webcam&autostart&nopreview&facingmode=user&quality=1&fps=30&label=${encodeURIComponent(name)}`
      : `${vdoBase}push=${roomId}_maison&view=${targets.map((t) => `${roomId}_${slug(t.name)}`).join(',')}&webcam&autostart&nopreview&audiodevice=1&videodevice=1&facingmode=user&quality=2&fps=15&label=${encodeURIComponent(name)}`;
    const direct = (name, phone) => isVdo ? vdo(name, phone) : `${call.room}#config.prejoinConfig.enabled=false&config.prejoinPageEnabled=false&config.disableDeepLinking=true&config.startWithAudioMuted=false&config.startWithVideoMuted=false&userInfo.displayName=${encodeURIComponent(JSON.stringify(name))}`;
    // Page relais https servie par Home Assistant (Nabu Casa) : allume micro et caméra à l'entrée.
    const base = call.relay ? await this._httpsBase() : null;
    const relayPath = call.relay_path || '/local/community/ecran-mural-ha/visio.html';
    const jitsi = (name, phone) => (base && call.relay ? `${base}${relayPath}?room=${encodeURIComponent(call.room)}&name=${encodeURIComponent(name)}` : direct(name, phone));
    this._callTargets = targets;
    // Sonnerie : la notification est renvoyée toutes les 4 s (son à chaque fois) jusqu'à la réponse, au raccroché ou 45 s.
    const critical = call.critical !== false;
    const hookBase = call.answer_webhook ? await this._httpsBase() : null;
    const ring = async (n) => {
      for (const t of targets) {
        if (!t.notify) continue;
        const [d, s] = t.notify.split('.');
        let link = jitsi(t.name || 'Invité', true);
        // Lien via la page relais de Home Assistant : elle signale « décroché » pour arrêter la sonnerie.
        if (hookBase && call.answer_webhook) link = `${hookBase}/local/community/ecran-mural-ha/repondre.html?hook=${encodeURIComponent(call.answer_webhook)}&to=${encodeURIComponent(link)}`;
        const push = critical ? { sound: { name: 'default', critical: 1, volume: Number(call.volume) || 0.8 }, 'interruption-level': 'critical' } : { sound: 'default', 'interruption-level': 'time-sensitive' };
        await this._call(d, s, { title: '📹 Appel visio', message: `${call.name || 'La maison'} vous appelle${n > 1 ? ' …' : ''}`, data: { url: link, clickAction: link, tag: 'ecran-visio', push, actions: [{ action: 'URI', title: 'Répondre', uri: link }] } });
      }
    };
    this._ringing = true;
    clearTimeout(this._ringTimer);
    let n = 0;
    const loop = async () => {
      if (!this._ringing) return;
      n += 1;
      await ring(n);
      if (n * 4 < (Number(call.ring_seconds) || 45)) this._ringTimer = setTimeout(loop, 4000);
      else this._ringing = false;
    };
    await loop();
    if (!this._onCallMsg) {
      // VDO.Ninja prévient la page quand quelqu'un rejoint : on arrête de sonner.
      this._onCallMsg = (ev) => {
        if (!/vdo\.ninja/.test(ev.origin || '')) return;
        const txt = typeof ev.data === 'string' ? ev.data : JSON.stringify(ev.data || {});
        if (/guest-connected|push-connection|new-view-connection|"connected"/i.test(txt)) { this._ringing = false; clearTimeout(this._ringTimer); }
      };
      window.addEventListener('message', this._onCallMsg);
    }
    this.$.callPick.hidden = true;
    this.$.callLive.hidden = false;
    this.$.callOv.classList.add('incall');
    this.$.callText.textContent = targets.length > 1 ? 'Ça sonne chez tout le monde · le premier qui répond' : `Ça sonne chez ${targets[0] ? targets[0].name : ''}`;
    if (window.isSecureContext) {
      this.$.callFrame.innerHTML = `<iframe src="${emEsc(jitsi(call.name || 'Maison'))}" allow="camera *; microphone *; fullscreen; display-capture; autoplay; screen-wake-lock" title="Appel visio"></iframe>`;
    } else {
      // Page en http : le navigateur bloque caméra et micro dans l'écran. On ouvre la salle (https) en plein écran à part.
      this.$.callFrame.innerHTML = '<div class="call-ext">La visio s’ouvre dans une fenêtre à part.<br>Revenez ici pour raccrocher.</div>';
      window.open(jitsi(call.name || 'Maison'), '_blank');
    }
  }

  async _httpsBase() {
    const call = this._config.call || {};
    if (call.relay_base) return String(call.relay_base).replace(/\/$/, '');
    if (location.protocol === 'https:') return location.origin;
    if (this._remoteBase !== undefined) return this._remoteBase;
    try {
      const st = await this._hass.callWS({ type: 'cloud/status' });
      this._remoteBase = st && st.remote_domain && st.remote_enabled !== false ? `https://${st.remote_domain}` : null;
    } catch (e) { this._remoteBase = null; }
    return this._remoteBase;
  }

  async _hangup() {
    this._ringing = false;
    clearTimeout(this._ringTimer);
    clearTimeout(this._noAnswerT);
    if (this._incoming) { this._declineIncoming(); return; }
    if (this._peerRoom) { this._signal('raccroche', this._peerRoom); this._peerRoom = null; }
    // Raccrocher proprement : on demande d'abord à VDO.Ninja de fermer la connexion et de couper
    // caméra et micro (API iframe « close »), puis on retire l'iframe. Sans ça, Android garde la caméra.
    const frame = this.$.callFrame.querySelector('iframe');
    const done = () => { this.$.callFrame.innerHTML = ''; this.$.callOv.hidden = true; this.$.callOv.classList.remove('incall'); };
    if (frame) {
      // On laisse 2 s à VDO.Ninja pour fermer la connexion et éteindre caméra et micro, écran « Appel terminé ».
      this.$.callText.textContent = 'Appel terminé…';
      try { frame.contentWindow.postMessage({ close: true }, '*'); } catch (e) { /* noop */ }
      try { frame.contentWindow.postMessage({ camera: false }, '*'); frame.contentWindow.postMessage({ mic: false }, '*'); } catch (e) { /* noop */ }
      frame.style.visibility = 'hidden';
      setTimeout(() => { try { frame.src = 'about:blank'; } catch (e) { /* noop */ } setTimeout(done, 300); }, 2000);
    } else {
      done();
    }

    for (const t of this._callTargets || []) {
      if (!t.notify) continue;
      const [d, s] = t.notify.split('.');
      try { await this._hass.callService(d, s, { message: 'clear_notification', data: { tag: 'ecran-visio' } }); } catch (e) { /* noop */ }
    }
    this._callTargets = [];
  }

  /* Veille */
  _checkIdle() {
    const timeout = Number(this._config && this._config.idle_timeout) || 0;
    if (!timeout || !this.$ || this._state.idle || this._isMobile()) return;
    if (this._state.pad || this._state.cam != null || !this.$.callOv.hidden || (this.$.annOv && !this.$.annOv.hidden)) return;
    const a = this._alarmInfo();
    if (a.state === 'pending' || a.state === 'triggered') return;
    if (Date.now() - this._last > timeout * 1000) this._sleep();
  }

  _sleep() {
    this._state.idle = true;
    const glow = this._moment() === 'nuit' ? 'rgba(60,80,200,0.22)' : 'rgba(242,150,60,0.16)';
    this.$.idleGlow.style.background = `radial-gradient(circle, ${glow} 0%, transparent 60%)`;
    this.$.idleOv.hidden = false;
    this._stopLiveThumbs();
    this._idleBrightness(true);
  }

  /* Tablette : écran de veille = luminosité réduite (économie de batterie), rétablie au réveil. */
  _idleBrightness(idle) {
    const h = this._hass, c = this._config || {};
    const ent = c.brightness_entity || 'number.entree_tablette_luminosite_de_l_ecran';
    if (!h || !h.user || !/tablette/i.test(h.user.name || '') || !h.states[ent]) return;
    const v = idle ? (c.idle_brightness != null ? c.idle_brightness : 25) : (c.brightness != null ? c.brightness : 179);
    h.callService('number', 'set_value', { entity_id: ent, value: v }).catch(() => {});
  }

  _wake() {
    this._last = Date.now();
    if (!this._state.idle) return;
    this._state.idle = false;
    this.$.idleOv.hidden = true;
    this._idleBrightness(false);
    this._refreshCams();
    const every = (Number(this._config.energy_refresh_hours) || 24) * 3600 * 1000;
    if (this._energyStale && Date.now() - (this._energyLoaded || 0) > every) { this._energyStale = false; this._loadEnergy(); }
  }


  /* ================= Mode téléphone : onglets, sécurité, état, journal ================= */
  _setTab(t, silent) {
    const ok = ['maison', 'cameras', 'securite', 'journal'];
    if (!ok.includes(t)) t = 'maison';
    this._state.tab = t;
    if (this.$.viewport) this.$.viewport.dataset.tab = t;
    ok.forEach((k) => { const b = this.$['tb_' + k]; if (b) b.classList.toggle('on', k === t); });
    if (this.$.jMore) this.$.jMore.style.display = t === 'journal' ? 'none' : '';
    try { localStorage.setItem('ecran-mural-tab', t); } catch (e) { /* noop */ }
    if (!silent) { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { /* noop */ } }
    if (this._hass && (t === 'journal' || t === 'securite')) this._loadJournal();
    if (this._hass && t === 'securite') this._updateSystem();
  }

  _hm(d) { const x = new Date(d); return `${String(x.getHours()).padStart(2, '0')}:${String(x.getMinutes()).padStart(2, '0')}`; }

  _updateSecurity() {
    if (!this.$.secTitle) return;
    const a = this._alarmInfo();
    const st = this._st(this._config.alarm);
    this.$.secTitle.textContent = a.state === 'disarmed' ? 'Désarmée' : a.label;
    this.$.secTitle.style.color = a.state === 'disarmed' ? '#3DD68C' : a.title;
    this.$.secSince.textContent = st && st.last_changed ? `Depuis ${this._hm(st.last_changed)} · ${a.state === 'disarmed' ? 'système prêt' : a.sub.toLowerCase()}` : '';
    const map = { disarmed: 'smDis', armed_night: 'smNight', armed_away: 'smAway' };
    Object.entries(map).forEach(([m, ref]) => this.$[ref].classList.toggle('on', a.state === m || (m === 'armed_away' && a.state === 'armed_vacation')));
    const doors = this._config.doors || [];
    let open = 0, ko = 0;
    this.$.secDoors.innerHTML = doors.map((d) => {
      const s = this._st(d.entity);
      const bad = !s || s.state === 'unavailable' || s.state === 'unknown';
      const isOpen = s && s.state === (d.open_state || 'on');
      if (isOpen) open++;
      if (bad) ko++;
      const kind = d.kind || (/fen[eê]tre|baie|velux/i.test(d.name + ' ' + (s ? s.attributes.friendly_name : '')) ? 'FENÊTRE' : 'PORTE');
      const cls = bad ? 'door-ko' : isOpen ? 'door-open' : '';
      const lab = bad ? 'INJOIGNABLE' : isOpen ? 'OUVERTE' : 'OK';
      return `<div class="door ${cls}"><span class="dot"></span><span class="door-txt"><span class="eb faint">${kind}</span><b>${emEsc(d.name)}</b></span><span class="eb">${lab}</span></div>`;
    }).join('');
    this.$.secCount.textContent = open ? `${open} OUVERTURE${open > 1 ? 'S' : ''}` : 'TOUT EST FERMÉ';
    this.$.secFoot1.textContent = ko ? `${ko} capteur${ko > 1 ? 's' : ''} injoignable${ko > 1 ? 's' : ''}` : 'Capteurs · OK';
    this.$.secFoot2.textContent = `Vérifié ${this._hm(Date.now())}`;
  }

  _secMode(m) {
    const a = this._alarmInfo();
    if (m === 'disarmed') { if (a.state !== 'disarmed') this._openPad(); return; }
    if (a.state === m) return;
    if (a.state !== 'disarmed') { this._toast('Désarmez d’abord pour changer de mode'); return; }
    this._state.padMode = m;
    if (!this._armNeedsCode()) { this._state.code = ''; this._submitCode(); } else this._openPad();
  }

  _updateCamTools() {
    if (!this.$.camTools) return;
    const cams = (this._config.cameras || []).slice(0, 3);
    const html = cams.map((c, i) => {
      const s = this._st(c.entity);
      const ok = s && s.state !== 'unavailable';
      const l = c.light ? this._st(c.light) : null;
      const lightBtn = l ? `<button class="tool press ${l.state === 'on' ? 'on' : ''}" data-act="camlight" data-e="${emEsc(c.light)}">${emIcon('lamp', 18, 'currentColor', 1.8)}<span>${l.state === 'on' ? 'Éteindre' : 'Allumer'} le projecteur</span></button>` : '';
      return `<div class="tool-row"><span class="dot" style="background:${ok ? '#3DD68C' : '#6B6F78'}"></span><b>${emEsc(c.name)}</b><span class="eb faint">${ok ? (s.state === 'streaming' ? 'DIRECT' : 'IMAGE FIXE') : 'INJOIGNABLE'}</span></div>
        <div class="tools">${lightBtn}<button class="tool press" data-act="camfull" data-i="${i}">${emIcon('video', 18, 'currentColor', 1.8)}<span>Plein écran</span></button></div>`;
    }).join('');
    if (html !== this._camToolsHtml) { this._camToolsHtml = html; this.$.camTools.innerHTML = html; }
    const last = (this._journal || []).find((j) => j.kind === 'cam');
    this.$.camLast.textContent = last ? `DERNIER · ${this._hm(last.t)}` : '';
  }

  _scheduleSys() {
    if (this._state.tab !== 'securite') return;
    if (this._sysAt && Date.now() - this._sysAt < 30000) return;
    this._updateSystem();
  }

  async _updateSystem() {
    if (!this.$.sysList || !this._hass) return;
    this._sysAt = Date.now();
    const H = this._hass, c = this._config, rows = [];
    const add = (name, value, level) => rows.push({ name, value, level });
    add('Home Assistant', H.connected === false ? 'Déconnecté' : 'Opérationnel', H.connected === false ? 'ko' : 'ok');
    try {
      const cs = await H.callWS({ type: 'cloud/status' });
      if (cs && cs.logged_in) add('Accès à distance', cs.remote_connected ? 'Nabu Casa · connecté' : 'Nabu Casa · hors ligne', cs.remote_connected ? 'ok' : 'warn');
    } catch (e) { /* noop */ }
    const al = this._st(c.alarm);
    add('Alarmo', !al || al.state === 'unavailable' ? 'Indisponible' : 'Opérationnel', !al || al.state === 'unavailable' ? 'ko' : 'ok');
    const doors = c.doors || [];
    const dOk = doors.filter((d) => { const s = this._st(d.entity); return s && !['unavailable', 'unknown'].includes(s.state); }).length;
    if (doors.length) add('Ouvertures', `${dOk} / ${doors.length} joignables`, dOk === doors.length ? 'ok' : 'warn');
    const cams = (c.cameras || []);
    const cOk = cams.filter((x) => { const s = this._st(x.entity); return s && s.state !== 'unavailable'; }).length;
    if (cams.length) add('Caméras', `${cOk} / ${cams.length} joignables`, cOk === cams.length ? 'ok' : 'warn');
    if (c.thermostat) { const t = this._st(c.thermostat.entity); add('Thermostat', t && t.state !== 'unavailable' ? 'Opérationnel' : 'Indisponible', t && t.state !== 'unavailable' ? 'ok' : 'ko'); }
    const en = (c.energy || []);
    if (en.length) { const n = (this._energy || []).filter((r) => r && r.month != null).length; add('Compteurs', `${n} / ${en.length} à jour`, n === en.length ? 'ok' : 'warn'); }
    if (c.tempo && c.tempo.today) { const t = this._st(c.tempo.today); add('EDF Tempo', t && !['unavailable', 'unknown'].includes(t.state) ? `Aujourd’hui ${t.state}` : 'Indisponible', t && !['unavailable', 'unknown'].includes(t.state) ? 'ok' : 'warn'); }
    const batt = Object.entries(H.states).filter(([id, x]) => x.attributes && x.attributes.device_class === 'battery' && id.startsWith('sensor.')).map(([, x]) => x);
    const vals = batt.filter((x) => !isNaN(parseFloat(x.state)));
    if (batt.length) {
      const low = vals.filter((x) => parseFloat(x.state) <= 20);
      const off = batt.length - vals.length;
      const min = vals.sort((a, b) => parseFloat(a.state) - parseFloat(b.state))[0];
      add('Piles', low.length ? `${low.length} faible${low.length > 1 ? 's' : ''} · ${(min.attributes.friendly_name || '').replace(/ ?batterie/i, '')} ${Math.round(parseFloat(min.state))} %` : off ? `${vals.length} OK · ${off} injoignable${off > 1 ? 's' : ''}` : `${vals.length} OK · min ${Math.round(parseFloat(min.state))} %`, low.length ? 'ko' : off ? 'warn' : 'ok');
    }
    const bk = H.states['event.backup_automatic_backup'];
    if (bk) add('Sauvegarde', bk.attributes.event_type === 'completed' ? `OK · ${new Date(bk.state).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}` : (bk.attributes.event_type === 'failed' ? 'Échec' : 'En cours'), bk.attributes.event_type === 'failed' ? 'ko' : 'ok');
    const col = { ok: '#3DD68C', warn: '#F2B544', ko: '#FF6B4A' };
    this.$.sysList.innerHTML = rows.map((r) => `<div class="sys-row"><span class="dot" style="background:${col[r.level]};box-shadow:0 0 8px ${col[r.level]}"></span><span>${emEsc(r.name)}</span><span class="eb ${r.level === 'ok' ? 'faint' : ''}" style="${r.level === 'ok' ? '' : 'color:' + col[r.level]}">${emEsc(r.value)}</span></div>`).join('');
    const bad = rows.filter((r) => r.level !== 'ok').length;
    this.$.sysHead.textContent = bad ? `${bad} POINT${bad > 1 ? 'S' : ''} À VÉRIFIER` : 'TOUT RÉPOND';
    this.$.sysHead.style.color = bad ? '#F2B544' : '#3DD68C';
    this.$.sysTime.textContent = `Mise à jour · ${this._hm(Date.now())}`;
    this.$.sysVer.textContent = (H.config && H.config.version) || '';
  }

  _journalOnChange() {
    // Recharge le journal (au plus toutes les 20 s) quand l'alarme ou une ouverture change.
    const keys = [this._config.alarm].concat((this._config.doors || []).map((d) => d.entity));
    const sig = keys.map((k) => { const s = this._st(k); return s ? s.last_changed : ''; }).join('|');
    if (sig === this._jSig) return;
    const first = !this._jSig;
    this._jSig = sig;
    if (first) return;
    if (['journal', 'securite'].includes(this._state.tab)) { clearTimeout(this._jTimer); this._jTimer = setTimeout(() => this._loadJournal(), 1500); }
  }

  async _loadJournal() {
    if (!this._hass || !this.$.jList) return;
    const c = this._config;
    const doors = c.doors || [];
    const doorName = {}, doorOpen = {};
    doors.forEach((d) => { doorName[d.entity] = d.name; doorOpen[d.entity] = d.open_state || 'on'; });
    const ids = [c.alarm].concat(doors.map((d) => d.entity)).filter(Boolean);
    const start = new Date(Date.now() - 48 * 3600 * 1000).toISOString();
    let evs = [];
    try { evs = await this._hass.callWS({ type: 'logbook/get_events', start_time: start, end_time: new Date().toISOString() }); } catch (e) { evs = []; }
    const alarmTxt = { disarmed: ['Alarme désarmée', 'ok'], armed_away: ['Alarme armée · Absent', 'arm'], armed_night: ['Alarme armée · Nuit', 'night'], armed_home: ['Alarme armée · Présence', 'night'], armed_vacation: ['Alarme armée · Vacances', 'arm'], arming: ['Armement en cours', 'warn'], pending: ['Ouverture détectée · délai d’entrée', 'warn'], triggered: ['ALARME DÉCLENCHÉE', 'alert'] };
    // Capteurs de l'alarme (liste Alarmo si accessible, sinon tout capteur d'ouverture / mouvement / manipulation).
    if (!this._alarmSensors) {
      try { const r = await this._hass.callWS({ type: 'alarmo/sensors' }); this._alarmSensors = Object.keys(r || {}); } catch (e) { this._alarmSensors = []; }
    }
    const watched = new Set(this._alarmSensors.length ? this._alarmSensors : Object.keys(this._hass.states).filter((id) => id.startsWith('binary_sensor.')
      && ['motion', 'opening', 'door', 'window', 'garage_door', 'tamper'].includes((this._hass.states[id].attributes || {}).device_class)));
    doors.forEach((d) => watched.add(d.entity));
    const recentOn = [];
    let cause = null;
    const out = [];
    (evs || []).forEach((e) => {
      const t = (e.when || 0) * 1000;
      if (watched.has(e.entity_id) && e.state === 'on') recentOn.push({ t, id: e.entity_id });
      if (e.entity_id === c.alarm && alarmTxt[e.state]) {
        let txt = alarmTxt[e.state][0];
        if (e.state === 'pending' || e.state === 'triggered') {
          // Capteur responsable : le dernier déclenché juste avant (ou celui du délai d'entrée).
          const hit = recentOn.filter((x) => x.t <= t + 500 && x.t >= t - 60000).pop();
          if (hit) cause = { id: hit.id, t };
          else if (!(e.state === 'triggered' && cause && t - cause.t < 600000)) cause = null;
          const lbl = !cause ? '' : !this._hass.states[cause.id] && doorName[cause.id] ? `ouverture ${doorName[cause.id].toLowerCase()}` : emSensorLabel(this._hass.states[cause.id], cause.id);
          if (e.state === 'pending') txt = lbl ? `Délai d’entrée · détection par ${lbl}` : 'Détection · délai d’entrée';
          else txt = lbl ? `ALARME · intrusion détectée par ${lbl}` : alarmTxt.triggered[0];
        } else cause = null;
        out.push({ t, txt, kind: alarmTxt[e.state][1] });
      }
      else if (doorName[e.entity_id] && (e.state === 'on' || e.state === 'off')) { const op = e.state === doorOpen[e.entity_id]; out.push({ t, txt: `${doorName[e.entity_id]} · ${op ? 'ouverture' : 'fermeture'}`, kind: op ? 'door' : 'door-off' }); }
      else if (e.domain === 'ecran_mural' || (e.name === 'Caméra' && e.message)) out.push({ t, txt: e.message.charAt(0).toUpperCase() + e.message.slice(1), kind: 'cam' });
    });
    out.sort((a, b) => b.t - a.t);
    // Les fermetures de portes n'apparaissent que sur le journal complet.
    this._journal = out;
    const full = this._state.tab === 'journal';
    const list = (full ? out : out.filter((x) => x.kind !== 'door-off')).slice(0, full ? 60 : 6);
    const col = { ok: '#3DD68C', arm: '#FF6B4A', night: '#8B9CFF', warn: '#F2B544', alert: '#E5484D', door: '#F2B544', 'door-off': '#6B6F78', cam: '#7FB0FF' };
    let lastDay = '';
    const today = new Date().toDateString();
    this.$.jList.innerHTML = list.length ? list.map((x) => {
      const d = new Date(x.t);
      const day = d.toDateString();
      let head = '';
      if (full && day !== lastDay) { lastDay = day; head = `<div class="j-day eb faint">${day === today ? 'AUJOURD’HUI' : d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</div>`; }
      return `${head}<div class="j-row"><span class="j-time">${this._hm(x.t)}</span><span class="j-dot" style="background:${col[x.kind] || '#A3A6AD'}"></span><span class="j-txt">${emEsc(x.txt)}</span></div>`;
    }).join('') : '<p class="small faint">Rien à signaler sur les dernières 48 h.</p>';
    this.$.jHead.textContent = out[0] ? `DERNIER · ${this._hm(out[0].t)}` : '';
    this._updateCamTools();
  }

  /* Bips d'ambiance : délai d'entrée = 2 bips/s (plus rapides sur la fin), armement = 1 bip doux toutes les 2 s, alarme = sirène. */
  _beepFor(state) {
    if (this._beepState === state) return;
    this._beepState = state;
    clearTimeout(this._beepTimer);
    if (this._config.sounds === false || this._isMobile()) return;
    const st = this._st(this._config.alarm);
    const started = Date.now();
    const delay = st && st.attributes.delay ? Number(st.attributes.delay) * 1000 : 30000;
    const loop = () => {
      if (this._beepState !== state) return;
      let next = 1000;
      if (state === 'pending') {
        const left = delay - (Date.now() - started);
        if (this._classicSounds()) this._tone([1760, 1760], 0.09, 0.12, 'square', 0.07);
        else this._snd().play(left < 10000 ? 'pending_fast' : 'pending');
        next = left < 10000 ? 500 : 1000;
      } else if (state === 'arming') {
        if (this._classicSounds()) this._tone([1318], 0.12, 0, 'sine', 0.05);
        else this._snd().play('arming');
        next = 2000;
      } else if (state === 'triggered') {
        if (this._classicSounds()) this._tone([880, 1175, 880, 1175], 0.22, 0.02, 'sawtooth', 0.12);
        else this._snd().play('alarm');
        next = 1000;
      } else return;
      this._beepTimer = setTimeout(loop, next);
    };
    if (['pending', 'arming', 'triggered'].includes(state)) loop();
  }

  _tone(freqs, dur, gap, type, vol) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this._ctx || (this._ctx = new AC());
      if (ctx.state === 'suspended') ctx.resume();
      freqs.forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        const t = ctx.currentTime + i * (dur + gap);
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        g.gain.setValueAtTime(vol, t + dur - 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + dur + 0.02);
      });
    } catch (e) { /* noop */ }
  }

  /* Sons */
  /* Ambiance sonore : lounge (défaut), jarvis, cristal, ou classique (anciens bips). */
  _classicSounds() { return (this._config.sound_theme || 'lounge') === 'classique'; }

  _snd() {
    const th = this._config.sound_theme || 'lounge';
    if (!this._sound) this._sound = new EmSound(th, this._lite);
    this._sound.theme = th;
    return this._sound;
  }

  _chime(kind) {
    if (this._config.sounds === false) return;
    if (!this._classicSounds()) { try { this._snd().play(kind); } catch (e) { /* noop */ } return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this._ctx || (this._ctx = new AC());
      const notes = kind === 'arm' ? [523.25, 783.99] : kind === 'disarm' ? [783.99, 523.25] : kind === 'tap' ? [1046.5] : [196, 174.6];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        const t = ctx.currentTime + i * 0.13;
        o.type = kind === 'error' ? 'triangle' : 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.03 : 0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'tap' ? 0.08 : 0.6));
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + 0.7);
      });
    } catch (e) { /* noop */ }
  }
}

/* Compteur à rouleaux (odomètre) */
class EmOdo {
  constructor(el) { this.el = el; this.val = null; }
  set(str) {
    str = String(str);
    if (str === this.val) return;
    const same = this.val != null && this.val.length === str.length && [...str].every((ch, i) => /[0-9]/.test(ch) === /[0-9]/.test(this.val[i]));
    if (!same) {
      this.el.innerHTML = [...str].map((ch) => /[0-9]/.test(ch)
        ? `<span class="odo-d"><span class="odo-s">${EM_STRIP.map((n) => `<span>${n}</span>`).join('')}</span></span>`
        : `<span class="odo-c">${emEsc(ch)}</span>`).join('');
    }
    const strips = this.el.querySelectorAll('.odo-s');
    let k = 0;
    [...str].forEach((ch) => { if (/[0-9]/.test(ch)) { strips[k].style.transform = `translateY(${-parseInt(ch, 10)}em)`; k++; } });
    this.val = str;
  }
}

const EM_CSS = `
:host{display:block}
*{box-sizing:border-box}
button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;color:inherit;touch-action:manipulation}
:host,.viewport{touch-action:manipulation}
h1,h2,h3,p{margin:0}
.viewport{position:relative;width:100%;height:var(--ecran-mural-height,calc(100vh - var(--header-height,0px)));min-height:320px;overflow:hidden;background:#05070E;transition:background 2s ease}
.stage{position:absolute;left:0;top:0;width:1280px;height:800px;transform-origin:0 0;color:#F2F1EE;font-family:Geist,Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;overflow:hidden;transition:background 2s ease;--glass:rgba(255,255,255,0.045);--line:rgba(255,255,255,0.08)}
.bg{position:absolute;inset:0;pointer-events:none}
.blob{position:absolute;border-radius:50%;transition:background 2s ease}
.b1{width:1100px;height:1100px;left:-420px;top:220px;animation:drift 38s ease-in-out infinite}
.b2{width:1000px;height:1000px;right:-360px;top:-460px;animation:drift 46s ease-in-out infinite reverse}
.b3{width:700px;height:700px;right:120px;bottom:-420px}
.tint{position:absolute;inset:0;transition:background 1.2s ease}
.grid{position:relative;height:100%;padding:24px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.col{display:flex;flex-direction:column;gap:16px;min-height:0}
.span2{grid-column:span 2}
.card{border-radius:26px;padding:18px 20px;background:var(--glass);backdrop-filter:blur(28px) saturate(150%);-webkit-backdrop-filter:blur(28px) saturate(150%);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,0.08),0 24px 48px -28px rgba(0,0,0,0.7);display:flex;flex-direction:column;gap:10px;min-height:0}
h2{font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
h3{font-size:13px;font-weight:500;color:#A3A6AD}
.muted{color:#A3A6AD}.faint{color:#8A8E97;font-weight:400}.small{font-size:12px}.lg{font-size:17px}
.warm{color:#F2B544}.cool{color:#7FB0FF}.warm-bg{background:#F2B544}
.row-between{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.rel{position:relative}
.eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#8A8E97}
.press{transition:transform .5s cubic-bezier(.34,1.56,.64,1),background .4s ease,border-color .4s ease,box-shadow .5s ease,color .3s ease}
.press:active{transform:scale(.95);transition-duration:.08s}

.clock{padding:16px 16px 16px 24px;gap:2px;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.clock-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.clock-head p{font-size:14px}
.clock-btns{display:flex;gap:8px}
.sq{width:44px;height:44px;border-radius:14px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.05);color:#C9CBD0;display:flex;align-items:center;justify-content:center;padding:0}
.sq-green{border-color:rgba(61,214,140,0.35);background:rgba(61,214,140,0.10);color:#3DD68C}
.time{margin-top:14px;font-size:100px;font-weight:200;letter-spacing:-0.06em;line-height:1;display:flex;font-variant-numeric:tabular-nums}
.odo-d{display:inline-block;height:1em;overflow:hidden;line-height:1em}
.odo-s{display:flex;flex-direction:column;transition:transform .9s cubic-bezier(.34,1.25,.64,1)}
.odo-s span{height:1em;line-height:1em}
.time .odo-c{opacity:.5}
.outdoor{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.07)}
.outdoor-t{font-size:20px;font-weight:300;letter-spacing:-0.02em;font-variant-numeric:tabular-nums}

.weather{flex:1}
.svgt{fill:#8A8E97;font-size:10px;font-family:"Geist Mono",ui-monospace,monospace}
.wicons{position:relative;height:20px;margin:2px 0 -4px}.wicons span{position:absolute;top:0;transform:translateX(-50%);display:flex}
.rain{display:flex;align-items:flex-end;gap:3px;height:56px}
.rain span{flex:1;border-radius:3px}
.axis{display:flex;justify-content:space-between;font-family:"Geist Mono",ui-monospace,monospace;font-size:10px;color:#8A8E97}

.tempo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.tempo-tile{border-radius:16px;padding:12px 14px;border:1px solid;transition:all .6s ease}
.tempo-v{margin-top:2px;font-size:22px;font-weight:600;display:flex;align-items:center;gap:8px}
.tdot{width:9px;height:9px;border-radius:50%}

.alarm{height:208px;flex-direction:row;align-items:center;gap:28px;padding:20px 28px 20px 20px;border-radius:30px}
.alarm-btn{position:relative;flex:none;width:146px;height:146px;margin-left:11px;border-radius:50%;border:1.5px solid;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:0}
.alarm-action{font-size:19px;font-weight:600}
.ring{position:absolute;inset:-2px;border-radius:50%;border:2px solid;animation:ring 2.4s ease-out infinite}
.alarm-info{display:flex;flex-direction:column;gap:6px;min-width:0}
.alarm-info h1{font-size:52px;font-weight:300;letter-spacing:-0.045em;line-height:1.02;transition:color .6s ease}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{display:inline-flex;align-items:center;gap:7px;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,0.06);font-size:13px;color:#C9CBD0}
.chip-open{background:rgba(255,107,74,0.14);color:#FFB3A1}
.chip .dot,.dot{width:7px;height:7px;border-radius:50%;display:inline-block}

.cams{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);grid-auto-rows:minmax(0,1fr);gap:16px}
.cams .cam{height:auto;min-height:0}
.grid .cams .cam-empty > span{display:none}
.mobile .cams .cam-empty > span{display:inline}
.cam{position:relative;height:166px;border-radius:24px;overflow:hidden;padding:0;text-align:left;background:rgba(8,10,14,0.55);border:1px solid var(--line);display:flex;align-items:center;justify-content:center}
.cam img{display:none;position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.visitor{display:inline-block;margin-top:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#F2F1EE;font-weight:600;font-size:18px}.visitor.known{background:rgba(91,201,138,.22);color:#BFF0D2}
.cam-live{position:absolute;inset:0}.cam-live .stream{width:100%;height:100%;display:block;object-fit:cover;--video-max-height:100%}
.cam-empty{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px;color:#8A8E97}
.cam-tag{position:absolute;top:12px;left:12px;display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:999px;background:rgba(0,0,0,0.5);backdrop-filter:blur(8px);font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase}
.live{width:6px;height:6px;border-radius:50%;background:#FF6B4A;animation:blink 1.6s ease-in-out infinite}
.cam-time{position:absolute;top:12px;right:14px;font-family:"Geist Mono",ui-monospace,monospace;font-size:11px;color:#C9CBD0;text-shadow:0 1px 4px rgba(0,0,0,.8)}
.cam-label{position:absolute;left:14px;bottom:12px;display:flex;flex-direction:column;text-shadow:0 1px 6px rgba(0,0,0,.8)}
.cam-priv{position:absolute;inset:0;overflow:hidden;background:#0B0D12}
.cam-priv-bg{position:absolute;inset:-24px;background:linear-gradient(135deg,#2A2F3A,#12151C) center/cover;filter:blur(16px) saturate(.6) brightness(.55);transform:scale(1.05)}
.cam-priv-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#E6E7EA;text-shadow:0 1px 6px rgba(0,0,0,.7)}
.cam-priv-in svg{padding:13px;box-sizing:content-box;border-radius:50%;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18)}
.cam-off > .cam-tag,.cam-off .cam-time{display:none}
.cam-priv-tag{color:#E6E7EA}
.cam-label b{font-size:15px;font-weight:500}.cam-label span{font-size:12px;color:#C9CBD0}

.scenes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.scene{height:112px;border-radius:24px;padding:16px 18px;text-align:left;display:flex;flex-direction:column;justify-content:space-between;color:#A3A6AD;background:var(--glass);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,0.07);backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px)}
.scene b{display:block;font-size:16px;font-weight:500;color:#F2F1EE}.scene span span{display:block;font-size:12px;color:#A3A6AD;margin-top:2px}
.scene-on{background:rgba(242,181,68,0.14);border-color:rgba(242,181,68,0.55);box-shadow:0 0 46px -10px rgba(242,181,68,0.65),inset 0 1px 0 rgba(255,255,255,0.10);color:var(--accent)}

.covers{flex:1;padding:16px 18px 18px;gap:12px}
.cv-grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.cv{display:flex;flex-direction:column;gap:8px;min-height:0}
.cv-pill{position:relative;flex:1;min-height:0;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;background:rgba(255,255,255,0.05);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,0.08),0 12px 26px -16px rgba(0,0,0,0.85);transform:perspective(420px) rotateX(0deg);transition:transform .55s cubic-bezier(.34,1.56,.64,1),border-color .4s ease}
.cv-btn{position:relative;flex:1;min-height:44px;border:0;margin:0;padding:0;background:transparent;color:#C9CBD0;display:flex;align-items:center;justify-content:center;transition:background .4s ease,color .3s ease}
.cv-on-up{background:rgba(242,181,68,0.16);color:var(--accent)}.cv-on-up svg{animation:nudgeUp .6s ease-in-out 3}
.cv-on-down{background:rgba(127,176,255,0.16);color:#7FB0FF}.cv-on-down svg{animation:nudgeDown .6s ease-in-out 3}
.cv-sep{height:1px;margin:0 16px;background:rgba(255,255,255,0.10)}
.cv-sweep{position:absolute;inset:0;pointer-events:none;opacity:0}
.sweep-up{opacity:1;background:linear-gradient(to top,transparent 0%,rgba(242,181,68,0.30) 50%,transparent 100%);animation:sweepUp 1.1s cubic-bezier(.65,0,.35,1) 2}
.sweep-down{opacity:1;background:linear-gradient(to bottom,transparent 0%,rgba(127,176,255,0.30) 50%,transparent 100%);animation:sweepDown 1.1s cubic-bezier(.65,0,.35,1) 2}
.cv-label{text-align:center;font-size:14px;font-weight:500;white-space:nowrap;transition:color .3s ease}
.gar-pill{position:relative;flex:1;min-height:0;border-radius:20px;border:1px solid var(--line);background:rgba(255,255,255,0.05);box-shadow:inset 0 1px 0 rgba(255,255,255,0.08),0 12px 26px -16px rgba(0,0,0,0.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:8px 4px;color:#C9CBD0}
.gar-state{font-size:15px;font-weight:600;color:#F2F1EE}
.gar-hint{font-size:11px;color:#8A8E97;text-align:center;line-height:1.2}
.gar-dot{position:absolute;top:10px;right:10px;width:8px;height:8px;border-radius:50%;background:#6B6F78}
.gar-pill[data-state="closed"] .gar-dot{background:#3DD68C;box-shadow:0 0 8px #3DD68C}
.gar-pill[data-state="open"]{border-color:rgba(255,107,74,0.55);background:rgba(255,107,74,0.12);color:#FF8A6E}
.gar-pill[data-state="open"] .gar-dot{background:#FF6B4A;box-shadow:0 0 8px #FF6B4A}
.gar-pill[data-state="moving"]{border-color:rgba(127,176,255,0.5);background:rgba(127,176,255,0.12);color:#9CC2FF}
.gar-pill[data-state="moving"] .gar-dot{background:#7FB0FF;animation:blink 1s ease-in-out infinite}
.gar-pill[data-state="moving"][data-door="closed"] .gar-dot{background:#3DD68C}
.gar-pill[data-state="moving"][data-door="open"] .gar-dot{background:#FF6B4A}
.gar-pill:disabled{opacity:.45}

.thermo{position:relative;overflow:hidden;padding:22px 18px;flex:none}
.th-half{position:absolute;left:0;right:0;height:50%;z-index:0;border:0;margin:0;padding:0;background:transparent;color:rgba(255,255,255,0.38);display:flex;justify-content:center;transition:background .35s ease,color .3s ease;-webkit-tap-highlight-color:transparent}
.th-up{top:0;align-items:flex-start;padding-top:8px}
.th-down{bottom:0;align-items:flex-end;padding-bottom:8px}
.th-up:active{background:linear-gradient(180deg,rgba(242,181,68,0.16),transparent 75%);color:#FFD27A;transition-duration:.05s}
.th-down:active{background:linear-gradient(0deg,rgba(127,176,255,0.16),transparent 75%);color:#9CC2FF;transition-duration:.05s}
.thermo .dial,.thermo-flame{position:relative;z-index:1}
.thermo-flame{pointer-events:none}
.thermo-glow{position:absolute;left:50%;top:50%;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;background:radial-gradient(circle,rgba(242,181,68,0.38) 0%,transparent 60%);opacity:0;transition:opacity 1.4s ease;animation:breathe 4s ease-in-out infinite;pointer-events:none}
.chip-s{flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;background:rgba(255,255,255,0.06);color:#A3A6AD;transition:all .6s ease}
.chip-warm{background:rgba(242,181,68,0.16);color:var(--accent)}
.thermo-flame{position:absolute!important;top:14px;right:14px;z-index:1;width:34px;height:34px;padding:0;justify-content:center}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.dial{position:relative;width:224px;height:224px;align-self:center;pointer-events:none}
.dial svg{width:100%;height:100%}
.arc{transition:stroke-dasharray .8s cubic-bezier(.34,1.3,.64,1);filter:drop-shadow(0 0 8px rgba(242,181,68,0.55))}
.dial-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;pointer-events:none}
.setp{font-size:56px;font-weight:200;letter-spacing:-0.05em;line-height:1;display:flex;font-variant-numeric:tabular-nums}
.setp .odo-s{transition:transform .7s cubic-bezier(.34,1.4,.64,1)}
.thermo-btns{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:2px}
.thermo-btns .tbtn{height:40px;border-radius:15px;padding:0;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.14);box-shadow:inset 0 1px 0 rgba(255,255,255,0.18),inset 0 -8px 16px rgba(0,0,0,0.18),0 14px 26px -14px rgba(0,0,0,0.9)}
.tbtn-cool{color:#9CC2FF;background:linear-gradient(180deg,rgba(127,176,255,0.20),rgba(127,176,255,0.06))}
.tbtn-hot{color:#FFD27A;background:linear-gradient(180deg,rgba(242,181,68,0.22),rgba(242,181,68,0.06))}
.tbtn-cool:active{box-shadow:0 0 28px -4px rgba(127,176,255,0.7),inset 0 1px 0 rgba(255,255,255,0.18)}
.tbtn-hot:active,.tbtn-warm{box-shadow:0 0 30px -4px rgba(242,181,68,0.65),inset 0 1px 0 rgba(255,255,255,0.2)}
.tbtn-warm{border-color:rgba(242,181,68,0.5)}

.energy{flex:none;padding:14px 18px;gap:8px}
.seg{display:flex;padding:3px;border-radius:999px;background:rgba(255,255,255,0.06)}
.seg button{border:0;padding:5px 11px;border-radius:999px;font-size:12px;background:transparent;color:#C9CBD0;transition:background .3s ease}
.seg button.on{background:#F2F1EE;color:#0B0C0E}
.en-head{align-items:center}.en-head h2{flex:1}
.en-total{white-space:nowrap;font-size:20px;font-weight:300;letter-spacing:-0.03em;font-variant-numeric:tabular-nums}
.en-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.en-list > p{grid-column:1/-1}
.en-row{display:flex;align-items:center;gap:7px;padding:8px 10px;border-radius:16px;background:rgba(255,255,255,0.035);min-width:0}
.en-ico{flex:none;width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center}
.en-txt{flex:1;min-width:0;display:flex;flex-direction:column}
.en-name{font-size:12px;color:#A3A6AD}.en-cost{white-space:nowrap;font-size:17px;letter-spacing:-0.02em;font-variant-numeric:tabular-nums}.en-vol{font-size:12px;color:#8A8E97;font-variant-numeric:tabular-nums}
.en-side{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.en-row .en-ico{width:26px;height:26px;border-radius:9px}.en-row .en-ico svg{width:15px;height:15px}
.en-txt{overflow:hidden}
.en-txt .en-delta{align-self:flex-start;margin-top:2px;white-space:nowrap}
.en-side .en-vol{white-space:nowrap;font-size:10.5px}
.en-txt{flex:none}
.en-bars{display:flex;align-items:flex-end;gap:2px;height:26px}
.en-bars span{width:4px;border-radius:2px;transition:height .6s cubic-bezier(.34,1.4,.64,1)}
.en-delta{padding:2px 7px;border-radius:999px;font-size:11px;font-weight:500}

.halo{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 1.2s ease,box-shadow 1.2s ease;animation:breathe 3.6s ease-in-out infinite}
.halo.fast{animation-duration:1s}

.overlay{position:absolute;inset:0;z-index:20;background:rgba(6,7,9,0.5);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);display:flex;align-items:center;justify-content:center;animation:fadein .3s ease}
.overlay[hidden],[hidden]{display:none!important}
.dialog{position:relative;width:1024px;height:640px;border-radius:40px;padding:56px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);box-shadow:inset 0 1px 0 rgba(255,255,255,0.12);animation:rise .45s cubic-bezier(.2,.9,.25,1.05)}
.xbtn{position:absolute;top:24px;right:24px;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.04);display:flex;align-items:center;justify-content:center;padding:0;z-index:2}
.xbtn-lg{width:52px;height:52px}
.big{font-size:56px;font-weight:300;letter-spacing:-0.045em;line-height:1.02}
.pad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px}
.pad-left{display:flex;flex-direction:column;justify-content:center;gap:14px}
.modes{display:flex;gap:10px;margin-top:8px}
.mode{padding:12px 20px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);font-size:16px;font-weight:500;background:rgba(255,255,255,0.05)}
.mode.on{background:#F2F1EE;color:#0B0C0E}
.modes-big{flex-direction:column;gap:14px;margin-top:18px}.modes-big .mode{padding:22px 28px;font-size:22px;border-radius:24px;text-align:left;background:rgba(255,255,255,0.06);color:#F2F1EE}.modes-big .mode.on{background:rgba(255,255,255,0.06);color:#F2F1EE}
.pin{display:flex;gap:18px;margin-top:22px}
.pin.shake{animation:shake .4s ease}
.pin-dot{width:18px;height:18px;border-radius:50%;border:1.5px solid #F2F1EE;transition:background .15s ease,box-shadow .3s ease}
.pin-dot.on{background:#F2F1EE;box-shadow:0 0 14px rgba(255,255,255,0.6)}
.pin-err{min-height:22px;font-size:15px;color:#FF8A6E}
.pad-nocode{grid-template-columns:1fr;grid-template-rows:auto 1fr;gap:32px}.pad-nocode .pad-left{gap:10px}
.arm-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-self:stretch}
.arm-tile{border-radius:32px;padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;border:1px solid;box-shadow:inset 0 1px 0 rgba(255,255,255,0.14),0 24px 40px -24px rgba(0,0,0,0.9)}
.arm-ico{width:112px;height:112px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:10px}
.arm-name{font-size:30px;font-weight:400;letter-spacing:-0.02em;color:#F2F1EE}
.arm-sub{font-size:15px;color:#A3A6AD}
.arm-away{color:#FF8A6E;border-color:rgba(255,107,74,0.35);background:linear-gradient(180deg,rgba(255,107,74,0.16),rgba(255,107,74,0.04))}
.arm-away .arm-ico{background:radial-gradient(circle,rgba(255,107,74,0.28),rgba(255,107,74,0.06) 70%);box-shadow:0 0 50px -10px rgba(255,107,74,0.6)}
.arm-night{color:#A9B5FF;border-color:rgba(139,156,255,0.35);background:linear-gradient(180deg,rgba(139,156,255,0.16),rgba(139,156,255,0.04))}
.arm-night .arm-ico{background:radial-gradient(circle,rgba(139,156,255,0.28),rgba(139,156,255,0.06) 70%);box-shadow:0 0 50px -10px rgba(139,156,255,0.6)}
.keys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-content:center}
.key{height:104px;border-radius:52px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.06);font-size:38px;font-weight:200;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:inset 0 1px 0 rgba(255,255,255,0.06);font-variant-numeric:tabular-nums}
.key-ghost{background:transparent}.key-small{font-size:17px;font-weight:400}

.camfull{width:1232px;height:752px;padding:0;overflow:hidden;background:#07090C;border-radius:32px;animation:grow .55s cubic-bezier(.2,.9,.25,1.05)}
.camfull-media{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.camfull-media .stream{position:relative;width:100%;height:100%;object-fit:contain;display:block;--video-max-height:100%}
.camfull-blur{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(40px) brightness(.45);transform:scale(1.1)}
.big-empty{font-size:15px}
.camfull-head{position:absolute;left:28px;top:24px;display:flex;flex-direction:column;gap:6px;text-shadow:0 1px 8px rgba(0,0,0,.8)}
.camfull-title{font-size:36px;font-weight:300;letter-spacing:-0.03em}
.ringing{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:rgba(242,181,68,0.16);color:#F2B544;font-size:14px;font-weight:500}
.ringing .dot{width:8px;height:8px;animation:blink 1s ease-in-out infinite}
.camfull-actions{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);display:flex;gap:12px}
.pill{height:56px;padding:0 26px;border-radius:999px;font-size:16px;font-weight:600;display:inline-flex;align-items:center;gap:10px}
.pill-ghost{border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.08);backdrop-filter:blur(12px)}
.snap-tag{position:absolute;left:28px;bottom:32px;padding:8px 14px;border-radius:999px;background:rgba(0,0,0,0.55);color:#F2F1EE;font-size:14px;font-weight:600}
.snap-live{position:absolute;right:28px;bottom:28px;z-index:2}
.pill-red{border:0;background:#D93A3F;color:#FFFFFF;box-shadow:0 0 40px -10px #D93A3F}

.callbox{display:flex;flex-direction:column;gap:20px}
.callbox > div{display:flex;flex-direction:column;gap:10px;height:100%}
.call-grid{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:18px}
.call-target{border-radius:28px;padding:28px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.05);text-align:left;display:flex;flex-direction:column;justify-content:space-between}
.call-target b{display:block;font-size:28px;font-weight:400;letter-spacing:-0.02em}.call-target span span{display:block;font-size:15px;color:#A3A6AD;margin-top:4px}
.avatars{display:flex}
.avatar{width:72px;height:72px;border-radius:50%;border:3px solid rgba(20,22,27,0.9);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:500;color:#0B0C0E}
.call-live{gap:14px}
.call-frame{flex:1;border-radius:24px;overflow:hidden;background:#000}
.call-ext{height:100%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:20px;line-height:1.5;color:#A3A6AD}
.call-frame iframe{width:100%;height:100%;border:0}
.avatar-ico{display:inline-flex;align-items:center;justify-content:center}
.callbox > .call-in{align-items:center;justify-content:center;text-align:center;gap:14px}
.call-in .avatar.call-in-av{width:120px;height:120px;font-size:52px;margin:18px 0 6px;animation:em-callpulse 1.6s ease-in-out infinite}
@keyframes em-callpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.call-in-btns{display:flex;gap:24px;margin-top:28px}
.callbox .call-in-btns .pill{height:72px;padding:0 40px;font-size:20px}
.pill-green{border:0;background:#2FA866;color:#FFFFFF;box-shadow:0 0 40px -10px #2FA866}
.pill-blue{border:0;background:#3B7BF2;color:#FFFFFF;box-shadow:0 0 40px -10px #3B7BF2}
.sq-blue{border-color:rgba(110,160,255,0.35);background:rgba(110,160,255,0.10);color:#8DB2FF}
.annbox{width:880px;height:auto;padding:48px;display:flex;flex-direction:column;gap:10px;align-self:flex-start;margin-top:60px}
.ann-row{display:flex;gap:14px;align-items:stretch;margin-top:18px}
.ann-text{flex:1;min-width:0;resize:none;border-radius:22px;padding:16px 20px;font:inherit;font-size:22px;line-height:1.35;color:inherit;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);outline:none}
.ann-text:focus{border-color:#8DB2FF;box-shadow:0 0 0 3px rgba(110,160,255,0.18)}
.ann-text::placeholder{color:#7C808A}
.annbox .ann-row .pill{height:auto;min-height:64px;padding:0 30px;font-size:18px}
.ann-sp,.ann-msgs{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.ann-msgs{margin-top:20px}
.ann-chip{display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:999px;font-size:17px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.05);color:#C9CBD0}
.ann-sp .ann-chip{opacity:.55}
.ann-sp .ann-chip.on{opacity:1;border-color:rgba(110,160,255,0.5);background:rgba(110,160,255,0.14);color:#CFE0FF}
.mobile .annbox{margin-top:0;align-self:center}
.mobile .ann-row{flex-direction:column}
.mobile .ann-text{font-size:18px}
.counting [data-ref="alarmAction"]{font-size:44px;font-weight:300;letter-spacing:-0.03em;font-variant-numeric:tabular-nums}
/* ---------- Ma journée ---------- */
/* L'horloge est un vrai bouton : sur la tablette Android, un simple texte cliquable ne recevait pas le toucher. */
.time-btn{cursor:pointer;background:none;border:0;padding:0;margin-left:0;margin-right:0;text-align:left;-webkit-user-select:none;user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.daybox{width:1152px;height:720px;padding:40px 44px 32px;display:grid;grid-template-columns:1fr 400px;grid-template-rows:1fr auto;gap:24px 36px}
.day-left{display:flex;flex-direction:column;min-height:0}
.day-hello{font-size:46px;font-weight:300;letter-spacing:-0.025em;margin:6px 0 22px;line-height:1.05}
.day-hello em{font-style:normal;color:var(--accent);font-weight:400}
.ribbon{position:relative;height:46px;margin:0 6px 22px}
.rib-track{position:absolute;left:0;right:0;top:12px;height:10px;border-radius:99px;background:repeating-linear-gradient(90deg,rgba(255,255,255,0.10) 0 2px,transparent 2px 7px)}
.rib-tick{position:absolute;top:30px;transform:translateX(-50%);font-size:11px;color:#8A8E97;font-variant-numeric:tabular-nums}
.rib-ev{position:absolute;top:8px;height:18px;border-radius:7px;background:var(--c);box-shadow:0 0 18px -4px var(--c);opacity:.9}
.rib-now{position:absolute;top:0;bottom:12px;width:2px;background:#fff;transform:translateX(-1px);border-radius:2px;box-shadow:0 0 12px #fff}
.rib-now i{position:absolute;top:-4px;left:-4px;width:10px;height:10px;border-radius:50%;background:#fff}
.day-events{display:flex;flex-direction:column;gap:10px;overflow:hidden}
.ev{display:grid;grid-template-columns:78px 1fr;gap:16px;align-items:center;padding:12px 16px 12px 0;border-radius:18px;position:relative}
.ev::before{content:"";position:absolute;left:84px;top:12px;bottom:12px;width:3px;border-radius:3px;background:var(--c)}
.ev-live{background:linear-gradient(90deg,rgba(255,255,255,0.07),transparent)}
.ev-time{text-align:right;font-variant-numeric:tabular-nums;display:flex;flex-direction:column;line-height:1.15}
.ev-time span{font-size:20px;font-weight:500}.ev-time small{font-size:12px;color:#8A8E97}
.ev-body{padding-left:14px;min-width:0}
.ev-title{font-size:19px;font-weight:500;margin:0;display:flex;align-items:center;gap:10px;min-width:0}.ev-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.ev-sub{margin:3px 0 0;font-size:13px;color:#8A8E97;display:flex;align-items:center;gap:5px}
.ev-badge{white-space:nowrap;font-size:12px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(242,181,68,0.16);color:#F2B544;flex:none}
.ev-badge.live{background:rgba(91,201,138,0.18);color:#7BE0A6}
.day-empty{font-size:18px;padding:18px 0}
.day-right{display:flex;flex-direction:column;gap:16px;min-height:0}
.routes{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.route{position:relative;border-radius:26px;padding:16px 18px 14px;background:var(--glass);backdrop-filter:blur(28px) saturate(150%);-webkit-backdrop-filter:blur(28px) saturate(150%);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,0.08),0 24px 48px -28px rgba(0,0,0,0.7);overflow:hidden;min-height:150px;display:flex;flex-direction:column}
.route-line{position:absolute;inset:auto 0 0 0;width:100%;height:58px;opacity:.55}
.rl-base{fill:none;stroke:rgba(255,255,255,0.14);stroke-width:3;stroke-linecap:round}
.rl-flow{fill:none;stroke:var(--tc);stroke-width:3;stroke-linecap:round;stroke-dasharray:6 10;animation:flow 1.6s linear infinite}
.rl-home{fill:#fff}.rl-dest{fill:var(--tc)}
@keyframes flow{to{stroke-dashoffset:-32}}
.tone-green{--tc:#5BC98A}.tone-amber{--tc:#F2B544}.tone-red{--tc:#E5675B}.tone-off{--tc:#5B5F68}
.route-head{display:flex;align-items:center;gap:8px;position:relative}
.route-ico{width:28px;height:28px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;background:rgba(242,181,68,0.12);color:var(--accent)}
.route-name{font-size:14px;font-weight:600}
.route-main{position:relative;margin-top:8px;display:flex;align-items:baseline;gap:4px}
.route-min{font-size:48px;font-weight:200;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;color:#F2F1EE}
.route-unit{font-size:15px;color:#A3A6AD}
.route-sub{position:relative;margin:4px 0 0;font-size:12px;color:#A3A6AD}.route-sub b{color:#F2F1EE;font-weight:600}
.tesla{border-radius:26px;padding:18px 20px 16px;background:var(--glass);backdrop-filter:blur(28px) saturate(150%);-webkit-backdrop-filter:blur(28px) saturate(150%);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,0.08),0 24px 48px -28px rgba(0,0,0,0.7);display:flex;flex-direction:column;gap:14px;flex:1;min-height:0}
.tesla-top{display:grid;grid-template-columns:1fr 168px;align-items:center;gap:8px}
.tesla-pct{font-size:52px;font-weight:200;letter-spacing:-0.03em;line-height:1;margin:4px 0;display:flex;align-items:baseline;gap:2px;font-variant-numeric:tabular-nums}
.tesla-pct>span:first-child{font-size:22px;color:#A3A6AD}
.tesla-chg{white-space:nowrap;margin-left:10px;font-size:12px;font-weight:600;color:#7BE0A6;display:inline-flex;align-items:center;gap:3px;letter-spacing:0}
.car{width:168px;height:auto;overflow:visible}
.m3-halo{fill:none;stroke:var(--cc);stroke-width:3;opacity:.55}
.m3.charging .m3-halo{animation:m3pulse 2.2s ease-in-out infinite}
@keyframes m3pulse{0%,100%{opacity:.35}50%{opacity:.85}}
.m3-body{fill:rgba(255,255,255,0.05);stroke:color-mix(in srgb,var(--cc) 55%,#fff);stroke-opacity:.75;stroke-width:1.3;stroke-linejoin:round}
.m3-floor{opacity:.9}
.m3-edge{opacity:.9}
.m3-shine{animation:m3shine 2.4s linear infinite}
@keyframes m3shine{from{transform:translateX(0)}to{transform:translateX(var(--fx))}}
.m3-glass{stroke:rgba(255,255,255,0.22);stroke-width:.8}
.m3-reflect{fill:none;stroke:rgba(255,255,255,0.20);stroke-width:1.1;stroke-linecap:round}
.m3-line{fill:none;stroke:rgba(255,255,255,0.16);stroke-width:.8;stroke-linecap:round}
.m3-handle{fill:rgba(255,255,255,0.22)}
.m3-head{fill:#EAF2FF;opacity:.9;filter:drop-shadow(0 0 3px rgba(220,235,255,0.9))}
.m3-tail{fill:#FF3B3B;opacity:.85;filter:drop-shadow(0 0 3px rgba(255,59,59,0.9))}
.m3-tire{fill:#07080A;stroke:rgba(255,255,255,0.28);stroke-width:1}
.m3-rim-ring{fill:none;stroke:rgba(255,255,255,0.18);stroke-width:.8}
.m3-hub{fill:#6A707B}
.m3-slot{fill:none;stroke:#0A0B0D;stroke-width:2.6;stroke-linecap:round}
.m3-pillar{fill:none;stroke:rgba(0,0,0,0.7);stroke-width:1.6}
.m3-crease{fill:none;stroke:rgba(255,255,255,0.10);stroke-width:.8}
.m3-cam{fill:rgba(255,255,255,0.35)}
.tcable{margin:8px 0 0;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 8px;border-radius:99px;font-size:12px;font-weight:600;color:#A3A6AD;background:rgba(255,255,255,0.05);border:1px solid var(--line)}
.tcable.in{color:#7BE0A6;border-color:rgba(91,201,138,0.45);background:rgba(91,201,138,0.10);box-shadow:0 0 18px -6px rgba(91,201,138,0.7)}
.tesla-ctl2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tbtn2{height:64px;border-radius:20px;border:1px solid var(--line);background:rgba(255,255,255,0.04);display:flex;align-items:center;gap:12px;padding:0 16px;color:#E6E7EA;text-align:left}
.tbtn2 span{display:flex;flex-direction:column;gap:2px}.tbtn2 b{font-size:14px;font-weight:600}.tbtn2 small{font-size:11.5px;color:#8A8E97}
.tbtn2.warn{background:rgba(229,103,91,0.12);border-color:rgba(229,103,91,0.5);color:#F2A49B;box-shadow:0 0 40px -12px rgba(229,103,91,0.7)}
.tbtn2.chg{background:rgba(91,201,138,0.12);border-color:rgba(91,201,138,0.5);color:#7BE0A6;box-shadow:0 0 40px -12px rgba(91,201,138,0.7)}
.tbtn2.chg svg{animation:m3pulse 1.6s ease-in-out infinite}
.tbtn2:disabled{opacity:.35}
.tt-pill{position:relative;display:flex;align-items:stretch;border-radius:20px;overflow:hidden;background:rgba(255,255,255,0.05);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,0.08),0 12px 26px -16px rgba(0,0,0,0.85);transform:perspective(420px) rotateY(0deg);transition:transform .55s cubic-bezier(.34,1.56,.64,1),border-color .4s ease}
.tt-pill.tilt-up{transform:perspective(420px) rotateY(-9deg);border-color:rgba(242,181,68,0.45)}
.tt-pill.tilt-dn{transform:perspective(420px) rotateY(9deg);border-color:rgba(127,176,255,0.45)}
.tt-btn{flex:0 0 auto;width:36px;border:0;margin:0;padding:0;background:transparent;color:#C9CBD0;display:flex;align-items:center;justify-content:center;transition:background .4s ease,color .3s ease}
.tt-btn:disabled{opacity:.35}
.tt-btn.cv-on-up svg{animation:nudgeUp .6s ease-in-out 3}.tt-btn.cv-on-down svg{animation:nudgeDown .6s ease-in-out 3}
.tt-sep{width:1px;margin:14px 0;background:rgba(255,255,255,0.10)}
.tt-pill .ttemp-v{flex:1;display:flex;align-items:center;justify-content:center;min-width:0;font-size:20px;padding:0 4px}
.ed .tt-pill{background:var(--ed-card2);border:0;box-shadow:none;border-radius:16px}
.ed .tt-btn{color:var(--ed-text)}
.tbtn2.busy{opacity:.7;pointer-events:none}.tbtn2.busy svg{animation:m3pulse 1s ease-in-out infinite}
.tbtn.busy{opacity:.7;pointer-events:none}
.tbtn.busy svg{animation:m3pulse 1s ease-in-out infinite}
.tesla-ctl{display:grid;grid-template-columns:1fr 1fr 1.1fr;gap:10px;margin-top:auto}
.tbtn{height:78px;border-radius:20px;border:1px solid var(--line);background:rgba(255,255,255,0.04);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:13px;font-weight:600;color:#E6E7EA}
.tbtn.on{background:rgba(242,181,68,0.14);border-color:rgba(242,181,68,0.55);box-shadow:0 0 46px -10px rgba(242,181,68,0.65),inset 0 1px 0 rgba(255,255,255,0.10);color:var(--accent)}
.tbtn.on svg{animation:spin 2.4s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.tbtn:disabled,.tround:disabled{opacity:.35}
.ttemp{display:flex;align-items:center;justify-content:space-between;border-radius:20px;border:1px solid var(--line);background:rgba(255,255,255,0.04);padding:0 8px}
.tround{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;color:#F2F1EE}
.ttemp-v{white-space:nowrap;font-size:24px;font-weight:300;font-variant-numeric:tabular-nums}
.quote{grid-column:1/-1;margin:0;position:relative;padding:16px 26px 0 70px;border-top:1px solid var(--line)}
.q-mark{position:absolute;left:12px;top:20px;width:40px;height:30px;fill:var(--accent);opacity:.85}
.quote blockquote{margin:0;font-size:22px;font-weight:300;line-height:1.4;color:#F2F1EE;max-width:980px}
.quote figcaption{margin-top:6px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#8A8E97}
.ev-past{opacity:.38}
.day-right{padding-top:54px}
.route{min-height:170px}
.route-line{inset:12px 12px auto auto;width:96px;height:40px;opacity:.9}
.tesla{gap:10px;overflow:hidden;container-type:size;container-name:tesla}
.tesla-top{flex:1 1 auto;min-height:0;overflow:hidden;display:flex;flex-direction:column;align-items:stretch;text-align:left}
.tesla-top>.tcable{align-self:flex-start;margin:6px 0 0}
.car{display:block;flex:1 1 0;min-height:0;width:100%;max-height:190px;margin:4px 0 0}
.tesla-ctl,.tesla-ctl2,.tbar{flex-shrink:0}
.tbtn{height:62px;gap:4px}
.tbtn2{height:52px}
@container tesla (max-height:470px){
  .tesla-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);grid-template-rows:auto auto;align-items:center;gap:4px 8px;flex:0 0 auto}
  .tesla-top>div{grid-row:span 2}
  .tesla-top>.tcable{grid-column:2;justify-self:center;align-self:center;margin:0}
  .car{flex:none;height:auto;max-height:none;margin:0 -6px 0 0}
  .tesla-pct{font-size:44px}
  .tbtn{height:56px}.tbtn2{height:48px}
}
@container tesla (max-height:330px){
  .tesla-pct{font-size:38px}
  .tesla{gap:8px}
  .tbtn{height:50px;gap:2px;font-size:12px}.tbtn svg{width:18px;height:18px}.tbtn2{height:44px}
  .tt-btn{width:30px}.tt-pill .ttemp-v{font-size:18px}
  .tbtn2 small{display:none}
}
@container tesla (max-height:250px){
  .car{display:none}
  .tesla-top{grid-template-columns:minmax(0,1fr) auto}
  .tesla-top>div{grid-row:auto}
  .tesla-top>.tcable{grid-column:2;grid-row:1;align-self:start}
  .tesla-top .muted{display:none}
  .tbar{display:none}
}
.tbar{position:relative;height:10px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden}
.tbar i{position:absolute;left:0;top:0;bottom:0;width:var(--p);border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--bc) 55%,transparent),var(--bc));box-shadow:0 0 16px var(--bc)}
.tbar b{position:absolute;top:0;bottom:0;width:2px;background:rgba(11,12,14,0.8)}
.call-bar{display:flex;align-items:center;justify-content:space-between;gap:12px}
/* En appel : la vidéo prend tout l'écran, bouton Raccrocher par-dessus. */
.overlay.incall{background:#000!important;padding:0}
.overlay.incall .callbox{position:absolute;inset:0;width:auto;height:auto;border-radius:0;padding:0;border:0;background:#000!important;box-shadow:none;animation:none}
.overlay.incall .callbox > .xbtn{display:none}
.overlay.incall .call-live{position:absolute;inset:0;gap:0}
.overlay.incall .call-frame{position:absolute;inset:0;border-radius:0}
.overlay.incall .call-bar{position:absolute;left:0;right:0;bottom:0;padding:60px 32px 28px;justify-content:center;flex-direction:column;gap:14px;background:linear-gradient(to top,rgba(0,0,0,0.75),transparent);pointer-events:none}
.overlay.incall .call-bar > *{pointer-events:auto}
.overlay.incall .call-bar .muted{color:#E6E7EA;font-size:16px;text-shadow:0 1px 4px #000}
.overlay.incall .pill-red{padding:18px 36px;font-size:20px}

.idle{position:absolute;inset:0;z-index:30;border:0;padding:0;margin:0;width:1280px;height:800px;background:#020306;text-align:center;overflow:hidden;animation:fadein 1.2s ease;display:flex;align-items:center;justify-content:center}
.idle-glow{position:absolute;width:900px;height:900px;left:50%;top:50%;margin:-450px 0 0 -450px;border-radius:50%;animation:drift 30s ease-in-out infinite}
.idle-in{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px}
.idle-time{font-size:220px;font-weight:100;letter-spacing:-0.07em;line-height:.9;font-variant-numeric:tabular-nums}
.idle-date{font-size:22px;font-weight:300;color:#A3A6AD}
.idle-alarm{margin-top:28px;display:inline-flex;align-items:center;gap:10px;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,0.05);font-size:15px}
.idle-alarm .dot{width:8px;height:8px}

.sq-set{margin-left:auto;width:36px;height:36px;border-radius:11px}
.setbox{width:880px;height:auto;padding:48px;display:flex;flex-direction:column;gap:10px}
.theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:20px}
.theme-pick{border-radius:28px;padding:14px 14px 18px;border:2px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.04);display:flex;flex-direction:column;gap:4px;text-align:left}
.theme-pick.on{border-color:var(--accent);box-shadow:0 0 40px -14px var(--accent)}
.theme-pick b{font-size:22px;font-weight:500;margin:12px 4px 0}
.theme-pick > span:last-child{font-size:14px;color:#A3A6AD;margin:0 4px}
.th-prev{height:200px;border-radius:18px;padding:10px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:6px;overflow:hidden}
.th-prev i{border-radius:9px;font-style:normal}
.th-prev i:nth-child(1){grid-column:1;grid-row:1}
.th-prev i:nth-child(2){grid-column:2/4;grid-row:1}
.th-prev i:nth-child(3){grid-column:4;grid-row:1/3}
.th-prev i:nth-child(4){grid-column:1;grid-row:2/4}
.th-prev i:nth-child(5){grid-column:2;grid-row:2}
.th-prev i:nth-child(6){grid-column:3;grid-row:2}
.th-prev i:nth-child(7){grid-column:2/5;grid-row:3}
.th-nuit{background:radial-gradient(circle at 15% 90%,rgba(242,150,60,0.35),transparent 55%),radial-gradient(circle at 90% 0%,rgba(60,80,200,0.5),transparent 55%),#05070E}
.th-nuit i{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12)}
.th-nuit i:nth-child(2){background:rgba(61,214,140,0.10);border-color:rgba(61,214,140,0.35)}
.th-ed{background:#0A0F1F}
.th-ed i{background:#151C33}
.th-ed i:nth-child(1){background:#EFE8CF;color:#11131A;font:900 20px/1 Fraunces,Georgia,serif;display:flex;align-items:flex-end;padding:6px}
.th-ed i:nth-child(2){background:#3FCB86}
.th-ed i:nth-child(4){background:#2F2DB8}
.th-ed i:nth-child(5){background:#F2A93B}
.th-ed i:nth-child(6){background:#F2A93B}
.mobile .setbox{padding:24px 20px}
.mobile .theme-grid{grid-template-columns:1fr;gap:12px}
.mobile .th-prev{height:140px}
.toast{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);z-index:40;padding:12px 18px;border-radius:14px;background:rgba(20,22,27,0.92);border:1px solid rgba(255,255,255,0.12);font-size:14px;animation:rise .3s ease}

/* ---------- Téléphone : une colonne, défilement naturel ---------- */
.viewport.mobile{height:auto;min-height:100vh;overflow:visible}
.mobile .stage{position:relative;width:100%;height:auto;min-height:100vh;transform:none!important;overflow:hidden}
.mobile .bg{position:fixed}
.mobile .grid{display:flex;flex-direction:column;gap:12px;max-width:560px;margin:0 auto;padding:12px 12px calc(24px + env(safe-area-inset-bottom));height:auto}
.mobile .col{display:contents}
.mobile .card{border-radius:22px;padding:16px}
.mobile .clock{order:0;padding:14px 16px}
.mobile .clock .time{font-size:56px;margin-top:6px}
.mobile .outdoor{margin-top:6px;padding-top:6px}
.mobile .alarm{order:1;height:auto;padding:16px;gap:16px}
.mobile .alarm-btn{width:104px;height:104px;margin-left:0}
.mobile .alarm-btn svg{width:34px;height:34px}
.mobile .alarm-action{font-size:16px}
.mobile .alarm-info h1{font-size:34px}
.mobile .chips{margin-top:6px}
.mobile .cams{order:2;flex:none;grid-template-columns:1fr;grid-auto-rows:auto;gap:12px}
.mobile .cam{height:auto;aspect-ratio:16/10}
.mobile .scenes{order:3;gap:10px}
.mobile .scene{height:96px;padding:12px;border-radius:20px}
.mobile .scene b{font-size:14px}
.mobile .covers{order:4}
.mobile .cv-grid{gap:8px}
.mobile .cv-pill{min-height:124px;border-radius:18px}
.mobile .cv-label{font-size:12px}
.mobile .thermo{order:5}
.mobile .energy{order:6}
.mobile .en-list{grid-template-columns:1fr;gap:8px}
.mobile .weather{order:7}
.mobile .tempo{order:8}
.mobile .halo{position:fixed}
.mobile .overlay{position:fixed;padding:12px}
.mobile .dialog{width:100%;height:auto;max-height:calc(100vh - 24px);overflow:auto;padding:24px 20px;border-radius:28px}
.mobile .pad{grid-template-columns:1fr;gap:20px}
.mobile .big{font-size:34px}
.mobile .key{height:68px;font-size:30px}
.mobile .keys{gap:10px}
.mobile .arm-choices{gap:12px}
.mobile .arm-tile{padding:20px 12px;border-radius:24px}
.mobile .arm-ico{width:80px;height:80px}
.mobile .arm-name{font-size:22px}
.mobile .daybox{display:flex;flex-direction:column;gap:18px;padding:22px 16px 20px}
.mobile .daybox>*{flex-shrink:0}
.mobile .day-hello{font-size:32px;margin:4px 0 14px;padding-right:48px}
.mobile .day-left{min-height:auto}
.mobile .day-events{overflow:visible}
.mobile .day-right{padding-top:0;gap:12px}
.mobile .routes{gap:10px}
.mobile .route{min-height:128px;padding:14px 14px 12px;border-radius:22px}
.mobile .route-min{font-size:40px}
.mobile .tesla{flex:none;min-height:0;container-type:inline-size;overflow:visible;padding:16px 16px 14px;border-radius:22px}
.mobile .tesla-top{display:flex;flex-direction:column}
.mobile .car{flex:none;height:auto;width:100%;max-width:340px;max-height:none;margin:2px auto 0}
.mobile .tesla-top>.tcable{align-self:flex-start;margin:6px 0 0}
.mobile .tesla-pct{font-size:46px}
.mobile .tbtn{height:62px}.mobile .tbtn2{height:52px;padding:0 12px;gap:10px}
.mobile .quote{padding:14px 0 0 50px}
.mobile .quote blockquote{font-size:18px}
.mobile .q-mark{left:4px;top:18px;width:34px;height:26px}
.mobile .camfull{width:100%;height:calc(100vh - 24px);padding:0}
.mobile .camfull-title{font-size:24px}
.mobile .callbox{height:calc(100vh - 24px)}
.mobile .call-grid{grid-template-columns:1fr;gap:12px}
.mobile .call-target{padding:16px;flex-direction:row;align-items:center;gap:16px;justify-content:flex-start}
.mobile .avatar{width:52px;height:52px;font-size:20px}
.mobile .toast{position:fixed}

/* ---------- Téléphone : onglets et cartes « Vigie » ---------- */
.m-only{display:none!important}
.mobile .m-only{display:flex!important}
.mobile[data-tab="maison"] .grid > [data-tabs]:not([data-tabs~="maison"]),
.mobile[data-tab="maison"] .grid .col > [data-tabs]:not([data-tabs~="maison"]),
.mobile[data-tab="cameras"] .grid > [data-tabs]:not([data-tabs~="cameras"]),
.mobile[data-tab="cameras"] .grid .col > [data-tabs]:not([data-tabs~="cameras"]),
.mobile[data-tab="securite"] .grid > [data-tabs]:not([data-tabs~="securite"]),
.mobile[data-tab="securite"] .grid .col > [data-tabs]:not([data-tabs~="securite"]),
.mobile[data-tab="journal"] .grid > [data-tabs]:not([data-tabs~="journal"]),
.mobile[data-tab="journal"] .grid .col > [data-tabs]:not([data-tabs~="journal"]){display:none!important}
.mobile .grid{padding-bottom:calc(96px + env(safe-area-inset-bottom))}
.mobile[data-tab="cameras"] .cams{order:1}
.mobile .m-cam{order:2}
.mobile .m-sec{order:1}
.mobile .m-sys{order:3}
.mobile .m-journal{order:2}
.eb{font-family:"Geist Mono",ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#C9CBD0;white-space:nowrap}
.eb.faint{color:#8A8E97}
.eb-row{display:flex;justify-content:space-between;align-items:center;gap:8px}
.eb-row > .eb:first-child{display:inline-flex;align-items:center;gap:10px}
.eb-ico{width:28px;height:28px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;background:rgba(242,181,68,0.12);color:var(--accent)}
.sec-title{font-size:30px;font-weight:500;letter-spacing:-0.03em;white-space:normal}
.sec-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.sec-mode{border-radius:16px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.05);padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:4px}
.sec-mode b{font-size:16px;font-weight:600}
.sec-mode span{font-family:"Geist Mono",ui-monospace,monospace;font-size:9.5px;letter-spacing:.08em;color:#8A8E97}
.sec-mode.on{background:#F2F1EE;color:#0B0C0E;border-color:#F2F1EE}
.sec-mode.on span{color:#55585F}
.sec-doors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.door{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,0.045);border:1px solid rgba(255,255,255,0.08)}
.door .dot{background:#3DD68C;box-shadow:0 0 8px #3DD68C;flex:none}
.door-txt{display:flex;flex-direction:column;flex:1;min-width:0}
.door-txt b{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.door > .eb{color:#3DD68C}
.door-open{background:rgba(255,107,74,0.12);border-color:rgba(255,107,74,0.45)}
.door-open .dot{background:#FF6B4A;box-shadow:0 0 8px #FF6B4A}
.door-open > .eb{color:#FF8A6E}
.door-ko .dot{background:#6B6F78;box-shadow:none}
.door-ko > .eb{color:#8A8E97}
.sys-list{display:flex;flex-direction:column}
.sys-row{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px dashed rgba(255,255,255,0.08);font-size:14px}
.sys-row:last-child{border-bottom:0}
.sys-row > span:nth-child(2){flex:1}
.sys-row .dot{flex:none}
.j-list{display:flex;flex-direction:column;gap:2px}
.j-row{display:flex;align-items:center;gap:12px;padding:8px 0;font-size:14px}
.j-time{font-family:"Geist Mono",ui-monospace,monospace;font-size:12px;color:#8A8E97;width:40px;flex:none}
.j-dot{width:8px;height:8px;border-radius:2px;flex:none}
.j-txt{flex:1;min-width:0}
.j-day{padding:12px 0 4px}
.j-more{height:46px;border-radius:14px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.05);font-size:15px;font-weight:500}
.cam-tools{display:flex;flex-direction:column;gap:10px}
.tool-row{display:flex;align-items:center;gap:10px;font-size:15px}
.tool-row b{flex:1;font-weight:500}
.tool-row .dot{flex:none}
.tools{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:8px}
.tool{height:46px;border-radius:14px;border:1px solid rgba(255,255,255,0.10);background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:500}
.tool.on{background:rgba(242,181,68,0.14);border-color:rgba(242,181,68,0.5);color:#FFD27A}
.tabbar{position:fixed;left:0;right:0;bottom:0;z-index:15;justify-content:center;gap:4px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:rgba(12,13,16,0.72);backdrop-filter:blur(24px) saturate(160%);-webkit-backdrop-filter:blur(24px) saturate(160%);border-top:1px solid rgba(255,255,255,0.08)}
.tabbar button{flex:1;max-width:130px;border:0;background:transparent;color:#8A8E97;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0;border-radius:14px;font-size:11px;font-weight:500;transition:color .25s ease,background .25s ease}
.tabbar button.on{color:#F2F1EE;background:rgba(255,255,255,0.07)}
.tabbar button.on svg{color:var(--accent)}

/* ---------- Intrusion (écran mural) ---------- */
.intrusion{position:absolute;inset:0;z-index:28;display:flex;align-items:center;justify-content:center;background:#1A0304;overflow:hidden}
.intr-flash{position:absolute;inset:0;background:radial-gradient(ellipse at center,#E5484D 0%,#8E0F14 55%,#2A0406 100%);animation:intrBlink 1s steps(1,end) infinite}
.intr-in{position:relative;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}
.intr-title{font-size:120px;font-weight:700;letter-spacing:-0.03em;line-height:.95;color:#FFFFFF;text-shadow:0 8px 60px rgba(0,0,0,.45)}
.intr-sub{font-size:40px;font-weight:400;color:#FFE1E1;letter-spacing:.01em}
.intr-lock{margin-top:36px;width:200px;height:200px;border-radius:50%;border:2px solid rgba(255,255,255,0.7);background:rgba(0,0,0,0.28);color:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:20px;font-weight:600;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 0 0 0 rgba(255,255,255,.5);animation:intrPulse 1.6s ease-out infinite}
@keyframes intrBlink{0%{opacity:1}50%{opacity:.25}}
@keyframes intrPulse{0%{box-shadow:0 0 0 0 rgba(255,255,255,.45)}100%{box-shadow:0 0 0 40px rgba(255,255,255,0)}}

@keyframes ring{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.32);opacity:0}}
@keyframes breathe{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes rise{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
@keyframes grow{from{opacity:0;transform:scale(.42)}to{opacity:1;transform:none}}
@keyframes drift{0%{transform:translate(0,0)}50%{transform:translate(60px,-40px)}100%{transform:translate(0,0)}}
@keyframes fadein{from{opacity:0}to{opacity:1}}
@keyframes shake{0%,100%{transform:none}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
@keyframes sweepUp{from{transform:translateY(110%)}to{transform:translateY(-110%)}}
@keyframes sweepDown{from{transform:translateY(-110%)}to{transform:translateY(110%)}}
@keyframes nudgeUp{0%,100%{transform:none}50%{transform:translateY(-5px)}}
@keyframes nudgeDown{0%,100%{transform:none}50%{transform:translateY(5px)}}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;


/* Citations du jour (auteurs du domaine public). */
const EM_QUOTES = [
  ['Ce n’est pas parce que les choses sont difficiles que nous n’osons pas, c’est parce que nous n’osons pas qu’elles sont difficiles.', 'Sénèque'],
  ['La vie, ce n’est pas d’attendre que l’orage passe, c’est d’apprendre à danser sous la pluie.', 'Sénèque (attribué)'],
  ['Le bonheur de ta vie dépend de la qualité de tes pensées.', 'Marc Aurèle'],
  ['Fais chaque chose de ta vie comme si elle était la dernière.', 'Marc Aurèle'],
  ['Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu’ils portent sur les choses.', 'Épictète'],
  ['Il y a des choses qui dépendent de nous, et d’autres qui n’en dépendent pas.', 'Épictète'],
  ['Choisis un travail que tu aimes, et tu n’auras pas à travailler un seul jour de ta vie.', 'Confucius (attribué)'],
  ['Peu importe que tu ailles lentement, pourvu que tu ne t’arrêtes pas.', 'Confucius'],
  ['Un voyage de mille lieues commence toujours par un premier pas.', 'Lao Tseu'],
  ['Le sage ne dit pas ce qu’il sait, le sot ne sait pas ce qu’il dit.', 'Lao Tseu (attribué)'],
  ['Il faut cultiver notre jardin.', 'Voltaire'],
  ['Le mieux est l’ennemi du bien.', 'Voltaire'],
  ['Qui veut voyager loin ménage sa monture.', 'Jean Racine'],
  ['Rien ne sert de courir ; il faut partir à point.', 'Jean de La Fontaine'],
  ['Patience et longueur de temps font plus que force ni que rage.', 'Jean de La Fontaine'],
  ['Le cœur a ses raisons que la raison ne connaît point.', 'Blaise Pascal'],
  ['Je n’ai fait celle-ci plus longue que parce que je n’ai pas eu le loisir de la faire plus courte.', 'Blaise Pascal'],
  ['Le plus grand faible des hommes, c’est l’amour qu’ils ont de la vie.', 'Molière'],
  ['À vaincre sans péril, on triomphe sans gloire.', 'Pierre Corneille'],
  ['Ce que l’on conçoit bien s’énonce clairement.', 'Nicolas Boileau'],
  ['Vingt fois sur le métier remettez votre ouvrage.', 'Nicolas Boileau'],
  ['Rien n’est plus puissant qu’une idée dont l’heure est venue.', 'Victor Hugo'],
  ['Le futur a plusieurs noms : pour les faibles, l’inaccessible ; pour les audacieux, l’opportunité.', 'Victor Hugo (attribué)'],
  ['Il n’y a qu’un remède à l’amour : aimer davantage.', 'Henry David Thoreau'],
  ['Va avec confiance dans la direction de tes rêves.', 'Henry David Thoreau'],
  ['La simplicité est la sophistication suprême.', 'Léonard de Vinci (attribué)'],
  ['L’imagination est plus importante que le savoir.', 'Albert Einstein'],
  ['La vie, c’est comme une bicyclette : il faut avancer pour ne pas perdre l’équilibre.', 'Albert Einstein'],
  ['Le hasard ne favorise que les esprits préparés.', 'Louis Pasteur'],
  ['Rien n’est permanent, sauf le changement.', 'Héraclite'],
  ['Connais-toi toi-même.', 'Socrate'],
  ['Nous sommes ce que nous faisons de manière répétée.', 'Aristote (d’après)'],
  ['Le commencement est la moitié de tout.', 'Pythagore'],
  ['Que chacun exerce l’art qu’il connaît.', 'Aristophane'],
  ['Il n’est point de bonheur sans liberté, ni de liberté sans courage.', 'Périclès'],
  ['Celui qui déplace une montagne commence par déplacer de petites pierres.', 'Confucius'],
  ['La persévérance est la noblesse de l’obstination.', 'Proverbe'],
  ['Le temps est ce que nous voulons le plus et que nous utilisons le plus mal.', 'William Penn'],
  ['Une journée bien remplie donne un bon sommeil.', 'Léonard de Vinci'],
  ['Les grandes œuvres ne naissent pas de la force, mais de la persévérance.', 'Samuel Johnson'],
];

/* Textes secondaires plus clairs en mode léger (écran de tablette moins contrasté). */
function emLiteCss(css) {
  return css.replace(/#8A8E97/g, '#B3B7BF').replace(/#A3A6AD/g, '#C8CBD1').replace(/#6B6F78/gi, '#9EA2AA')
    .replace(/rgba\(255,255,255,0\.(3|4)\d*\)/g, (m) => m.replace(/0\.(\d+)/, (x) => String(Math.min(0.75, parseFloat(x) + 0.2))));
}

/* Mode léger (tablettes Android peu puissantes) : pas de flous en arrière-plan ni d'animations permanentes. */
const EM_LITE_CSS = `
*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.b1,.b2,.idle-glow,.halo{animation:none!important}
.blob{filter:none!important}
.stage,.viewport{background:#1A1F2A!important}
.stage{--glass:rgba(255,255,255,0.085)!important;--line:rgba(255,255,255,0.15)!important}
.camfull-blur{display:none!important}
.overlay{background:rgba(6,7,9,0.94)!important}
.dialog{background:#15171B!important;border-color:rgba(255,255,255,0.14)!important}
.pill-ghost{background:#24272E!important}
.tabbar{background:#0C0D10!important}
`;

/* Polices du thème éditorial (chargées une seule fois, dans la page : nécessaire pour le Shadow DOM). */
function emLoadFonts() {
  if (document.getElementById('em-ed-fonts')) return;
  const l = document.createElement('link');
  l.id = 'em-ed-fonts';
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,800;9..144,900&family=JetBrains+Mono:wght@400;500&display=swap';
  document.head.appendChild(l);
}

/* Thème « éditorial » : aplats colorés, grande serif pour les titres, chiffres en mono, aucun flou. */
const EM_ED_CSS = `
.viewport.ed{background:#0A0F1F!important}
.ed .stage{--ed-bg:#0A0F1F;--ed-card:#141B31;--ed-card2:#1C2441;--ed-cream:#EFE8CF;--ed-ink:#11131A;--ed-indigo:#2F2DB8;--ed-amber:#F2A93B;--ed-coral:#EE5B3B;--ed-green:#3FCB86;--ed-red:#E5484D;--ed-text:#F3EFE3;--ed-mut:#A8AEC4;--ed-faint:#7F87A2;
  --serif:Fraunces,"DM Serif Display",Georgia,serif;--mono:"JetBrains Mono","Geist Mono",ui-monospace,monospace;--sans:Archivo,Inter,system-ui,sans-serif;
  --accent:#F2A93B!important;--glass:var(--ed-card)!important;--line:transparent!important;
  background:var(--ed-bg)!important;color:var(--ed-text);font-family:var(--sans)}
.ed .bg,.ed .halo,.ed .thermo-glow,.ed .idle-glow{display:none!important}
.ed *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.ed .grid{gap:14px;padding:22px}
.ed .col{gap:14px}
.ed .cams,.ed .scenes{gap:14px}
.ed .card,.ed .scene,.ed .route,.ed .tesla,.ed .cam{background:var(--ed-card)!important;border:0!important;box-shadow:none!important;border-radius:20px}
.ed h2,.ed h3,.ed .eyebrow{font-family:var(--sans);font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ed-mut)}
.ed .muted{color:var(--ed-mut)}.ed .faint{color:var(--ed-faint)}
.ed .warm{color:var(--ed-amber)}.ed .cool{color:#9FB1FF}
.ed .svgt,.ed .axis,.ed .eb,.ed .j-time,.ed .cam-time{font-family:var(--mono)}

/* Horloge : grand aplat crème */
.ed .clock{background:var(--ed-cream)!important;color:var(--ed-ink)}
.ed .clock .muted{color:#6A6450}
.ed .clock-head p{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.ed .time{font-family:var(--serif);font-weight:900;font-size:100px;letter-spacing:-0.035em;margin-top:22px;font-variation-settings:"opsz" 144}
.ed .time .odo-c{opacity:1;margin:0 -0.02em}
.ed .clock .sq{background:rgba(17,19,26,0.08);border-color:transparent;color:var(--ed-ink)}
.ed .clock .sq-green{background:#1E7A4C;color:#FFFFFF}
.ed .clock .sq-blue{background:#2F2DB8;color:#FFFFFF}
.ed .ann-text,.ed .ann-chip{background:var(--ed-card2);border-color:transparent}
.ed .outdoor{border-top:1.5px solid rgba(17,19,26,0.14)}
.ed .outdoor > svg{stroke:#C2551F}
.ed .outdoor-t{font-family:var(--mono);font-weight:500;font-size:19px;letter-spacing:-0.02em}

/* Météo : bloc indigo */
.ed .weather{background:var(--ed-indigo)!important;color:#FFFFFF}
.ed .weather h2,.ed .weather h3{color:rgba(255,255,255,0.78)}
.ed .weather .warm{color:#FFC86B}.ed .weather .cool{color:#FFFFFF}
.ed .weather .svgt{fill:rgba(255,255,255,0.75)}
.ed .weather .axis{color:rgba(255,255,255,0.7)}
.ed .weather circle[fill="#7FB0FF"],.ed .weather text[fill="#7FB0FF"]{fill:#FFFFFF}
.ed .weather polyline[stroke="#F2B544"]{stroke:#FFC86B}
.ed .weather circle[fill="#F2B544"],.ed .weather text[fill="#F2B544"]{fill:#FFC86B}
.ed .rain span{background:rgba(255,255,255,0.16)!important;border-radius:2px}
.ed .rain span[style*="#7FB0FF"]{background:#FFFFFF!important}

/* Tempo */
.ed .tempo-tile{border-radius:14px}
.ed .tempo-tile .muted{color:inherit;opacity:.75}
.ed .tempo-v{font-family:var(--serif);font-weight:900;font-size:26px;letter-spacing:-0.01em}

/* Alarme : la carte entière prend la couleur de l'état */
.ed .alarm{border-radius:22px;transition:background .6s ease,color .6s ease}
.ed .alarm-info h1{font-family:var(--serif);font-weight:900;font-size:62px;letter-spacing:-0.025em;line-height:.98;color:inherit!important;font-variation-settings:"opsz" 144}
.ed .alarm-info .eyebrow,.ed .alarm-info .muted{color:inherit;opacity:.72}
.ed .alarm-btn{box-shadow:none!important;border-width:0!important}
.ed .alarm-action{font-family:var(--sans);font-weight:800;letter-spacing:.02em}
.ed .ring{border-color:currentColor!important;opacity:.6}
.ed .chip{background:rgba(255,255,255,0.08);color:inherit;font-weight:600}
.ed .chip-open{background:var(--ed-coral);color:#FFFFFF}
.ed .counting [data-ref="alarmAction"]{font-family:var(--mono);font-weight:500}
.ed .stage[data-alarm="disarmed"] .alarm-btn{background:var(--ed-green)!important;color:#07281A!important}
.ed .stage[data-alarm="armed_away"] .alarm,.ed .stage[data-alarm="armed_vacation"] .alarm{background:var(--ed-coral)!important;color:#1D0A05}
.ed .stage[data-alarm="armed_away"] .alarm-btn,.ed .stage[data-alarm="armed_vacation"] .alarm-btn{background:#1D0A05!important;color:var(--ed-coral)!important}
.ed .stage[data-alarm="armed_night"] .alarm,.ed .stage[data-alarm="armed_home"] .alarm{background:var(--ed-indigo)!important;color:#FFFFFF}
.ed .stage[data-alarm="armed_night"] .alarm-btn,.ed .stage[data-alarm="armed_home"] .alarm-btn{background:var(--ed-cream)!important;color:var(--ed-indigo)!important}
.ed .stage[data-alarm="arming"] .alarm,.ed .stage[data-alarm="pending"] .alarm{background:var(--ed-amber)!important;color:var(--ed-ink)}
.ed .stage[data-alarm="arming"] .alarm-btn,.ed .stage[data-alarm="pending"] .alarm-btn{background:var(--ed-ink)!important;color:var(--ed-amber)!important}
.ed .stage[data-alarm="triggered"] .alarm{background:var(--ed-red)!important;color:#FFFFFF}
.ed .stage[data-alarm="triggered"] .alarm-btn{background:#FFFFFF!important;color:var(--ed-red)!important}
.ed .stage:not([data-alarm="disarmed"]):not([data-alarm="unavailable"]) .alarm .chip{background:rgba(0,0,0,0.14)}

/* Caméras */
.ed .cam{background:#05070E!important}
.ed .cam-tag{background:rgba(10,15,31,0.75);font-family:var(--sans);font-weight:700;letter-spacing:.1em}
.ed .cam-label b{font-weight:700}

/* Scènes : tuile active en aplat ambre */
.ed .scene{color:var(--ed-mut)}
.ed .scene b{font-family:var(--sans);font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ed-text)}
.ed .scene-on{background:var(--ed-amber)!important;color:var(--ed-ink)!important}
.ed .scene-on b,.ed .scene-on span span{color:var(--ed-ink)}

/* Volets */
.ed .cv-pill{background:var(--ed-card2);border:0;box-shadow:none;border-radius:16px}
.ed .cv-btn{color:var(--ed-text)}
.ed .cv-sep{background:rgba(255,255,255,0.08)}
.ed .cv-on-up{background:var(--ed-amber);color:var(--ed-ink)}
.ed .cv-on-down{background:var(--ed-indigo);color:#FFFFFF}
.ed .cv-label{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.ed .gar-pill{background:var(--ed-card2);border:0;box-shadow:none;border-radius:16px}
.ed .gar-pill[data-state="open"]{background:var(--ed-coral);color:var(--ed-ink)}
.ed .gar-pill[data-state="open"] .gar-state,.ed .gar-pill[data-state="open"] .gar-hint{color:var(--ed-ink)}
.ed .gar-pill[data-state="moving"]{background:var(--ed-indigo);color:#FFFFFF}
.ed .gar-pill[data-state="moving"] .gar-state,.ed .gar-pill[data-state="moving"] .gar-hint{color:#FFFFFF}

/* Thermostat */
.ed .arc{filter:none}
.ed .setp{font-family:var(--mono);font-weight:500;font-size:44px;letter-spacing:-0.05em}
.ed .chip-s{font-weight:600}
.ed .chip-warm{background:var(--ed-amber);color:var(--ed-ink)}
.ed .thermo-btns .tbtn{border:0;box-shadow:none!important;border-radius:16px}
.ed .thermo-btns .tbtn-cool{background:var(--ed-indigo);color:#FFFFFF}
.ed .thermo-btns .tbtn-hot{background:var(--ed-amber);color:var(--ed-ink)}

/* Consommations */
.ed .en-cost,.ed .en-total{font-family:var(--mono);font-weight:500;letter-spacing:-0.04em}
.ed .en-ico{box-shadow:none!important}
.ed .seg{background:var(--ed-card2)}
.ed .seg button{font-weight:600}
.ed .seg button.on{background:var(--ed-cream);color:var(--ed-ink)}

/* Fenêtres */
.ed .overlay{background:rgba(6,9,20,0.9)!important}
.ed .dialog{background:#10162B!important;border:0!important;box-shadow:none!important;border-radius:30px}
.ed .camfull{background:#05070E!important}
.ed .xbtn{background:var(--ed-card2);border:0}
.ed h2.big,.ed .camfull-title{font-family:var(--serif);font-weight:900;font-size:56px;letter-spacing:-0.025em;text-transform:none;color:var(--ed-text)}
.ed .camfull-title{font-size:38px}
.ed .mode{border:0;background:var(--ed-card2);font-weight:700}
.ed .mode.on{background:var(--ed-cream);color:var(--ed-ink)}
.ed .key{border:0;background:var(--ed-card2);box-shadow:none;font-family:var(--mono);font-weight:400;font-size:36px}
.ed .key-ghost{background:transparent}.ed .key-small{font-family:var(--sans);font-weight:600}
.ed .pin-dot{border-color:var(--ed-cream)}
.ed .pin-dot.on{background:var(--ed-cream);box-shadow:none}
.ed .arm-tile{border:0;box-shadow:none}
.ed .arm-night{background:var(--ed-indigo);color:#FFFFFF}
.ed .arm-away{background:var(--ed-coral);color:#1D0A05}
.ed .arm-ico{background:rgba(255,255,255,0.14)!important;box-shadow:none!important}
.ed .arm-away .arm-ico{background:rgba(0,0,0,0.12)!important}
.ed .arm-name{font-family:var(--serif);font-weight:900;font-size:40px;color:inherit}
.ed .arm-sub{color:inherit;opacity:.75}
.ed .call-target{border:0;background:var(--ed-card2)}
.ed .call-target b{font-family:var(--serif);font-weight:800}
.ed .pill-ghost{border:0;background:var(--ed-card2)!important}
.ed .ringing{background:var(--ed-amber);color:var(--ed-ink)}
.ed .theme-pick{border-color:transparent;background:var(--ed-card2)}
.ed .theme-pick.on{border-color:var(--ed-amber);box-shadow:none}
.ed .theme-pick b{font-family:var(--serif);font-weight:800}

/* Ma journée */
.ed h2.day-hello{font-family:var(--serif);font-weight:800;font-size:48px;letter-spacing:-0.02em;text-transform:none;color:var(--ed-text)}
.ed .day-hello em{color:var(--ed-amber);font-weight:900}
.ed .route,.ed .tesla{background:var(--ed-card2)!important}
.ed .route-min,.ed .tesla-pct{font-family:var(--mono);font-weight:500;letter-spacing:-0.05em}
.ed .ev-time span{font-family:var(--mono)}
.ed .quote blockquote{font-family:var(--serif);font-weight:600;font-style:italic}

/* Téléphone */
.ed .tabbar{background:var(--ed-bg)!important;border-top:0}
.ed h2.sec-title{font-family:var(--serif);font-weight:900;font-size:34px;text-transform:none;letter-spacing:-0.02em}
.ed .sec-mode,.ed .door,.ed .tool,.ed .j-more{border:0;background:var(--ed-card2)}
.ed .sec-mode.on{background:var(--ed-cream);color:var(--ed-ink)}
.ed.mobile .clock .time{font-size:64px}
.ed.mobile .alarm-info h1{font-size:38px}

/* Écran de veille */
.ed .idle{background:#0A0F1F}
.ed .idle-time{font-family:var(--serif);font-weight:900;font-size:230px;letter-spacing:-0.04em;color:var(--ed-cream)}
.ed .idle-date{font-family:var(--sans);font-size:15px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ed-mut)}
.ed .idle-alarm{background:var(--ed-card);font-weight:600}
.ed .toast{background:var(--ed-cream);color:var(--ed-ink);border:0;font-weight:600}
`;

if (!customElements.get('ecran-mural-card')) {
  customElements.define('ecran-mural-card', EcranMuralCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'ecran-mural-card', name: 'Écran mural', description: 'Tableau de bord mural plein écran : alarme, caméras, scènes, volets, thermostat, météo, énergie.', preview: false });
  console.info(`%c ÉCRAN MURAL %c v${EM_VERSION} `, 'background:#F2B544;color:#1A1305;font-weight:700;border-radius:4px 0 0 4px;padding:2px 6px', 'background:#16181B;color:#F2F1EE;border-radius:0 4px 4px 0;padding:2px 6px');
}

/* Carte « Visages » : nommer les visages inconnus vus par la sonnette (passe par Home Assistant, marche en https). */
class VisagesCard extends HTMLElement {
  setConfig(config) { this._config = config || {}; }
  getCardSize() { return 8; }
  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) { this._build(); this._load(); }
  }

  async _rest(service, data) {
    const r = await this._hass.callWS({
      type: 'execute_script',
      sequence: [
        { action: 'rest_command.' + service, data: data || {}, response_variable: 'r' },
        { stop: 'ok', response_variable: 'r' },
      ],
    });
    const res = r && r.response;
    if (!res || res.status !== 200) throw new Error('Service visages injoignable');
    return res.content;
  }

  _build() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${VISAGES_CSS}</style>
      <div class="wrap">
        <div class="head"><div><h1>Visages</h1><p class="sub">Donne un prénom à un visage : la sonnette le reconnaîtra la prochaine fois. 5 à 10 photos par personne, sous des angles et des éclairages différents, donnent les meilleurs résultats.</p></div>
        <button class="ghost" data-act="reload">Actualiser</button></div>
        <datalist id="noms"></datalist>
        <h2 data-ref="titreInc">À identifier</h2><div data-ref="inc" class="grid"><div class="vide">Chargement…</div></div>
        <h2>Personnes connues</h2><div data-ref="pers" class="pers"></div>
      </div>`;
    this.shadowRoot.addEventListener('click', (e) => this._click(e));
    this.shadowRoot.addEventListener('submit', (e) => { e.preventDefault(); this._nommer(e.target); });
  }

  $(ref) { return this.shadowRoot.querySelector(`[data-ref="${ref}"]`); }

  async _load() {
    try {
      const d = await this._rest('visages_liste');
      this._render(d);
    } catch (e) {
      this.$('inc').innerHTML = `<div class="vide">${emEsc(e.message || 'Erreur')}</div>`;
    }
  }

  _render(d) {
    const noms = (d.personnes || []).map((p) => p.nom);
    this.shadowRoot.getElementById('noms').innerHTML = noms.map((n) => `<option value="${emEsc(n)}">`).join('');
    this.$('titreInc').textContent = `À identifier (${d.total_inconnus || 0})`;
    const inc = d.inconnus || [];
    this.$('inc').innerHTML = inc.length ? inc.map((v) => `
      <div class="c" data-f="${emEsc(v.fichier)}">
        <img src="data:image/jpeg;base64,${v.img}" alt="">
        <div class="b">
          <div class="meta">${emEsc(v.date)} · ${emEsc(v.camera)}</div>
          ${v.suggestion ? `<div class="sug">Ressemble à ${emEsc(v.suggestion)} (${Math.round(v.score * 100)} %)</div>` : ''}
          <form class="row" data-f="${emEsc(v.fichier)}"><input name="nom" list="noms" placeholder="Prénom" value="${emEsc(v.suggestion || '')}" autocomplete="off"><button>OK</button></form>
          <button class="ghost" data-act="suppr" data-f="${emEsc(v.fichier)}">Ignorer</button>
        </div>
      </div>`).join('') : '<div class="vide">Aucun visage inconnu pour l’instant.</div>';
    const pers = d.personnes || [];
    this.$('pers').innerHTML = pers.length ? pers.map((p) => `
      <div class="p"><h3>${emEsc(p.nom)} <span>${p.total} photo${p.total > 1 ? 's' : ''}</span></h3>
        <div class="th">${p.photos.map((x) => `<div><img src="data:image/jpeg;base64,${x.img}" alt=""><button data-act="suppr" data-f="${emEsc(x.fichier)}" aria-label="Supprimer">✕</button></div>`).join('')}</div>
      </div>`).join('') : '<div class="vide">Personne n’est encore enregistré.</div>';
  }

  async _nommer(form) {
    const nom = (form.nom.value || '').trim();
    if (!nom) return;
    form.querySelector('button').disabled = true;
    try {
      const r = await this._rest('visages_nommer', { fichier: form.dataset.f, nom });
      if (!r.ok) throw new Error(r.erreur || 'Erreur');
      this._load();
    } catch (e) { form.querySelector('button').disabled = false; alert(e.message); }
  }

  async _click(e) {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'reload') this._load();
    if (b.dataset.act === 'suppr') {
      b.disabled = true;
      try { await this._rest('visages_supprimer', { fichier: b.dataset.f }); this._load(); } catch (err) { b.disabled = false; }
    }
  }
}

const VISAGES_CSS = `
:host{display:block;--bg:#0B0C0E;--card:#15171B;--line:#24272E;--txt:#F2F1EE;--mut:#8D919A;--acc:#F2B544}
.wrap{background:var(--bg);color:var(--txt);font:15px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:24px max(16px,3vw) 48px;min-height:100%;box-sizing:border-box}
*{box-sizing:border-box}.head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start}
h1{font-size:26px;margin:0 0 4px;font-weight:600}h2{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);margin:30px 0 14px;font-weight:600}
.sub{color:var(--mut);margin:0;max-width:720px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px}
.c{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
.c img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#000}.b{padding:10px;display:flex;flex-direction:column;gap:8px}
.meta{font-size:12px;color:var(--mut)}.sug{font-size:12px;color:var(--acc)}.row{display:flex;gap:6px}
input{flex:1;min-width:0;background:#0F1013;border:1px solid var(--line);color:var(--txt);border-radius:10px;padding:8px 10px;font:inherit}
button{border:0;border-radius:10px;padding:8px 11px;font:inherit;font-weight:600;cursor:pointer;background:var(--acc);color:#1A1407}
button.ghost{background:#24272E;color:var(--mut)}button:disabled{opacity:.5}
.pers{display:flex;flex-wrap:wrap;gap:14px}.p{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px;min-width:220px;flex:1}
.p h3{margin:0 0 10px;font-size:17px}.p h3 span{color:var(--mut);font-weight:400;font-size:13px}
.th{display:flex;flex-wrap:wrap;gap:8px}.th div{position:relative}.th img{width:64px;height:64px;object-fit:cover;border-radius:10px;display:block}
.th button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;padding:0;border-radius:50%;font-size:12px;line-height:22px;background:#2E3139;color:var(--txt)}
.vide{color:var(--mut);padding:20px;border:1px dashed var(--line);border-radius:16px;text-align:center;grid-column:1/-1}
`;

if (!customElements.get('visages-card')) {
  customElements.define('visages-card', VisagesCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'visages-card', name: 'Visages', description: 'Nommer les visages vus par la sonnette.', preview: false });
}
