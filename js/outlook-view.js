/*  Outlook view: turns an outlook result (outlook.js) into sentences in the chosen language,
    for the Home tab, the Quick Answers, the PDF report and the English fact sheet that the AI receives.
    Every sentence comes from a result and a reason code. Nothing here guesses. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./engine.js'), require('./i18n.js'), require('./reading.js'), require('./outlook.js'), require('./ashtaka.js'), require('./rules.js'));
  } else root.RsvOutlookView = factory(root.RsvEngine, root.RsvI18n, root.RsvReading, root.RsvOutlook, root.RsvAshtaka, root.RsvRules);
})(typeof self !== 'undefined' ? self : this, function (E, I, RD, O, AV, R) {
  'use strict';

  const n = I.name, ui = (L, k, p) => I.ui(L, k, p);
  const PERIOD_KEY = { day: 'oDay', week: 'oWeek', month: 'oMonth', year: 'oYear' };
  const THEME_KEY = { career: 'oThCareer', wealth: 'oThWealth', love: 'oThLove', marriage: 'oThMarriage', family: 'oThFamily', health: 'oThHealth', education: 'oThEducation', foreign: 'oThForeign', spirituality: 'oThSpirituality', overall: 'oThOverall' };
  const SENT_KEY = { strong: 'oSentStrong', good: 'oSentGood', mixed: 'oSentMixed', challenging: 'oSentChallenging' };
  const SAV_IDX = { weak: 0, mid: 1, strong: 2, top: 3 };

  const areaTitle = (L, key) => (key === 'overall' ? ui(L, 'oOverall') : n.area(L, key)[0]);
  const periodTitle = (L, period) => ui(L, PERIOD_KEY[period]);
  const sentence = (L, key, label) => ui(L, SENT_KEY[label], { theme: ui(L, THEME_KEY[key]) });

  function rangeText(L, o, zone) {
    const a = RD.fmtDate(o.start, zone), b = RD.fmtDate(o.end - 1000, zone);
    return a === b ? a : ui(L, 'oRange', { from: a, to: b });
  }
  const hhmm = (L, ms, zone) => RD.fmtTime(ms, zone);
  const span = (L, r, zone) => (r ? hhmm(L, r.from, zone) + ' - ' + hhmm(L, r.to, zone) : '-');

  function quality(L, q) { return ui(L, q >= 0.2 ? 'oQGood' : q <= -0.2 ? 'oQBad' : 'oQMid'); }

  const ORDER = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];
  const at = (L, key, i) => ui(L, key)[i];
  function dashaLines(L, a) {
    const out = [];
    for (const d of a.dasha || []) {
      out.push(ui(L, 'oDashaLine', {
        level: n.level(L, d.level), planet: n.planet(L, d.planet),
        link: d.linked === null ? '' : ui(L, d.linked ? 'oDashaLinked' : 'oDashaGeneral'), quality: quality(L, d.q),
      }).replace(/\s+/g, ' ').trim());
      // what a linked period brings, so the reason says what can happen and not only that it is "linked"
      if (d.linked) out.push(ui(L, 'xDashaThemeLine', { planet: n.planet(L, d.planet), theme: at(L, 'xDashaTheme', ORDER.indexOf(d.planet)) }));
    }
    return out;
  }
  // Transits that moved this area's score most: where the planet is, what it stands for, why it counts here, what it can bring
  function transitLines(L, a, key) {
    const theme = key === 'overall' ? '' : ui(L, THEME_KEY[key]);
    return a.tr.map((x) => {
      const idx = ORDER.indexOf(x.planet);
      return ui(L, 'xTr', {
        planet: n.planet(L, x.planet), sig: n.planetSig(L, x.planet), h: x.hMoon, fav: ui(L, x.fav ? 'oFavYes' : 'oFavNo'),
        bav: x.bav === null ? '' : ui(L, 'xTrBav', { bav: x.bav }),
        role: key === 'overall' ? '' : ui(L, 'xRole_' + x.role, { area: theme }),
        effect: x.good > 0 ? ui(L, 'xEffGood', { text: at(L, 'xPGood', idx) }) : x.good < 0 ? ui(L, 'xEffBad', { text: at(L, 'xPBad', idx) }) : '',
      }).replace(/\s+/g, ' ').trim();
    });
  }
  // The ruler of the weekday and the lord of the Moon's star, for the day outlook
  function dayLordLines(L, a, out) {
    if (out.period !== 'day' || !out.day || !(a.dl || []).length) return [];
    return a.dl.map((d) => {
      const p = {
        planet: n.planet(L, d.planet), weekday: n.weekday(L, out.day.weekday), nak: n.nak(L, out.day.panchang.moonNak),
        state: ui(L, d.q >= 0.2 ? 'xStateGood' : d.q <= -0.2 ? 'xStateBad' : 'xStateMid'), link: ui(L, d.linked ? 'xLinkYes' : 'xLinkNo'),
      };
      return ui(L, d.kind === 'vara' ? 'xDayLordVara' : 'xDayLordNak', p).replace(/\s+/g, ' ').trim();
    });
  }
  function taraLine(L, tara) {
    if (!tara) return null;
    const names = ui(L, 'oTaraNames');
    return ui(L, 'oTaraLine', { names: tara.seq.map((x) => names[x - 1]).join(' → '), quality: ui(L, tara.q > 0.2 ? 'oTaraGood' : tara.q < -0.2 ? 'oTaraBad' : 'oTaraMix') });
  }
  function flagLines(L, flags) {
    const out = [];
    for (const f of flags || []) {
      const part = f.share < 0.999 ? ui(L, 'oPartOf') : '';
      if (f.c === 'sade') out.push(n.sadeSati(L, f.phase) + part);
      else if (f.c === 'ashtama') out.push(ui(L, 'rAshtama') + part);
      else if (f.c === 'kantaka') out.push(ui(L, 'oArdha') + part);
      else if (f.c === 'chandrashtama') out.push(ui(L, 'xChandraFlag') + part);
    }
    return out;
  }

  // Dates of the best / cautious slots
  function slotLabel(L, slot, slotPeriod, zone) {
    if (slotPeriod === 'day') return n.weekday(L, O.localWeekday(slot.t, zone)) + ' ' + RD.fmtDate(slot.t, zone);
    return RD.fmtDate(slot.t, zone) + ' - ' + RD.fmtDate(slot.end - 1000, zone);
  }

  // ---- Detailed analysis of one area: what is happening, why, what it can look like, what to do, when it can change ----
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const RANK = { challenging: 0, mixed: 1, good: 2, strong: 3 };
  const toneOf = (label) => (label === 'strong' || label === 'good' ? 0 : label === 'mixed' ? 1 : 2);
  const qWord = (q) => (q >= 0.2 ? 'good' : q <= -0.2 ? 'bad' : 'mid');
  const clean = (t) => String(t).replace(/\s+/g, ' ').trim();

  function nowText(L, out, key, a, theme) {
    const parts = [], isAll = key === 'overall', dn = out.dashaNow;
    if (dn) {
      if (isAll) parts.push(ui(L, 'aNowDasha', { maha: n.planet(L, dn.maha), antar: n.planet(L, dn.antar), end: RD.fmtDate(dn.antarEnd - 1000, out.zone || 'UTC') }));
      const d = a.dasha || [];
      const lead = isAll ? (d.find((x) => x.level === 'antar') || d[0]) : (d.find((x) => x.linked) || d.find((x) => x.level === 'antar') || d[0]);
      if (lead) {
        const who = n.planet(L, lead.planet) + ' (' + n.level(L, lead.level) + ')', qw = qWord(lead.q);
        parts.push(isAll ? ui(L, 'aNowAll_' + qw, { planet: who }) : ui(L, lead.linked ? 'aNowLink_' + qw : 'aNowLink_none', { planet: who, theme }));
      }
    }
    const trSentence = (x) => ui(L, 'aNowTr' + (x.good > 0 ? 'Good' : x.good < 0 ? 'Bad' : 'Mid'), { planet: n.planet(L, x.planet), sig: n.planetSig(L, x.planet), h: x.hMoon, theme });
    const t0 = (a.tr || [])[0];
    if (t0) {
      parts.push(trSentence(t0) + (!isAll && t0.role !== 'general' ? ui(L, 'xRole_' + t0.role, { area: theme }) : ''));
      const t1 = a.tr.find((x, i) => i > 0 && x.good !== 0 && x.good !== t0.good);       // a planet pulling the other way
      if (t1) parts.push(trSentence(t1));
    }
    if (isAll) {
      const fl = flagLines(L, out.flags);
      if (fl.length) parts.push(ui(L, 'aNowFlags', { list: fl.join(' ') }));
    }
    return clean(parts.join(' '));
  }

  function whyText(L, out, key, a, tone, theme) {
    const v = Math.max(0, O.AREA_KEYS.indexOf(key)) % 2, B = (k) => (v ? k + 'B' : k);
    const parts = [], W = O.WEIGHTS[out.period];
    const names = { N: ui(L, 'aCompN', { theme }), D: ui(L, 'aCompD'), T: ui(L, 'aCompT') };
    const comps = out.reduced ? [{ k: 'T', v: a.parts.T }] : [{ k: 'N', v: W[0] * a.parts.N }, { k: 'D', v: W[1] * a.parts.D }, { k: 'T', v: W[2] * a.parts.T }];
    if (out.reduced) parts.push(ui(L, 'aWhyReduced'));
    const sorted = comps.slice().sort((x, y) => x.v - y.v), lo = sorted[0], hi = sorted[sorted.length - 1];
    const T = 0.015, BIG = 0.03;
    if (tone === 2) {
      parts.push(ui(L, lo.v < -T ? B('aWhyDown') : 'aWhyWeak', { comp: names[lo.k], theme }));
      if (hi !== lo && hi.v > BIG) parts.push(ui(L, 'aWhyBut', { comp: names[hi.k] }));
    } else if (tone === 0) {
      parts.push(ui(L, hi.v > T ? B('aWhyUp') : 'aWhyBest', { comp: names[hi.k], theme }));
      if (hi !== lo && lo.v < -BIG) parts.push(ui(L, 'aWhyCaveat', { comp: names[lo.k] }));
    } else if (hi !== lo && hi.v > 0.01 && lo.v < -0.01) parts.push(ui(L, B('aWhyMix'), { good: names[hi.k], bad: names[lo.k], theme }));
    else if (hi.v > T) parts.push(ui(L, B('aWhyUp'), { comp: names[hi.k], theme }));
    else if (lo.v < -T) parts.push(ui(L, B('aWhyDown'), { comp: names[lo.k], theme }));
    if (!out.reduced) parts.push(at(L, v ? 'aPerspB' : 'aPersp', toneOf(a.natalLabel) * 3 + tone).replace(/\{theme\}/g, theme));
    return clean(parts.map(cap).join(' '));
  }

  // The planet to keep in mind for the optional remedy: the running period that is most uncomfortable, else the transit that presses, else the area's own significator
  function remedyPlanet(a, key) {
    const d = (a.dasha || []).filter((x) => (key === 'overall' || x.linked) && x.q <= -0.2).sort((x, y) => x.q - y.q)[0];
    if (d) return d.planet;
    const t = (a.tr || []).find((x) => x.good < 0);
    if (t) return t.planet;
    return key === 'overall' ? 'Mo' : R.AREAS[key].karakas[0];
  }

  function whenText(L, out, key, a, next, zone, theme) {
    const parts = [], cur = a.label;
    if (next && next.areas && next.areas[key]) {
      const nl = next.areas[key].label, d = RANK[nl] - RANK[cur], tn = toneOf(cur);
      const wk = d > 0 ? (tn === 0 ? 'aWhenNext_up0' : 'aWhenNext_up') : d < 0 ? 'aWhenNext_down' : 'aWhenNext_same' + tn;
      parts.push(ui(L, wk, { when: rangeText(L, next, zone), theme, label: n.label(L, nl) }));
    }
    // a planet changing sign is mentioned for the overall card and where it is the main transit of this area or is tied to it
    const ev = (out.events || []).find((e) => (key === 'overall' ? (a.tr || []) : (a.tr || []).filter((x, i) => i === 0 || x.role === 'karaka' || x.role === 'ruler')).some((x) => x.planet === e.planet));
    if (ev) parts.push(ui(L, 'aWhenIngress', { planet: n.planet(L, ev.planet), date: RD.fmtDate(ev.atMs, zone), h: ev.hMoon, fav: ui(L, ev.fav ? 'oFavYes' : 'oFavNo') }));
    const dn = out.dashaNow;
    if (dn && dn.next && out.period !== 'day') {
      const p = { antar: n.planet(L, dn.antar), end: RD.fmtDate(dn.antarEnd - 1000, zone), next: n.planet(L, dn.next), theme };
      if (key === 'overall') {
        const dq = dn.qNext - dn.qAntar;
        parts.push(ui(L, dq > 0.15 ? 'aWhenDashaUp' : dq < -0.15 ? 'aWhenDashaDown' : 'aWhenDashaSame', p));
      } else if (a.nextLinked) parts.push(ui(L, dn.qNext >= 0.2 ? 'aWhenAreaUp' : dn.qNext <= -0.2 ? 'aWhenAreaDown' : 'aWhenAreaMid', p));
    }
    return clean(parts.join(' '));
  }

  // How sure the reading is. The three parts of the score (birth chart, running periods, planet movements) either point the same way or they do not.
  function signalOf(L, out, a, tone) {
    const W = O.WEIGHTS[out.period], T = 0.015;
    const comps = out.reduced ? [a.parts.T] : [W[0] * a.parts.N, W[1] * a.parts.D, W[2] * a.parts.T];
    let level, why;
    if (out.reduced) { level = tone !== 1 && Math.abs(a.parts.T) >= 0.1 ? 'moderate' : 'weak'; why = 'reduced'; }
    else if (tone === 1) {
      const conflict = comps.some((x) => x > 0.01) && comps.some((x) => x < -0.01);
      level = conflict ? 'weak' : 'moderate'; why = conflict ? 'weak_mixed' : 'calm';
    } else {
      const dir = tone === 0 ? 1 : -1, agree = comps.filter((x) => x * dir > T).length;
      const strongEnough = tone === 0 ? a.pct >= 65 : a.pct <= 14;
      if (agree === comps.length && strongEnough) { level = 'strong'; why = 'strong'; }
      else if (agree >= 2) { level = 'moderate'; why = 'moderate'; }
      else { level = 'weak'; why = 'weak'; }
    }
    const idx = { strong: 0, moderate: 1, weak: 2 }[level];
    return { level, name: at(L, 'aSigName', idx), why: ui(L, 'aSigWhy_' + why), dots: 3 - idx };
  }

  function analysis(L, out, key, zone, next, a, tone, seen) {
    const theme = ui(L, THEME_KEY[key]), sig = signalOf(L, out, a, tone);
    const o = out.zone ? out : Object.assign({}, out, { zone });
    const sections = [
      { id: 'now', title: ui(L, 'aSecNow'), text: nowText(L, o, key, a, theme) },
      { id: 'why', title: ui(L, 'aSecWhy'), text: whyText(L, o, key, a, tone, theme) },
      { id: 'can', title: ui(L, 'aSecCan'), text: ui(L, 'aCanLead_' + sig.level) + ' ' + at(L, 'xEx_' + key, tone) },
      { id: 'do', title: ui(L, 'aSecDo'), text: at(L, 'aAct_' + key, tone) },
      { id: 'when', title: ui(L, 'aSecWhen'), text: whenText(L, o, key, a, next, zone, theme) },
    ];
    if (tone >= 1) {
      const pl = remedyPlanet(a, key);
      const again = seen && seen.has(pl);
      if (seen) seen.add(pl);
      sections.push({ id: 'rem', title: ui(L, 'aSecRem'), text: again ? ui(L, 'aRemSee', { planet: n.planet(L, pl) }) : ui(L, 'aRemWrap', { planet: n.planet(L, pl), remedy: at(L, 'aRem', ORDER.indexOf(pl)) }) });
    }
    return { headline: at(L, 'aHead_' + key, tone), sections: sections.filter((x) => x.text), signal: sig };
  }

  // The card for one area
  function areaCard(L, out, key, zone, next, seen) {
    const a = out.areas[key], lines = [];
    if (key !== 'overall') {
      const def = R.AREAS[key];
      lines.push(ui(L, 'xNatalLine', { label: n.label(L, a.natalLabel), hs: def.houses.join(' & '), sigs: def.houses.map((h) => n.houseSig(L, h)).join('; '), karakas: def.karakas.map((k) => n.planet(L, k)).join(', ') }));
      if (!out.reduced && typeof a.sav === 'number') lines.push(ui(L, 'oSavLine', { sav: a.sav.toFixed(1), word: ui(L, 'oSavWords')[SAV_IDX[AV.savClass(a.sav)]] }));
    }
    lines.push(...dashaLines(L, a));
    lines.push(...transitLines(L, a, key));
    lines.push(...dayLordLines(L, a, out));
    lines.push(ui(L, out.period === 'day' ? 'xBgDay' : 'xBgLong'));
    if (key === 'overall') lines.push(...flagLines(L, out.flags));
    if (key === 'health') lines.push(ui(L, 'oHealthNote'));
    const mono = out.slotPeriod === 'month' ? 'Months' : 'Days';
    const tone = toneOf(a.label);
    const an = analysis(L, out, key, zone, next, a, tone, seen);
    return {
      key, title: areaTitle(L, key), label: n.label(L, a.label), labelKey: a.label, pct: a.pct, tone,
      bar: Math.max(12, Math.round(a.pct)), headline: an.headline, sections: an.sections, moreTitle: ui(L, 'aMoreSum'),
      signal: an.signal.level, signalName: an.signal.name, signalWhy: an.signal.why, signalDots: an.signal.dots,
      sentence: an.headline, lines,
      exampleHead: ui(L, 'xExHead'), example: at(L, 'xEx_' + key, tone),
      best: a.best.map((s) => slotLabel(L, s, out.slotPeriod, zone)), caution: a.caution.map((s) => slotLabel(L, s, out.slotPeriod, zone)),
      bestTitle: ui(L, 'oBest' + mono), cautionTitle: ui(L, 'oCaution' + mono),
    };
  }

  function eventLines(L, out, zone) {
    return out.events.map((e) => ui(L, 'oEvLine', {
      date: RD.fmtDate(e.atMs, zone), planet: n.planet(L, e.planet), sign: n.sign(L, e.to), h: e.hMoon,
      fav: ui(L, e.fav ? 'oFavYes' : 'oFavNo'), bav: e.bav === null ? '' : ui(L, 'oEvBav', { bav: e.bav }),
    }));
  }

  function dayRows(L, out, zone) {
    const d = out.day; if (!d) return [];
    const pc = d.panchang;
    const rows = [
      [ui(L, 'pTithi'), RD.tithiName(L, pc.tithi, pc.paksha) + ' (' + pc.tithiInPaksha + ')'],
      [ui(L, 'pNak'), n.nak(L, pc.moonNak) + ' ' + pc.moonPada],
      [ui(L, 'pYoga'), n.yoga(L, pc.yoga)],
      [ui(L, 'pKarana'), n.karana(L, pc.karana)],
      [ui(L, 'pVara'), n.weekday(L, d.weekday) + ' (' + n.planet(L, d.weekdayLord) + ')'],
    ];
    if (d.sunrise !== null) rows.push([ui(L, 'oSunrise'), hhmm(L, d.sunrise, zone)]);
    if (d.sunset !== null) rows.push([ui(L, 'oSunset'), hhmm(L, d.sunset, zone)]);
    if (d.rahu) rows.push([ui(L, 'oRahu'), span(L, d.rahu, zone)], [ui(L, 'oYama'), span(L, d.yama, zone)], [ui(L, 'oGulika'), span(L, d.gulika, zone)]);
    return rows;
  }

  // Everything the Home tab and the PDF need for one period
  function periodModel(L, out, zone, placeText, next) {
    const keys = ['overall'].concat(O.AREA_KEYS);
    const cards = {}, seen = new Set(); keys.forEach((k) => { cards[k] = areaCard(L, out, k, zone, next, seen); });
    return {
      period: out.period, title: periodTitle(L, out.period), range: rangeText(L, out, zone), reduced: out.reduced,
      overall: cards.overall, areas: O.AREA_KEYS.map((k) => cards[k]), cards,
      events: out.period === 'day' ? [] : eventLines(L, out, zone),
      dayRows: dayRows(L, out, zone),
      dayNote: out.period === 'day' ? ui(L, 'oDayNote', { place: placeText || '' }) : '',
    };
  }

  // ---- Ashtakavarga table (for the Chart tab and the PDF) --------------------
  function ashtakaTable(L, chart) {
    const r = AV.compute(chart);
    const head = [ui(L, 'thPlanet')].concat(Array.from({ length: 12 }, (_, i) => n.signShort(L, i)), [ui(L, 'avTotal') || '']);
    const rows = AV.SEVEN.map((pl) => [n.planetShort(L, pl)].concat(r.bav[pl].map(String), [String(r.totals[pl])]));
    rows.push([ui(L, 'avSav')].concat(r.sav.map(String), [String(r.total)]));
    return { head, rows, lagnaSign: chart.asc.sign, sav: r.sav, savByHouse: r.savByHouse };
  }

  // ---- English fact sheet lines for the AI ----------------------------------
  function factsLines(chart, outs, zone, reduced) {
    const L = 'en', lines = [];
    lines.push('PREDICTION OUTLOOKS (computed by this app with open rules from the natal chart, running dasha, transits from the Moon and Ashtakavarga; labels compare a period with typical periods, they are tendencies, not events):');
    if (reduced) lines.push('- Birth time unknown: these outlooks use only the Moon-sign transits and are rough.');
    for (const p of ['day', 'week', 'month', 'year']) {
      const o = outs[p]; if (!o) continue;
      const bits = ['overall'].concat(O.AREA_KEYS).map((k) => (k === 'overall' ? 'overall' : n.area(L, k)[0]) + ' ' + n.label(L, o.areas[k].label));
      lines.push('- ' + periodTitle(L, p) + ' (' + rangeText(L, o, zone) + '): ' + bits.join('; '));
      if (p !== 'day') {
        const ov = o.areas.overall;
        const f = (list) => list.map((s) => slotLabel(L, s, o.slotPeriod, zone)).join(', ');
        if (ov.best.length) lines.push('  best ' + (o.slotPeriod === 'month' ? 'months' : 'days') + ' overall: ' + f(ov.best) + '; extra care: ' + (f(ov.caution) || 'none'));
      }
    }
    if (outs.day && outs.day.day) {
      const d = outs.day;
      lines.push('- Today\'s panchang at sunrise: ' + dayRows(L, d, zone).map((r) => r[0] + ' ' + r[1]).join('; '));
      const tl = taraLine(L, d.tara); if (tl) lines.push('- ' + tl);
    }
    if (outs.year) {
      const ev = eventLines(L, outs.year, zone);
      if (ev.length) { lines.push('PLANET SIGN CHANGES IN THE NEXT 12 MONTHS (from the Moon, favourable = classical gochara houses):'); ev.slice(0, 12).forEach((x) => lines.push('- ' + x)); }
    }
    if (!reduced) {
      const r = AV.compute(chart);
      lines.push('ASHTAKAVARGA (Sarvashtakavarga points per house from the lagna; about 28 average, 29+ strong, under 25 weak): ' + r.savByHouse.map((v, i) => 'house ' + (i + 1) + '=' + v).join(', '));
    }
    return lines;
  }

  return { areaTitle, periodTitle, sentence, rangeText, areaCard, periodModel, eventLines, dayRows, ashtakaTable, factsLines, flagLines, taraLine, slotLabel, span };
});
