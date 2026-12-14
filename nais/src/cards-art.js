(function(){
  const spark = (x, y, r, c) => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${c}"/>`;
  const petalRing = (cx, cy, n, r, w, fill, stroke) => Array.from({ length: n }, (_, i) => `<ellipse cx="${cx}" cy="${cy - r}" rx="${w}" ry="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width=".8"` : ""} transform="rotate(${i * 360 / n} ${cx} ${cy})"/>`).join("");
  const blossom = (x, y, s, fill, ctr) => petalRing(x, y, 5, 6 * s, 4.2 * s, fill) + `<circle cx="${x}" cy="${y}" r="${2.2 * s}" fill="${ctr}"/>`;
  const heartP = (cx, cy, s) => `M${cx} ${cy + .9 * s}C${cx - 1.6 * s} ${cy - .1 * s} ${cx - .9 * s} ${cy - 1.3 * s} ${cx} ${cy - .35 * s}C${cx + .9 * s} ${cy - 1.3 * s} ${cx + 1.6 * s} ${cy - .1 * s} ${cx} ${cy + .9 * s}Z`;
  const leafP = (x, y, len, ang, fill, vein) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0C${len * .5} ${-len * .25} ${len * .5} ${-len * .8} 0 ${-len}C${-len * .5} ${-len * .8} ${-len * .5} ${-len * .25} 0 0Z" fill="${fill}"/><path d="M0 -2L0 ${-len * .85}" stroke="${vein}" stroke-width="1" fill="none"/></g>`;
  const artSpring = () => {
    const pinks = ["#f4a6bd", "#f8c3d2", "#ee8fae"];
    let s = `<path d="M-6 158C36 140 66 118 108 104S172 66 206 40" stroke="#6b4b3a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M70 122C70 104 82 92 96 86M136 88C140 106 154 114 170 116M112 100C108 84 112 70 124 60" stroke="#6b4b3a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    [[30, 130, -50], [58, 118, 40], [88, 108, -20], [124, 96, 60], [150, 80, -40], [176, 58, 30]].forEach(([x, y, a]) => { s += leafP(x, y, 18, a, "#7fae7a", "#4f8052"); });
    [[40, 132, 1.3, 0], [80, 114, 1.1, 1], [112, 100, 1.5, 2], [152, 80, 1.2, 0], [180, 54, 1, 1], [96, 84, 1, 2], [126, 58, 1.1, 0], [166, 116, 1, 1], [70, 90, .9, 2]].forEach(([x, y, k, c]) => { s += blossom(x, y, k, pinks[c], "#f7d96a"); });
    return s + spark(24, 60, 6, "#e8b84a") + spark(172, 160, 5, "#e8b84a") + spark(40, 170, 4, "#f4a6bd");
  };
  const artEaster = () => {
    const eggs = [[56, 124, .9, "#c9b6f0", "#f2c75c", "#ffffff"], [100, 108, 1.1, "#9fdcc4", "#f29aa5", "#ffffff"], [146, 126, .9, "#f8c9a6", "#8fc3ee", "#ffffff"]];
    let s = "";
    eggs.forEach(([x, y, k, base, band, dot], i) => {
      const rx = 26 * k, ry = 34 * k, d = `M${x} ${y - ry}C${x + rx * 1.05} ${y - ry} ${x + rx} ${y + ry * .9} ${x} ${y + ry}C${x - rx} ${y + ry * .9} ${x - rx * 1.05} ${y - ry} ${x} ${y - ry}Z`;
      s += `<clipPath id="eg${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${base}"/><g clip-path="url(#eg${i})"><rect x="${x - rx - 2}" y="${y - 8 * k}" width="${rx * 2 + 4}" height="${9 * k}" fill="${band}"/><path d="M${x - rx - 2} ${y + 14 * k}${Array.from({ length: 8 }, (_, j) => `l${rx / 4} ${j % 2 ? 6 : -6}`).join("")}" stroke="${dot}" stroke-width="2.2" fill="none"/>${[[-10, -22], [8, -26], [0, -14], [-14, 26], [10, 28]].map(([dx, dy]) => `<circle cx="${x + dx * k}" cy="${y + dy * k}" r="${2.2 * k}" fill="${dot}"/>`).join("")}</g><path d="${d}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="1"/>`;
    });
    s += `<path d="M10 176C20 156 24 150 30 176M24 178C32 158 40 152 46 178M150 178C158 160 166 154 172 178M166 178C176 162 184 158 192 178M70 178C76 164 84 160 90 178M104 178C112 162 120 158 126 178" stroke="#6fae6a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 178H200" stroke="#6fae6a" stroke-width="3"/>`;
    return s + spark(30, 50, 6, "#c9b6f0") + spark(172, 60, 7, "#f2c75c") + spark(100, 40, 4, "#9fdcc4");
  };
  const artValentine = () => {
    let s = `<circle cx="100" cy="100" r="86" fill="none" stroke="#e3c27b" stroke-width="1.2"/><circle cx="100" cy="100" r="78" fill="none" stroke="#e3c27b" stroke-width=".6" opacity=".7"/>`;
    s += `<path d="${heartP(100, 100, 52)}" fill="#c4243b"/><path d="M70 82C72 70 84 64 92 70" stroke="#ff8a97" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
    [[38, 48, 11, "#e8828f"], [166, 56, 9, "#e3c27b"], [28, 128, 8, "#e3c27b"], [172, 132, 12, "#e8828f"], [100, 20, 7, "#e3c27b"], [100, 182, 8, "#e8828f"]].forEach(([x, y, k, c]) => { s += `<path d="${heartP(x, y, k)}" fill="${c}"/>`; });
    return s + spark(60, 22, 4, "#e3c27b") + spark(150, 168, 5, "#e3c27b");
  };
  const artSummer = () => {
    let s = "";
    for (let i = 0; i < 14; i++) s += `<path d="M100 74L${96} 38L${104} 38Z" fill="#f7b32b" transform="rotate(${i * 360 / 14} 100 82)"/>`;
    s += `<circle cx="100" cy="82" r="30" fill="#f59e0b"/><circle cx="100" cy="82" r="30" fill="none" stroke="#fde08a" stroke-width="3"/>`;
    [["#2b9bb0", 142, 0], ["#1f7fa0", 156, 14], ["#16678a", 170, 28]].forEach(([c, y, o]) => { s += `<path d="M-4 ${y}C20 ${y - 12} 40 ${y + 12} 64 ${y}S108 ${y - 12} 132 ${y}S176 ${y + 12} 204 ${y}V210H-4Z" fill="${c}" transform="translate(${o ? -o / 2 : 0} 0)"/>`; });
    return s + `<path d="M30 140L60 132L60 140Z" fill="#fff"/><path d="M28 142H64L58 148H34Z" fill="#c4533a"/>` + spark(30, 40, 5, "#fde08a") + spark(172, 50, 6, "#fde08a");
  };
  const artThanks = () => {
    const cols = ["#b5481f", "#e07a1f", "#d9a23a", "#8a4b21", "#c9631f"];
    let s = "";
    for (let i = 0; i < 10; i++) { const a = i * 36, r = 54, x = 100 + r * Math.sin(a * Math.PI / 180), y = 100 - r * Math.cos(a * Math.PI / 180); s += leafP(x, y, 30, a + 70, cols[i % 5], "rgba(60,30,10,.55)"); }
    s += `<ellipse cx="100" cy="112" rx="26" ry="21" fill="#e07a1f"/><path d="M88 94C84 106 84 118 88 130M100 92V132M112 94C116 106 116 118 112 130" stroke="#b5561a" stroke-width="2" fill="none"/><rect x="96" y="82" width="8" height="12" rx="2" fill="#6b4a2a"/><path d="M104 88C112 80 120 82 122 88" stroke="#5f8f45" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return s;
  };
  const artBirthday = () => {
    let s = "";
    [[20, 40, "#f59e0b"], [170, 34, "#38a3c8"], [34, 112, "#e8648c"], [176, 108, "#7bbf6a"], [60, 24, "#7a5cc8"], [140, 22, "#e8648c"], [14, 150, "#38a3c8"], [186, 152, "#f59e0b"]].forEach(([x, y, c], i) => { s += i % 2 ? `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>` : `<rect x="${x - 4}" y="${y - 2}" width="10" height="4" rx="1" fill="${c}" transform="rotate(${i * 25} ${x} ${y})"/>`; });
    s += `<rect x="38" y="132" width="124" height="38" rx="4" fill="#e8a5b5"/><rect x="56" y="102" width="88" height="32" rx="4" fill="#f3c6d0"/><rect x="74" y="76" width="52" height="28" rx="4" fill="#fff"/><rect x="74" y="76" width="52" height="28" rx="4" fill="none" stroke="#e8a5b5" stroke-width="1"/>`;
    s += `<path d="M38 140C50 152 60 140 72 152S94 140 106 152S128 140 140 152S154 142 162 146V132H38Z" fill="#fff"/><path d="M56 110C66 120 74 110 84 120S102 110 112 120S130 110 144 118V102H56Z" fill="#fff"/>`;
    [[88, "#e8648c"], [100, "#38a3c8"], [112, "#f59e0b"]].forEach(([x, c]) => { s += `<rect x="${x - 2.5}" y="56" width="5" height="20" rx="1.5" fill="${c}"/><path d="M${x} 38C${x + 6} 46 ${x + 5} 53 ${x} 54C${x - 5} 53 ${x - 6} 46 ${x} 38Z" fill="#fbbf24"/>`; });
    return s + `<rect x="28" y="168" width="144" height="6" rx="3" fill="#c9b6a0"/>`;
  };
  const artThanksYou = () => {
    let s = "";
    [[60, 74, 90, 188], [100, 52, 100, 188], [142, 76, 110, 188]].forEach(([x, y, bx, by]) => { s += `<path d="M${bx} ${by}C${(x + bx) / 2 + 8} 150 ${(x + bx) / 2 - 6} 110 ${x} ${y + 12}" stroke="#5f8f45" stroke-width="3.2" fill="none" stroke-linecap="round"/>`; });
    s += leafP(80, 150, 24, -55, "#7fae7a", "#4f8052") + leafP(122, 146, 24, 55, "#7fae7a", "#4f8052") + leafP(98, 128, 20, -20, "#6b9f68", "#4f8052");
    s += petalRing(100, 52, 12, 15, 4.4, "#ffffff", "#d8d2c4") + `<circle cx="100" cy="52" r="8" fill="#e8b84a"/>`;
    s += petalRing(60, 74, 10, 12, 3.8, "#f6b9c8", "#e898ae") + `<circle cx="60" cy="74" r="6" fill="#f2d16a"/>`;
    s += petalRing(142, 76, 10, 12, 3.8, "#cdb8f0", "#ad92dc") + `<circle cx="142" cy="76" r="6" fill="#f2d16a"/>`;
    return s + `<path d="M88 168C94 160 106 160 112 168C106 176 94 176 88 168Z" fill="#c9a24a"/><circle cx="100" cy="168" r="4" fill="#e3c27b"/>` + spark(30, 36, 5, "#e8b84a") + spark(172, 34, 6, "#e8b84a") + spark(176, 120, 4, "#e8b84a");
  };
window.NOEL_ART={spring:artSpring,easter:artEaster,valentine:artValentine,summer:artSummer,thanksgiving:artThanks,birthday:artBirthday,thanks:artThanksYou};
})();