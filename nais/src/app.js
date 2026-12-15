/* ============================================================
   🌿 NAÏS: year-round family celebrations & milestones
   Sister app to Noël Tier 1 Hub and Noëma. Fully offline, private,
   encrypted on the device (same vault and PIN lock as Noël).
   ============================================================ */
(function () {
  "use strict";
  const { ICONS, CELEBRATIONS, PERSONAL, WINS, MENUS, PARTIES, GRAD } = window.EverData;
  const KEY = "nais_state";
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.spark}</svg>`;
  const uid = () => Math.random().toString(36).slice(2, 9);
  const num = v => { const n = parseFloat(String(v).replace(/[^0-9.\-]/g, "")); return isFinite(n) ? n : 0; };

  // ---------- dates ----------
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const pad = n => String(n).padStart(2, "0");
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [a, b, c] = String(s).split("-").map(Number); return new Date(a, (b || 1) - 1, c || 1); };
  const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const dayDiff = (a, b) => Math.round((Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5);
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const clampDay = (y, m, d) => new Date(y, m - 1, Math.min(d, new Date(y, m, 0).getDate()));
  const fmt = d => `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`;
  const fmtY = d => `${fmt(d)}, ${d.getFullYear()}`;
  const ord = n => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  const seasonOf = m => m <= 2 ? "winter" : m <= 5 ? "spring" : m <= 7 ? "summer" : "fall";   // m = 0..11
  const SEASON_COLOR = { winter: "", spring: "", summer: "", fall: "" };
  // ---------- looks (colour themes). No orange, no gold. ----------
  const THEMES = {
    plum:  { n: "Plum & Lilac",  ink: "#2A1740", ivory: "#FAF7FC", line: "#E6DCEF", mute: "#7A6C8A", sec: "#7B4FB3", hl: "#CDB6EE", s: ["#6C7FB8", "#5FA58A", "#D46FA3", "#7B4FB3"] },
    lilac: { n: "Soft Lavender", ink: "#3B2C57", ivory: "#FBF9FE", line: "#E8E2F3", mute: "#80779A", sec: "#9A7BD0", hl: "#D8CBF2", s: ["#8E9AD6", "#7CC0A4", "#E58CB8", "#9A7BD0"] },
    rose:  { n: "Rose & Berry",  ink: "#3A1426", ivory: "#FDF8FA", line: "#F0DDE6", mute: "#8A6C79", sec: "#B03A6F", hl: "#F2BCD3", s: ["#8A7BC0", "#6DAE9A", "#D4608F", "#B03A6F"] },
    teal:  { n: "Teal & Sea",    ink: "#12333A", ivory: "#F6FBFA", line: "#D8EAE7", mute: "#648080", sec: "#2E8B8B", hl: "#A8DCD3", s: ["#4E86B8", "#5FA58A", "#8C7BC0", "#2E8B8B"] },
    sky:   { n: "Slate & Sky",   ink: "#1E2A3A", ivory: "#F7F9FC", line: "#DCE4EE", mute: "#6D7A8C", sec: "#4A78B5", hl: "#B9D2EE", s: ["#4A78B5", "#5FA58A", "#8C7BC0", "#C46A9B"] },
    sage:  { n: "Sage & Moss",   ink: "#23352B", ivory: "#F9FBF7", line: "#E0E8DC", mute: "#71806F", sec: "#5F8F6B", hl: "#B9D8BE", s: ["#5F86A8", "#5F8F6B", "#9A7BB8", "#7A6A9E"] },
    gold:  { n: "White & Gold",  ink: "#2B2620", ivory: "#FFFDF8", line: "#EADFC9", mute: "#7A6E5E", sec: "#A07D3F", hl: "#EFE2C6", s: ["#6F86A8", "#7E9A6A", "#C9A24E", "#A8704F"] },
    navy:  { n: "Navy & Blush",  ink: "#1B2744", ivory: "#FDF8F8", line: "#F0DCE2", mute: "#6F6470", sec: "#C4708A", hl: "#F6D5DD", s: ["#4A6A9E", "#6FA08A", "#D98BA0", "#8A6FA0"] },
    terra: { n: "Terracotta & Peach", ink: "#3A2018", ivory: "#FFFAF6", line: "#F0DDD2", mute: "#85685C", sec: "#B8603F", hl: "#F3CDB8", s: ["#6F86A8", "#7E9A6A", "#D98A4E", "#A8503F"] },
    forest:{ n: "Forest & Gold",  ink: "#1F2A26", ivory: "#F6F8F6", line: "#DCE6DF", mute: "#66746C", sec: "#A07D3F", hl: "#CFE0D4", s: ["#5F86A8", "#5F8F6B", "#C9A24E", "#7A6A9E"] },
    mauve: { n: "Mauve & Stone",  ink: "#2E2A33", ivory: "#FBF8FD", line: "#E9E1EE", mute: "#7A707F", sec: "#A5738A", hl: "#E4D9EC", s: ["#7C8DB8", "#6FA08A", "#B58A9A", "#8A6FA0"] },
    ocean: { n: "Ocean & Coral",  ink: "#16323F", ivory: "#F5FAFC", line: "#D6E8EE", mute: "#5F7882", sec: "#CF6A47", hl: "#BFE0EA", s: ["#3F7FA8", "#5FA58A", "#E58A6B", "#7A6A9E"] }
  };
  let T = THEMES.plum;
  function applyTheme(id) {
    T = THEMES[id] || THEMES.plum; const r = document.documentElement.style;
    r.setProperty("--ink", T.ink); r.setProperty("--ivory", T.ivory); r.setProperty("--line", T.line); r.setProperty("--mute", T.mute); r.setProperty("--gold", T.sec); r.setProperty("--hl", T.hl);
    r.setProperty("--on-ink", "#F6F2FA"); r.setProperty("--on-ink2", "#D9D2E3");
    ["winter", "spring", "summer", "fall"].forEach((k, n) => { SEASON_COLOR[k] = T.s[n]; });
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = T.ivory;
  }
  const SEASON_NAME = { winter: "Winter", spring: "Spring", summer: "Summer", fall: "Fall" };
  const doy = d => dayDiff(d, new Date(d.getFullYear(), 0, 1));
  const daysIn = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365;
  const countText = n => n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === -1 ? "Yesterday" : n > 0 ? `${n} days` : `${-n} days ago`;
  const money = v => { const n = Math.round(v * 100) / 100; return (S.cur || "$") + n.toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }); };

  // ---------- saved data (encrypted by the vault) ----------
  const blank = () => ({ v: 1, theme: "plum", country: "CA", lead: 7, cur: "$", family: [], anniv: [], wins: [], ev: {}, archive: {}, ui: { tab: "year", seg: "bd", year: null, welcomed: false } });
  let S = blank(), store = null, saveT = 0;
  function load() {
    /* (the look is applied right after loading) */
    try { const r = store.getItem(KEY); if (r) { const o = JSON.parse(r); S = Object.assign(blank(), o); S.ui = Object.assign(blank().ui, o.ui || {}); } } catch (e) { /* start fresh */ }
  }
  let regenBusy = false;
  function liveRegen() {
    if (regenBusy || !curKey) return;
    const i = findInst(curKey); if (!i) return;
    regenBusy = true;
    try {
      genPlan(i, true); const e = getEv(curKey), L = $("#taskList"), H = $("#taskHead");
      if (L) { const nh = taskRows(i, e); if (L.innerHTML !== nh) L.innerHTML = nh; const tk = e.tasks || []; if (H) H.textContent = "Checklist" + (tk.length ? ` · ${tk.filter(x => x.done).length}/${tk.length}` : ""); }
    } catch (err) { console.error(err); }
    regenBusy = false;
  }
  function save() {
    liveRegen();
    try { store.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
    clearTimeout(saveT); saveT = setTimeout(() => syncReminders(false), 900);
  }

  // ---------- every celebration in a year ----------
  const personOf = id => S.family.find(p => p.id === id);
  function instances(y) {
    const out = [], cc = S.country;
    CELEBRATIONS.forEach(c => {
      if (c.c && c.c !== cc) return;
      const key = `${c.id}@${y}`, ov = S.ev[key] && S.ev[key].date;
      out.push({ key, id: c.id, kind: "cel", name: c.name, icon: c.icon, def: c, y, date: ov ? parse(ov) : c.date(y, cc), sub: c.when });
    });
    S.family.forEach(p => {
      if (p.born) {
        const b = parse(p.born), bm = b.getMonth() + 1, by = b.getFullYear(), age = y - by, fut = by > today().getFullYear();   // a birth year in the future means they typed the next birthday: show it every year, without an age
        if (age >= 0 || fut) out.push({ key: `bd-${p.id}@${y}`, id: "bd-" + p.id, kind: "bd", person: p, name: `${p.name}'s Birthday`, icon: "cake", def: PERSONAL.bd, y, date: clampDay(y, bm, b.getDate()), sub: fut ? "Birthday" : age === 0 ? "Birth day" : `Turns ${age}` });
        if (false) {
          const hm = ((bm + 5) % 12) + 1, ha = (hm > bm ? y - by : y - by - 1) + 0.5;
          if (ha >= 0.5) out.push({ key: `hb-${p.id}@${y}`, id: "hb-" + p.id, kind: "hb", person: p, name: `${p.name}'s Half-birthday`, icon: "half", def: PERSONAL.hb, y, date: clampDay(y, hm, b.getDate()), sub: `Turns ${Math.floor(ha)}½` });
        }
      }
      if (p.gotcha) {
        const g = parse(p.gotcha), yrs = y - g.getFullYear(), futg = g.getFullYear() > today().getFullYear();
        if (yrs >= 0 || futg) out.push({ key: `gd-${p.id}@${y}`, id: "gd-" + p.id, kind: "gd", person: p, name: `${p.name}'s Gotcha Day`, icon: "paw", def: PERSONAL.gd, y, date: clampDay(y, g.getMonth() + 1, g.getDate()), sub: futg ? "Gotcha day" : yrs === 0 ? "The day you met" : `Year ${yrs} together` });
      }
    });
    S.anniv.forEach(a => {
      const g = parse(a.date), yrs = y - g.getFullYear(), futa = g.getFullYear() > today().getFullYear();
      if (yrs >= 0 || futa) out.push({ key: `an-${a.id}@${y}`, id: "an-" + a.id, kind: "an", anniv: a, name: `${a.name}'s Anniversary`, icon: "ring", def: PERSONAL.an, y, date: clampDay(y, g.getMonth() + 1, g.getDate()), sub: futa ? "Anniversary" : yrs === 0 ? "The big day" : `${ord(yrs)} anniversary` });
    });
    (S.wins || []).forEach(w => {   // a graduation you log (or plan ahead) becomes a celebration you can plan
      if (w.type !== "graduation" || !w.date) return; const d = parse(w.date); if (d.getFullYear() !== y) return;
      const p = personOf(w.who), t = addDays(today(), -45); if (d < t) return;
      out.push({ key: `grad-${w.id}@${y}`, id: "grad-" + w.id, kind: "cel", holKey: "graduation", menuKey: "graduation", cardKey: "graduation", win: w, name: (p ? p.name + "'s " : "") + (w.title || "Graduation"), icon: "cap", def: GRAD, y, date: d, sub: "Graduation" });
    });
    return out.sort((a, b) => a.date - b.date);
  }
  const findInst = key => { const y = +String(key).split("@")[1]; return instances(y).find(i => i.key === key) || null; };
  function upcoming(days) {
    const t = today(), y = t.getFullYear(), lim = addDays(t, days || 400);
    return [].concat(instances(y), instances(y + 1), instances(y + 2)).filter(i => i.date >= t && i.date <= lim).sort((a, b) => a.date - b.date);
  }

  // ---------- one celebration's plan ----------
  const getEv = k => S.ev[k] || (S.ev[k] = { tasks: [], ideas: [], picks: {}, items: [], budget: 0, who: "", notes: "", mem: null, menu: { preset: "", guests: 6, picks: [] }, party: { id: "", picks: [], all: false } });
  function seed(i) {
    const e = getEv(i.key);
    if (!e.seeded) { e.seeded = 1; e.tasks = (i.def.tasks || []).map(([t, off]) => ({ id: uid(), t, off, done: false })); }
    return e;
  }
  const tick = l => (l || []).reduce((s, x) => s + (x.bought ? num(x.price) : 0), 0);
  const actualOf = (e, k) => { const a = (e.actual || {})[k]; return a === "" || a == null ? null : num(a); };   // what she typed as really spent; null means use the ticked items
  const spentParts = e => { const it = e.items || []; return { food: actualOf(e, "food") ?? tick(it.filter(x => x.grp !== "party")), party: actualOf(e, "party") ?? tick(it.filter(x => x.grp === "party")), gifts: actualOf(e, "gifts") ?? tick(e.gifts) }; };
  const spentOf = e => { const p = spentParts(e); return p.food + p.party + p.gifts; };
  const listOf = e => (e.items || []).concat(e.gifts || []).reduce((s, x) => s + num(x.price), 0);
  const dueOf = (i, t) => t.off == null ? null : addDays(i.date, -t.off);



  // ---------- gifts: who it is for, what, how much; the prices flow into the budget ----------
  const GIFT_FOR = i => i.person ? i.person.name : ({ mothers: "Mom", fathers: "Dad", valentines: "My valentine" }[i.id] || "");
  // ---------- guest list and RSVPs ----------
  const RSVP = { "": ["Waiting", "wait"], yes: ["Coming", "yes"], maybe: ["Maybe", "maybe"], no: ["Can't come", "no"] }, RS_NEXT = { "": "yes", yes: "maybe", maybe: "no", no: "" };
  const guestsOf = e => { if (!e.guests) e.guests = String(e.who || "").split(",").map(x => x.trim()).filter(Boolean).map(n => ({ id: uid(), name: n, n: 1, r: "" })); return e.guests; };
  const syncWho = e => { e.who = (e.guests || []).filter(g => g.r !== "no").map(g => g.name).join(", "); };
  const headcount = g => { const c = { yes: 0, maybe: 0, no: 0, wait: 0 }; g.forEach(x => { c[x.r || "wait"] += x.n || 1; }); return c; };
  function guestSection(i, e) {
    const g = guestsOf(e), c = headcount(g), have = new Set(g.map(x => x.name.toLowerCase()));
    const fam = (S.family || []).filter(p => p.kind !== "pet" && !have.has(String(p.name).toLowerCase()));
    return `<div class="sec" id="guestSec"><h3>Guest list &amp; RSVPs</h3>
      <p class="small muted" style="margin:0 0 10px">Tap a name's status as replies come in: Waiting, Coming, Maybe, Can't come. Tap ×1 to count a whole family.</p>
      ${g.map(x => `<div class="task"><span class="grow">${esc(x.name)}</span><button class="chip" data-act="gsize" data-id="${x.id}" aria-label="People in this party" style="min-width:44px">×${x.n || 1}</button><button class="chip rsvp-${x.r || "wait"} ${x.r ? "on" : ""}" data-act="grsvp" data-id="${x.id}" style="min-width:92px">${RSVP[x.r || ""][0]}</button><button class="link" data-act="gdel" data-id="${x.id}" aria-label="Remove">✕</button></div>`).join("")}
      <div class="row" style="margin-top:12px"><input class="in grow" id="newGuest" placeholder="Add a name (or several, separated by commas)" enterkeyhint="done"><button class="btn sm" data-act="gadd">Add</button></div>
      ${fam.length ? `<div class="chips" style="margin-top:10px">${fam.map(p => `<button class="chip" data-act="gfam" data-id="${p.id}">+ ${esc(p.name)}</button>`).join("")}</div>` : ""}
      ${g.length ? `<div class="sumrow" style="margin-top:12px"><span>Coming</span><b>${c.yes} ${c.yes === 1 ? "person" : "people"}</b></div><div class="small muted">${c.maybe} maybe · ${c.wait} waiting · ${c.no} can't come</div>
      ${c.yes ? `<button class="btn ghost sm" data-act="gcount" style="margin-top:10px">Use ${c.yes} for my menu and shopping list</button>` : ""}` : ""}</div>`;
  }
  function giftSection(i, e) {
    const g = e.gifts || [], tot = g.reduce((a, x) => a + num(x.price), 0), got = g.reduce((a, x) => a + (x.bought ? num(x.price) : 0), 0);
    return `<div class="sec"><h3>Gifts${g.length ? ` · ${g.filter(x => x.bought).length}/${g.length} bought` : ""}</h3>
      <div style="margin:0 0 12px"><button class="btn ghost sm" data-act="gblur" aria-pressed="${S.ui.gblur ? "true" : "false"}">🙈 Hide gift names and prices: ${S.ui.gblur ? "On" : "Off"}</button></div>
      ${g.map(k => `<div class="task"><button class="check ${k.bought ? "on" : ""}" data-act="gbought" data-id="${k.id}" aria-label="Bought"></button><span class="grow gpriv ${k.bought ? "done-t" : ""}">${esc(k.t)}${k.to ? `<div class="due">for ${esc(k.to)}</div>` : ""}</span><input class="in gpriv" style="width:84px;padding:8px" data-bind="gprice" data-id="${k.id}" inputmode="decimal" placeholder="${esc(S.cur)}0" value="${k.price ? esc(k.price) : ""}"><button class="x" data-act="gdel" data-id="${k.id}" aria-label="Remove">×</button></div>`).join("")}
      <div class="row" style="margin:12px 0 6px;gap:8px"><input class="in" id="newGiftTo" style="width:34%" placeholder="For" value="${esc(GIFT_FOR(i))}" enterkeyhint="next"><input class="in grow" id="newGift" placeholder="Gift idea" enterkeyhint="next"></div>
      <div class="row" style="gap:8px"><input class="in grow" id="newGiftPrice" inputmode="decimal" placeholder="Price ${esc(S.cur)}" enterkeyhint="done"><button class="btn sm" data-act="addgift">Add gift</button></div>
      ${g.length ? `<div class="sumrow gpriv" style="margin-top:12px"><span>Gifts total</span><b>${money(tot)}</b></div><div class="sumrow gpriv"><span>Gifts bought</span><b>${money(got)}</b></div><p class="small muted" style="margin:6px 0 0">Gift prices count in your budget below and in the Budget tab. Tick a gift when you've bought it.</p>` : `<p class="small muted" style="margin:8px 0 0">Add each gift with its price. The totals flow into your budget, and "Generate my plan" adds a buy-and-wrap task for every gift.</p>`}</div>`;
  }


  function taskRows(i, e) {
    const t = today();
    return (e.tasks || []).map(k => { const due = dueOf(i, k), dd = due ? dayDiff(due, t) : null; return `<div class="task"><button class="check ${k.done ? "on" : ""}" data-act="task" data-id="${k.id}" aria-label="Toggle"></button><span class="grow"><div class="${k.done ? "done-t" : ""} ${/^Buy and wrap:/.test(k.t) ? "gpriv" : ""}">${esc(k.t)}</div>${due ? `<div class="due ${!k.done && dd < 0 ? "late" : ""}">by ${esc(fmt(due))}</div>` : ""}</span><button class="x" data-act="deltask" data-id="${k.id}" aria-label="Remove">×</button></div>`; }).join("");
  }

  // ---------- generate my plan: dated tasks built from what is set up for this celebration ----------
  function planTasks(i, e) {
    const out = [], add = (key, t, off) => out.push({ key, t, off });
    const d = edin(e), m = emenu(e), th = (typeof eparty === "function") && partyOf(i, e);
    if (d.id) {
      const mm = d.id === "byo" ? null : mealById(d.id), name = mm ? mm.name : "your dinner";
      if (mm) { const parts = dinnerParts(d); if (parts[0]) (mm.ahead(parts[0].p) || []).forEach((a, n) => add("g:ahead" + n, a[3], a[0])); }
      add("g:shop", `Shop for ${name}: your shopping list is in the menu section`, 2);
      add("g:cook", `Cook ${name} for ${d.guests}, served at ${clock(d.time, 0)}`, 0);
    } else if (m.picks && m.picks.length) {
      if ((e.items || []).some(x => x.src === "menu")) add("g:shop", "Shop for the menu: your shopping list is ready", 3);
      add("g:menu", "Make or order: " + m.picks.slice(0, 6).join(", "), 1);
    }
    if (th) {
      add("g:invite", `Send the invitations for the ${th.name} party`, 14);
      add("g:cake", "Order or bake the cake and sweets", 7);
      add("g:decor", `Buy the ${th.name} decorations`, 5);
      add("g:games", "Get the games and activities ready", 2);
    }
    const c = e.card;
    if (c && (c.msg || c.head || c.to || c.where)) {
      if (c.type === "invite") add("g:cardsend", "Send your invitation" + (c.to ? " to " + c.to : ""), 14);
      else add("g:cardsend", "Send your card" + (c.to ? " to " + c.to : ""), 1);
    }
    (e.guests ? e.guests.filter(x => !x.r).map(x => x.name) : String(e.who || "").split(",").map(x => x.trim()).filter(Boolean)).slice(0, 12).forEach(n => add("g:who:" + n.toLowerCase(), `Confirm ${n} is coming`, 7));
    (e.gifts || []).filter(g => !g.bought && g.t).slice(0, 12).forEach(g => add("g:gift:" + g.id, `Buy and wrap: ${g.t}${g.to ? " for " + g.to : ""}${num(g.price) > 0 ? " (" + money(num(g.price)) + ")" : ""}`, 7));
    const open = (e.items || []).filter(x => !x.bought).length;
    if (open) add("g:buy", `Buy the ${open} thing${open === 1 ? "" : "s"} on your shopping list`, 3);
    if (num(e.budget) > 0) add("g:budget", `Check your spending against ${money(num(e.budget))}`, 1);
    (e.ideas || []).slice(0, 6).forEach(x => add("g:idea:" + x, "Make time to: " + x, 0));
    return out;
  }
  function genPlan(i) {
    const e = getEv(i.key), want = planTasks(i, e);
    if (!want.length && !(e.tasks || []).some(k => k.auto)) return 0;
    const old = {}, skip = e.skip || []; (e.tasks || []).forEach(k => { if (k.auto) old[k.auto] = k; });
    const mine = (e.tasks || []).filter(k => !k.auto), seen = new Set(mine.map(k => k.t.trim().toLowerCase()));
    const made = [];
    want.forEach(w => { if (skip.indexOf(w.key) > -1) return; if (seen.has(w.t.trim().toLowerCase())) return; seen.add(w.t.trim().toLowerCase()); made.push({ id: (old[w.key] || {}).id || uid(), t: w.t, off: w.off, done: !!(old[w.key] && old[w.key].done), auto: w.key }); });
    e.tasks = mine.concat(made).map((k, n) => [k, n]).sort((a, b) => (a[0].off == null ? -1 : 0) - (b[0].off == null ? -1 : 0) || (b[0].off || 0) - (a[0].off || 0) || a[1] - b[1]).map(x => x[0]);
    save(); return made.length;
  }

  // ---------- reminders (iPhone app only) ----------
  // how an event is reminded: "week", "day", "both", "none", or "lead" (follow the app-wide setting)
  const remMode = (i, e) => e && e.rem ? e.rem : (+S.lead < 0 ? "none" : i.kind === "bd" ? "both" : "lead");
  function cookReminders(i, e) {
    if (!(i.kind === "cel" && i.id === "thanksgiving")) return [];
    const d = edin(e); if (!d.id || d.id === "byo" || d.cook === false) return [];
    const m = mealById(d.id); if (!m || !m.timeline) return [];
    const p = planOf(m, d), hm = String(d.time || "17:00").split(":"), dd = i.date;
    const base = new Date(dd.getFullYear(), dd.getMonth(), dd.getDate(), +hm[0] || 17, +hm[1] || 0).getTime(), out = [];
    (m.ahead(p) || []).forEach(a => out.push({ t: new Date(dd.getFullYear(), dd.getMonth(), dd.getDate() - a[0], a[1], 0).getTime(), title: `${a[0]} day${a[0] === 1 ? "" : "s"} to Thanksgiving dinner`, body: a[3], pri: true }));
    (m.timeline(p) || []).forEach(s => { if (s.alarm) out.push({ t: base + s.m * 60000, title: s.text.length > 60 ? s.text.slice(0, 57) + "..." : s.text, body: "Thanksgiving dinner plan", pri: true }); });
    return out;
  }
  function buildReminders() {
    const items = [], at = (d, h) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h || 9, 0).getTime();
    upcoming(380).forEach(i => {
      const e = S.ev[i.key] || {}, md = remMode(i, e), lead = +S.lead;
      const days = md === "week" ? [7] : md === "day" ? [1] : md === "both" ? [7, 1] : md === "lead" && lead > 0 ? [lead] : [];
      days.forEach(n => items.push({ t: at(addDays(i.date, -n)), title: n === 1 ? `Tomorrow: ${i.name}` : `${i.name} is in ${n} days`, body: "Open Naïs to plan it." }));
      if (md !== "none" && !(md === "lead" && lead < 0)) items.push({ t: at(i.date), title: `Today: ${i.name}`, body: "Enjoy the day." });
      cookReminders(i, e).forEach(x => items.push(x));
    });
    const nw = outWait().length;
    if (nw) { const tm = new Date(); tm.setDate(tm.getDate() + 1); tm.setHours(10, 0, 0, 0); items.push({ t: tm.getTime(), title: `You have ${nw} ${nw === 1 ? "card" : "cards"} waiting to send`, body: "Open your Outbox when you're online." }); }
    return items;
  }
  window.__naisReminders = buildReminders;
  function syncReminders(ask) {
    if (!window.EverNative || !EverNative.isNative()) return;
    EverNative.syncReminders(buildReminders(), !!ask);
  }


  // ---------- menus ----------
  const menuOf = i => MENUS[i.menuKey || (i.kind === "cel" ? i.id : i.kind)];
  const emenu = e => e.menu || (e.menu = { preset: "", guests: 6, picks: [] });
  const frac = n => { const q = Math.round(n * 4) / 4, w = Math.floor(q), s = { 0: "", .25: "¼", .5: "½", .75: "¾" }[q - w]; return (w || "") + s || "0"; };
  function qtyText(per, unit, g) {
    let q = per * g;
    if (unit === "lb" || unit === "oz") q = Math.max(.5, Math.round(q * 2) / 2);
    else if (unit === "cup" || unit === "tbsp") q = Math.max(.25, Math.round(q * 4) / 4);
    else q = Math.max(1, Math.ceil(q - 1e-9));
    return frac(q) + (unit ? " " + unit + (unit === "pie" && q > 1 ? "s" : "") : "");
  }
  function openLink(url) {
    const b = window.EverNative && EverNative.plugin("Browser");
    if (b) b.open({ url }); else window.open(url, "_blank", "noopener");
  }
  const mapUrl = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const DISH = window.NAIS_DISH;
  const catOfDish = (M, n) => (M.bake || []).indexOf(n) > -1 ? "bake" : (M.apps || []).indexOf(n) > -1 ? "apps" : "meal";
  const themedFood = (i, e) => { const th = partyOf(i, e); return th ? [].concat(th.cake || [], th.food || []).filter(x => eparty(e).picks.indexOf(x) > -1) : []; };
  const allMenu = (i, e) => { const m = emenu(e); return m.picks.concat(themedFood(i, e).filter(x => m.picks.indexOf(x) < 0)); };
  function rebuildMenu(i, e, auto) {   // rebuild the menu shopping list from what is ticked; auto = pick a starter set if nothing is ticked
    const M = menuOf(i), m = emenu(e); if (!M) return;
    m.gset = true; m.guests = menuGuests(i, e);
    if (auto && !m.picks.length && !themedFood(i, e).length) ["bake", "apps", "meal"].forEach(t => { const L = M[t] || [], pick = L.find(n => DISH.find(n)) || L[0]; if (pick) m.picks.push(pick); });
    const pth = partyOf(i, e), tp = pth ? eparty(e).picks : [];
    const themed = pth ? [].concat((pth.cake || []).filter(x => tp.indexOf(x) > -1).map(n => ({ name: n, cat: "bake" })), (pth.food || []).filter(x => tp.indexOf(x) > -1).map(n => ({ name: n, cat: "apps" }))) : [];
    const lines = DISH.shopFor(m.picks.map(n => ({ name: n, cat: catOfDish(M, n) })).concat(themed), m.guests);
    e.items = (e.items || []).filter(x => !(x.src === "menu" && !x.bought));
    let tot = 0; lines.forEach(l => { tot += l.price; e.items.push({ id: uid(), name: l.label, price: l.price ? String(l.price) : "", bought: false, src: "menu", dept: l.dept }); });
    if (!num(e.budget) || e.budgetAuto) { e.budget = String(Math.ceil(tot * 1.15 / 10) * 10); e.budgetAuto = true; }
    e.mlist = true; if (auto || e.mplan) { e.mplan = true; e.skip = []; genPlan(i); }
    save(); refreshEvent();
    toast(auto ? `✦ Planned for ${m.guests}: ${(e.items || []).length} items, about ${money(listOf(e))}` : "Food shopping list updated ✓");
  }
  const menuLive = (i, e) => !!e.mplan || !!e.mlist || (e.items || []).some(x => x.src === "menu");
  const ensureMenuList = (i, e) => { if (allMenu(i, e).length && !(e.items || []).some(x => x.src === "menu")) rebuildMenu(i, e, false); };
  const hasPickRecipes = e => emenu(e).picks.some(n => DISH.find(n));
  function menuGuests(i, e) { const m = emenu(e); if (!m.gset) m.guests = (i.kind === "an" || i.id === "valentines") ? 2 : i.kind === "gd" ? 4 : m.guests; return m.guests; }
  function dishRecipeHtml(name, guests, key) {
    const r = DISH.find(name); if (!r) return "";
    const sc = DISH.scale(r, guests);
    return `<details class="recipe" data-dk="mr${esc(key)}"${dop("mr" + key)}><summary><span class="r-course">${esc(r.name === name ? "Recipe" : r.name)}</span>${esc(name)}</summary>
      <p class="r-meta">For ${guests} · Prep ${esc(r.prep)} · Cook ${esc(r.cook)} · about ${money(sc.price)}</p>
      <ul class="r-ing">${sc.lines.map(l => `<li>${l.amt ? `<b>${esc(l.amt)}</b> ` : ""}${esc(l.text)}</li>`).join("")}</ul>
      <ol class="r-steps">${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></details>`;
  }
  function menuPlanBlock(i, e) {
    const m = emenu(e), g = menuGuests(i, e), done = menuLive(i, e), nt = (e.tasks || []).length;
    return `<div class="card gold" style="margin:0 0 16px"><div class="kicker" style="margin:0 0 6px">Plan it for me</div>
      <p class="small" style="margin:0 0 10px">Tell Naïs how many are coming. It picks a treat, a starter and a meal (or uses what you tapped below), adds the recipes, builds the shopping list with approximate prices, sets a budget and writes your dated checklist.</p>
      <div class="row sp"><span class="small muted">How many guests?</span><span class="row" style="gap:6px"><button class="btn sm ghost" data-act="mguests" data-a="-1" aria-label="Fewer">−</button><b style="min-width:28px;text-align:center;font-family:var(--head)">${g}</b><button class="btn sm ghost" data-act="mguests" data-a="1" aria-label="More">+</button></span></div>
      <button class="btn gold block" data-act="planmenu" style="margin-top:12px">✦ ${e.mplan ? "Update my plan" : "Plan it for me"}</button>
      ${done ? `<div class="sumrow" style="margin-top:12px"><span>Food shopping list</span><b>${(e.items || []).filter(x => x.src === "menu").length} items · about ${money((e.items || []).filter(x => x.src === "menu").reduce((a, x) => a + num(x.price), 0))}</b></div><div class="sumrow"><span>Budget</span><b>${money(num(e.budget))}</b></div><div class="sumrow"><span>Checklist</span><b>${nt} tasks</b></div><p class="small muted" style="margin:8px 0 0">Prices are rough estimates. Change any price in your shopping list and the budget follows.</p>` : ""}
      ${done || allMenu(i, e).length ? `<button class="btn sm ghost block" data-act="pview" style="margin-top:12px">📄 See, print or save my menu</button>` : ""}</div>`;
  }
  function menuSection(i, e) {
    const M = menuOf(i); if (!M) return "";
    const m = emenu(e), picked = k => m.picks.indexOf(k) > -1;
    const group = (title, list) => list && list.length ? `<div class="kicker" style="margin:16px 0 8px">${title}</div><div class="chips">${list.map(x => `<span class="cp"><button class="chip ${picked(x) ? "on" : ""}" data-act="mpick" data-v="${esc(x)}">${esc(x)}</button><button class="cam" data-act="dpic" data-q="${esc(x)}" aria-label="See pictures">📷</button></span>`).join("")}</div>` : "";
    let h = `<div class="sec"><h3>Menu &amp; treats</h3>`;
    if (i.kind === "cel" && i.id === "thanksgiving") h += dinnerSection(i, e); else h += menuPlanBlock(i, e);
    h += `<p class="small muted" style="margin:14px 0 0">Tap an idea to add it. Tap 📷 beside it to see pictures.</p>`;
    const th = partyOf(i, e);
    if (th) { const pp = eparty(e); const tg = (title, list) => list && list.length ? `<div class="kicker" style="margin:16px 0 8px">${title}</div><div class="chips">${list.map(x => `<span class="cp"><button class="chip ${pp.picks.indexOf(x) > -1 ? "on" : ""}" data-act="ppick" data-v="${esc(x)}">${esc(x)}</button><button class="cam" data-act="dpic" data-q="${esc(x)}" aria-label="See pictures">📷</button></span>`).join("")}</div>` : ""; h += tg(esc(th.name) + " cake and sweets", th.cake) + tg(esc(th.name) + " food and drinks", th.food); }
    h += group("Bake ideas", M.bake) + group("Appetizers", M.apps) + group(i.id === "thanksgiving" ? "Other dishes to add" : "Meal ideas", M.meal);
    const mine = m.picks.filter(x => [].concat(M.bake || [], M.apps || [], M.meal || []).indexOf(x) < 0);
    h += `<div class="chips" style="margin-top:10px">${mine.map(x => `<button class="chip on" data-act="mpick" data-v="${esc(x)}">${esc(x)}</button>`).join("")}<button class="chip add" data-act="mymenu">+ My own dish</button></div>`;
    if (allMenu(i, e).length) h += `<div class="card" style="margin-top:14px"><div class="kicker">On our menu</div><div>${allMenu(i, e).map(esc).join(" · ")}</div><div class="row" style="gap:10px;margin-top:12px;flex-wrap:wrap"><button class="btn sm ghost" data-act="picks2shop">Add to shopping list</button><button class="btn gold sm" data-act="pview">View, print or save</button></div></div>`;
    if (m.picks.length && hasPickRecipes(e)) h += `<div class="kicker" style="margin:16px 0 4px">Recipes for ${menuGuests(i, e)}</div>` + m.picks.map((n, k) => dishRecipeHtml(n, m.guests, k + "_" + n)).join("");
    if (!m.picks.length && m.dinner && m.dinner.id) h += `<div class="row" style="margin-top:12px;gap:10px;flex-wrap:wrap"><button class="btn gold sm" data-act="pview">View, print or save</button></div>`;
    return h + "</div>";
  }
  const ETSY_HW = "https://www.etsy.com/ca/listing/4599915738/4-animated-halloween-e-card-witch-hat";
  let hwUrl = null;
  function halloweenCards(i) {
    if (i.kind !== "cel" || i.id !== "halloween" || !(window.NAIS_HW || []).length) return "";
    return `<div class="sec"><h3>Halloween e-cards</h3><p class="small muted" style="margin:0 0 10px">Samples of the animated flip-open cards from Earth &amp; Wonder, with music. Tap one to watch.</p>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">${window.NAIS_HW.map((c, k) => `<button type="button" class="hwc" data-act="hwplay" data-k="${k}" style="padding:0;border:1px solid var(--line);background:#000;position:relative;aspect-ratio:9/16;overflow:hidden"><img src="${c.p}" alt="${esc(c.n)}" style="width:100%;height:100%;object-fit:cover;display:block"><span style="position:absolute;inset:auto 0 0 0;padding:8px 6px;background:linear-gradient(transparent,rgba(0,0,0,.8));color:#fff;font:600 11px var(--head);letter-spacing:.08em;text-transform:uppercase">▶ ${esc(c.n)}</span></button>`).join("")}</div>
      <button class="btn gold sm block" style="margin-top:12px" data-act="hwetsy">Get the 4 cards on Etsy ›</button></div>`;
  }
  function shopSection(i, e) {
    const M = menuOf(i), party = (i.kind === "bd" || i.kind === "hb" || (i.kind === "cel" && !!HOL[i.holKey || i.id]));
    if (!M && !party) return "";
    const GR = [["Grocery stores", "grocery stores near me"], ["Bakeries", "bakeries near me"]];
    const food = [].concat(GR, (M && M.near || []).filter(([n]) => !/grocer|bakeri|party|dollar|craft|balloon/i.test(n)));
    const sup = [["Party supply stores", "party supply stores near me"], ["Dollar stores", "dollar stores near me"], ["Balloon shops", "balloon shops near me"], ["Craft stores", "craft stores near me"]];
    const btn = ([n, q]) => `<button class="chip" data-act="near" data-q="${esc(q)}">${esc(n)} ›</button>`;
    return `<div class="sec"><h3>Where to shop</h3><p class="small muted" style="margin:0 0 8px">Tap a place to open a map search near you in your browser. Naïs itself never goes online.</p>`
      + (party ? `<div class="kicker" style="margin:8px 0 8px">For your party supplies</div><div class="chips">${sup.map(btn).join("")}</div>` : "")
      + `<div class="kicker" style="margin:16px 0 8px">For your food</div><div class="chips">${food.map(btn).join("")}</div></div>`;
  }
  // ---------- Thanksgiving dinners (Earth & Wonder's own recipes, ported from Noël) ----------
  const NM = window.NAIS_MEALS;
  const UNIT_TSP = { cup: 48, tbsp: 3, tsp: 1 };
  const dopen = {};
  document.addEventListener("toggle", ev => { const k = ev.target && ev.target.dataset && ev.target.dataset.dk; if (k) dopen[k] = ev.target.open; }, true);
  const dop = k => dopen[k] ? " open" : "";
  const edin = e => { const m = emenu(e); return m.dinner || (m.dinner = { id: "", guests: 8, doneness: "mediumrare", gf: false, off: [], byo: [], time: "17:00" }); };
  const mealById = id => NM.meals.find(x => x.id === id);
  const planOf = (m, d) => NM.plan[m.id](d.guests, { doneness: d.doneness, gf: d.gf });
  function ingLine(ing, f, p) {
    if (ing.head) return { head: ing.head };
    let t = typeof ing.t === "function" ? ing.t(p) : ing.t;
    if (ing.q == null) return { text: Array.isArray(t) ? t[0] : t };
    const k = ing.s === "n" ? 1 : ing.s === "w" ? p.w / (p.wBase || 13) : ing.s === "p" ? p.pies : ing.s === "b" ? (p.batches || 1) : f;
    const v = ing.q * k; let amt = "", many = v > 1.0001;
    if (UNIT_TSP[ing.u]) {
      const tsp = v * UNIT_TSP[ing.u];
      if (tsp >= 12 - 1e-9) { const c = Math.round(tsp / 48 * 8) / 8; amt = NM.frac(c) + (c > 1 ? " cups" : " cup"); }
      else if (tsp >= 3 - 1e-9) { amt = NM.frac(Math.round(tsp / 3 * 2) / 2) + " tbsp"; }
      else { amt = NM.frac(tsp < 0.2 ? 0.125 : Math.round(tsp * 4) / 4) + " tsp"; }
    } else if (ing.u === "lb") amt = NM.frac(Math.max(0.25, Math.round(v * 4) / 4)) + " lb";
    else if (ing.u === "oz") amt = v >= 16 ? NM.frac(Math.round(v / 16 * 4) / 4) + " lb" : Math.round(v) + " oz";
    else { const c = ing.up ? Math.ceil(v - 1e-9) : Math.max(1, Math.round(v)); amt = String(c); many = c > 1; }
    if (Array.isArray(t)) t = many ? t[1] : t[0];
    return { amt, text: t };
  }
  const fnv = (x, ...a) => typeof x === "function" ? x(...a) : x;
  function recipeHtml(r, f, p, key) {
    const note = fnv(r.note, f, p);
    return `<details class="recipe" data-dk="r${esc(key)}"${dop("r" + key)}><summary><span class="r-course">${esc(r.course)}</span>${esc(r.name)}</summary>
      <p class="r-meta">Prep ${esc(fnv(r.prep, p) || "")} · Cook ${esc(fnv(r.cook, p) || "")}${r.rest ? " · Rest " + esc(fnv(r.rest, p)) : ""} · Makes ${esc(fnv(r.yieldText, f, p) || "")}</p>
      ${note ? `<p class="r-note">${esc(note)}</p>` : ""}
      <ul class="r-ing">${r.ing.map(x => { const l = ingLine(x, f, p); return l.head ? `<li class="r-head">${esc(l.head)}</li>` : `<li>${l.amt ? `<b>${esc(l.amt)}</b> ` : ""}${esc(l.text)}</li>`; }).join("")}</ul>
      <ol class="r-steps">${r.steps.map(s => `<li>${esc(fnv(s, p))}</li>`).join("")}</ol>
      ${r.tip ? `<p class="r-tip"><b>Tip:</b> ${esc(r.tip)}</p>` : ""}</details>`;
  }
  const BYO_COURSE = { Appetizer: "Starters", Main: "Main", "In the crown": "Main", Stuffing: "Sides", Sides: "Sides", Dessert: "Dessert", Drinks: "Drinks" };
  const BYO_ORDER = ["Starters", "Main", "Sides", "Dessert", "Drinks"];
  const byoAll = () => NM.meals.flatMap(m => m.recipes.map(r => ({ key: m.id + "/" + r.id, m, r, course: BYO_COURSE[r.course] || "Sides" })));
  // what the chosen dinner is made of: [{m, p, recs:[{r,key}]}], all with a plan sized for the guests
  function dinnerParts(d) {
    if (d.id === "byo") {
      const by = {}; byoAll().filter(x => d.byo.indexOf(x.key) > -1).forEach(x => (by[x.m.id] = by[x.m.id] || { m: x.m, recs: [] }).recs.push(x));
      return Object.keys(by).map(k => ({ m: by[k].m, p: planOf(by[k].m, d), recs: by[k].recs }));
    }
    const m = mealById(d.id); if (!m) return [];
    return [{ m, p: planOf(m, d), recs: m.recipes.map(r => ({ key: m.id + "/" + r.id, m, r })) }];
  }
  function dinnerShop(d, parts) {
    if (d.id !== "byo" && !d.off.length) { const x = parts[0]; return x ? x.m.shop(x.p.f, x.p) : []; }
    const out = {};
    parts.forEach(x => {
      const recs = x.recs.filter(y => d.off.indexOf(y.key) < 0).map(y => y.r); if (!recs.length) return;
      NM.autoShop(recs)(x.p.f, x.p).forEach(([dept, items]) => (out[dept] = out[dept] || []).push(...items));
    });
    return Object.keys(out).map(k => [k, out[k]]);
  }
  const clock = (dinner, mins) => { const [h, mi] = String(dinner || "17:00").split(":").map(Number), t = ((h * 60 + mi + mins) % 1440 + 1440) % 1440, hh = Math.floor(t / 60); return `${hh % 12 || 12}:${pad(t % 60)} ${hh < 12 ? "am" : "pm"}`; };
  function planBlock(e, d) {
    const done = d.id && (e.items || []).length, nt = (e.tasks || []).length;
    return `<div class="card gold" style="margin:0 0 16px"><div class="kicker" style="margin:0 0 6px">Plan it for me</div>
      <p class="small" style="margin:0 0 10px">Tell Naïs how many are coming. It picks the dinner (or keeps yours), adds the recipes, builds the shopping list with approximate prices, sets a budget and writes your dated checklist.</p>
      <div class="row sp"><span class="small muted">How many guests?</span><span class="row" style="gap:6px"><button class="btn sm ghost" data-act="dguests" data-a="-1" aria-label="Fewer">−</button><b style="min-width:28px;text-align:center;font-family:var(--head)">${d.guests}</b><button class="btn sm ghost" data-act="dguests" data-a="1" aria-label="More">+</button></span></div>
      <button class="btn gold block" data-act="planme" style="margin-top:12px" title="Rebuilds the dinner shopping list for the guest count">✦ ${done ? "Update my plan" : "Plan Thanksgiving for me"}</button>
      ${done ? `<div class="sumrow" style="margin-top:12px"><span>Shopping list</span><b>${(e.items || []).length} items · about ${money(listOf(e))}</b></div><div class="sumrow"><span>Budget</span><b>${money(num(e.budget))}</b></div><div class="sumrow"><span>Checklist</span><b>${nt} tasks</b></div><p class="small muted" style="margin:8px 0 0">Prices are rough estimates. Change any price in your shopping list and the budget follows.</p>` : ""}</div>`;
  }
  function addDinnerShop(e, d) {
    let n = 0, tot = 0;
    dinnerShop(d, dinnerParts(d)).forEach(([, items]) => items.forEach(it => { if (!it[2] && !it[0] && /optional/i.test(it[1])) return; tot += it[2] || 0; const label = `${it[0] ? it[0] + " " : ""}${it[1]}`; if (!e.items.some(x => x.name === label)) { e.items.push({ id: uid(), name: label, price: it[2] ? String(Math.round(it[2] * 100) / 100) : "", bought: false, src: "dinner" }); n++; } }));
    return { n, tot };
  }
  function dinnerSection(i, e) {
    const d = edin(e); let h = planBlock(e, d) + `<div class="kicker" style="margin:0 0 8px">Choose your dinner</div><div class="chips" style="margin-bottom:12px">`;
    h += NM.meals.map(m => `<button class="chip ${d.id === m.id ? "on" : ""}" data-act="dpick" data-v="${m.id}">${m.icon} ${esc(m.name.replace(" Dinner", ""))}</button>`).join("");
    h += `<button class="chip ${d.id === "byo" ? "on" : ""}" data-act="dpick" data-v="byo">✎ Build your own</button></div>`;
    if (!d.id) return h + `<p class="small muted" style="margin:0">Six full dinners with recipes, drinks, a shopping list and a day plan, all scaled to your guest count. Or pick dish by dish.</p>`;
    const m = d.id === "byo" ? null : mealById(d.id);
    h += `<div class="card" style="background:var(--ivory)">`;
    if (m) h += `<div style="font:600 14px var(--head);letter-spacing:.08em">${m.icon} ${esc(m.name)}</div><p class="small muted" style="margin:6px 0 0">${esc(m.blurb)}</p>`;
    else h += `<div style="font:600 14px var(--head);letter-spacing:.08em">✎ Build your own dinner</div><p class="small muted" style="margin:6px 0 0">Tap the dishes you want from any of the six dinners. Each is scaled to your guests.</p>`;
    h += `<div class="row sp" style="margin-top:14px"><span class="small muted">How many guests?</span><span class="row" style="gap:6px"><button class="btn sm ghost" data-act="dguests" data-a="-1" aria-label="Fewer">−</button><b style="min-width:28px;text-align:center;font-family:var(--head)">${d.guests}</b><button class="btn sm ghost" data-act="dguests" data-a="1" aria-label="More">+</button></span></div>
      <div class="row sp" style="margin-top:10px"><span class="small muted">Dinner is served at</span><input class="input" type="time" data-bind="dtime" value="${esc(d.time)}" style="width:auto"></div>`;
    if (m) h += `<div class="row sp" style="margin-top:12px"><span class="small muted" style="flex:1;padding-right:10px">🔔 Cooking reminders: when to thaw, prep, and each step on the day</span><button class="chip ${d.cook === false ? "" : "on"}" data-act="cooktoggle">${d.cook === false ? "Off" : "On"}</button></div>`;
    if (m && m.options && m.options.doneness) {
      const list = m.options.doneness === true ? NM.doneness : m.options.doneness;
      h += `<div class="kicker" style="margin:14px 0 6px">How done?</div><div class="chips">${list.map(x => `<button class="chip ${d.doneness === x[0] ? "on" : ""}" data-act="ddone" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>`;
    }
    if (m && m.options && m.options.gf) h += `<div class="chips" style="margin-top:10px"><button class="chip ${d.gf ? "on" : ""}" data-act="dgf">Gluten-free version</button></div>`;
    const parts = dinnerParts(d);
    if (m) {
      const p = parts[0].p;
      h += `<p class="small" style="margin:14px 0 0">${p.w && p.meat ? `<b>${esc(p.w + " lb")}</b> ${esc(p.meat)} · ` : ""}${esc(p.mainLabel || "")} ${esc(p.verb || "bakes")} about ${esc(p.roastText || "")}${p.bigNote ? `<br><span class="muted">${esc(p.bigNote)}</span>` : ""}</p>`;
      h += `<div class="kicker" style="margin:14px 0 6px">On the menu (tap a dish to leave it out)</div><div class="chips">${m.recipes.filter(r => r.course !== "Drinks").map(r => { const k = m.id + "/" + r.id, off = d.off.indexOf(k) > -1; return `<button class="chip ${off ? "" : "on"}" style="${off ? "text-decoration:line-through;opacity:.6" : ""}" data-act="doff" data-v="${k}">${esc(r.name)}</button>`; }).join("")}</div>`;
      if (m.drinks && m.drinks.length) h += `<div class="kicker" style="margin:14px 0 6px">Drinks</div><div class="small">${m.drinks.map(x => `<div style="padding:2px 0"><b>${esc(x[0])}:</b> ${esc(Array.isArray(x[1]) ? x[1].join(", ") : x[1])}</div>`).join("")}</div>`;
    } else {
      const all = byoAll();
      h += BYO_ORDER.map(c => `<div class="kicker" style="margin:14px 0 6px">${c}</div><div class="chips">${all.filter(x => x.course === c).map(x => `<button class="chip ${d.byo.indexOf(x.key) > -1 ? "on" : ""}" data-act="dbyo" data-v="${x.key}">${esc(x.r.name)}</button>`).join("")}</div>`).join("");
      if (!d.byo.length) return h + `<p class="small muted" style="margin:14px 0 0">Pick at least one dish to see recipes and a shopping list.</p></div>`;
    }
    const shop = dinnerShop(d, parts);
    let total = 0; shop.forEach(([, items]) => items.forEach(it => { total += it[2] || 0; }));
    h += `<details class="recipe" data-dk="shop"${dop("shop")} style="margin-top:14px"><summary><span class="r-course">Shopping</span>Shopping list for ${d.guests} (about ${money(total)})</summary>${shop.map(([dept, items]) => `<div class="kicker" style="margin:10px 0 4px">${esc(dept)}</div>${items.map(it => `<div class="sumrow" style="padding:3px 0"><span>${esc(it[1])}</span><span>${esc(it[0])}</span></div>`).join("")}`).join("")}
      <p class="small muted" style="margin:10px 0 0">Prices are rough estimates. Change them in your shopping list.</p>
      <button class="btn gold block" data-act="dshop" style="margin-top:10px">Add all to my shopping list</button></details>`;
    if (m) {
      const p = parts[0].p, tl = m.timeline(p), ah = m.ahead(p);
      h += `<details class="recipe" data-dk="plan"${dop("plan")}><summary><span class="r-course">Plan</span>Make-ahead and day plan</summary>
        <div class="kicker" style="margin:8px 0 4px">Days before</div>${ah.slice().sort((a, b) => b[0] - a[0]).map(a => `<div class="small" style="padding:3px 0">${a[2]} <b>${a[0]} day${a[0] === 1 ? "" : "s"} before:</b> ${esc(a[3])}</div>`).join("")}
        <div class="kicker" style="margin:12px 0 4px">On the day</div>${tl.map(s => `<div class="small" style="padding:3px 0">${s.icon} <b>${clock(d.time, s.m)}</b> ${esc(s.text)}</div>`).join("")}</details>`;
    }
    h += `<div class="kicker" style="margin:14px 0 4px">Recipes</div>`;
    parts.forEach(x => x.recs.filter(y => d.off.indexOf(y.key) < 0).forEach(y => { h += recipeHtml(y.r, x.p.f, x.p, y.key); }));
    h += `<div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap"><button class="btn gold sm" data-act="pview">View, print or save</button><button class="btn sm ghost" data-act="dshare">Share this menu</button></div></div>`;
    return h;
  }
  function dinnerText(d) {
    if (!d.id) return "";
    const parts = dinnerParts(d), out = [];
    out.push(d.id === "byo" ? `Our Thanksgiving dinner (${d.guests} guests)` : `${mealById(d.id).name} (${d.guests} guests, served ${clock(d.time, 0)})`);
    parts.forEach(x => x.recs.filter(y => d.off.indexOf(y.key) < 0).forEach(y => out.push(`• ${y.r.course}: ${y.r.name}`)));
    out.push("", "Shopping list");
    dinnerShop(d, parts).forEach(([dept, items]) => { out.push(dept + ":"); items.forEach(it => out.push(`  ${it[0] ? it[0] + " " : ""}${it[1]}`)); });
    return out.join("\n");
  }

  function menuText(i, e) {
    const m = emenu(e), out = [`${i.name} · ${fmtY(i.date)}`, ""];
    if (m.dinner && m.dinner.id) { out.push(dinnerText(m.dinner)); out.push(""); }
    if (m.picks.length) out.push("Also on the menu: " + m.picks.join(", "));
    return out.join("\n").trim();
  }



  // ---------- view, print or save a menu ----------
  const pv = { cal: true, tasks: true, gifts: true, items: true, party: true, menu: true, who: true, notes: true, shop: true, plan: true, rec: true };
  const COURSE_ORDER = ["Appetizer", "Starters", "Main", "In the crown", "Stuffing", "Sides", "Dessert", "Drinks"];
  function menuParts(i, e, o, inAll) {
    const m = emenu(e), d = m.dinner || {}, h = [];
    const parts = d.id ? dinnerParts(d) : [], mm = d.id && d.id !== "byo" ? mealById(d.id) : null;
    if (d.id) {
      h.push(`<h2>${mm ? esc(mm.name) : "Our dinner"}</h2><div class="md-sub">${d.guests} guests · dinner at ${esc(clock(d.time, 0))}</div>`);
      const by = {};
      parts.forEach(x => x.recs.filter(y => d.off.indexOf(y.key) < 0).forEach(y => (by[y.r.course] = by[y.r.course] || []).push(y.r.name)));
      Object.keys(by).sort((a, b) => (COURSE_ORDER.indexOf(a) + 99) % 99 - (COURSE_ORDER.indexOf(b) + 99) % 99).forEach(k => h.push(`<div class="md-course"><b>${esc(k)}</b><span>${by[k].map(esc).join(" · ")}</span></div>`));
    }
    const menuAll = allMenu(i, e);
    if (menuAll.length) h.push(`<h2>${d.id ? "Also on the menu" : "On our menu"}</h2><div class="md-course"><span>${menuAll.map(esc).join(" · ")}</span></div>`);
    if (!inAll && !d.id && menuAll.length && (o || {}).shop && (e.items || []).some(x => x.src === "menu")) {
      const by = {}; e.items.filter(x => x.src === "menu").forEach(x => (by[x.dept || "Other"] = by[x.dept || "Other"] || []).push(x));
      h.push(`<h2>Shopping list</h2>` + Object.keys(by).map(k => `<div class="md-dept">${esc(k)}</div>` + by[k].map(x => `<div class="md-item">☐ ${esc(x.name)}${num(x.price) ? " · " + money(num(x.price)) : ""}</div>`).join("")).join("") + `<div class="md-item md-row md-tot"><span class="md-g">Approximate food cost</span><b>${money(e.items.filter(x => x.src === "menu").reduce((a, x) => a + num(x.price), 0))}</b></div>`);
    }
    if (!d.id && m.picks && m.picks.length && (o || {}).rec && hasPickRecipes(e)) {
      h.push(`<h2>Recipes</h2>`);
      m.picks.forEach(n => { const r = DISH.find(n); if (!r) return; const sc = DISH.scale(r, m.guests); h.push(`<div class="md-rec"><h3>${esc(n)}</h3><div class="md-sub">For ${m.guests} · Prep ${esc(r.prep)} · Cook ${esc(r.cook)}</div><ul>${sc.lines.map(l => `<li>${l.amt ? `<b>${esc(l.amt)}</b> ` : ""}${esc(l.text)}</li>`).join("")}</ul><ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>`); });
    }
    if (!d.id && !menuAll.length) h.push(`<p class="md-sub">Nothing chosen yet. Pick a dinner or tap dishes in the menu section first.</p>`);
    o = o || {};
    if (o.shop && d.id) {
      const shop = dinnerShop(d, parts);
      if (shop.length) h.push(`<h2>Shopping list</h2>` + shop.map(([dept, items]) => `<div class="md-dept">${esc(dept)}</div>` + items.map(it => `<div class="md-item">☐ ${esc((it[0] ? it[0] + " " : "") + it[1])}</div>`).join("")).join(""));
    }
    if (o.plan && mm && parts[0]) {
      const p = parts[0].p, ah = mm.ahead(p) || [], tl = mm.timeline(p) || [];
      h.push(`<h2>Make-ahead and day plan</h2>`);
      ah.slice().sort((a, b) => b[0] - a[0]).forEach(a => h.push(`<div class="md-item"><b>${a[0]} day${a[0] === 1 ? "" : "s"} before:</b> ${esc(a[3])}</div>`));
      tl.forEach(t => h.push(`<div class="md-item"><b>${esc(clock(d.time, t.m))}</b> ${esc(t.text)}</div>`));
    }
    if (o.rec && d.id) {
      h.push(`<h2>Recipes</h2>`);
      parts.forEach(x => x.recs.filter(y => d.off.indexOf(y.key) < 0).forEach(y => {
        const r = y.r, f = x.p.f, p = x.p;
        h.push(`<div class="md-rec"><h3>${esc(r.name)}</h3><div class="md-sub">Prep ${esc(fnv(r.prep, p) || "")} · Cook ${esc(fnv(r.cook, p) || "")} · Makes ${esc(fnv(r.yieldText, f, p) || "")}</div><ul>${r.ing.map(g => { const l = ingLine(g, f, p); return l.head ? `<li class="md-head">${esc(l.head)}</li>` : `<li>${l.amt ? `<b>${esc(l.amt)}</b> ` : ""}${esc(l.text)}</li>`; }).join("")}</ul><ol>${r.steps.map(t => `<li>${esc(fnv(t, p))}</li>`).join("")}</ol></div>`);
      }));
    }
    return h.join("");
  }
  const hasMenu = e => { const m = emenu(e); return !!((m.dinner && m.dinner.id) || (m.picks && m.picks.length)); };
  function eventDoc(i, e, o, mode) {
    const head = `<h1>${esc(i.name)}</h1><div class="md-sub">${esc(fmtY(i.date))}${i.sub && i.kind !== "cel" ? " · " + esc(i.sub) : ""}</div>`;
    if (mode === "menu") return `<div class="mdoc">${head}${menuParts(i, e, o)}</div>`;
    if (mode.indexOf("act:") === 0) return `<div class="mdoc">${head}${actKit(mode.slice(4), i, e)}</div>`;
    if (mode === "party") {
      const pp = eparty(e), pt = partyOf(i, e), L = (e.items || []).filter(k => k.grp === "party");
      const row = k => `<div class="md-item md-row">${k.bought ? "☑" : "☐"} <span class="md-g">${esc(k.name)}</span><b>${num(k.price) > 0 ? money(num(k.price)) : ""}</b></div>`;
      const cols = pt ? pt.colours.filter(c => pp.picks.indexOf(c) > -1) : [];
      return `<div class="mdoc">${head}<h2>Party supplies${pt ? ": " + esc(pt.name) : ""}</h2>${cols.length ? `<div class="md-sub">Colours: ${esc(cols.join(", "))}</div>` : ""}${L.length ? L.map(row).join("") + `<div class="md-item md-row md-tot"><span class="md-g">Party supplies total</span><b>${money(L.reduce((s, x) => s + num(x.price), 0))}</b></div>` : `<div class="md-sub">No supplies listed yet. Tap "Generate my party supply list" first.</div>`}</div>`;
    }
    const h = [head], tk = e.tasks || [], gf = e.gifts || [], it = e.items || [];
    if (o.tasks && tk.length) h.push(`<h2>Checklist</h2>` + tk.map(k => { const due = dueOf(i, k); return `<div class="md-item">${k.done ? "☑" : "☐"} ${esc(k.t)}${due ? ` <span class="md-sub">· by ${esc(fmt(due))}</span>` : ""}</div>`; }).join(""));
    if (o.gifts && gf.length) h.push(`<h2>Gifts</h2>` + gf.map(k => `<div class="md-item md-row">${k.bought ? "☑" : "☐"} <span class="md-g">${esc(k.t)}${k.to ? ` <span class="md-sub">for ${esc(k.to)}</span>` : ""}</span><b>${num(k.price) > 0 ? money(num(k.price)) : ""}</b></div>`).join("") + `<div class="md-item md-row md-tot"><span class="md-g">Gifts total</span><b>${money(gf.reduce((a, x) => a + num(x.price), 0))}</b></div>`);
    if (o.items && (it.length || num(e.budget) > 0 || gf.length)) {
      const row = k => `<div class="md-item md-row">${k.bought ? "☑" : "☐"} <span class="md-g">${esc(k.name)}</span><b>${num(k.price) > 0 ? money(num(k.price)) : ""}</b></div>`;
      h.push(`<h2>Shopping &amp; budget</h2>` + it.filter(k => k.grp !== "party").map(row).join("") + (it.some(k => k.grp === "party") ? `<div class="md-dept">Party supplies</div>` + it.filter(k => k.grp === "party").map(row).join("") : "")
        + `<div class="md-item md-row md-tot"><span class="md-g">Planned budget</span><b>${money(num(e.budget))}</b></div><div class="md-item md-row"><span class="md-g">Shopping and gifts total</span><b>${money(listOf(e))}</b></div><div class="md-item md-row"><span class="md-g">Spent so far</span><b>${money(spentOf(e))}</b></div><div class="md-item md-row"><span class="md-g">Left of budget</span><b>${money(num(e.budget) - spentOf(e))}</b></div>`);
    }
    const th = partyOf(i, e);
    if (o.party && th) {
      const nm = i.person ? i.person.name : "";
      h.push(`<h2>Party plan: ${esc(th.name)}</h2>` + (eparty(e).picks.length ? eparty(e).picks.map(x => `<div class="md-item">• ${esc(x)}</div>`).join("") : `<div class="md-sub">No ideas ticked yet.</div>`)
        + `<div class="md-sub" style="margin-top:8px"><i>${esc(th.invite.replace("NAME", nm || "our guest of honour").replace("AGE", i.sub && /Turns (\d+)/.test(i.sub) ? RegExp.$1 : "").replace(" AGE-th", "").replace(" turning .", ".").replace("DATE", fmt(i.date)).replace("TIME", "__"))}</i></div>`);
    }
    if (o.menu && hasMenu(e)) h.push(menuParts(i, e, o, true));
    if (o.who && (e.guests || []).length) { const c = headcount(e.guests); h.push(`<h2>Guest list</h2><div class="md-item"><b>${c.yes}</b> coming · ${c.maybe} maybe · ${c.wait} waiting · ${c.no} can't come</div>` + e.guests.map(g => `<div class="md-item">☐ ${esc(g.name)}${(g.n || 1) > 1 ? " (" + g.n + ")" : ""} <span style="color:#666">· ${RSVP[g.r || ""][0]}</span></div>`).join("")); } else if (o.who && e.who) h.push(`<h2>Who's joining</h2><div class="md-item">${esc(e.who)}</div>`);
    if (o.notes && e.notes) h.push(`<h2>Notes</h2><div class="md-item" style="white-space:pre-wrap">${esc(e.notes)}</div>`);
    return `<div class="mdoc">${h.join("")}</div>`;
  }
  const hasStuff = e => !!(e && ((e.tasks || []).length || (e.gifts || []).length || (e.items || []).length || num(e.budget) > 0 || e.who || e.notes || hasMenu(e)));
  function yearDoc(o) {
    const y = yearNow(), list = instances(y), h = [`<h1>Our celebrations ${y}</h1><div class="md-sub">Naïs · year plan</div>`];
    let bud = 0, lst = 0, sp = 0;
    list.forEach(i => { const e = S.ev[i.key]; if (e) { bud += num(e.budget); lst += listOf(e); sp += spentOf(e); } });
    if (o.cal) h.push(`<h2>Dates</h2>` + list.map(i => `<div class="md-item md-row"><span class="md-g">${esc(i.name)}</span><b>${esc(fmt(i.date))}</b></div>`).join(""));
    if (o.items && (bud > 0 || lst > 0)) h.push(`<h2>Year budget</h2><div class="md-item md-row"><span class="md-g">Planned</span><b>${money(bud)}</b></div><div class="md-item md-row"><span class="md-g">Shopping and gifts listed</span><b>${money(lst)}</b></div><div class="md-item md-row"><span class="md-g">Spent so far</span><b>${money(sp)}</b></div><div class="md-item md-row md-tot"><span class="md-g">Left</span><b>${money(bud - sp)}</b></div>`);
    let n = 0;
    list.forEach(i => { const e = S.ev[i.key]; if (hasStuff(e)) { n++; h.push(`<div class="md-ev">${eventDoc(i, e, o, "all")}</div>`); } });
    if (!n) h.push(`<p class="md-sub">No plans started yet. Open a celebration and add tasks, gifts or a menu, and they will show up here.</p>`);
    return `<div class="mdoc">${h.join("")}</div>`;
  }
  const menuDoc = (i, e, o, mode) => eventDoc(i, e, o, mode || pvMode);
  let pvKey = null, pvMode = "menu";
  function drawPview() {
    const isY = pvMode === "year", isA = /^a:/.test(pvMode), isS = /^s:/.test(pvMode), isG = /^(g|c|a|s):/.test(pvMode), i = pvKey && !isY && !isG && findInst(pvKey), el = $("#pview"); if (!el || (!i && !isY && !isG)) return;
    const e = (isY || isG) ? {} : getEv(pvKey), d = (isY || isG) ? {} : (emenu(e).dinner || {}), st = el.scrollTop;
    el.innerHTML = `<div class="bar-top no-print"><button class="link" data-act="pclose">‹ BACK</button><span class="kicker" style="margin:0">${pvMode === "year" ? "Your year" : pvMode === "all" ? "Your plan" : pvMode === "party" ? "Your party supplies" : isS ? "Shop now" : isA ? pvMode.slice(2) + " saved" : /^(act|g|c):/.test(pvMode) ? "Print" : "Your menu"}</span><span style="width:60px"></span></div>
      <div class="body no-print" style="padding-bottom:0"><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn gold sm" data-act="pprint">Print or save as PDF</button>${isS ? "" : `<button class="btn sm ghost" data-act="psave">Save a copy</button>`}${isY ? `<button class="btn sm ghost" data-act="yarch">💾 Keep in the app</button>` : ""}</div>
        ${pvMode === "all" || isY ? `<div class="kicker" style="margin:14px 0 6px">Include</div><div class="chips">${(isY ? [["cal", "Dates"]] : []).concat([["tasks", "Checklist"], ["gifts", "Gifts"], ["items", "Shopping & budget"], ["party", "Party plan"], ["menu", "Menu"], ["who", "Who's joining"], ["notes", "Notes"]]).map(([k, n]) => `<button class="chip ${pv[k] ? "on" : ""}" data-act="popt" data-v="${k}">${n}</button>`).join("")}</div>` : ""}
        ${pvMode !== "party" && !/^(act|g|c|a|s):/.test(pvMode) && (d.id || hasPickRecipes(e)) && (pvMode === "menu" || pv.menu) ? `<div class="kicker" style="margin:14px 0 6px">${d.id ? "Dinner pages" : "Menu pages"}</div><div class="chips"><button class="chip ${pv.shop ? "on" : ""}" data-act="popt" data-v="shop">Shopping list</button><button class="chip ${pv.plan ? "on" : ""}" data-act="popt" data-v="plan">Day plan</button><button class="chip ${pv.rec ? "on" : ""}" data-act="popt" data-v="rec">Recipes</button></div>` : ""}
        <p class="small muted" style="margin:12px 0 0">"Print or save as PDF" opens your phone's print screen. Choose "Save as PDF" there to keep it, or pick a printer. "Save a copy" shares a page you can open or print anywhere.</p></div>
      <div class="body">${isY ? yearDoc(pv) : isG ? (pvMode[0] === "s" ? shopNowDoc() : pvMode[0] === "a" ? archDoc() : pvMode[0] === "c" ? cardsDoc() : `<div class="mdoc">${gameDoc(pvMode.slice(2))}</div>`) : eventDoc(i, e, pv, pvMode)}</div>`;
    el.scrollTop = st;
  }
  let pvCards = [];
  function cardsDoc() {
    return `<div style="text-align:center">${pvCards.map(c => `<div style="page-break-after:always;break-after:page;padding:10px 0 24px"><img src="${c.url}" alt="${esc(c.name)}" style="width:min(7.5in,100%);height:auto;box-shadow:0 0 0 1px #0002"></div>`).join("")}</div>`;
  }
  async function printCards(list) {
    if (!list.length) { toast("Nothing to print yet."); return; }
    toast("Getting your cards ready…");
    pvCards = [];
    for (const x of list) {
      try { const blob = await NC.picture(cardSpec(x.i, x.c)); const url = await new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => res(""); r.readAsDataURL(blob); }); if (url) pvCards.push({ name: x.i.name, url }); } catch (e) { /* skip this one */ }
    }
    if (!pvCards.length) { toast("Couldn't make the picture."); return; }
    pvKey = null; pvMode = "c:cards"; drawPview(); const pe = $("#pview"); pe.classList.add("open"); pe.scrollTop = 0;
  }
  function menuHtmlFile(i, e) {
    if (/^c:/.test(pvMode)) return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Naïs cards</title></head><body>${cardsDoc()}</body></html>`;
    if (/^a:/.test(pvMode)) { const css = ".mdoc{font:12pt/1.45 Georgia,serif;color:#111;max-width:760px;margin:24px auto;padding:0 18px}.md-ev{margin-top:26px;border-top:2px solid #B8935A;padding-top:6px}" + MDOC_CSS; return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Naïs ${esc(pvMode.slice(2))}</title><style>${css}</style></head><body>${archDoc()}</body></html>`; }
    if (/^g:/.test(pvMode)) return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Naïs</title><style>.mdoc{font:12pt/1.45 Georgia,serif;color:#111;max-width:760px;margin:24px auto;padding:0 18px}${MDOC_CSS}</style></head><body><div class="mdoc">${gameDoc(pvMode.slice(2))}</div></body></html>`;
    if (pvMode === "year") { const css = ".mdoc{font:12pt/1.45 Georgia,serif;color:#111;max-width:760px;margin:24px auto;padding:0 18px}.md-ev{margin-top:26px;border-top:2px solid #B8935A;padding-top:6px}" + MDOC_CSS; return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Our celebrations</title><style>${css}</style></head><body>${yearDoc(pv)}</body></html>`; }
    const css = ".mdoc{font:12pt/1.45 Georgia,serif;color:#111;max-width:760px;margin:24px auto;padding:0 18px}" + MDOC_CSS;
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(i.name)}</title><style>${css}</style></head><body>${eventDoc(i, e, pv, pvMode)}</body></html>`;
  }
  const MDOC_CSS = ".mdoc h1{font-size:22pt;margin:0 0 4px;letter-spacing:.04em}.mdoc h2{font-size:11pt;letter-spacing:.14em;text-transform:uppercase;border-bottom:1px solid #B8935A;margin:18px 0 6px;padding-bottom:3px}.mdoc h3{font-size:13pt;margin:14px 0 2px}.md-sub{color:#555;font-size:10.5pt}.md-course{margin:4px 0;display:flex;gap:10px}.md-course b{flex:0 0 92px}.md-dept{font-weight:bold;margin:10px 0 2px;font-size:10.5pt;letter-spacing:.06em;text-transform:uppercase}.md-item{margin:2px 0}.md-rec{break-inside:avoid;margin-bottom:10px}.mdoc ul,.mdoc ol{margin:4px 0 4px 20px;padding:0}.md-head{list-style:none;font-weight:bold;margin-left:-20px}.md-row{display:flex;gap:8px;align-items:baseline}.md-g{flex:1}.md-tot{border-top:1px solid #ccc;padding-top:3px;margin-top:4px;font-weight:bold}";

  // ---------- e-cards and invitations ----------
  const NC = window.NaisCards;
  const ecardOf = (i, e) => {
    if (!e.card) e.card = { type: "ecard", design: NC.designFor(cardKey(i)), face: "play", tone: "sweet", motion: "", to: i.person ? i.person.name : "", from: S.me || "", msg: "", head: "", when: "", time: "", where: "", rsvp: "", note: "" };
    return e.card;
  };
  const cardKey = i => i.cardKey || (i.kind === "cel" ? i.id : i.kind);
  const nameFor = (i, c) => c.to || (i.person && i.person.name) || "you";
  const SONGS = [["spring", "🌷 Spring"], ["easter", "🐣 Easter"], ["valentine", "💗 Valentine"], ["summer", "☀️ Summer"], ["thanksgiving", "🍂 Thanksgiving"], ["birthday", "🎂 Birthday"], ["thanks", "🌿 Thank you"]];
  const songOf = (i, c) => c.song && window.NAIS_SONGS && window.NAIS_SONGS[c.song] ? c.song : NC.songFor(c.design, cardKey(i));
  function cardSpec(i, c) {
    const inv = c.type === "invite", fill = s => String(s).replace(/NAME/g, nameFor(i, c));
    return { type: c.type, design: c.design, song: c.song && window.NAIS_SONGS && window.NAIS_SONGS[c.song] ? c.song : NC.songFor(c.design, cardKey(i)), music: c.music === true, motion: c.motion || NC.motionFor(cardKey(i)), to: c.to, from: c.from, head: c.head || (inv ? i.name : NC.headFor(cardKey(i))), msg: c.msg || fill(NC.msgsFor(cardKey(i))[0]),
      when: c.when || (inv ? fmtY(i.date) : ""), time: c.time, where: c.where, rsvp: c.rsvp, note: c.note };
  }
  function cardLink(i, e) {
    const c = e.card, st = c && c.out ? (c.out.sent ? "✅ Sent" : "✉️ Waiting in your Outbox") : (c ? "Card started" : "");
    return `<div class="sec"><h3>Cards &amp; invitations</h3><p class="small muted" style="margin:0 0 10px">Make an e-card or invitation, add music, and send it now or later from your Outbox. It has its own page so it's easy to prepare lots of cards.</p><div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><button class="btn gold sm" data-act="cardedit" data-k="${esc(i.key)}">✉️ Make a card or invitation ›</button>${st ? `<span class="small muted">${st}</span>` : ""}</div></div>`;
  }
  function cardSection(i, e) {
    const c = ecardOf(i, e), inv = c.type === "invite", ideas = NC.msgsFor(cardKey(i), c.tone);
    const f = (k, label, ph, extra) => `<label class="field"><span>${label}</span><input class="in" data-bind="cd-${k}" value="${esc(c[k] || "")}" placeholder="${esc(ph || "")}" ${extra || ""}></label>`;
    return `<div class="sec"><h3>Cards &amp; invitations</h3>
      <div class="chips" style="margin-bottom:12px"><button class="chip ${inv ? "" : "on"}" data-act="cardtype" data-v="ecard">E-card</button><button class="chip ${inv ? "on" : ""}" data-act="cardtype" data-v="invite">Invitation</button></div>
      <div class="chips" style="margin-bottom:12px">${NC.DESIGNS.map(d => `<button class="chip ${c.design === d.id ? "on" : ""}" data-act="carddesign" data-v="${d.id}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:linear-gradient(135deg,${d.a},${d.b});border:1px solid #0003;vertical-align:-1px;margin-right:6px"></span>${d.name}</button>`).join("")}</div>
      <div class="kicker" style="margin:0 0 6px">Floating decorations</div>
      <div class="chips" style="margin-bottom:12px">${NC.motionsFor(cardKey(i)).map(([id, n]) => `<button class="chip ${(c.motion || NC.motionFor(cardKey(i))) === id ? "on" : ""}" data-act="cardmotion" data-v="${id}">${n}</button>`).join("")}</div>
      <div style="text-align:center"><canvas id="cardCv" style="width:min(300px,80%);aspect-ratio:5/7;border-radius:10px;box-shadow:0 8px 24px rgba(42,23,64,.22)"></canvas>
        <div class="chips" style="justify-content:center;margin:12px 0"><button class="chip ${c.face === "play" ? "on" : ""}" data-act="cardflip" data-v="play">▶ Play</button><button class="chip ${c.face === "front" ? "on" : ""}" data-act="cardflip" data-v="front">Front</button><button class="chip ${c.face === "inside" ? "on" : ""}" data-act="cardflip" data-v="inside">Inside</button><button class="chip" data-act="cardlisten">🎵 Hear the music</button></div>
        <div class="chips" style="justify-content:center;margin:0 0 12px"><button class="chip ${c.music !== false ? "on" : ""}" data-act="cardmusic">♪ Music in the video: ${c.music !== false ? "On" : "Off"}</button></div>
        <div class="kicker" style="margin:4px 0 6px;text-align:center">Choose the song (tap to hear it)</div>
        <div class="chips" style="justify-content:center;margin:0 0 12px">${SONGS.map(([id, n]) => `<button class="chip ${songOf(i, c) === id ? "on" : ""}" data-act="cardsong" data-v="${id}">${n}</button>`).join("")}</div></div>
      ${inv ? f("head", "Event name", i.name) + f("when", "When", fmtY(i.date)) + f("time", "Time", "e.g. 2:00 pm") + f("where", "Where", "Address or place") + f("rsvp", "Please reply by", "e.g. Sat, Oct 3") + f("note", "Extra note", "e.g. Dress warm, bring an appetite!") + f("from", "From", "Your name")
        : f("to", "To", "Who is it for?") + `<label class="field"><span>Message</span><textarea class="in" data-bind="cd-msg" rows="4" placeholder="Write your message">${esc(c.msg || "")}</textarea></label>` + f("from", "From", "Your name")
        + `<div class="kicker" style="margin:12px 0 6px">Message ideas (tap to use)</div><div class="chips" style="margin-bottom:8px">${NC.TONES.map(([id, n]) => `<button class="chip ${(c.tone || "sweet") === id ? "on" : ""}" data-act="cardtone" data-v="${id}">${n}</button>`).join("")}</div><div class="chips" style="margin-bottom:16px">${ideas.map((m, k) => { const t = m.replace(/NAME/g, nameFor(i, c)); return `<button class="chip ${c.msg === t ? "on" : ""}" data-act="cardidea" data-n="${k}" style="text-align:left">${c.msg === t ? "✓ " : ""}${esc(t)}</button>`; }).join("")}</div>`}
      ${f("addr", "Send to (email or phone, optional)", "Copied for you when you send from the Outbox")}
      <div class="card" style="margin:14px 0 0;background:var(--ivory)">${c.out && !c.out.sent ? `<div class="row sp"><b class="small">✉️ In your Outbox</b><button class="chip" data-act="outrm" data-k="${esc(i.key)}">Remove</button></div><p class="small muted" style="margin:6px 0 0">Send it from the ✉️ at the top when you're back online.</p>` : c.out && c.out.sent ? `<div class="row sp"><b class="small">✅ Sent</b><button class="chip" data-act="outadd">Send again later</button></div>` : `<p class="small" style="margin:0 0 8px"><b>No internet, or making lots of cards?</b> Save this one to your Outbox and send it later.</p><button class="btn gold sm" data-act="outadd">📥 Save to Outbox, send later</button>`}</div>
      <div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap"><button class="btn gold sm" data-act="cardvideo">Share as video</button><button class="btn sm ghost" data-act="cardshare">Share as picture</button><button class="btn sm ghost" data-act="cardprint">🖨 Print</button><button class="btn sm ghost" data-act="cardcopy">Copy the words</button></div>
      <p class="small muted" style="margin:8px 0 0">The card is made on your phone and nothing is uploaded. Sharing opens your phone's share sheet.</p></div>`;
  }
  let cardPlayer = null;
  function paintCard() {
    if (cardPlayer) { cardPlayer.stop(); cardPlayer = null; }
    const cv = $("#cardCv"); if (!cv || !curKey) return; const i = findInst(curKey); if (!i) return;
    const c = ecardOf(i, getEv(curKey)), pl = new NC.Player(cv); cardPlayer = pl;
    NC.ready().then(() => { if (cardPlayer !== pl) return; pl.set(cardSpec(i, c)); if (c.face === "play") pl.play(); else pl.show(c.face); });
  }
  const repaintText = () => { if (!cardPlayer || !curKey) return; const i = findInst(curKey); if (i) cardPlayer.set(cardSpec(i, ecardOf(i, getEv(curKey)))); };

  // ---------- birthday themes ----------
  const eparty = e => e.party || (e.party = { id: "", picks: [], all: false });
  const HOL = window.NAIS_HOL || {};
  const partyOf = (i, e) => i && i.kind === "cel" && HOL[i.holKey || i.id] ? HOL[i.holKey || i.id] : (i && (i.kind === "bd" || i.kind === "hb")) ? PARTIES.find(t => t.id === eparty(e).id) : undefined;
  const PCATS = [["colours", "Colours"], ["decor", "Decorations"], ["cake", "Cake and sweets"], ["food", "Food and drinks"], ["games", "Games and activities"], ["favours", "Party favours"]];
  function seeded(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  // ---------- Games & extras tab ----------
  const NQ = window.NAIS_QUIZ || {};
  const QSETS = [
    ["genius", "🧠", "Genius Level", "Tricky questions on science, books, history and the world. A real challenge.", "Hard", "#7B4FB0"],
    ["history", "🏛️", "History & Culture", "Famous firsts, art, music and ancient wonders. Not easy.", "Hard", "#B8935A"],
    ["world", "🌍", "Around the World", "Capitals, mountains, oceans and more.", "All ages", "#3E8E7E"],
    ["science", "🔭", "Science & Nature", "Animals, planets and how the world works.", "All ages", "#C0617E"],
    ["kids10", "🦊", "Brain Busters", "Animals, space, nature and geography for young minds.", "Ages 6 to 10", "#E08A3C"],
    ["kids5", "🐮", "Everyday Fun", "Animals, colours and shapes.", "Ages 6 and under", "#4F8FD0"]
  ];
  const GPRINTS = [
    ["t:genius", "🧠", "Trivia night: Genius Level", "15 hard questions, a team answer sheet and an answer key.", "#7B4FB0"],
    ["t:history", "🏛️", "Trivia night: History & Culture", "15 questions, a team answer sheet and an answer key.", "#B8935A"],
    ["twotruths", "🤥", "Two truths and a lie", "Score sheets for the classic guessing game. Any size group.", "#C0617E"],
    ["charades", "🎭", "Charades and Pictionary cards", "30 cut-out cards to act out or draw.", "#E08A3C"],
    ["hunt", "🔎", "Scavenger hunt", "A tick-off list for teams. About 15 minutes.", "#3E8E7E"],
    ["bingo", "🎯", "Party bingo", "A different card for each guest.", "#4F8FD0"],
    ["escape", "🔐", "Birthday escape room", "A story and 5 clue cards. 2 to 4 per team.", "#7B4FB0"]
  ];
  function shuf(a, rnd) { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
  function vGames() {
    const best = S.ui.best || {};
    return `<div class="gm"><p class="small muted center" style="margin:0 0 14px">Extra fun for any celebration. Play here, or print something for the party. Plans changed? Pick whatever fits.</p>
      <div class="kicker" style="margin:0 0 10px">Play now</div>
      ${QSETS.map(([k, ic, t, d, tag, c]) => `<article class="gcard" style="--c:${c}"><div class="gem">${ic}</div><div class="gb"><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="chips" style="margin:0 0 10px"><span class="pill">${NQ[k] ? NQ[k].length : 0} questions</span><span class="pill">${esc(tag)}</span>${best[k] ? `<span class="pill">Best ${best[k]}/${NQ[k].length}</span>` : ""}</div><button class="btn gold sm" data-act="quiz" data-q="${k}">▶ Play now</button></div></article>`).join("")}
      <div class="kicker" style="margin:22px 0 10px">Printables</div>
      <article class="gcard" style="--c:#E7A93B"><div class="gem">👯</div><div class="gb"><h3>Word Twins! Party Game</h3><p>Fill-in-the-blank fun for big groups.</p><div class="row"><button class="btn gold sm" data-act="pdf" data-p="wordtwins-letter" data-n="Word-Twins-Party-Game-Letter.pdf">⬇ Download PDF</button><button class="btn sm ghost" data-act="pdf" data-p="wordtwins-a4" data-n="Word-Twins-Party-Game-A4.pdf">A4 size</button></div></div></article>
      ${GPRINTS.map(([k, ic, t, d, c]) => `<article class="gcard" style="--c:${c}"><div class="gem">${ic}</div><div class="gb"><h3>${esc(t)}</h3><p>${esc(d)}</p><button class="btn gold sm" data-act="pview" data-v="g:${k}">⬇ Print or save PDF</button></div></article>`).join("")}
      <p class="small muted center" style="margin:16px 0 0">Everything here works offline. Printables open your phone's print screen, where you can pick Save as PDF.</p></div>`;
  }
  let qz = null;
  function startQuiz(k) {
    const r = Math.random, L = shuf(NQ[k] || [], r).map(x => Object.assign({}, x, { options: shuf(x.options, r) }));
    qz = { key: k, list: L, i: 0, score: 0, sel: null }; drawQuiz();
  }
  function drawQuiz() {
    const el = $("#quiz"), z = qz; if (!el || !z) return;
    const meta = QSETS.find(x => x[0] === z.key), n = z.list.length, top = `<div class="bar-top"><button class="link" data-act="qclose">‹ BACK</button><span class="kicker" style="margin:0">${esc(meta[2])}</span><span style="width:60px"></span></div>`;
    if (z.i >= n) {
      S.ui.best = S.ui.best || {}; const b = Math.max(S.ui.best[z.key] || 0, z.score); S.ui.best[z.key] = b; save();
      const pct = z.score / n, msg = pct === 1 ? "Perfect score! You're a trivia champion!" : pct >= .7 ? "Brilliant! You really know your stuff." : pct >= .4 ? "Nice try! Play again and beat your best." : "Good effort! Every round makes you sharper.";
      el.innerHTML = top + `<div class="body qz center"><div class="ico" style="font-size:54px;margin-top:20px">${meta[1]}</div><h2 style="margin:10px 0 4px">${z.score} / ${n}</h2><p>${msg}</p><p class="small muted">Best score: ${b} / ${n}</p><div class="row" style="gap:10px;justify-content:center;margin-top:18px"><button class="btn gold" data-act="quiz" data-q="${z.key}">Play again</button><button class="btn ghost" data-act="qclose">Back to Games</button></div></div>`; return;
    }
    const it = z.list[z.i];
    el.innerHTML = top + `<div class="body qz"><div class="row sp small muted"><span>Question ${z.i + 1} of ${n}</span><span>Score ${z.score}</span></div><div class="qbar"><i style="width:${Math.round(z.i / n * 100)}%"></i></div>
      <h2 style="font-size:20px;line-height:1.35;margin:0 0 16px">${esc(it.q)}</h2>
      ${it.options.map((o, k) => `<button type="button" class="opt ${z.sel === null ? "" : o === it.answer ? "correct" : (k === z.sel ? "wrong" : "")}" data-act="qans" data-o="${k}" ${z.sel === null ? "" : "disabled"}>${esc(o)}</button>`).join("")}
      ${z.sel === null ? "" : `<div class="card" style="margin:6px 0 14px"><b>${it.options[z.sel] === it.answer ? "Correct!" : "Not quite."}</b> ${esc(it.fact)}</div><button class="btn gold block" data-act="qnext">${z.i === n - 1 ? "See my results" : "Next question →"}</button>`}</div>`;
    el.scrollTop = 0;
  }
  function triviaDoc(key, title) {
    const L = NQ[key] || [], n = L.length, key2 = [];
    const qs = L.map((q, k) => { const o = shuf(q.options, seeded(k * 53 + key.length * 17 + 5)); key2.push("ABCD"[o.indexOf(q.answer)] + ") " + q.answer + " — " + q.fact); return `<div class="md-item" style="padding:7px 0;page-break-inside:avoid"><b>${k + 1}. ${esc(q.q)}</b><div style="margin-top:3px">${o.map((x, m) => "ABCD"[m] + ") " + esc(x)).join("&nbsp;&nbsp;&nbsp; ")}</div></div>`; }).join("");
    return `<h1 style="font-size:20pt">${esc(title)}</h1><p class="md-sub">${n} questions. Teams write one answer letter per question. One point for each correct answer.</p><div class="md-item">Team name: ______________________ &nbsp; Score: _____ / ${n}</div>${qs}<h2 style="page-break-before:always">Answer key</h2>${key2.map((x, k) => `<div class="md-item" style="padding:4px 0">${k + 1}. ${esc(x)}</div>`).join("")}`;
  }
  function gameDoc(id) {
    const pi = { kind: "bd", person: null, sub: "", date: new Date() };
    if (id === "escape") return `<h1>Birthday escape room</h1>` + actKit("escape", pi, {});
    if (id === "hunt" || id === "bingo") return actKit(id, pi, {});
    if (id === "t:genius") return triviaDoc("genius", "Trivia night: Genius Level");
    if (id === "t:history") return triviaDoc("history", "Trivia night: History & Culture");
    if (id === "twotruths") return `<h1 style="font-size:20pt">Two truths and a lie</h1><p class="md-sub">Any size group. About 15 minutes.</p><div class="md-item"><b>How to play.</b> 1. Everyone writes two true facts and one lie about themselves. Make the lie believable. 2. Take turns reading your three statements in any order. 3. Everyone else writes down which one they think is the lie. 4. Reveal the lie. One point for each correct guess, and one point if you fool the whole group.</div>` + [1, 2, 3, 4, 5, 6, 7, 8].map(n => `<div style="border:1px solid #999;padding:8px 12px;margin:10px 0;page-break-inside:avoid"><b>Player ${n}: ______________________</b><div style="margin-top:6px">Truth 1: __________________________________________</div><div>Truth 2: __________________________________________</div><div>The lie: __________________________________________</div></div>`).join("");
    if (id === "charades") {
      const W = { "Animals": ["Elephant", "Penguin", "Kangaroo", "Monkey", "Snake", "Butterfly", "Frog", "Giraffe", "Chicken", "Octopus"], "Actions": ["Brushing teeth", "Riding a bike", "Baking a cake", "Swimming", "Playing guitar", "Taking a selfie", "Walking a dog", "Climbing a mountain", "Sneezing", "Dancing"], "Everyday things": ["Umbrella", "Pizza", "Rocket", "Birthday cake", "Sunglasses", "Snowman", "Robot", "Camera", "Treasure chest", "Rainbow"] };
      return `<h1 style="font-size:20pt">Charades and Pictionary cards</h1><p class="md-sub">Cut out the cards and fold them face down. One player picks a card and acts it out (charades) or draws it (Pictionary, no letters or numbers). Teammates guess before the timer runs out, about 1 minute.</p>` + Object.keys(W).map(c => `<h2>${c}</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">${W[c].map(x => `<div style="border:1.5px dashed #888;padding:14px 4px;text-align:center;font-size:11pt">${esc(x)}</div>`).join("")}</div>`).join("");
    }
    return "";
  }
  // ---------- Printable party activities (made on the phone, nothing is uploaded) ----------
  const ACTS = [["escape", "Birthday escape room", "A story and 5 clue cards. 2 to 4 per team, about 20 minutes."], ["hunt", "Scavenger hunt", "A tick-off list of things to find. Great for teams."], ["bingo", "Party bingo", "A different card for each guest."]];
  const caesar = (s, n) => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65));
  function actKit(id, i, e) {
    const nm = (i.person && i.person.name) || "the birthday star", g = menuGuests(i, e);
    const boxS = "border:1.5px dashed #888;padding:12px 14px;margin:0 0 14px;page-break-inside:avoid";
    if (id === "escape") {
      const age = i.sub && /Turns (\d+)/.test(i.sub) ? RegExp.$1 : "";
      const P1 = "LOOK UNDER THE COUCH", P3 = "OOKHBSLEF";
      const acro = ["Time to celebrate, you did it!", "All the clues are solved, well done!", "Big cheers for the whole team!", "Look for the treats now,", "Every one of you is a star."];
      const card = (n, t, body) => `<div style="${boxS}"><b>CLUE ${n}: ${t}</b><div style="margin-top:6px;font-size:12.5pt;line-height:1.5">${body}</div><div style="margin-top:10px;color:#666">Our answer: ______________________</div></div>`;
      return `<h2>Host page: set up and answers</h2><p class="md-sub">Print this whole kit. Keep this page for yourself. Cut out the five clue cards on the next page. About 20 minutes, 2 to 4 per team, ages 6 and up. You have ${g} guests, so make teams of 2 to 4.</p>
        <div class="md-item"><b>Before the party:</b> hide Clue 2 under a couch cushion, Clue 3 behind a clock, Clue 4 on a bookshelf and Clue 5 in the fridge. Put the treats on the table. No clock or bookshelf? Change the hiding spots and the answers on the cards.</div>
        <div class="md-item"><b>Answers:</b> Clue 1: ${P1} (letters moved 3 along). Clue 2: CLOCK. Clue 3: BOOKSHELF. Clue 4: FRIDGE. Clue 5: TABLE (the first letters of each line).</div>
        <div class="md-item"><b>Hints if they get stuck:</b> Clue 1, each letter is 3 steps along the alphabet, so D means A. Clue 4, A is 1 and Z is 26.</div>
        <h2 style="page-break-before:always">The mission</h2><p style="font-size:12.5pt;line-height:1.5"><b>The Great Birthday Escape${age ? " (age " + esc(age) + ")" : ""}.</b> Oh no! A mischievous cake thief has hidden ${esc(nm)}'s birthday treats and locked the party! Work as a team. Solve all five clues to find the treats and escape in time. Your time starts now.</p>
        ${card(1, "Secret code", `Each letter has been moved 3 places forward in the alphabet. Crack the code to find your next clue:<br><b style="letter-spacing:.12em">${caesar(P1, 3)}</b>`)}
        ${card(2, "Riddle", "I have a face and two hands, but no arms or legs. I tell you when it is time for cake. What am I? <i>Look where you would find me for the next clue.</i>")}
        ${card(3, "Word scramble", `Unscramble these letters to find where to look next:<br><b style="letter-spacing:.2em">${P3.split("").join(" ")}</b>`)}
        ${card(4, "Number code", `A is 1, B is 2, C is 3 and so on up to Z, which is 26. Decode it:<br><b style="letter-spacing:.12em">6 - 18 - 9 - 4 - 7 - 5</b>`)}
        ${card(5, "The final clue", `Read down the first letter of each line to see where the treats are hidden:<br><div style="margin-top:6px">${acro.map(x => esc(x)).join("<br>")}</div>`)}
        <p style="text-align:center;font-size:13pt;margin-top:16px"><b>You escaped! Happy birthday, ${esc(nm)}!</b></p>`;
    }
    if (id === "hunt") {
      const L = ["Something red", "Something that starts with the letter " + (nm[0] || "B").toUpperCase(), "A leaf, flower or stick", "Something soft", "Something round", "Something that makes a sound", "A photo of a funny face (take it on a phone)", "Something that is shiny", "Something with a number on it", "Something you can read", "Something smaller than your thumb", "Something that someone at the party loves", "Something blue", "A rock or pebble"];
      return `<h1 style="font-size:20pt">Scavenger hunt</h1><p class="md-sub">For ${esc(nm)}'s party. Teams of 2 to 4. First team to tick every box wins. Do not take anything that is not yours. Ask first.</p><div class="md-item">Team name: ______________________________</div>` + L.map(x => `<div class="md-item" style="font-size:13pt;padding:6px 0">☐ ${esc(x)}</div>`).join("") + `<p class="md-sub" style="margin-top:10px">Host: set a timer for 15 minutes. Give a small prize to the winning team.</p>`;
    }
    if (id === "bingo") {
      const bank = ["Someone sings", "A balloon pops", "Someone laughs out loud", "Hear a birthday song", "Someone dances", "A photo is taken", "Someone is wearing purple", "Cake is cut", "Someone says thank you", "A present is opened", "Someone tells a joke", "Someone high-fives", "Candles are blown out", "A guest arrives late", "Someone wears a party hat", "Someone says happy birthday", "A hug", "Someone has a cupcake", "Someone claps", "Music is playing", "A game is played", "Someone wears glasses", "Someone has a drink", "A balloon floats up", "Someone helps clean up", "Someone does a funny dance", "A guest wins a game", "Someone makes a wish", "A group photo", "Someone plays a song", "A song is requested", "Someone eats a snack"];
      const n = Math.min(Math.max(g, 2), 12), cards = [];
      for (let c = 0; c < n; c++) { const r = seeded(c * 977 + 31), a = bank.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } const s = a.slice(0, 24); s.splice(12, 0, "FREE"); cards.push(s); }
      const cell = "border:1px solid #444;padding:8px 3px;text-align:center;font-size:9.5pt;height:58px;vertical-align:middle;width:20%";
      return `<h1 style="font-size:20pt">Party bingo</h1><p class="md-sub">${n} different cards for ${esc(nm)}'s party. Cross off a square when you see it happen. First to get five in a row, across, down or corner to corner, shouts "BINGO!"</p>` + cards.map((s, c) => `<div style="page-break-inside:avoid;margin:0 0 16px"><div style="font-weight:700;margin-bottom:4px">Card ${c + 1}: ____________</div><table style="border-collapse:collapse;width:100%">${[0, 1, 2, 3, 4].map(r => `<tr>${[0, 1, 2, 3, 4].map(k => { const v = s[r * 5 + k]; return `<td style="${cell}${v === "FREE" ? ";font-weight:700;background:#eee" : ""}">${esc(v)}</td>`; }).join("")}</tr>`).join("")}</table></div>`).join("");
    }
    return "";
  }
  function printablesSection(i, e) {
    if (i.kind !== "bd" && i.kind !== "hb") return "";
    return `<div class="sec"><h3>Printable activities</h3><p class="small muted" style="margin:0 0 8px">Ready to print or save as a PDF, made for ${esc((i.person && i.person.name) || "your guest")}'s party and your guest count.</p>${ACTS.map(([k, n, d]) => `<div class="row sp" style="margin:0 0 10px;gap:10px;align-items:center"><div><b>${esc(n)}</b><div class="small muted">${esc(d)}</div></div><button class="btn gold sm" data-act="pview" data-v="act:${k}">Print</button></div>`).join("")}</div>`;
  }
  function partySupplies(e) {
    const L = (e.items || []).filter(k => k.grp === "party"); if (!L.length) return "";
    const tot = L.reduce((s, x) => s + num(x.price), 0);
    return `<div class="sec" id="psup"><h3>Your party supply list</h3><p class="small muted" style="margin:0 0 8px">Decorations, games and favours, kept apart from your food shopping. Tick things off as you buy them. Prices are rough estimates you can change.</p>
      ${L.map(k => `<div class="task"><button class="check ${k.bought ? "on" : ""}" data-act="bought" data-id="${k.id}" aria-label="Bought"></button><span class="grow ${k.bought ? "done-t" : ""}">${esc(k.name)}</span><input class="in" style="width:84px;padding:8px" data-bind="price" data-id="${k.id}" inputmode="decimal" placeholder="${esc(S.cur)}0" value="${k.price ? esc(k.price) : ""}"><button class="x" data-act="delitem" data-id="${k.id}" aria-label="Remove">×</button></div>`).join("")}
      <div class="sumrow" style="margin-top:8px"><span>Party supplies total</span><b>${money(tot)}</b></div><button class="btn gold sm" data-act="pview" data-v="party" style="margin-top:12px">View, print or save my party supplies</button></div>`;
  }
  function partyEst(group, name, g) {
    const n = name.toLowerCase(); let v;
    if (group === "favours" && /goodie/i.test(name)) return Math.max(12, Math.round(3.5 * g * 100) / 100);
    if (group === "games" && /booth/i.test(name)) return 15;
    if (group === "favours") return Math.max(6, Math.round(1.6 * g * 100) / 100);
    if (group === "decor") v = /float|flamingo|inflat/.test(n) ? 18 : /balloon|arch/.test(n) ? 14 : /machine/.test(n) ? 28 : /light/.test(n) ? 9 : /banner|garland|streamer|sign|poster/.test(n) ? 8 : /photo|backdrop|spot/.test(n) ? 10 : /table|station|trail|volcano|sandbox|rocket/.test(n) ? 12 : 9;
    else v = /pi[nñ]ata/.test(n) ? 22 : /making|painting|decorating|craft|masks|dig|station/.test(n) ? Math.round((1.4 * g + 6) * 100) / 100 : /obstacle|dance|hunt|relay|tag|race|freeze/.test(n) ? 4 : 7;
    return v;
  }
  const PSQ = { hippie: "adult hippie party", y2k: "adult Y2K party", gatsby: "adult Great Gatsby party", badtaste: "adult tacky bad taste party", karaoke: "adult karaoke party", mystery: "adult murder mystery dinner party", havana: "adult Havana nights party", apresski: "adult apres ski party", tasting: "adult tasting party", casino: "adult casino night party", blackwhite: "adult black and white party" };
  const pterm = th => th.q || PSQ[th.id] || (th.for === "a" ? "adult " + th.name.toLowerCase() : th.name + " birthday party");
  function partyBody(i, e, th) {
    const p = eparty(e); let h = "";
      const nm = i.person ? i.person.name : "";
      h += `<div class="card" style="margin-top:14px"><div style="font:600 14px var(--head);letter-spacing:.1em">${esc(th.name)}</div><div class="small muted">${esc(th.ages)}. Tap what you like, then tap the gold button to build your party supply list. Tap 📷 beside an idea for pictures, or 🛒 to find it in a store near you. (Cake and food are in Menu &amp; treats below.)</div><div class="chips" style="margin-top:10px"><button class="chip" data-act="psearch" data-w="img" data-q="${esc(pterm(th))}">📷 See photo ideas ›</button><button class="chip" data-act="psearch" data-w="etsy" data-q="${esc(pterm(th))}">Find it on Etsy ›</button></div>${th.id === "swim" ? `<div class="chips" style="margin-top:8px"><button class="chip" data-act="near" data-q="swimming pools near me">🏊 Find a local pool ›</button><button class="chip" data-act="psearch" data-w="web" data-q="swimming pool birthday party venues near me">Search pool party venues ›</button></div><p class="small muted" style="margin:6px 0 0">Many pools take party bookings. Ask about group rates, lifeguards and how many guests they allow.</p>` : ""}`
        + PCATS.filter(([k]) => k !== "cake" && k !== "food").map(([k, n]) => `<div class="kicker" style="margin:14px 0 6px">${n}</div><div class="chips">${th[k].map(x => `<span class="cp"><button class="chip ${p.picks.indexOf(x) > -1 ? "on" : ""}" data-act="ppick" data-v="${esc(x)}">${esc(x)}</button><button class="cam" data-act="dpic" data-full="${esc(({ favours: pterm(th) + " party favor " + x, decor: pterm(th) + " party decoration " + x, games: pterm(th) + " party game " + x }[k]) || (x + " " + pterm(th) + " ideas"))}" aria-label="See pictures">📷</button>${/escape room|scavenger|bingo/i.test(x) ? "" : `<button class="cam" data-act="near" data-q="${esc(x + " party supplies near me")}" aria-label="Shop nearby">🛒</button>`}</span>`).join("")}</div>`).join("")
        + `<div class="kicker" style="margin:14px 0 6px">Invitation wording</div><p style="margin:0;font-style:italic">${esc(th.invite.replace("NAME", nm || "our guest of honour").replace("AGE", i.sub && /Turns (\d+)/.test(i.sub) ? RegExp.$1 : "").replace(" AGE-th", "").replace(" turning .", ".").replace("DATE", fmt(i.date)).replace("TIME", "__"))}</p>
        <div class="row sp" style="margin-top:16px"><span class="small muted">How many guests?</span><span class="row" style="gap:6px"><button class="btn sm ghost" data-act="mguests" data-a="-1" aria-label="Fewer">−</button><b style="min-width:28px;text-align:center;font-family:var(--head)">${menuGuests(i, e)}</b><button class="btn sm ghost" data-act="mguests" data-a="1" aria-label="More">+</button></span></div><div class="row" style="gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn gold sm" data-act="ppshop">✦ ${(e.items || []).some(x => x.grp === "party") ? "Update" : "Generate"} my party supply list</button><button class="btn sm ghost" data-act="pview" data-v="party">📄 See, print or save my party plan</button></div><p class="small muted" style="margin:8px 0 0">Your list appears right below, with approximate prices.</p></div>`;
    return h;
  }
  function holParty(i, e) {
    const th = HOL[i.holKey || i.id]; if (!th) return "";
    return `<div class="sec"><h3>Decor, activities &amp; supplies</h3>` + partyBody(i, e, th).replace(/^<div class="card" style="margin-top:14px">/, '<div class="card" style="margin-top:6px">') + `</div>`;
  }
  function partySection(i, e) {
    if (i.kind === "cel" && HOL[i.holKey || i.id]) return holParty(i, e) + partySupplies(e);
    if (i.kind !== "bd" && i.kind !== "hb") return "";
    const p = eparty(e), kind = i.person && i.person.kind, want = kind === "pet" ? "p" : kind === "adult" ? "a" : "c";
    const teen = want === "c" && i.person && i.person.born && (i.y - parse(i.person.born).getFullYear()) >= 13;
    const list = PARTIES.filter(t => p.all || t.for === want || (teen && /^Teens/.test(t.ages)));
    const th = PARTIES.find(t => t.id === p.id);
    let h = `<div class="sec"><h3>Party decor &amp; supplies</h3><p class="small muted" style="margin:0 0 8px">Step 1: pick a theme.</p><div class="chips">${list.map(t => `<button class="chip ${p.id === t.id ? "on" : ""}" data-act="ptheme" data-v="${t.id}">${esc(t.name)}</button>`).join("")}<button class="chip add" data-act="pall">${p.all ? "Show fewer" : "Show all themes"}</button></div>`;
    if (th) h += partyBody(i, e, th);
    return h + "</div>" + partySupplies(e) + printablesSection(i, e);
  }

  // ---------- small helpers ----------
  let toastT = 0;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); }
  function setSeason() {
    const col = SEASON_COLOR[seasonOf(today().getMonth())], st = document.body.style;
    st.setProperty("--accent", col); st.setProperty("--accent-soft", `color-mix(in srgb, ${col} 14%, white)`);
  }
  // ---------- shop now: every item still to buy, across celebrations ----------
  function shopNowDoc() {
    const t = today(), all = !!S.ui.shopAll, groups = [];
    upcoming(366).forEach(i => {
      const e = S.ev[i.key]; if (!e) return; const days = dayDiff(i.date, t); if (!all && days > 60) return;
      const rows = (e.items || []).map(x => ({ x, g: 0 })).concat((e.gifts || []).map(x => ({ x, g: 1 }))).filter(r => r.x.name || r.x.t);
      if (rows.length) groups.push({ i, rows, days });
    });
    const todo = groups.reduce((n, g) => n + g.rows.filter(r => !r.x.bought).length, 0), cost = groups.reduce((n, g) => n + g.rows.filter(r => !r.x.bought).reduce((m, r) => m + num(r.x.price), 0), 0);
    let h = `<div class="mdoc"><h1>Shop now</h1><div class="md-sub">${todo ? `${todo} still to buy${cost ? " · about " + money(cost) : ""}` : "Nothing left to buy"}</div>
      <div class="chips no-print" style="margin:12px 0"><button class="chip ${all ? "" : "on"}" data-act="snwin" data-v="0">Next 60 days</button><button class="chip ${all ? "on" : ""}" data-act="snwin" data-v="1">Everything coming up</button></div>`;
    if (!groups.length) h += `<p class="small muted">Nothing on a shopping list yet. Open a celebration and tap "Generate my plan" or add a menu, and the shopping list shows up here.</p>`;
    groups.forEach(g => {
      const left = g.rows.filter(r => !r.x.bought).length;
      h += `<h2>${esc(g.i.name)} <span style="font-weight:400;text-transform:none;letter-spacing:0;color:#777">· ${esc(fmt(g.i.date))}${left ? "" : " · ✓ all done"}</span></h2>` + g.rows.map(r => `<div class="task" style="margin:0"><button class="check ${r.x.bought ? "on" : ""}" data-act="snbought" data-k="${esc(g.i.key)}" data-id="${r.x.id}" data-g="${r.g}" aria-label="Bought" style="width:30px;height:30px"></button><span class="grow ${r.g ? "gpriv" : ""} ${r.x.bought ? "done-t" : ""}" style="font-size:16px">${esc(r.x.name || r.x.t)}</span>${num(r.x.price) ? `<span class="small muted ${r.g ? "gpriv" : ""}">${money(num(r.x.price))}</span>` : ""}</div>`).join("");
    });
    return h + `</div>`;
  }
  const arch = () => S.archive || (S.archive = {});
  const archDoc = () => { const a = arch()[pvMode.slice(2)]; return a ? a.html : "<p>Not found.</p>"; };
  const yearNow = () => S.ui.year || today().getFullYear();

  // ============================================================
  //  TABS
  // ============================================================
  const TABS = [
    { id: "year", label: "Year", svg: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M18 6l-1.8 1.8M7.8 16.2L6 18"/>' },
    { id: "plan", label: "To-do", svg: '<path d="M5 6.5l1.6 1.6L9.5 5M5 12.5l1.6 1.6L9.5 11M5 18.5l1.6 1.6L9.5 17M13 7h7M13 13h7M13 19h7"/>' },
    { id: "mile", label: "Milestones", svg: ICONS.cake },
    { id: "budget", label: "Budget", svg: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.2c-.5-.9-1.5-1.3-2.6-1.3-1.5 0-2.5.8-2.5 1.9s1 1.7 2.5 2.1 2.5 1 2.5 2.1-1 1.9-2.5 1.9c-1.200 0-2.200-.5-2.700-1.500M12 6.500v1.400M12 16.100v1.400"/>' },
    { id: "more", label: "More", svg: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>' }
  ];

  // ============================================================
  //  SEARCH
  // ============================================================
  const SR_GO = [["year", "Your Year", "year calendar celebrations dates"], ["plan", "To-do", "to do tasks checklist"], ["mile", "Milestones", "milestones anniversary"], ["budget", "Budget", "budget spending money chart cost"], ["more", "More: family and settings", "more family people settings backup reminders"], ["games", "Games & Extras", "games extras trivia quiz printables play"]];
  function srHit(q, text) { const t = String(text).toLowerCase(); return q.every(w => t.indexOf(w) > -1); }
  function srDraw(raw) {
    const q = String(raw || "").toLowerCase().split(/\s+/).filter(Boolean), box = $("#sr"); if (!box) return;
    if (!q.length) { box.innerHTML = `<p class="small muted" style="margin:14px 0 8px">Try one of these, or type anything:</p><div class="chips">${["Photo booth", "Thanksgiving", "Escape room", "Goodie bags", "Trivia", "Cake", "Budget"].map(x => `<button class="chip" data-act="srq" data-v="${x}">${x}</button>`).join("")}</div>`; return; }
    const y = yearNow(), insts = instances(y), out = [];
    const grp = (title, rows) => { if (rows.length) out.push(`<div class="kicker">${title}</div>` + rows.join("")); };
    const go = (t, main, sub, att) => `<div class="row-r"><button class="go" ${att}>${esc(main)}${sub ? `<small>${esc(sub)}</small>` : ""}</button></div>`;
    // celebrations
    grp("Your celebrations", insts.filter(x => srHit(q, x.name + " " + (x.sub || ""))).slice(0, 6).map(x => go("ev", x.name, x.sub || "", `data-act="srgo" data-t="ev" data-k="${esc(x.key)}"`)));
    // things on your own lists
    const mine = [];
    Object.keys(S.ev).forEach(k => {
      const ev = S.ev[k], inst = findInst(k); if (!inst) return;
      (ev.items || []).forEach(it => { if (srHit(q, it.name)) mine.push(go("ev", it.name, "On the list for " + inst.name, `data-act="srgo" data-t="ev" data-k="${esc(k)}"`)); });
      (ev.tasks || []).forEach(tk => { const nm = tk.t || tk.name || tk.text || ""; if (nm && srHit(q, nm)) mine.push(go("ev", nm, "To-do for " + inst.name, `data-act="srgo" data-t="ev" data-k="${esc(k)}"`)); });
    });
    grp("On your lists", mine.slice(0, 6));
    // people
    grp("Family", S.family.filter(p => srHit(q, p.name)).slice(0, 4).map(p => go("tab", p.name, "Open More", `data-act="srgo" data-t="tab" data-v="more"`)));
    // party themes
    grp("Birthday party themes", PARTIES.filter(p => srHit(q, p.name)).slice(0, 5).map(p => go("theme", p.name, p.ages, `data-act="srgo" data-t="theme" data-v="${p.id}"`)));
    // party ideas (with picture and shop buttons)
    const seen = {}, ideas = [];
    PARTIES.forEach(p => PCATS.forEach(([k]) => (p[k] || []).forEach(x => { const lx = x.toLowerCase(); if (!seen[lx] && srHit(q, x) && ["decor", "games", "favours", "cake", "food"].indexOf(k) > -1) { seen[lx] = 1; ideas.push([x, k]); } })));
    const kindName = { decor: "Decoration idea", games: "Game or activity", favours: "Party favour", cake: "Cake or sweet idea", food: "Party food idea" };
    grp("Party ideas", ideas.slice(0, 8).map(([x, k]) => `<div class="row-r"><button class="go" data-act="dpic" data-s=" birthday party ideas" data-q="${esc(x)}">${esc(x)}<small>${kindName[k]}. Tap for pictures.</small></button>${/escape room|scavenger|bingo/i.test(x) ? "" : `<button class="cam" data-act="near" data-q="${esc(x + " party supplies near me")}" aria-label="Shop nearby">🛒</button>`}</div>`));
    // recipes
    grp("Recipes", DISH.list.filter(r => srHit(q, r.name + " " + r.aka.join(" "))).slice(0, 6).map(r => `<div class="row-r"><button class="go" data-act="dpic" data-q="${esc(r.name)}">${esc(r.name)}<small>Recipe in your menu plans. Tap for pictures.</small></button></div>`));
    // games and printables
    const gm = [];
    QSETS.forEach(([k, ic, t, d]) => { if (srHit(q, t + " " + d + " trivia quiz")) gm.push(go("quiz", ic + " " + t + " (play)", d, `data-act="srgo" data-t="quiz" data-v="${k}"`)); });
    GPRINTS.forEach(([k, ic, t, d]) => { if (srHit(q, t + " " + d + " printable")) gm.push(go("pv", ic + " " + t + " (print)", d, `data-act="srgo" data-t="pv" data-v="g:${k}"`)); });
    grp("Games and printables", gm.slice(0, 6));
    // screens
    grp("Go to", SR_GO.filter(([id, n, kw]) => srHit(q, n + " " + kw)).map(([id, n]) => go("tab", n, "", `data-act="srgo" data-t="tab" data-v="${id}"`)));
    box.innerHTML = out.length ? out.join("") : `<p class="muted" style="margin:18px 0">Nothing found for "${esc(raw)}". Try a shorter word.</p>`;
  }


  // ============================================================
  //  OUTBOX: prepare cards and invitations now (even offline), send them later
  // ============================================================
  let outRun = null;
  const canVid = () => !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream);
  function outList() {
    const o = [];
    Object.keys(S.ev).forEach(k => { const ev = S.ev[k]; if (ev && ev.card && ev.card.out) { const i = findInst(k); if (i) o.push({ k, i, c: ev.card, sent: ev.card.out.sent || 0 }); } });
    return o.sort((a, b) => a.i.date - b.i.date);
  }
  const outWait = () => outList().filter(x => !x.sent);
  function outBadge() { const n = outWait().length, b = $("#outBdg"); if (b) { b.hidden = !n; b.textContent = n; } }
  function outRow(x) {
    const sp = cardSpec(x.i, x.c), kind = x.c.out.kind || (canVid() ? "video" : "picture");
    return `<div class="ob-row"><div class="t"><b>${x.sent ? "✅ " : ""}${esc(x.i.name)}</b><small>${x.c.type === "invite" ? "Invitation" : "E-card"}${x.c.to ? " for " + esc(x.c.to) : ""}${x.c.addr ? " · " + esc(x.c.addr) : ""}</small><small>${esc(String(sp.msg || sp.head || "").slice(0, 60))}</small></div>
      ${x.sent ? `<button class="x" data-act="outrm" data-k="${esc(x.k)}" data-r="1" aria-label="Remove">✕</button>` : `<button class="chip" data-act="outkind" data-k="${esc(x.k)}">${kind === "video" ? "🎬 Video" : "🖼️ Picture"}</button>${kind === "video" ? `<button class="chip ${x.c.music !== false ? "on" : ""}" data-act="outmusic" data-k="${esc(x.k)}">♪</button>` : ""}<button class="x" data-act="outpeek" data-k="${esc(x.k)}" aria-label="Look at this card">👀</button><button class="x" data-act="outrm" data-k="${esc(x.k)}" aria-label="Remove">✕</button>`}</div>`;
  }
  let cardEd = null, cardPrev = null;
  function renderCardEd() {
    const el = $("#outbox"), st = el.scrollTop, i = findInst(cardEd); if (!i) { cardEd = null; return renderOutbox(); }
    const e = getEv(cardEd);
    el.innerHTML = `<div class="bar-top"><button class="link" data-act="cardback">‹ BACK</button><span class="kicker" style="margin:0">${esc(i.name)}</span><span style="width:60px"></span></div><div class="body">${cardSection(i, e)}</div>`;
    el.scrollTop = st; paintCard();
  }
  function renderOutbox() {
    if (cardEd) return renderCardEd();
    const el = $("#outbox"), all = outList(), wait = all.filter(x => !x.sent), sent = all.filter(x => x.sent);
    let h = `<div class="bar-top"><button class="link" data-act="outclose">‹ BACK</button><span class="kicker" style="margin:0">✉️ Cards &amp; Outbox</span><span style="width:60px"></span></div><div class="body">`;
    if (outRun) {
      const x = all.find(y => y.k === outRun.q[outRun.i]);
      if (!x) { outRun = null; return renderOutbox(); }
      h += `<div class="card" style="margin-top:16px;text-align:center"><p class="small muted" style="margin:0">Card ${outRun.i + 1} of ${outRun.q.length}</p><h3 style="margin:6px 0">${esc(x.i.name)}</h3><p class="small muted">${x.c.type === "invite" ? "Invitation" : "E-card"}${x.c.to ? " for " + esc(x.c.to) : ""}</p><p class="small">${x.c.addr ? `<b>${esc(x.c.addr)}</b> will be copied so you can paste it into the To line.` : "Choose who to send it to in the share window."}</p>
        <button class="btn gold block" data-act="outgo" style="margin-top:10px">📤 Send this card</button><button class="btn ghost block" data-act="outskip" style="margin-top:8px">Skip for now</button><button class="link small" data-act="outstop" style="margin-top:10px">Stop sending</button></div></div>`;
      el.innerHTML = h; return;
    }
    if (!all.length) h += `<p class="small muted" style="margin:16px 0 0">Make cards any time, even with no internet. Save each one to your Outbox, then send them all when you're back online.</p>`;
    else {
      h += wait.length ? `<div class="card" style="margin-top:16px;text-align:center"><p style="margin:0 0 8px"><b>${wait.length}</b> ${wait.length === 1 ? "card" : "cards"} waiting to send</p>${navigator.onLine === false ? `<p class="small" style="color:#B0432E">📵 You're offline right now. Your cards are safe here. Send them when you're back online.</p>` : ""}<button class="btn gold block" data-act="outall">📤 Send all, one after another</button><p class="small muted" style="margin:8px 0 0">Each card opens your phone's share window. Pick Messages, Mail or any app and tap Send. Then the next one comes up.</p></div><div style="margin-top:14px">${wait.map(outRow).join("")}</div>` : `<div class="card" style="margin-top:16px;text-align:center"><p style="margin:0">✅ All your cards are sent.</p></div>`;
    }
    const ups = upcoming(366), t0 = today(), earlier = instances(t0.getFullYear()).filter(i => i.date < t0 && !ups.some(u => u.key === i.key)).sort((a, b) => a.date - b.date), shown = S.ui.cardAll ? ups : ups.slice(0, 8);
    const obRow = i => { const cc = S.ev[i.key] && S.ev[i.key].card; return `<div class="ob-row"><div class="t"><b>${esc(i.name)}</b><small>${esc(fmtY(i.date))}${cc && cc.out ? (cc.out.sent ? " · ✅ sent" : " · ✉️ in Outbox") : cc ? " · started" : ""}</small></div><button class="chip" data-act="cardedit" data-k="${esc(i.key)}">Make ›</button></div>`; };
    h += `${all.length ? `<button class="btn ghost sm" data-act="cardprintall" style="margin-top:14px">🖨 Print my cards (${all.length})</button>` : ""}<div class="kicker" style="margin:22px 0 8px">Make a card or invitation</div>${shown.map(obRow).join("")}${S.ui.cardAll && earlier.length ? `<div class="kicker" style="margin:18px 0 8px">Earlier this year (make one anyway, or save it for next year)</div>${earlier.map(obRow).join("")}` : ""}${ups.length + earlier.length > 8 ? `<button class="chip add" data-act="cardmore">${S.ui.cardAll ? "Show fewer" : "Show all " + (ups.length + earlier.length)}</button>` : ""}`;
    if (sent.length) h += `<div class="kicker" style="margin:18px 0 8px">Sent (${sent.length})</div>${sent.map(outRow).join("")}<button class="link small" data-act="outclear">Clear sent</button>`;
    h += `<div class="kicker" style="margin:26px 0 8px">Your year plan</div><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn ghost sm" data-act="ysave">Email or save my year plan</button><button class="btn ghost sm" data-act="yview">Print my year plan</button></div></div>`;
    el.innerHTML = h;
  }
  async function outVideo(spec, c) {
    const ov = $("#vidOv"); ov.classList.add("open");
    ov.innerHTML = `<div class="vo-in"><div class="vo-t">Making your video…</div><div class="vo-bar"><div id="voBar"></div></div><div class="vo-s">About 10 seconds${spec.music ? ", with music" : ""}. Please keep Naïs open.</div></div>`;
    const t0 = performance.now(), tick = setInterval(() => { const b = $("#voBar"); if (b) b.style.width = Math.min(100, (performance.now() - t0) / 100) + "%"; }, 120);
    const cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;left:-9999px;top:0;width:300px;aspect-ratio:5/7"; document.body.appendChild(cv);
    const pl = new NC.Player(cv);
    try { await NC.ready(); pl.set(spec); pl.play(); const blob = await pl.record(10); return blob; }
    finally { clearInterval(tick); try { pl.stop(); } catch (e) {} cv.remove(); ov.classList.remove("open"); ov.innerHTML = ""; }
  }
  function saveBlobFile(blob, name) {
    return new Promise(res => { const r = new FileReader(); r.onload = () => { const a = document.createElement("a"); a.href = String(r.result); a.download = name; document.body.appendChild(a); a.click(); a.remove(); res(); }; r.onerror = () => res(); r.readAsDataURL(blob); });
  }
  function outReady(blob, name) {
    return new Promise(res => {
      const ov = $("#vidOv"), url = URL.createObjectURL(blob);
      ov.classList.add("open");
      ov.innerHTML = `<div class="vo-in"><div class="vo-t">Your video is ready</div><video class="vo-v" src="${url}" autoplay loop playsinline controls></video><div class="vo-btns"><button class="btn gold" data-act="outvshare">📤 Send</button><button class="btn ghost light" data-act="outvsave">Save to my phone</button><button class="btn ghost light" data-act="outvcancel">Not now</button></div><div class="vo-s">Made on your phone. Nothing is uploaded.</div></div>`;
      window.__outV = { blob, name, url, done: ok => { try { URL.revokeObjectURL(url); } catch (e) {} ov.classList.remove("open"); ov.innerHTML = ""; window.__outV = null; res(ok); } };
    });
  }
  async function outSend(x) {
    const c = x.c, spec = cardSpec(x.i, c), base = c.type === "invite" ? "Nais-invitation" : "Nais-card"; spec.music = c.music !== false;
    if (c.addr) { try { await navigator.clipboard.writeText(c.addr); toast("Copied " + c.addr + ". Paste it into the To line."); } catch (e) {} }
    let kind = c.out.kind || (canVid() ? "video" : "picture");
    try {
      let blob, name;
      if (kind === "video") {
        try { blob = await outVideo(spec, c); name = base + "." + (/mp4/.test(blob.type) ? "mp4" : "webm"); }
        catch (e) { toast("This phone can't make a video here. Sending as a picture."); kind = "picture"; }
      }
      if (kind === "picture") { blob = await NC.picture(spec); name = base + ".png"; await EverNative.shareBlob(blob, name); }
      else { const ok = await outReady(blob, name); if (!ok) return false; }   // the phone only opens its share window right after a tap, so the video gets its own Send button
      c.out.sent = Date.now(); save(); outBadge(); return true;
    } catch (err) {
      if (!/cancel|abort/i.test(String(err && (err.message || err.name)))) toast(navigator.onLine === false ? "You're offline. Your card is still safe in the Outbox." : "Sorry, that didn't work. Please try again.");
      return false;
    }
  }
  function outNext() { outRun.i++; if (outRun.i >= outRun.q.length) { outRun = null; toast(outWait().length ? "Done for now. Skipped cards are still in your Outbox." : "All your cards are sent!"); } renderOutbox(); }
  window.addEventListener("online", () => { const n = outWait().length; if (n) toast("✉️ You're back online. " + n + (n === 1 ? " card is" : " cards are") + " waiting in your Outbox."); });

  const TITLES = { year: "Your Year", plan: "To-do", mile: "Milestones", budget: "Budget", more: "More", games: "Games" };

  function buildTabs() {
    $("#tabs").innerHTML = `<div class="in">${TABS.map(t => `<button type="button" data-act="tab" data-a="${t.id}" aria-label="${t.label}"><svg class="ic" viewBox="0 0 24 24">${t.svg}</svg><span>${t.label}</span></button>`).join("")}</div>`;
  }
  const gblurPaint = () => document.body.classList.toggle("gblur", !!S.ui.gblur);
  function render() {
    setSeason(); gblurPaint();
    const tab = S.ui.tab;
    document.querySelectorAll("#tabs button").forEach((b, i) => b.classList.toggle("on", TABS[i].id === tab));
    $("#title").textContent = TITLES[tab];
    const fn = { year: vYear, plan: vPlan, mile: vMile, budget: vBudget, more: vMore, games: vGames }[tab];
    $("#page").innerHTML = fn();
    if (tab === "more" && window.EverLock) EverLock.refreshCard();
    outBadge();
  }

  // ============================================================
  //  YEAR
  // ============================================================
  function yearNav(y) {
    return `<div class="row sp" style="margin:0 0 6px"><button class="x" data-act="yr" data-a="-1" aria-label="Earlier year">‹</button><span class="kicker" style="margin:0">${y}</span><button class="x" data-act="yr" data-a="1" aria-label="Later year">›</button></div>`;
  }
  function wheel(y, list, nextKey) {
    const C = 170, N = daysIn(y), pol = (r, a) => [C + r * Math.sin(a * Math.PI / 180), C - r * Math.cos(a * Math.PI / 180)];
    const t = today(), isNow = t.getFullYear() === y;
    let svg = `<svg class="wheel" viewBox="0 0 340 340" role="img" aria-label="Wheel of the year">`;
    for (let m = 0; m < 12; m++) {
      const a1 = doy(new Date(y, m, 1)) / N * 360 + 0.9, a2 = (m === 11 ? N : doy(new Date(y, m + 1, 1))) / N * 360 - 0.9;
      const p1 = pol(108, a1), p2 = pol(108, a2), col = SEASON_COLOR[seasonOf(m)];
      svg += `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}A108 108 0 0 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${col}" stroke-opacity=".22" stroke-width="15"/>`;
      const pm = pol(150, (a1 + a2) / 2);
      svg += `<text x="${pm[0].toFixed(1)}" y="${(pm[1] + 3.5).toFixed(1)}" font-size="9.5" text-anchor="middle" letter-spacing="1">${MON[m].toUpperCase()}</text>`;
    }
    const last = { 108: -99, 132: -99 };
    list.forEach(i => {
      const personal = i.kind !== "cel", base = personal ? 132 : 108, ang = (doy(i.date) + 0.5) / N * 360;
      let r = base; if (ang - last[base] < 5.5) r = base + (personal ? 10 : -13); else last[base] = ang;
      const p = pol(r, ang), e = S.ev[i.key], done = e && e.mem && e.mem.done, past = isNow && i.date < t, nx = i.key === nextKey;
      const col = SEASON_COLOR[seasonOf(i.date.getMonth())], rad = personal ? 4.2 : 6.2;
      svg += `<g class="dot" data-act="open" data-k="${i.key}" ${past ? 'opacity=".5"' : ""}><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="15" fill="transparent"/>`
        + (nx ? `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${rad + 5}" fill="none" stroke="${col}" stroke-width="1.2"/>` : "")
        + `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${rad}" fill="${done ? T.sec : personal ? T.ivory : col}" stroke="${done ? T.ink : col}" stroke-width="${personal ? 1.6 : 1}"/></g>`;
    });
    if (isNow) {
      const a = (doy(t) + 0.5) / N * 360, p1 = pol(94, a), p2 = pol(120, a);
      svg += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${T.ink}" stroke-width="2"/>`;
    }
    const nxt = list.find(i => i.key === nextKey);
    svg += `<text x="170" y="${nxt ? 160 : 176}" font-size="30" text-anchor="middle" style="fill:${T.ink}" letter-spacing="3">${y}</text>`;
    if (nxt) svg += `<text x="170" y="184" font-size="11" text-anchor="middle" letter-spacing="1.5" style="fill:${T.mute}">NEXT UP</text><text x="170" y="202" font-size="12" text-anchor="middle" style="fill:${T.sec};font-family:Lora,serif">${esc(nxt.name.length > 24 ? nxt.name.slice(0, 22) + "…" : nxt.name)}</text>`;
    return svg + "</svg>";
  }
  function row(i, opts) {
    const e = S.ev[i.key], done = e && e.mem && e.mem.done, t = today(), diff = dayDiff(i.date, t);
    const tasks = e && e.tasks ? e.tasks : [], dn = tasks.filter(x => x.done).length;
    return `<button type="button" class="item ${diff < 0 ? "past" : ""}" data-act="open" data-k="${i.key}">
      <span class="badge">${icon(i.icon)}</span>
      <span class="grow"><div class="t">${esc(i.name)}${done ? ' <span style="color:var(--gold)">✓</span>' : ""}</div><div class="s">${esc(opts && opts.long ? fmtY(i.date) : fmt(i.date))}${i.kind !== "cel" ? " · " + esc(i.sub) : ""}</div>
      ${tasks.length ? `<div class="bar"><i style="width:${Math.round(dn / tasks.length * 100)}%"></i></div>` : ""}</span>
      <span class="r">${esc(diff >= 0 && diff < 100 ? countText(diff).toUpperCase() : diff < 0 ? "" : MON[i.date.getMonth()].toUpperCase())}${diff >= 0 && diff < 100 ? "" : ""}</span></button>`;
  }
  function vYear() {
    const y = yearNow(), list = instances(y), t = today(), up = upcoming(400), nx = up[0];
    let h = S.me ? `<p class="small muted" style="margin:0 0 10px;text-align:center">Hello, ${esc(S.me)}</p>` : "";
    if (t.getMonth() >= 10 && y === t.getFullYear() && !arch()[y]) h += `<div class="card" style="text-align:center"><div class="kicker">Year's end</div><p class="small" style="margin:0 0 10px">Keep ${y}'s gifts, prices and plans in Naïs so you can look back on them any time.</p><button class="btn gold sm" data-act="archnow">💾 Save ${y} in the app</button></div>`;
    h += `<div style="margin:0 0 12px;text-align:center"><button class="btn gold sm" data-act="shopnow">🛒 Shop now: what's left to buy</button></div>`;
    if (nx) {
      const diff = dayDiff(nx.date, t);
      h += `<button type="button" class="hero" style="display:block;width:100%;text-align:left" data-act="open" data-k="${nx.key}"><span class="kicker">Next up</span><span class="ico">${icon(nx.icon)}</span><h2>${esc(nx.name)}</h2>
        <div class="when">${esc(fmtY(nx.date))}${nx.kind !== "cel" ? " · " + esc(nx.sub) : ""}</div>
        <div class="count">${diff === 0 ? "<b>TODAY</b>" : diff === 1 ? "<b>1</b> DAY TO GO" : `<b>${diff}</b> DAYS TO GO`}</div></button>`;
    }
    if (!S.family.length) h += `<div class="card gold"><div class="kicker">Add your family</div><p style="margin:0 0 12px">Birthdays and gotcha days join your year as soon as you add the people and pets you celebrate.</p><button class="btn block" data-act="form" data-a="person">Add a person or pet</button></div>`;
    h += yearNav(y) + wheel(y, list, nx && nx.date.getFullYear() === y ? nx.key : "");
    h += `<div class="legend">${Object.keys(SEASON_COLOR).map(k => `<span><i style="background:${SEASON_COLOR[k]}"></i>${SEASON_NAME[k]}</span>`).join("")}<span><i style="background:${T.ivory};border:1.5px solid ${T.mute}"></i>Family</span><span><i style="background:${T.sec}"></i>Celebrated</span></div>`;
    let cur = -1;
    list.forEach(i => { const m = i.date.getMonth(); if (m !== cur) { cur = m; h += `<div class="mhead">${MONTH[m]}</div>`; } h += row(i); });
    return h;
  }

  // ============================================================
  //  TO-DO (all tasks, all celebrations)
  // ============================================================
  function vPlan() {
    const t = today(), rows = [];
    [].concat(instances(t.getFullYear()), instances(t.getFullYear() + 1)).forEach(i => {
      const diff = dayDiff(i.date, t); if (diff < -14 || diff > 120) return;
      seed(i).tasks.forEach(k => { if (!k.done) { const due = dueOf(i, k) || i.date; rows.push({ i, k, due, d: dayDiff(due, t) }); } });
    });
    rows.sort((a, b) => a.due - b.due);
    const groups = [["Overdue", r => r.d < 0], ["This week", r => r.d >= 0 && r.d <= 7], ["Next 30 days", r => r.d > 7 && r.d <= 30], ["Later", r => r.d > 30]];
    let h = `<p class="muted small center" style="margin:0 0 6px">Everything still to do for the next four months, in order.</p>`;
    let any = false;
    groups.forEach(([name, f]) => {
      const g = rows.filter(f); if (!g.length) return; any = true;
      h += `<div class="mhead">${name}</div>` + g.map(r => `<div class="task"><button class="check" data-act="tdone" data-k="${r.i.key}" data-id="${r.k.id}" aria-label="Done"></button>
        <span class="grow" data-act="open" data-k="${r.i.key}" style="cursor:pointer"><div class="${/^Buy and wrap:/.test(r.k.t) ? "gpriv" : ""}">${esc(r.k.t)}</div><div class="due ${r.d < 0 ? "late" : ""}">${esc(r.i.name)} · ${r.d < 0 ? -r.d + " day" + (r.d === -1 ? "" : "s") + " late" : r.d === 0 ? "due today" : "by " + fmt(r.due)}</div></span></div>`).join("");
    });
    if (!any) h += `<div class="empty">Nothing waiting. Open a celebration to add your own tasks.</div>`;
    return h;
  }

  // ============================================================
  //  MILESTONES
  // ============================================================
  function vMile() {
    const sg = S.ui.seg, segs = [["bd", "Birthdays"], ["an", "Anniversaries"], ["wins", "Life Wins"], ["mem", "Memories"]];
    let h = `<div class="seg">${segs.map(([id, n]) => `<button class="${sg === id ? "on" : ""}" data-act="seg" data-a="${id}">${n}</button>`).join("")}</div>`;
    const up = upcoming(366);
    if (sg === "bd") {
      const l = up.filter(i => i.kind === "bd" || i.kind === "hb");
      h += l.length ? `<div class="card" style="padding:4px 14px">${l.map(i => row(i, { long: true })).join("")}</div>` : `<div class="empty">No birthdays yet. Add a person with a birth date and their birthday appears here.</div>`;
      h += `<button class="btn block" data-act="form" data-a="person">+ Add a person or pet</button>`;
      if (S.family.length) h += `<p class="center" style="margin-top:14px"><button class="link" data-act="tab" data-a="more">Edit your family</button></p>`;
    } else if (sg === "an") {
      const l = up.filter(i => i.kind === "an" || i.kind === "gd");
      h += l.length ? `<div class="card" style="padding:4px 14px">${l.map(i => row(i, { long: true })).join("")}</div>` : `<div class="empty">Add a wedding anniversary, or an adoption or gotcha day for a pet or a child.</div>`;
      h += `<button class="btn block" data-act="form" data-a="anniv">+ Add an anniversary</button><div class="gap"></div><button class="btn ghost block" data-act="form" data-a="person">+ Add an adoption or gotcha day</button>`;
    } else if (sg === "wins") {
      const l = S.wins.slice().sort((a, b) => b.date.localeCompare(a.date));
      h += `<div class="kicker">Tap to log one</div><div class="chips" style="margin-bottom:16px">${WINS.map(x => `<button class="chip" data-act="form" data-a="win" data-type="${x.id}">${icon(x.icon)} ${esc(x.name)}</button>`).join("")}</div>`;
      h += l.length ? l.map(w => { const wt = WINS.find(x => x.id === w.type) || WINS[5], p = personOf(w.who); return `<button class="item card" style="display:flex;border:1px solid var(--line);padding:14px" data-act="form" data-a="win" data-id="${w.id}">
        <span class="badge">${icon(wt.icon)}</span><span class="grow"><div class="t">${esc(w.title || wt.name)}</div><div class="s">${esc(p ? p.name + " · " : "")}${esc(fmtY(parse(w.date)))}</div>${w.note ? `<div class="s" style="margin-top:4px;color:var(--ink)">${esc(w.note)}</div>` : ""}<div class="s" style="margin-top:4px;font-style:italic">Celebrate: ${esc(wt.suggest.join(" · "))}</div></span></button>`; }).join("")
        : `<div class="empty">Graduations, first teeth, first bike rides, big games, a new home. Tap one above and log it so it is never forgotten.</div>`;
    } else {
      const ms = Object.keys(S.ev).filter(k => S.ev[k].mem && S.ev[k].mem.done).map(findInst).filter(Boolean).sort((a, b) => b.date - a.date);
      h += ms.length ? ms.map(i => { const m = S.ev[i.key].mem; return `<button class="item card" style="display:flex;border:1px solid var(--line);padding:14px" data-act="open" data-k="${i.key}"><span class="badge">${icon(i.icon)}</span><span class="grow"><div class="t">${esc(i.name)}</div><div class="s">${esc(fmtY(i.date))}</div><div style="color:var(--gold);letter-spacing:3px;margin-top:2px">${"★".repeat(m.stars || 0)}<span style="color:var(--line)">${"★".repeat(5 - (m.stars || 0))}</span></div>${m.note ? `<div class="s" style="margin-top:2px;color:var(--ink)">${esc(m.note)}</div>` : ""}</span></button>`; }).join("")
        : `<div class="empty">After a celebration, open it and tap “Save this memory”. Your favourite moments collect here.</div>`;
    }
    return h;
  }

  // ============================================================
  //  BUDGET
  // ============================================================
  function vBudget() {
    const y = yearNow(), list = instances(y);
    const rows = list.map(i => { const e = S.ev[i.key]; return e ? { i, plan: num(e.budget), spent: spentOf(e), list: listOf(e) } : null; }).filter(r => r && (r.plan || r.spent || r.list));
    const plan = rows.reduce((s, r) => s + r.plan, 0), spent = rows.reduce((s, r) => s + r.spent, 0);
    let h = yearNav(y) + `<div style="margin:0 0 12px;text-align:center"><button class="btn gold sm" data-act="shopnow">🛒 Shop now: what's left to buy</button></div><div style="margin:0 0 12px;text-align:center"><button class="btn ghost sm" data-act="gblur" aria-pressed="${S.ui.gblur ? "true" : "false"}">🙈 Hide gift names and prices: ${S.ui.gblur ? "On" : "Off"}</button></div>`;
    h += `<div class="row" style="gap:8px;margin-bottom:14px"><div class="stat"><b>${money(plan)}</b><span>Planned</span></div><div class="stat"><b>${money(spent)}</b><span>Spent</span></div><div class="stat"><b style="color:${plan - spent < 0 ? "#9a3b2f" : "inherit"}">${money(plan - spent)}</b><span>Left</span></div></div>`;
    if (!rows.length) return h + `<div class="empty">Open a celebration and set a budget or add priced items to your shopping list. Your yearly picture builds itself here.</div>`;
    const pct = plan ? Math.min(100, Math.round(spent / plan * 100)) : 0;
    h += `<div class="card"><div class="kicker">Year so far</div><div class="bar" style="height:10px"><i style="width:${pct}%"></i></div><div class="small muted" style="margin-top:8px">${plan ? pct + "% of what you planned is spent" : "Set a planned amount on a celebration to track progress"}</div></div>`;
    // by season
    const bySeason = { winter: 0, spring: 0, summer: 0, fall: 0 }; rows.forEach(r => { bySeason[seasonOf(r.i.date.getMonth())] += Math.max(r.spent, 0); });
    const tot = Object.values(bySeason).reduce((a, b) => a + b, 0);
    if (tot > 0) h += `<div class="card"><div class="kicker">Spent by season</div><div style="display:flex;height:16px;border:1px solid var(--line)">${Object.keys(bySeason).filter(k => bySeason[k] > 0).map(k => `<i style="width:${bySeason[k] / tot * 100}%;background:${SEASON_COLOR[k]}"></i>`).join("")}</div>
      <div class="legend" style="margin-top:10px">${Object.keys(bySeason).filter(k => bySeason[k] > 0).map(k => `<span><i style="background:${SEASON_COLOR[k]}"></i>${SEASON_NAME[k]} ${money(bySeason[k])}</span>`).join("")}</div></div>`;
    // the whole year, month by month
    const mon = Array.from({ length: 12 }, () => ({ plan: 0, spent: 0 })); rows.forEach(r => { const m = r.i.date.getMonth(); mon[m].plan += r.plan || r.list; mon[m].spent += Math.max(r.spent, 0); });
    const mm = Math.max.apply(null, mon.map(m => Math.max(m.plan, m.spent))) || 1, CH = 130, MN = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], cw = 340 / 12;
    let ms = `<svg class="bchart" viewBox="0 0 340 ${CH + 34}" width="100%" role="img" aria-label="Spending by month">`;
    mon.forEach((m, n) => { const x = n * cw + 4, w = cw - 8, hp = m.plan / mm * CH, hs = m.spent / mm * CH, col = SEASON_COLOR[seasonOf(n)];
      ms += `<rect x="${x}" y="${(CH + 14 - hp).toFixed(1)}" width="${w}" height="${hp.toFixed(1)}" fill="${col}" fill-opacity=".2"/><rect x="${x}" y="${(CH + 14 - hs).toFixed(1)}" width="${w}" height="${hs.toFixed(1)}" fill="${col}"/>`
        + (m.spent || m.plan ? `<text x="${x + w / 2}" y="${(CH + 11 - Math.max(hp, hs)).toFixed(1)}" font-size="9" text-anchor="middle" style="fill:${T.mute}">${money(m.spent || m.plan).replace(/\.\d+$/, "")}</text>` : "")
        + `<text x="${x + w / 2}" y="${CH + 28}" font-size="11" text-anchor="middle">${MN[n]}</text>`; });
    ms += `<line x1="0" x2="340" y1="${CH + 14}" y2="${CH + 14}" stroke="${T.line}"/></svg>`;
    h += `<div class="card"><div class="kicker">Your year, month by month</div>${ms}<div class="small muted" style="margin-top:6px">Solid: spent. Pale: planned (or your shopping list total). Colours follow the seasons.</div></div>`;
    // per celebration bars
    const mx = Math.max.apply(null, rows.map(r => Math.max(r.plan, r.spent, r.list))) || 1, rh = 50, H = rows.length * rh + 6, W = 340, bw = 300;
    let s = `<svg class="bchart" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Spending by celebration">`;
    rows.forEach((r, n) => {
      const y0 = n * rh + 4, col = SEASON_COLOR[seasonOf(r.i.date.getMonth())];
      s += `<text x="0" y="${y0 + 12}" font-size="13">${esc(r.i.name.length > 26 ? r.i.name.slice(0, 25) + "…" : r.i.name)}</text><text x="${W}" y="${y0 + 12}" font-size="12" text-anchor="end" style="fill:${T.mute}">${money(r.spent)} of ${money(r.plan || r.list)}</text>`
        + `<rect x="0" y="${y0 + 20}" width="${bw}" height="14" fill="none" stroke="${T.line}"/>`
        + `<rect x="0" y="${y0 + 20}" width="${Math.max(0, (r.plan || r.list) / mx * bw).toFixed(1)}" height="14" fill="${col}" fill-opacity=".18"/>`
        + `<rect x="0" y="${y0 + 20}" width="${Math.max(0, r.spent / mx * bw).toFixed(1)}" height="14" fill="${col}"/>`;
    });
    h += `<div class="card"><div class="kicker">By celebration</div>${s}</svg><div class="small muted" style="margin-top:6px">Solid bar: spent. Pale bar: planned (or your shopping list total).</div></div>`;
    h += `<button class="btn ghost block" data-act="csv">Export this year to a spreadsheet</button>`;
    return h;
  }

  // ============================================================
  //  MORE
  // ============================================================
  function vMore() {
    const fam = S.family.slice().sort((a, b) => a.name.localeCompare(b.name));
    let h = `<div class="kicker">Your family</div><div class="card" style="padding:4px 14px">${fam.length ? fam.map(p => `<button class="item" data-act="form" data-a="person" data-id="${p.id}"><span class="badge">${icon(p.kind === "pet" ? "paw" : "cake")}</span><span class="grow"><div class="t">${esc(p.name)}</div><div class="s">${p.kind === "pet" ? "Pet" : p.kind === "child" ? "Child" : "Adult"}${p.born ? " · born " + esc(fmtY(parse(p.born))) : ""}</div></span></button>`).join("") : `<div class="empty">Nobody yet.</div>`}</div>
      <button class="btn block" data-act="form" data-a="person">+ Add a person or pet</button>`;
    h += `<hr class="rule"><div class="kicker">Look</div><div class="swatches">${Object.keys(THEMES).map(id => { const t = THEMES[id]; return `<button class="sw ${S.theme === id ? "on" : ""}" data-act="theme" data-a="${id}"><i style="background:${t.ink}"></i><i style="background:${t.sec}"></i><i style="background:${t.hl}"></i><div style="margin-top:6px">${t.n}</div></button>`; }).join("")}</div>
      <div class="kicker" style="margin-top:22px">Settings</div><div class="card">
      <label class="field"><span>Where you celebrate</span><select data-bind="country"><option value="CA" ${S.country === "CA" ? "selected" : ""}>Canada</option><option value="US" ${S.country === "US" ? "selected" : ""}>United States</option><option value="OT" ${S.country === "OT" ? "selected" : ""}>Somewhere else</option></select></label>
      <label class="field"><span>Your name</span><input class="in" data-bind="me" value="${esc(S.me || "")}" placeholder="Your first name"></label>
      <label class="field"><span>Reminders (iPhone app)</span><select data-bind="lead">${[[-1, "Off"], [0, "On the day"], [1, "1 day before"], [3, "3 days before"], [7, "1 week before"], [14, "2 weeks before"]].map(([v, n]) => `<option value="${v}" ${+S.lead === v ? "selected" : ""}>${n}${v > 0 ? " and on the day" : ""}</option>`).join("")}</select></label>
      <label class="field" style="margin:0"><span>Currency symbol</span><input data-bind="cur" maxlength="3" value="${esc(S.cur)}"></label></div>`;
    h += `<div class="kicker" style="margin-top:22px">Privacy</div><div class="card"><p class="muted small" style="margin:0 0 10px">Everything stays on this phone, encrypted. No account, no cloud, no tracking.</p>
      <p id="lockStatus" class="small" style="margin:0 0 10px">App lock is off.</p>
      <div class="row" style="flex-wrap:wrap;gap:10px"><button class="btn sm" id="lockSet" type="button">Set a PIN</button><button class="btn sm ghost" id="lockOff" type="button" hidden>Turn off</button></div>
      <label id="lockBioRow" style="display:none;gap:10px;align-items:center;margin-top:12px;font-size:14px"><input type="checkbox" id="lockBioToggle"> Also unlock with Face ID or fingerprint</label></div>`;
    h += `<div class="kicker" style="margin-top:22px">Feedback</div><div class="card"><p class="muted small" style="margin:0 0 10px">Loving Naïs, or something not right? Tell us any time. It takes a minute.</p><button class="btn gold block" data-act="form" data-a="review">★ Review Naïs</button></div>`;
    const ay = Object.keys(arch()).sort().reverse(), cy = yearNow();
    h += `<div class="kicker" style="margin-top:22px">Saved years</div><div class="card"><p class="muted small" style="margin:0 0 10px">Keep a year's gifts, prices, menus and plans inside Naïs, so you can look back without saving files on your phone.</p>
      ${ay.map(y => `<div class="task"><button class="item grow" data-act="archopen" data-y="${y}" style="border:0;padding:6px 0"><span class="grow" style="text-align:left"><b>${esc(y)}</b><br><span class="small muted">Saved ${esc(fmt(parse(arch()[y].saved)))}</span></span></button><button class="link danger" data-act="archdel" data-y="${y}" aria-label="Delete ${esc(y)}">✕</button></div>`).join("") || `<p class="small muted" style="margin:0 0 6px">Nothing saved yet.</p>`}
      <button class="btn ghost block" data-act="archnow" style="margin-top:10px">💾 ${arch()[cy] ? "Update" : "Save"} ${cy} in the app</button></div>
    <div class="kicker" style="margin-top:22px">Your data</div><div class="card"><button class="btn ghost block" data-act="csv">Export to a spreadsheet</button><div class="gap"></div>
      <button class="btn ghost block" data-act="backup">Save a backup file</button><div class="gap"></div>
      <label class="btn ghost block" style="cursor:pointer">Restore from a backup<input type="file" accept=".json,application/json" data-bind="restore" hidden></label>
      <p class="center" style="margin:16px 0 0"><button class="link danger" data-act="erase">Erase everything on this phone</button></p></div>`;
    h += `<p class="center muted small" style="margin-top:24px">Naïs · Tier 1<br>A sister app to Noël and Noëma.</p>`;
    return h;
  }

  // ============================================================
  //  CELEBRATION SHEET
  // ============================================================
  let curKey = null;
  function openEvent(key) {
    const i = findInst(key); if (!i) return;
    curKey = key; seed(i); save(); drawEvent(i); const sh = $("#sheet"); sh.classList.add("open"); sh.scrollTop = 0; document.body.classList.add("lock");
  }
  function closeEvent() { curKey = null; $("#sheet").classList.remove("open"); document.body.classList.remove("lock"); render(); }
  function remSection(i, e) {
    const md = remMode(i, e), lead = +S.lead, ui = md === "lead" ? (lead === 7 ? "week" : lead === 1 ? "day" : "") : md;
    const chip = (v, t) => `<button class="chip ${ui === v ? "on" : ""}" data-act="remset" data-v="${v}">${t}</button>`;
    return `<div class="sec"><h3>🔔 Reminders</h3><div class="chips">${chip("week", "A week before")}${chip("day", "A day before")}${chip("both", "Both")}${chip("none", "Off")}</div><p class="small muted" style="margin:8px 0 0">You also get a reminder on the day. They ring at 9am from the iPhone app${md === "lead" && !ui ? ". Right now this follows your app-wide setting in More" : ""}.</p></div>`;
  }
  function drawEvent(i) {
    const e = getEv(i.key), t = today(), diff = dayDiff(i.date, t), d = i.def, sh = $("#sheet"), st = sh.scrollTop;
    const col = SEASON_COLOR[seasonOf(i.date.getMonth())];
    const ideas = (d.ideas || []).concat((e.ideas || []).filter(x => (d.ideas || []).indexOf(x) < 0));
    const plan = num(e.budget), spent = spentOf(e), lst = listOf(e);
    const tasks = e.tasks || [], dn = tasks.filter(x => x.done).length;
    const personal = i.kind !== "cel", mem = e.mem || {};
    sh.innerHTML = `<div class="bar-top"><button class="link" data-act="close">‹ BACK</button><span class="kicker" style="margin:0">${esc(personal ? d.name : SEASON_NAME[seasonOf(i.date.getMonth())])}</span><span style="width:60px"></span></div>
    <div class="body" style="--accent:${col}">
      <div class="ev-head"><span class="big">${icon(i.icon)}</span><h2>${esc(i.name)}</h2>
        <div style="margin-top:8px;font:600 12px var(--head);letter-spacing:.16em;color:var(--gold)">${esc(fmtY(i.date).toUpperCase())}</div>
        <div class="small muted" style="margin-top:4px">${diff === 0 ? "Today" : diff > 0 ? "In " + diff + " day" + (diff === 1 ? "" : "s") : -diff + " day" + (diff === -1 ? "" : "s") + " ago"}${personal ? " · " + esc(i.sub) : ""}</div>
        <p class="about">${esc(d.about)}</p>
        <button class="btn gold sm" data-act="pview" data-v="all" style="margin-top:10px">View, print or save this plan</button></div>
      ${!personal ? `<div class="sec" style="margin-top:8px"><label class="field" style="margin:0"><span>Date (change it if your family does it another day)</span><input type="date" data-bind="evdate" value="${ymd(i.date)}"></label>${e.date ? `<button class="link small" data-act="resetdate" style="margin-top:6px">Back to the usual date</button>` : ""}</div>` : ""}
      ${(d.picks || []).length ? `<div class="sec"><h3>${personal && i.kind === "bd" ? "Their picks" : i.kind === "cel" ? "Their picks" : "Plans"}</h3>${d.picks.map((p, n) => `<label class="field"><span>${esc(p)}</span><input data-bind="pick" data-n="${n}" value="${esc((e.picks || {})[n] || "")}" placeholder="Tap to type"></label>`).join("")}</div>` : ""}
      <div class="sec"><h3>Traditions we'll do</h3><div class="chips">${ideas.map(x => `<button class="chip ${(e.ideas || []).indexOf(x) > -1 ? "on" : ""}" data-act="idea" data-v="${esc(x)}">${esc(x)}</button>`).join("")}<button class="chip add" data-act="myidea">+ My own</button></div></div>
      <div class="sec"><h3 id="taskHead">Checklist${tasks.length ? ` · ${dn}/${tasks.length}` : ""}</h3>
        <div id="taskList">${taskRows(i, e)}</div>
        <div class="row" style="margin-top:12px"><input class="in grow" id="newTask" placeholder="Add a task" enterkeyhint="done"><button class="btn sm" data-act="addtask">Add</button></div>
        <button class="btn gold block" data-act="genplan" style="margin-top:14px">✦ Generate my plan</button>
        <p class="small muted" style="margin:8px 0 0">Your checklist builds itself from your dinner, party theme, guests, cards, gifts, shopping list, budget and traditions, and updates as you change them. Removed a suggested task you want back? Tap the button. Your own tasks and ticks stay.</p></div>
      ${giftSection(i, e)}
      <div class="sec"><h3>Shopping &amp; budget</h3>
        ${(e.items || []).filter(k => k.grp !== "party").map(k => `<div class="task"><button class="check ${k.bought ? "on" : ""}" data-act="bought" data-id="${k.id}" aria-label="Bought"></button><span class="grow ${k.bought ? "done-t" : ""}">${esc(k.name)}</span><input class="in" style="width:84px;padding:8px" data-bind="price" data-id="${k.id}" inputmode="decimal" placeholder="${esc(S.cur)}0" value="${k.price ? esc(k.price) : ""}"><button class="x" data-act="delitem" data-id="${k.id}" aria-label="Remove">×</button></div>`).join("")}
        ${!(e.items || []).filter(k => k.grp !== "party").length && (d.shop || []).length ? `<button class="btn ghost sm" data-act="starter" style="margin:4px 0 12px">Add a starter shopping list</button>` : ""}
        <div class="row" style="margin:12px 0"><input class="in grow" id="newItem" placeholder="Add an item" enterkeyhint="done"><button class="btn sm" data-act="additem">Add</button></div>
        <label class="field"><span>Planned budget</span><input data-bind="budget" inputmode="decimal" value="${plan ? plan : ""}" placeholder="${esc(S.cur)}0"></label>
        <div class="sumrow"><span>Shopping and gifts total</span><b id="sList">${money(lst)}</b></div><div class="kicker" style="margin:14px 0 6px">What I actually spent</div>
        <p class="small muted" style="margin:0 0 8px">Type the real total after you shop. Leave a box empty to use your ticked items instead.</p>
        ${[["food", "Food and groceries", d => tick((e.items || []).filter(x => x.grp !== "party"))], ["party", "Party supplies", d => tick((e.items || []).filter(x => x.grp === "party"))], ["gifts", "Gifts", d => tick(e.gifts)]].map(([k, n, f]) => `<label class="field ${k === "gifts" ? "gpriv" : ""}"><span>${n}</span><input data-bind="actual" data-k="${k}" inputmode="decimal" value="${(e.actual || {})[k] !== undefined && (e.actual || {})[k] !== "" ? esc((e.actual || {})[k]) : ""}" placeholder="${f() ? money(f()) + " from ticked items" : esc(S.cur) + "0"}"></label>`).join("")}
        <div class="sumrow"><span>Spent so far</span><b id="sSpent">${money(spent)}</b></div><div class="sumrow"><span>Left of budget</span><b id="sLeft" style="color:${plan - spent < 0 ? "#9a3b2f" : "inherit"}">${money(plan - spent)}</b></div></div>
      ${partySection(i, e)}
      ${halloweenCards(i)}
      ${menuSection(i, e)}
      ${shopSection(i, e)}
      <div class="sec"><h3>Extra fun</h3><p class="small muted" style="margin:0 0 8px">Plans changed? Trivia, games and printable activities work for any celebration.</p><button class="btn ghost sm" data-act="togames">Open Games &amp; Extras ›</button></div>
      ${cardLink(i, e)}
      ${remSection(i, e)}
      ${guestSection(i, e)}
      <div class="sec"><h3>Notes</h3><textarea class="in" data-bind="notes" placeholder="Recipes, ideas, reminders">${esc(e.notes || "")}</textarea></div>
      <div class="sec"><h3>Memory</h3>${mem.done ? `<p class="small muted" style="margin:0 0 10px">Saved on ${esc(fmtY(parse(mem.on || ymd(t))))}.</p>` : `<p class="small muted" style="margin:0 0 10px">After the day, tell your future self how it went.</p>`}
        <div class="stars" role="group" aria-label="How did it go">${[1, 2, 3, 4, 5].map(n => `<button class="${(mem.stars || 0) >= n ? "on" : ""}" data-act="star" data-n="${n}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}</div>
        <textarea class="in" data-bind="memnote" style="margin-top:10px" placeholder="Best moment, funny thing, what we'd do again">${esc(mem.note || "")}</textarea>
        <button class="btn gold block" data-act="savemem" style="margin-top:10px">${mem.done ? "Update this memory" : "Save this memory"}</button></div>
      <div class="center" style="margin-top:30px">${personal ? `<button class="link small" data-act="editsrc">Edit ${i.kind === "an" ? "this anniversary" : "this person"}</button>&nbsp;&nbsp;&nbsp;` : ""}<button class="link small danger" data-act="resetplan">Clear this plan</button></div>
    </div>`;
    sh.scrollTop = st; gblurPaint(); paintCard();
  }
  const refreshEvent = () => { if (typeof cardEd !== "undefined" && cardEd) { renderOutbox(); return; } const i = curKey && findInst(curKey); if (i) drawEvent(i); };
  function updateSums() {
    const e = getEv(curKey), plan = num(e.budget), spent = spentOf(e);
    const a = $("#sList"), b = $("#sSpent"), c = $("#sLeft");
    if (a) a.textContent = money(listOf(e)); if (b) b.textContent = money(spent);
    if (c) { c.textContent = money(plan - spent); c.style.color = plan - spent < 0 ? "#9a3b2f" : "inherit"; }
  }

  // ============================================================
  //  FORMS (person, anniversary, life win)
  // ============================================================
  let formCtx = null;
  function openForm(kind, id, type) {
    const f = $("#form"); formCtx = { kind, id }; let body = "", title = "";
    if (kind === "person") {
      const p = id ? personOf(id) : { kind: "child" };
      title = id ? "Edit" : "Add a person or pet";
      body = `<label class="field"><span>Name</span><input id="fName" value="${esc(p.name || "")}" placeholder="First name" autocomplete="off"></label>
        <label class="field"><span>Who is this?</span><select id="fKind"><option value="adult" ${p.kind === "adult" ? "selected" : ""}>Adult</option><option value="child" ${p.kind === "child" ? "selected" : ""}>Child</option><option value="pet" ${p.kind === "pet" ? "selected" : ""}>Pet</option></select></label>
        <label class="field"><span>Birthday</span><input id="fBorn" type="date" value="${esc(p.born || "")}"><small class="muted" style="display:block;margin-top:4px">Use the year they were born, so Naïs can show how old they're turning. Not sure? Any past year works.</small></label>
        <label class="field"><span>Adoption or gotcha day (optional)</span><input id="fGot" type="date" value="${esc(p.gotcha || "")}"></label>`;
    } else if (kind === "review") {
      title = "Review Naïs"; formCtx.stars = 0;
      body = `<p class="center" style="margin:0 0 6px">How are you enjoying Naïs?</p>
        <div class="center" id="revStars" style="font-size:40px;letter-spacing:6px;margin-bottom:14px">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="link" data-act="revstar" data-v="${n}" aria-label="${n} star${n > 1 ? "s" : ""}" style="font-size:40px;color:var(--line);padding:0 2px;text-decoration:none">★</button>`).join("")}</div>
        <label class="field"><span>What do you love, or what should be better? (optional)</span><textarea id="fRev" placeholder="Your ideas, a bug, a celebration we're missing…"></textarea></label>
        <label class="field"><span>Your name (optional)</span><input id="fRevName" autocomplete="off" placeholder="First name"></label>
        <p class="small muted">Tapping SEND opens an email to us with your note ready to go. You choose whether to send it. Nothing leaves your phone until you do.</p>`;
    } else if (kind === "anniv") {
      const a = id ? S.anniv.find(x => x.id === id) : {};
      title = id ? "Edit anniversary" : "Add an anniversary";
      body = `<label class="field"><span>Whose anniversary?</span><input id="fName" value="${esc(a.name || "")}" placeholder="Mom &amp; Dad, or Jenn &amp; Sam" autocomplete="off"></label>
        <label class="field"><span>Wedding date</span><input id="fDate" type="date" value="${esc(a.date || "")}"></label>`;
    } else {
      const w = id ? S.wins.find(x => x.id === id) : { type: type || "graduation", date: ymd(today()) };
      title = id ? "Edit life win" : "Log a life win";
      formCtx.type = w.type;
      body = `<div class="field"><span>What happened?</span><div class="chips" id="fTypes">${WINS.map(x => `<button type="button" class="chip ${x.id === w.type ? "on" : ""}" data-act="wintype" data-v="${x.id}">${esc(x.name)}</button>`).join("")}</div></div>
        <div class="field" id="fLevels">${levelChips(w.type)}</div>
        <label class="field"><span>Title (optional)</span><input id="fTitle" value="${esc(w.title || "")}" placeholder="e.g. Rode without training wheels"></label>
        <label class="field"><span>Who</span><select id="fWho"><option value="">Everyone</option>${S.family.map(p => `<option value="${p.id}" ${w.who === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>
        <label class="field"><span>Date</span><input id="fDate" type="date" value="${esc(w.date || "")}"></label>
        <label class="field"><span>Note</span><textarea id="fNote" placeholder="What made it special">${esc(w.note || "")}</textarea></label>`;
    }
    f.innerHTML = `<div class="bar-top"><button class="link" data-act="formx">CANCEL</button><span class="kicker" style="margin:0">${esc(title)}</span><button class="link" data-act="formsave" style="color:var(--gold)">${kind === "review" ? "SEND" : "SAVE"}</button></div>
      <div class="body" style="padding-top:20px">${body}${id && (kind === "person" || kind === "anniv") ? `<button class="btn gold block" style="margin-top:22px" data-act="planperson" data-id="${id}" data-k="${kind}">✦ Plan ${kind === "anniv" ? "this anniversary" : "their celebrations"}</button>` : ""}${id ? `<p class="center" style="margin-top:24px"><button class="link danger" data-act="formdel">Delete</button></p>` : ""}</div>`;
    f.classList.add("open"); f.scrollTop = 0; document.body.classList.add("lock");
  }
  const LEVELS = { graduation: ["Preschool", "Kindergarten", "Grade 5", "Grade 8", "High school", "College or university", "Trade or apprenticeship", "Master's or PhD"] };
  const levelChips = t => LEVELS[t] ? `<span>Which graduation? (tap to fill the title)</span><div class="chips">${LEVELS[t].map(x => `<button type="button" class="chip" data-act="wintitle" data-v="${esc(x + " graduation")}">${esc(x)}</button>`).join("")}</div>` : "";
  function closeForm() { $("#form").classList.remove("open"); formCtx = null; if (!$("#sheet").classList.contains("open")) document.body.classList.remove("lock"); }
  function saveForm() {
    const c = formCtx, v = id => { const el = $("#" + id); return el ? el.value.trim() : ""; };
    if (c.kind === "review") {
      const n = c.stars || 0, msg = v("fRev"), who = v("fRevName");
      if (!n && !msg) { toast("Tap a star or write a few words first."); return; }
      const body = `${n ? "Rating: " + "★".repeat(n) + "☆".repeat(5 - n) + " (" + n + " of 5)\n\n" : ""}${msg || ""}\n\n${who ? "From: " + who + "\n" : ""}App: Naïs`;
      closeForm(); location.href = "mailto:ackermatty@gmail.com?subject=" + encodeURIComponent("Naïs review" + (n ? " (" + n + " stars)" : "")) + "&body=" + encodeURIComponent(body);
      toast("Thank you!"); return;
    }
    if (c.kind === "person") {
      const name = v("fName"); if (!name) { toast("Please add a name."); return; }
      const kind = v("fKind"), rec = { id: c.id || uid(), name, kind, born: v("fBorn"), gotcha: v("fGot") };
      if (c.id) S.family[S.family.findIndex(p => p.id === c.id)] = rec; else S.family.push(rec);
    } else if (c.kind === "anniv") {
      const name = v("fName"), date = v("fDate"); if (!name || !date) { toast("Please add a name and a date."); return; }
      const rec = { id: c.id || uid(), name, date };
      if (c.id) S.anniv[S.anniv.findIndex(a => a.id === c.id)] = rec; else S.anniv.push(rec);
    } else {
      const date = v("fDate") || ymd(today()), rec = { id: c.id || uid(), type: c.type, title: v("fTitle"), who: v("fWho"), date, note: v("fNote") };
      if (c.id) S.wins[S.wins.findIndex(w => w.id === c.id)] = rec; else S.wins.push(rec);
    }
    save(); closeForm(); if (curKey) refreshEvent(); render(); toast("Saved");
  }
  function deleteForm() {
    const c = formCtx; if (!c || !c.id || !confirm("Delete this? This can't be undone.")) return;
    if (c.kind === "person") S.family = S.family.filter(p => p.id !== c.id);
    else if (c.kind === "anniv") S.anniv = S.anniv.filter(a => a.id !== c.id);
    else S.wins = S.wins.filter(w => w.id !== c.id);
    save(); closeForm(); if (curKey && !findInst(curKey)) closeEvent(); else if (curKey) refreshEvent(); render();
  }

  // ============================================================
  //  EXPORT / BACKUP
  // ============================================================
  const cell = v => { let s = String(v == null ? "" : v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  function csv() {
    const y = yearNow(), rows = [["Date", "Celebration", "Planned budget", "Shopping list total", "Spent", "Tasks done", "Tasks total", "Celebrated", "Stars", "Best moment", "Who's joining"]];
    instances(y).forEach(i => { const e = S.ev[i.key] || {}, t = e.tasks || [], m = e.mem || {};
      rows.push([ymd(i.date), i.name, num(e.budget), listOf(e), spentOf(e), t.filter(x => x.done).length, t.length, m.done ? "Yes" : "", m.stars || "", m.note || "", e.who || ""]); });
    return "﻿" + rows.map(r => r.map(cell).join(",")).join("\r\n");
  }
  async function shareFile(text, name, mime) {
    try { const r = await EverNative.share(text, name, mime); toast(r === "shared" ? "Ready to share" : "Saved to your downloads"); }
    catch (e) { if (!/cancel/i.test(String(e && e.message))) toast("Couldn't save the file."); }
  }

  // ============================================================
  //  WELCOME
  // ============================================================
  let wz = { step: 0, name: "", country: "CA", lead: 7, people: [] };
  function wzRead() {
    const g = id => { const e = document.getElementById(id); return e ? e.value : null; };
    if (wz.step === 0) { const v = g("wName"); if (v !== null) wz.name = v.trim(); }
    if (wz.step === 3) { const v = g("wLead"); if (v !== null) wz.lead = +v; }
  }
  function welcome() {
    const w = $("#welcome"), st = wz.step, dots = `<div style="margin:0 0 18px">${[0, 1, 2, 3, 4].map(k => `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 4px;background:${k === st ? "var(--gold)" : "var(--line)"}"></span>`).join("")}</div>`;
    const head = `<div class="kicker" style="color:var(--gold);letter-spacing:.34em">NAÏS</div>`;
    const back = st > 0 && st < 4 ? `<button class="link small" data-act="wback" style="margin-top:12px">‹ Back</button>` : "";
    let b = "";
    if (st === 0) b = `${head}<h1 style="font-size:26px;letter-spacing:.12em;margin:12px 0 8px">WELCOME</h1><p style="color:var(--mute)">A calm place for every birthday, holiday and family milestone. Plans, shopping, cards and memories, kept private on this phone.</p>
      <div class="card" style="text-align:left;margin-top:20px"><label class="field" style="margin:0"><span>What should we call you?</span><input class="in" id="wName" value="${esc(wz.name)}" placeholder="Your first name" autocomplete="given-name"></label></div>
      <button class="btn block" data-act="wnext" style="margin-top:14px">Continue</button>`;
    else if (st === 1) b = `${head}<h1 style="font-size:24px;letter-spacing:.1em;margin:12px 0 8px">WHERE DO YOU CELEBRATE?</h1><p style="color:var(--mute)">This sets the right dates for holidays like Thanksgiving.</p>
      <div class="chips" style="justify-content:center;margin:18px 0">${[["CA", "Canada"], ["US", "United States"], ["OT", "Somewhere else"]].map(([k, n]) => `<button class="chip ${wz.country === k ? "on" : ""}" data-act="wcountry" data-v="${k}">${n}</button>`).join("")}</div>
      <button class="btn block" data-act="wnext">Continue</button>${back}`;
    else if (st === 2) b = `${head}<h1 style="font-size:24px;letter-spacing:.1em;margin:12px 0 8px">WHO DO YOU CELEBRATE?</h1><p style="color:var(--mute)">Add the people and pets in your life with their birthdays. Their celebrations appear in your year. You can add more any time in More.</p>
      ${wz.people.length ? `<div class="chips" style="justify-content:center;margin:14px 0 0">${wz.people.map((p, k) => `<button class="chip on" data-act="wrm" data-n="${k}">${esc(p.name)} ✕</button>`).join("")}</div>` : ""}
      <div class="card" style="text-align:left;margin-top:14px"><label class="field"><span>Name</span><input class="in" id="wpName" placeholder="e.g. Mom, Karma, Aslund"></label>
        <label class="field"><span>Who is this?</span><select id="wpKind"><option value="adult">Adult</option><option value="child">Child</option><option value="pet">Pet</option></select></label>
        <label class="field" style="margin:0 0 10px"><span>Birthday</span><input class="in" type="date" id="wpBorn"><small class="muted" style="display:block;margin-top:4px">Use the year they were born, so Naïs can show their age. Not sure? Any past year works.</small></label><button class="btn ghost sm" data-act="wadd">+ Add this person</button></div>
      <button class="btn block" data-act="wnext" style="margin-top:14px">${wz.people.length ? "Continue" : "Skip for now"}</button>${back}`;
    else if (st === 3) b = `${head}<h1 style="font-size:24px;letter-spacing:.1em;margin:12px 0 8px">REMINDERS</h1><p style="color:var(--mute)">Gentle nudges before each celebration. Birthdays also get a day-before reminder, and Thanksgiving dinners get a cooking countdown you can switch off.</p>
      <div class="card" style="text-align:left;margin-top:18px"><label class="field" style="margin:0"><span>Remind me before each celebration</span><select id="wLead">${[[7, "1 week before"], [3, "3 days before"], [14, "2 weeks before"], [0, "Only on the day"], [-1, "No reminders"]].map(([v, t]) => `<option value="${v}" ${wz.lead === v ? "selected" : ""}>${t}</option>`).join("")}</select></label></div>
      <button class="btn block" data-act="wnext" style="margin-top:14px">Continue</button>${back}`;
    else {
      const up = upcoming(400).slice(0, 3);
      b = `${head}<h1 style="font-size:24px;letter-spacing:.1em;margin:12px 0 8px">${wz.name ? "YOUR YEAR IS READY, " + esc(wz.name.toUpperCase()) : "YOUR YEAR IS READY"}</h1><p style="color:var(--mute)">Here's what's coming up first.</p>
      <div style="text-align:left;margin-top:16px">${up.map(i => `<div class="ob-row"><div class="t"><b>${esc(i.name)}</b><small>${esc(fmtY(i.date))}${i.kind !== "cel" ? " · " + esc(i.sub) : ""}</small></div></div>`).join("")}</div>
      <button class="btn block" data-act="start" style="margin-top:14px">Open my year</button>`;
    }
    w.innerHTML = `<div class="body" style="padding-top:calc(46px + env(safe-area-inset-top));text-align:center">${dots}${b}</div>`;
    w.classList.add("open"); document.body.classList.add("lock"); w.scrollTop = 0;
  }
  function wzApply() { S.country = wz.country; S.lead = wz.lead; if (wz.name) S.me = wz.name; wz.people.forEach(p => { if (!S.family.some(f => f.name === p.name && f.born === p.born)) S.family.push({ id: uid(), name: p.name, kind: p.kind, born: p.born, gotcha: "" }); }); wz.people = []; save(); }

  // ============================================================
  //  EVENTS (clicks and typing)
  // ============================================================
  const A = {
    cardmotion(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.motion = el.dataset.v; save(); refreshEvent(); },
    cardmusic() { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.music = c.music === false; save(); refreshEvent(); toast(c.music ? "Music will play in the video." : "No music in the video."); },
    cardtone(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.tone = el.dataset.v; save(); refreshEvent(); },
    async cardvideo() {
      const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); if (!cardPlayer) return;
      const ov = $("#vidOv"); let url = "";
      const close = () => { ov.classList.remove("open"); ov.innerHTML = ""; if (url) { try { URL.revokeObjectURL(url); } catch (e) {} } };
      ov.classList.add("open");
      ov.innerHTML = `<div class="vo-in"><div class="vo-t">Making your video…</div><div class="vo-bar"><div id="voBar"></div></div><div class="vo-s">About 10 seconds${c.music === false ? "" : ", with music"}. Please keep Naïs open.</div></div>`;
      const t0 = performance.now(), tick = setInterval(() => { const b = $("#voBar"); if (b) b.style.width = Math.min(100, (performance.now() - t0) / 100) + "%"; }, 120);
      let blob;
      const sp0 = cardPlayer.spec, m0 = sp0 && sp0.music; if (sp0) sp0.music = c.music !== false;   // use the Music on/off button, not the preview setting
      try { blob = await cardPlayer.record(10); }
      catch (err) {
        clearInterval(tick);
        ov.innerHTML = `<div class="vo-in"><div class="vo-t">This phone can't make a video here</div><div class="vo-s">You can still send the card as a picture.</div><div class="vo-btns"><button class="btn gold" data-act="vidpic">Share as picture</button><button class="btn ghost light" data-act="vidclose">Close</button></div></div>`;
        window.__vidClose = close; return;
      }
      clearInterval(tick); if (sp0) sp0.music = m0;
      const ext = /mp4/.test(blob.type) ? "mp4" : "webm", name = (c.type === "invite" ? "Nais-invitation." : "Nais-card.") + ext;
      url = URL.createObjectURL(blob);
      const canShare = !!(window.EverNative && EverNative.isNative()) || (navigator.canShare && navigator.canShare({ files: [new File([blob], name, { type: blob.type })] }));
      ov.innerHTML = `<div class="vo-in"><div class="vo-t">Your video is ready</div><video class="vo-v" src="${url}" autoplay loop playsinline controls></video>
        <div class="vo-btns">${canShare ? `<button class="btn gold" data-act="vidshare">Share</button>` : ""}<button class="btn ${canShare ? "ghost light" : "gold"}" data-act="vidsave">Save to my phone</button><button class="btn ghost light" data-act="vidclose">Close</button></div>
        <div class="vo-s">Made on your phone. Nothing is uploaded.</div></div>`;
      window.__vidClose = close;
      window.__vid = { blob, name };
    },
    async vidshare() { const v = window.__vid; if (!v) return; try { const r = await EverNative.shareBlob(v.blob, v.name); if (r === "saved") toast("Saved to your downloads"); } catch (err) { if (!/cancel|abort/i.test(String(err && (err.message || err.name)))) toast("Couldn't share it. Try Save to my phone."); } },
    async vidsave() { const v = window.__vid; if (!v) return; await saveBlobFile(v.blob, v.name); toast("Saved to your downloads"); },
    vidclose() { if (window.__vidClose) window.__vidClose(); window.__vid = null; },
    vidpic() { if (window.__vidClose) window.__vidClose(); A.cardshare(); },
    cardtype(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.type = el.dataset.v; c.face = "play"; save(); refreshEvent(); },
    carddesign(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.design = el.dataset.v; save(); refreshEvent(); },
    cardflip(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.face = el.dataset.v; save(); refreshEvent(); },
    cardidea(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.msg = NC.msgsFor(cardKey(i), c.tone)[+el.dataset.n].replace(/NAME/g, nameFor(i, c)); c.face = "inside"; save(); refreshEvent(); toast("Added to your card ✓"); const cv = $("#cardCv"); if (cv) cv.scrollIntoView({ behavior: "smooth", block: "center" }); },
    async cardshare() {
      const i = findInst(curKey), c = ecardOf(i, getEv(curKey));
      try { const blob = await NC.picture(cardSpec(i, c)); const r = await EverNative.shareBlob(blob, (c.type === "invite" ? "Nais-invitation" : "Nais-card") + ".png"); toast(r === "shared" ? "Ready to share" : "Saved to your downloads"); }
      catch (err) { if (!/cancel|abort/i.test(String(err && (err.message || err.name)))) toast("Couldn't make the picture."); }
    },
    async cardcopy() {
      const i = findInst(curKey), s = cardSpec(i, ecardOf(i, getEv(curKey))); s.music = ecardOf(i, getEv(curKey)).music !== false;   // videos carry the music unless she turns it off
      const t = s.type === "invite" ? [s.head, s.when && "When: " + s.when, s.time && "Time: " + s.time, s.where && "Where: " + s.where, s.rsvp && "Please reply by: " + s.rsvp, s.note, s.from && "From " + s.from].filter(Boolean).join("\n") : [s.to && "Dear " + s.to + ",", s.msg, s.from && "With love, " + s.from].filter(Boolean).join("\n\n");
      try { await navigator.clipboard.writeText(t); toast("Copied"); }
      catch (err) { try { const ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.focus(); ta.select(); const ok = document.execCommand("copy"); ta.remove(); if (!ok) throw 0; toast("Copied"); } catch (e2) { shareFile(t, "Nais-card.txt", "text/plain"); } }
    },
    dpick(el) { const d = edin(getEv(curKey)); d.id = d.id === el.dataset.v ? "" : el.dataset.v; d.off = []; save(); refreshEvent(); },
    dguests(el) { const d = edin(getEv(curKey)); d.guests = Math.max(1, Math.min(20, d.guests + (+el.dataset.a))); save(); refreshEvent(); },
    ddone(el) { edin(getEv(curKey)).doneness = el.dataset.v; save(); refreshEvent(); },
    dgf() { const d = edin(getEv(curKey)); d.gf = !d.gf; save(); refreshEvent(); },
    doff(el) { const d = edin(getEv(curKey)), n = d.off.indexOf(el.dataset.v); if (n > -1) d.off.splice(n, 1); else d.off.push(el.dataset.v); save(); refreshEvent(); },
    dbyo(el) { const d = edin(getEv(curKey)), n = d.byo.indexOf(el.dataset.v); if (n > -1) d.byo.splice(n, 1); else d.byo.push(el.dataset.v); save(); refreshEvent(); },
    gadd() { const inp = $("#newGuest"), v = inp && inp.value.trim(); if (!v) return; const e = getEv(curKey), g = guestsOf(e); v.split(/[,\n]/).map(x => x.trim()).filter(Boolean).forEach(n => g.push({ id: uid(), name: n, n: 1, r: "" })); syncWho(e); save(); refreshEvent(); setTimeout(() => $("#newGuest") && $("#newGuest").focus(), 30); },
    gfam(el) { const e = getEv(curKey), p = personOf(el.dataset.id); if (!p) return; guestsOf(e).push({ id: uid(), name: p.name, n: 1, r: "" }); syncWho(e); save(); refreshEvent(); },
    grsvp(el) { const e = getEv(curKey), x = guestsOf(e).find(k => k.id === el.dataset.id); if (!x) return; x.r = RS_NEXT[x.r || ""]; syncWho(e); save(); refreshEvent(); },
    gsize(el) { const e = getEv(curKey), x = guestsOf(e).find(k => k.id === el.dataset.id); if (!x) return; x.n = (x.n || 1) % 8 + 1; save(); refreshEvent(); },
    gdel(el) { const e = getEv(curKey); e.guests = guestsOf(e).filter(k => k.id !== el.dataset.id); syncWho(e); save(); refreshEvent(); },
    gcount() { const e = getEv(curKey), c = headcount(guestsOf(e)), m = emenu(e); m.gset = true; m.guests = Math.max(1, Math.min(60, c.yes)); const i = findInst(curKey); if (i && menuLive(i, e) && menuOf(i)) rebuildMenu(i, e, false); else { save(); refreshEvent(); } toast("Menu set for " + m.guests); },
    mguests(el) { const e = getEv(curKey), m = emenu(e); m.gset = true; m.guests = Math.max(1, Math.min(60, (+m.guests || 6) + (+el.dataset.a))); const i = findInst(curKey); if (i && menuLive(i, e) && menuOf(i)) rebuildMenu(i, e, false); else { save(); refreshEvent(); } },
    planmenu() { const i = findInst(curKey); if (!i) return; rebuildMenu(i, getEv(curKey), true); },
    dshop() {
      const e = getEv(curKey), d = edin(e), { n } = addDinnerShop(e, d);
      save(); refreshEvent(); toast(n ? `${n} items added` : "Already on your list");
    },
    planme() {
      const i = findInst(curKey); if (!i) return; const e = getEv(curKey), d = edin(e);
      if (!d.id) d.id = "turkey"; d.off = d.off || [];
      if (d.id === "byo" && !(d.byo || []).length) { toast("Pick some dishes first, or choose one of the six dinners."); return; }
      e.items = (e.items || []).filter(x => !(x.src === "dinner" && !x.bought));
      const { tot } = addDinnerShop(e, d);
      if (!num(e.budget) || e.budgetAuto) { e.budget = String(Math.ceil(tot * 1.15 / 10) * 10); e.budgetAuto = true; }
      e.skip = []; genPlan(i); save(); refreshEvent();
      toast(`✦ Planned for ${d.guests}: ${(e.items || []).length} items, about ${money(listOf(e))}`);
    },
    pview(el) { { const ii = findInst(curKey); if (ii && menuOf(ii)) ensureMenuList(ii, getEv(curKey)); } pvKey = curKey; pvMode = el && /^g:/.test(el.dataset.v) ? el.dataset.v : el && el.dataset.v === "all" ? "all" : el && /^act:/.test(el.dataset.v) ? el.dataset.v : el && el.dataset.v === "party" ? "party" : "menu"; drawPview(); const pe = $("#pview"); pe.classList.add("open"); pe.scrollTop = 0; },
    srch() { const el = $("#srch"); el.innerHTML = `<div class="bar-top"><button class="link" data-act="srclose">‹ BACK</button><span class="kicker" style="margin:0">Search</span><span style="width:60px"></span></div><div class="body sr"><div style="margin:14px 0 0"><input id="sq" class="sq" type="search" placeholder="Search celebrations, ideas, recipes, games" autocomplete="off" enterkeyhint="search"></div><div id="sr"></div></div>`; el.classList.add("open"); srDraw(""); setTimeout(() => { const i = $("#sq"); if (i) i.focus(); }, 60); },
    srclose() { $("#srch").classList.remove("open"); },
    srq(el) { const i = $("#sq"); if (i) { i.value = el.dataset.v; srDraw(i.value); } },
    srgo(el) {
      const t = el.dataset.t, v = el.dataset.v; $("#srch").classList.remove("open");
      if (t === "ev") { openEvent(el.dataset.k); }
      else if (t === "tab") { S.ui.tab = v; save(); render(); window.scrollTo(0, 0); }
      else if (t === "quiz") { startQuiz(v); $("#quiz").classList.add("open"); }
      else if (t === "pv") { pvKey = null; pvMode = v; drawPview(); const pe = $("#pview"); pe.classList.add("open"); pe.scrollTop = 0; }
      else if (t === "theme") {
        const bd = instances(yearNow()).filter(x => x.kind === "bd");
        if (!bd.length) { toast("Add a birthday in More first, then pick this theme."); return; }
        const tt = today(), nx = bd.filter(x => x.date >= tt).sort((a, b) => a.date - b.date)[0] || bd[0];
        const p = eparty(getEv(nx.key)); p.id = v; save(); openEvent(nx.key); toast("Opened " + nx.name + " with this theme.");
      }
    },
    remset(el) { const e = getEv(curKey); e.rem = el.dataset.v; save(); refreshEvent(); syncReminders(true); toast(el.dataset.v === "none" ? "Reminders off for this one." : "Reminder set."); },
    cooktoggle() { const d = edin(getEv(curKey)); d.cook = d.cook === false; save(); refreshEvent(); syncReminders(true); toast(d.cook === false ? "Cooking reminders off." : "Cooking reminders on."); },
    outbox() { outRun = null; renderOutbox(); $("#outbox").classList.add("open"); $("#outbox").scrollTop = 0; },
    outclose() { outRun = null; if (cardPlayer) { cardPlayer.stop(); cardPlayer = null; } if (cardEd) { cardEd = null; curKey = cardPrev; cardPrev = null; } $("#outbox").classList.remove("open"); outBadge(); },
    outadd() { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.out = { at: Date.now(), sent: 0, kind: canVid() ? "video" : "picture" }; save(); refreshEvent(); outBadge(); toast("Saved to your Outbox (" + outWait().length + ")."); },
    outrm(el) { const k = el.dataset.k || curKey, ev = S.ev[k]; if (ev && ev.card) ev.card.out = null; save(); outBadge(); if (curKey === k) refreshEvent(); if ($("#outbox").classList.contains("open")) renderOutbox(); },
    outkind(el) { const ev = S.ev[el.dataset.k]; if (!ev || !ev.card || !ev.card.out) return; ev.card.out.kind = (ev.card.out.kind || (canVid() ? "video" : "picture")) === "video" ? "picture" : "video"; save(); renderOutbox(); },
    outmusic(el) { const ev = S.ev[el.dataset.k]; if (!ev || !ev.card) return; ev.card.music = ev.card.music === false; save(); renderOutbox(); toast(ev.card.music ? "Music on for this video." : "Music off for this video."); },
    outpeek(el) { $("#outbox").classList.remove("open"); openEvent(el.dataset.k); setTimeout(() => { const cv = $("#cardCv"); if (cv) cv.scrollIntoView({ block: "center" }); }, 200); },
    outall() { outRun = { q: outWait().map(x => x.k), i: 0 }; renderOutbox(); },
    async outgo(el) { const x = outList().find(y => y.k === outRun.q[outRun.i]); if (!x) return; el.disabled = true; const ok = await outSend(x); el.disabled = false; if (ok) outNext(); },
    outskip() { outNext(); },
    outstop() { outRun = null; renderOutbox(); },
    outclear() { Object.keys(S.ev).forEach(k => { const c = S.ev[k] && S.ev[k].card; if (c && c.out && c.out.sent) c.out = null; }); save(); outBadge(); renderOutbox(); },
    async outvshare() { const v = window.__outV; if (!v) return; try { await EverNative.shareBlob(v.blob, v.name); v.done(true); } catch (err) { if (!/cancel|abort/i.test(String(err && (err.message || err.name)))) toast("Couldn't open the share window. Tap Save to my phone instead."); } },
    async outvsave() { const v = window.__outV; if (!v) return; await saveBlobFile(v.blob, v.name); toast("Saved to your downloads"); setTimeout(() => v.done(true), 600); },
    outvcancel() { const v = window.__outV; if (v) v.done(false); },
    cardedit(el) { cardPrev = curKey; curKey = el.dataset.k; cardEd = curKey; getEv(curKey); const ob = $("#outbox"), wasOpen = ob.classList.contains("open"); renderOutbox(); ob.classList.add("open"); if (!wasOpen) ob.scrollTop = 0; },
    cardback() { if (cardPlayer) { cardPlayer.stop(); cardPlayer = null; } const viaEvent = !!cardPrev; cardEd = null; curKey = cardPrev; cardPrev = null; if (viaEvent) { $("#outbox").classList.remove("open"); refreshEvent(); } else { renderOutbox(); $("#outbox").scrollTop = 0; } outBadge(); },
    cardmore() { S.ui.cardAll = !S.ui.cardAll; save(); renderOutbox(); },
    cardsong(el) { const i = findInst(curKey), c = ecardOf(i, getEv(curKey)); c.song = el.dataset.v; if (c.music === false) c.music = true; save(); refreshEvent(); NC.ready().then(() => setTimeout(() => { if (!cardPlayer || !cardPlayer.spec) return; cardPlayer.stopAudio(); const sp = cardPlayer.spec, was = sp.music; sp.music = true; cardPlayer.startAudio(); sp.music = was; }, 300)); toast("Song chosen for this card ✓"); },
    cardlisten() { if (!cardPlayer) return; if (cardPlayer.audio) { cardPlayer.stopAudio(); return; } const sp = cardPlayer.spec; if (!sp) return; const was = sp.music; sp.music = true; cardPlayer.startAudio(); sp.music = was; },
    cardprint() { const i = findInst(curKey); if (i) printCards([{ i, c: ecardOf(i, getEv(curKey)) }]); },
    cardprintall() { printCards(outList()); },
    gblur() { S.ui.gblur = !S.ui.gblur; save(); gblurPaint(); render(); if (curKey && !cardEd) refreshEvent(); toast(S.ui.gblur ? "Gift names and prices are hidden." : "Gift names and prices are showing."); },
    yview() { pvKey = "year"; pvMode = "year"; drawPview(); const pe = $("#pview"); pe.classList.add("open"); pe.scrollTop = 0; },
    shopnow() { pvKey = "shopnow"; pvMode = "s:now"; drawPview(); const pe = $("#pview"); pe.classList.add("open"); pe.scrollTop = 0; },
    snwin(el) { S.ui.shopAll = el.dataset.v === "1"; save(); drawPview(); },
    snbought(el) { const e = S.ev[el.dataset.k]; if (!e) return; const k = (el.dataset.g === "1" ? e.gifts : e.items || []).find(x => x.id === el.dataset.id); if (k) k.bought = !k.bought; save(); drawPview(); },
    yarch() { const y = yearNow(), had = !!arch()[y]; if (had && !confirm("Replace the saved " + y + " with what you have now?")) return; const prev = pvMode; pvMode = "year"; arch()[y] = { saved: ymd(today()), html: yearDoc({ cal: true, tasks: true, gifts: true, items: true, party: true, menu: true, who: true, notes: true, shop: true, plan: true, rec: true }) }; pvMode = prev; save(); toast(y + " is saved in the app. Find it under More → Saved years."); },
    archopen(el) { pvKey = "arch"; pvMode = "a:" + el.dataset.y; drawPview(); const pe = $("#pview"); pe.classList.add("open"); pe.scrollTop = 0; },
    archdel(el) { const y = el.dataset.y; if (!confirm("Delete the saved " + y + "? This can't be undone.")) return; delete arch()[y]; save(); render(); toast("Deleted"); },
    archnow() { A.yarch(); render(); },
    ysave() { pvKey = "year"; pvMode = "year"; shareFile(menuHtmlFile(null, null), "Nais-year-plan.html", "text/html"); },
    pclose() { $("#pview").classList.remove("open"); },
    popt(el) { pv[el.dataset.v] = !pv[el.dataset.v]; drawPview(); },
    pprint() {
      const pdf = window.EverNative && EverNative.isNative() && EverNative.plugin("NoelPdf");
      if (pdf) {      // iPhone app: make a real PDF on the phone, then open the print screen (Save as PDF is in its share button)
        (async () => {
          try {
            let html = "";
            if (/^s:/.test(pvMode)) html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>.mdoc{font:12pt/1.45 Georgia,serif;color:#111;padding:0 18px}${MDOC_CSS}</style></head><body><div class="mdoc">${shopNowDoc()}</div></body></html>`;
            else if (/^(a|c|g):/.test(pvMode) || pvMode === "year") html = menuHtmlFile(null, null);
            else { const i = findInst(pvKey); html = i ? menuHtmlFile(i, getEv(pvKey)) : ""; }
            if (!html) throw new Error("nothing to print");
            toast("🖨️ Making your PDF…");
            const r = await pdf.make({ docs: [{ html, margin: 0.5 }], fileName: "Nais-plan.pdf" });
            await pdf.print({ uri: r.uri, name: "Naïs" });
          } catch (err) { if (!/cancel/i.test(String(err && err.message))) toast("Couldn't make the PDF. Use Save a copy."); }
        })();
        return;
      }
      document.body.classList.add("printing"); const done = () => document.body.classList.remove("printing"); window.addEventListener("afterprint", done, { once: true }); setTimeout(done, 60000); try { window.print(); } catch (err) { done(); toast("Printing isn't available here. Use Save a copy."); } },
    psave() { if (/^a:/.test(pvMode)) { shareFile(menuHtmlFile(null, null), "Nais-" + pvMode.slice(2) + "-year.html", "text/html"); return; } if (/^c:/.test(pvMode)) { shareFile(menuHtmlFile(null, null), "Nais-cards.html", "text/html"); return; } if (/^g:/.test(pvMode)) { shareFile(menuHtmlFile(null, null), "Nais-" + pvMode.slice(2).replace(":", "-") + ".html", "text/html"); return; } if (pvMode === "year") { shareFile(menuHtmlFile(null, null), "Nais-year-plan.html", "text/html"); return; } const i = findInst(pvKey); if (i) shareFile(menuHtmlFile(i, getEv(pvKey)), pvMode === "all" ? "Nais-plan.html" : pvMode === "party" ? "Nais-party-supplies.html" : /^act:/.test(pvMode) ? "Nais-" + pvMode.slice(4) + ".html" : "Nais-menu.html", "text/html"); },
    dshare() { const i = findInst(curKey); shareFile(menuText(i, getEv(curKey)), "Nais-thanksgiving-menu.txt", "text/plain"); },
    mpick(el) { const m = emenu(getEv(curKey)), v = el.dataset.v, n = m.picks.indexOf(v); if (n > -1) m.picks.splice(n, 1); else m.picks.push(v); const i = findInst(curKey); if (i) rebuildMenu(i, getEv(curKey), false); else { save(); refreshEvent(); } },
    mymenu() { const v = (prompt("Add a dish:") || "").trim(); if (!v) return; const m = emenu(getEv(curKey)); if (m.picks.indexOf(v) < 0) m.picks.push(v); const i = findInst(curKey); if (i) rebuildMenu(i, getEv(curKey), false); else { save(); refreshEvent(); } },
    psearch(el) { const q = el.dataset.q; if (el.dataset.w === "web") { openLink("https://www.google.com/search?q=" + encodeURIComponent(q)); return; } openLink(el.dataset.w === "etsy" ? "https://www.etsy.com/search?q=" + encodeURIComponent(q + " decorations") : "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(q + " ideas")); },
    dpic(el) {
      let q = el.dataset.full || el.dataset.q + (el.dataset.s || " recipe");
      const fix = [[/family photo slideshow/i, "family photo slideshow"], [/photo slideshow/i, "photo slideshow ideas"], [/popcorn (bar|station|board)/i, "popcorn bar party display toppings"], [/paper chain (of|with) family names?|family names? paper chain/i, "paper chain with family"], [/paper chain countdown/i, "paper chain countdown kids"]];
      for (const [re, rep] of fix) if (re.test(q)) { q = rep; break; }
      openLink("https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(q));
    },
    quiz(el) { startQuiz(el.dataset.q); $("#quiz").classList.add("open"); },
    qans(el) { if (!qz || qz.sel !== null) return; const k = +el.dataset.o, it = qz.list[qz.i]; qz.sel = k; if (it.options[k] === it.answer) qz.score++; drawQuiz(); },
    qnext() { if (!qz) return; qz.i++; qz.sel = null; drawQuiz(); $("#quiz").scrollTop = 0; },
    qclose() { $("#quiz").classList.remove("open"); qz = null; render(); },
    togames() { closeEvent(); S.ui.tab = "games"; save(); render(); window.scrollTo(0, 0); },
    async pdf(el) {
      const b64 = (window.NAIS_PDF || {})[el.dataset.p]; if (!b64) { toast("That file isn't available"); return; }
      const bin = atob(b64), u = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k);
      try { const r = await EverNative.shareBlob(new Blob([u], { type: "application/pdf" }), el.dataset.n); toast(r === "shared" ? "Ready to share" : "Saved to your downloads"); }
      catch (err) { if (!/cancel/i.test(String(err && err.message))) toast("Couldn't save the file."); }
    },
    hwplay(el) {
      const c = window.NAIS_HW[+el.dataset.k]; if (!c) return;
      const bin = atob(c.v), u = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k);
      if (hwUrl) URL.revokeObjectURL(hwUrl); hwUrl = URL.createObjectURL(new Blob([u], { type: "video/mp4" }));
      const v = $("#vplay"); v.innerHTML = `<div class="bar-top"><button class="link" data-act="hwclose">‹ BACK</button><span class="kicker" style="margin:0">${esc(c.n)}</span><span style="width:60px"></span></div><div class="body center"><video src="${hwUrl}" autoplay loop playsinline controls style="width:100%;max-width:340px;max-height:68vh;background:#000"></video><p class="small muted" style="margin:10px 0">A sample preview. The full card has no watermark.</p><button class="btn gold block" data-act="hwetsy">Get it on Etsy ›</button></div>`;
      v.classList.add("open");
    },
    hwclose() { const v = $("#vplay"); v.classList.remove("open"); v.innerHTML = ""; if (hwUrl) { URL.revokeObjectURL(hwUrl); hwUrl = null; } },
    hwetsy() { openLink(ETSY_HW); },
    near(el) { openLink(mapUrl(el.dataset.q)); },
    picks2shop() { const e = getEv(curKey); let n = 0; emenu(e).picks.forEach(p => { if (!e.items.some(x => x.name === p)) { e.items.push({ id: uid(), name: p, price: "", bought: false }); n++; } }); save(); refreshEvent(); toast(n ? `${n} added` : "Already on your list"); },
    sharemenu() { const i = findInst(curKey); shareFile(menuText(i, getEv(curKey)), "Nais-menu.txt", "text/plain"); },
    ptheme(el) { const p = eparty(getEv(curKey)); p.id = p.id === el.dataset.v ? "" : el.dataset.v; p.picks = []; save(); refreshEvent(); },
    pall() { const p = eparty(getEv(curKey)); p.all = !p.all; save(); refreshEvent(); },
    ppick(el) { const p = eparty(getEv(curKey)), v = el.dataset.v, n = p.picks.indexOf(v); if (n > -1) p.picks.splice(n, 1); else p.picks.push(v); const i = findInst(curKey), e = getEv(curKey), th = partyOf(i, e); if (i && th && ((th.cake || []).indexOf(v) > -1 || (th.food || []).indexOf(v) > -1)) rebuildMenu(i, e, false); else { save(); refreshEvent(); } },
    ppshop() {
      const i = findInst(curKey), e = getEv(curKey), p = eparty(e), th = partyOf(i, e); if (!th) return;
      const g = menuGuests(i, e); e.items = (e.items || []).filter(x => !((x.src === "party" || x.src === "party-food") && !x.bought));
      let nP = 0;
      const add = (o) => { if (e.items.some(x => x.name === o.name)) return false; e.items.push(Object.assign({ id: uid(), bought: false }, o)); return true; };
      PCATS.forEach(([k]) => (th[k] || []).forEach(x => {
        if (p.picks.indexOf(x) < 0) return;
        if (k === "colours" || k === "cake" || k === "food" || ACTS.some(z => z[1] === x)) return;
        { const label = k === "favours" ? (/goodie/i.test(x) ? `${x} (${g} bags)` : `${x} (${g} favours)`) : /booth/i.test(x) ? "Photo booth (backdrop and props)" : x; if (add({ name: label, price: String(partyEst(k, x, g)), src: "party", grp: "party" })) nP++; }
      }));
      const cols = th.colours.filter(c => p.picks.indexOf(c) > -1);
      if (cols.length && add({ name: `Plates, napkins and cups in ${cols.join(" and ").toLowerCase()}`, price: String(Math.max(10, Math.round(g * 1.2))), src: "party", grp: "party" })) nP++;
      if (!nP) { toast("Tap some decorations, games or favours first"); return; }
      if (!num(e.budget) || e.budgetAuto) { e.budget = String(Math.ceil(listOf(e) * 1.15 / 10) * 10); e.budgetAuto = true; }
      e.skip = []; genPlan(i); save(); refreshEvent();
      toast(`✦ Party supply list ready: ${nP} items`);
      setTimeout(() => { const s = document.getElementById("psup"); if (s) s.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
    },
    pshare() { const i = findInst(curKey), p = eparty(getEv(curKey)), th = partyOf(i, getEv(curKey)); if (!th) return; shareFile([`${i.name} · ${th.name}`, "", ...p.picks.map(x => "• " + x)].join("\n"), "Nais-party-plan.txt", "text/plain"); },
    theme(el) { S.theme = el.dataset.a; applyTheme(S.theme); save(); render(); },
    tab(el) { S.ui.tab = el.dataset.a; save(); render(); window.scrollTo(0, 0); },
    seg(el) { S.ui.seg = el.dataset.a; save(); render(); },
    yr(el) { S.ui.year = yearNow() + (+el.dataset.a); save(); render(); },
    open(el) { openEvent(el.dataset.k); },
    planperson(el) {
      const id = el.dataset.id, k = el.dataset.k;
      const hit = upcoming(900).filter(i => (k === "anniv" ? i.anniv && i.anniv.id === id : i.person && i.person.id === id));
      if (!hit.length) { toast("Add a date first, then tap again."); return; }
      if (hit.length > 1 && k !== "anniv") {
        const f = $("#form"); f.querySelector(".body").innerHTML = `<div class="kicker">Pick a celebration to plan</div>` + hit.slice(0, 6).map(i => `<button class="item" data-act="planopen" data-k="${i.key}"><span class="ico">${icon(i.icon)}</span><span class="grow"><b>${esc(i.name)}</b><br><span class="muted small">${esc(fmt(i.date))} · ${esc(i.sub || "")}</span></span></button>`).join("");
        return;
      }
      closeForm(); openEvent(hit[0].key);
    },
    planopen(el) { closeForm(); openEvent(el.dataset.k); },
    close() { closeEvent(); },
    tdone(el) { const e = getEv(el.dataset.k), k = e.tasks.find(x => x.id === el.dataset.id); if (k) k.done = true; save(); render(); },
    task(el) { const k = getEv(curKey).tasks.find(x => x.id === el.dataset.id); if (k) k.done = !k.done; save(); refreshEvent(); },
    deltask(el) { const e = getEv(curKey), k0 = e.tasks.find(x => x.id === el.dataset.id); if (k0 && k0.auto) (e.skip = e.skip || []).push(k0.auto); e.tasks = e.tasks.filter(x => x.id !== el.dataset.id); save(); refreshEvent(); },
    genplan() { const i = findInst(curKey); if (!i) return; getEv(curKey).skip = []; const n = genPlan(i); if (!n) { toast("Pick a dinner, party theme, guests or traditions first"); return; } refreshEvent(); const tot = (getEv(curKey).tasks || []).length; toast(`✦ Plan updated: ${tot} task${tot === 1 ? "" : "s"} in your checklist`); },
    addtask() { const inp = $("#newTask"), v = inp.value.trim(); if (!v) return; getEv(curKey).tasks.push({ id: uid(), t: v, off: null, done: false }); save(); refreshEvent(); setTimeout(() => $("#newTask") && $("#newTask").focus(), 30); },
    idea(el) { const e = getEv(curKey), v = el.dataset.v, n = e.ideas.indexOf(v); if (n > -1) e.ideas.splice(n, 1); else e.ideas.push(v); save(); refreshEvent(); },
    myidea() { const v = (prompt("Add your own tradition:") || "").trim(); if (!v) return; const e = getEv(curKey); if (e.ideas.indexOf(v) < 0) e.ideas.push(v); save(); refreshEvent(); },
    starter() { const i = findInst(curKey), e = getEv(curKey); e.items = (i.def.shop || []).map(n => ({ id: uid(), name: n, price: "", bought: false })); save(); refreshEvent(); },
    addgift() { const t = $("#newGift").value.trim(); if (!t) { toast("Type the gift idea first"); return; } const pr = $("#newGiftPrice").value.trim(), e = getEv(curKey); (e.gifts = e.gifts || []).push({ id: uid(), to: $("#newGiftTo").value.trim(), t, price: pr === "" ? "" : String(num(pr)), bought: false }); save(); refreshEvent(); setTimeout(() => $("#newGift") && $("#newGift").focus(), 30); },
    gbought(el) { const k = (getEv(curKey).gifts || []).find(x => x.id === el.dataset.id); if (k) k.bought = !k.bought; save(); refreshEvent(); },
    gdel(el) { const e = getEv(curKey); e.gifts = (e.gifts || []).filter(x => x.id !== el.dataset.id); save(); refreshEvent(); },
    additem() { const v = $("#newItem").value.trim(); if (!v) return; getEv(curKey).items.push({ id: uid(), name: v, price: "", bought: false }); save(); refreshEvent(); setTimeout(() => $("#newItem") && $("#newItem").focus(), 30); },
    bought(el) { const k = getEv(curKey).items.find(x => x.id === el.dataset.id); if (k) k.bought = !k.bought; save(); refreshEvent(); },
    delitem(el) { const e = getEv(curKey); e.items = e.items.filter(x => x.id !== el.dataset.id); save(); refreshEvent(); },
    star(el) { const e = getEv(curKey); e.mem = e.mem || {}; e.mem.stars = +el.dataset.n; save(); refreshEvent(); },
    savemem() { const e = getEv(curKey); e.mem = e.mem || {}; e.mem.done = true; e.mem.on = e.mem.on || ymd(today()); save(); refreshEvent(); toast("Memory saved"); },
    resetdate() { delete getEv(curKey).date; save(); const y = +curKey.split("@")[1]; refreshEvent(); render(); },
    resetplan() { if (!confirm("Clear everything you added to this celebration?")) return; delete S.ev[curKey]; save(); seed(findInst(curKey)); refreshEvent(); },
    editsrc() { const i = findInst(curKey); if (!i) return; if (i.kind === "an") openForm("anniv", i.anniv.id); else openForm("person", i.person.id); },
    form(el) { openForm(el.dataset.a, el.dataset.id, el.dataset.type); },
    revstar(el) { const n = +el.dataset.v; if (formCtx) formCtx.stars = n; document.querySelectorAll("#revStars [data-act=revstar]").forEach(b => { b.style.color = +b.dataset.v <= n ? "var(--gold)" : "var(--line)"; }); },
    wintitle(el) { $("#fTitle").value = el.dataset.v; },
    formx() { closeForm(); },
    formsave() { saveForm(); },
    formdel() { deleteForm(); },
    wintype(el) { formCtx.type = el.dataset.v; document.querySelectorAll("#fTypes .chip").forEach(c => c.classList.toggle("on", c.dataset.v === formCtx.type)); $("#fLevels").innerHTML = levelChips(formCtx.type); },
    csv() { shareFile(csv(), `Nais-${yearNow()}.csv`, "text/csv"); },
    backup() { shareFile(JSON.stringify(S), `Nais-backup-${ymd(today())}.json`, "application/json"); },
    erase() {
      if (!confirm("Erase all Naïs data on this phone? This can't be undone.")) return;
      if (!confirm("Really erase everything and start fresh?")) return;
      Object.keys(localStorage).filter(k => k.startsWith("nais_")).forEach(k => localStorage.removeItem(k)); location.reload();
    },
    wnext() { wzRead(); if (wz.step === 2) { const n = $("#wpName"), bn = $("#wpBorn"); if (n && n.value.trim() && !wz.people.some(p => p.name === n.value.trim())) { A.wadd(true); } } wz.step++; if (wz.step === 4) wzApply(); welcome(); },
    wback() { wzRead(); wz.step = Math.max(0, wz.step - 1); welcome(); },
    wcountry(el) { wz.country = el.dataset.v; welcome(); },
    wadd(quiet) { const n = $("#wpName"), k = $("#wpKind"), bn = $("#wpBorn"); if (!n || !n.value.trim()) { if (quiet !== true) toast("Please add a name."); return; } wz.people.push({ name: n.value.trim(), kind: k.value, born: bn.value }); if (quiet !== true) welcome(); },
    wrm(el) { wz.people.splice(+el.dataset.n, 1); welcome(); },
    start() {
      S.ui.welcomed = true; save();
      $("#welcome").classList.remove("open"); document.body.classList.remove("lock"); render(); syncReminders(true);
    }
  };
  document.addEventListener("input", e => { if (e.target && e.target.id === "sq") srDraw(e.target.value); });
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const fn = A[el.dataset.act]; if (fn) { e.preventDefault(); try { fn(el); } catch (err) { console.error(err); } }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    if (e.target.id === "newGiftPrice") { e.preventDefault(); A.addgift(); } else if (e.target.id === "newTask") { e.preventDefault(); A.addtask(); } else if (e.target.id === "newItem") { e.preventDefault(); A.additem(); } else if (e.target.id === "newGuest") { e.preventDefault(); A.gadd(); }
  });
  function onBind(e, finalChange) {
    const el = e.target.closest("[data-bind]"); if (!el) return;
    const b = el.dataset.bind, e2 = curKey && S.ev[curKey] !== undefined ? S.ev[curKey] : null, v = el.value;
    if (b === "who" && e2) e2.who = v;
    else if (b === "notes" && e2) e2.notes = v;
    else if (b.indexOf("cd-") === 0 && e2) {
      const i = findInst(curKey);
      if (i) {
        const c = ecardOf(i, e2); c[b.slice(3)] = v; repaintText();
        if (finalChange) {   // remember addresses so the next card to the same person is filled in
          S.addrBook = S.addrBook || {};
          if (b === "cd-to" && v.trim() && !c.addr && S.addrBook[v.trim().toLowerCase()]) { c.addr = S.addrBook[v.trim().toLowerCase()]; const a = document.querySelector('[data-bind="cd-addr"]'); if (a) a.value = c.addr; }
          if ((b === "cd-to" || b === "cd-addr") && c.to && c.addr) S.addrBook[c.to.trim().toLowerCase()] = c.addr.trim();
        }
      }
    }
    else if (b === "dtime" && e2) { edin(e2).time = v; }
    else if (b === "memnote" && e2) { e2.mem = e2.mem || {}; e2.mem.note = v; }
    else if (b === "pick" && e2) { e2.picks = e2.picks || {}; e2.picks[el.dataset.n] = v; }
    else if (b === "budget" && e2) { e2.budget = num(v); e2.budgetAuto = false; updateSums(); }
    else if (b === "actual" && e2) { e2.actual = e2.actual || {}; e2.actual[el.dataset.k] = String(v).trim() === "" ? "" : num(v); updateSums(); }
    else if (b === "gprice" && e2) { const k = (e2.gifts || []).find(x => x.id === el.dataset.id); if (k) k.price = v.trim() === "" ? "" : String(num(v)); updateSums(); }
    else if (b === "price" && e2) { const k = e2.items.find(x => x.id === el.dataset.id); if (k) k.price = v.trim() === "" ? "" : String(num(v)); updateSums(); }
    else if (!finalChange) return;
    else if (b === "evdate" && e2) { if (v) { e2.date = v; save(); const i = findInst(curKey); if (i) drawEvent(i); return; } }
    else if (b === "country") { S.country = v; save(); render(); toast("Dates updated"); return; }
    else if (b === "me") { S.me = v.trim(); save(); return; }
    else if (b === "lead") { S.lead = +v; save(); syncReminders(true); return; }
    else if (b === "cur") { S.cur = v || "$"; save(); return; }
    else if (b === "restore") {
      const f = el.files && el.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { const o = JSON.parse(r.result); if (!o || o.v !== 1 || !Array.isArray(o.family)) throw 0; if (!confirm("Replace everything in Naïs with this backup?")) return; S = Object.assign(blank(), o); save(); store.flush && store.flush(); toast("Backup restored"); render(); } catch (x) { toast("That file isn't an Naïs backup."); } };
      r.readAsText(f); return;
    }
    save();
  }
  document.addEventListener("input", e => onBind(e, false));
  document.addEventListener("change", e => onBind(e, true));

  // ============================================================
  //  START
  // ============================================================
  async function boot() {
    buildTabs();
    try { await EverVault.ready(); store = EverVault; }
    catch (err) { const mem = {}; store = { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = v; }, flush() {} }; setTimeout(() => toast("This device can't encrypt data, so nothing will be saved."), 800); }
    load(); { const q = /[?&]theme=(\w+)/.exec(location.search); applyTheme(q && THEMES[q[1]] ? q[1] : S.theme); }
    try { await EverLock.check(); } catch (e) { /* lock is optional */ }
    render();
    if (!S.ui.welcomed) welcome();
    syncReminders(false);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { setSeason(); if (!curKey && !$("#form").classList.contains("open")) render(); } });
  }
  window.addEventListener("error", e => { const c = $("#crash"); if (c && !window.__booted) c.hidden = false; });
  boot().then(() => { window.__booted = true; });
})();
