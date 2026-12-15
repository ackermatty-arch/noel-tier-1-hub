/* ============================================================
   💌 NAÏS CARDS: flip e-cards and invitations, drawn on the phone.
   Nothing is uploaded. Share as a picture from the phone's share sheet.
   ============================================================ */
window.NaisCards = (function () {
  "use strict";
  const W = 720, H = 1008;
  const DESIGNS = [
    { id: "spring", name: "Spring Blossom", a: "#F5F9EF", b: "#F5F9EF", ink: "#3F6B4A", acc: "#C4577A", art: 1, sub: "Fresh starts and blooming days" },
    { id: "easter", name: "Easter Eggs", a: "#FBF6EC", b: "#FBF6EC", ink: "#6B5A8A", acc: "#7B5EA7", art: 1, sub: "Hope, joy and new beginnings" },
    { id: "valentine", name: "Valentine", a: "#7A1D33", b: "#4A0F20", ink: "#F3DCB0", acc: "#E3C27B", art: 1, sub: "Warm wishes to you" },
    { id: "summer", name: "Sunny Summer", a: "#FFF3CF", b: "#FFE2A0", ink: "#7A4A10", acc: "#D9701A", art: 1, sub: "Sunshine and good company" },
    { id: "thanksgiving", name: "Autumn Thanks", a: "#3B2616", b: "#3B2616", ink: "#ECD9B0", acc: "#E8A24A", art: 1, sub: "Grateful for you" },
    { id: "birthday", name: "Birthday Cake", a: "#FFF7EE", b: "#FFF7EE", ink: "#6B4A52", acc: "#D6456F", art: 1, sub: "Make a wish" },
    { id: "thanks", name: "Thank You", a: "#EEF3E9", b: "#EEF3E9", ink: "#3F6B4A", acc: "#B08A2E", art: 1, sub: "With gratitude" },
    { id: "plum", name: "Plum", a: "#6B3FA0", b: "#2A1740", ink: "#FFFFFF", acc: "#CDB6EE" },
    { id: "lilac", name: "Lilac", a: "#EFE5FA", b: "#CDB6EE", ink: "#2A1740", acc: "#7B4FB3" },
    { id: "rose", name: "Rose", a: "#FADCE8", b: "#E9A9C6", ink: "#4A1830", acc: "#B04574" },
    { id: "garden", name: "Garden", a: "#E3F0E4", b: "#A9CFAF", ink: "#1E3B27", acc: "#3E7F55" },
    { id: "sky", name: "Sky", a: "#DDEBFA", b: "#9CC4EA", ink: "#1B3350", acc: "#3D75B5" },
    { id: "ivory", name: "Ivory", a: "#FDFBF7", b: "#EFE6D6", ink: "#2A1740", acc: "#7B4FB3" },
    { id: "midnight", name: "Midnight", a: "#2C3E66", b: "#0F1A33", ink: "#FFFFFF", acc: "#B9D2EE" },
    { id: "poppyred", name: "Poppy Red", a: "#B3202A", b: "#4E0B10", ink: "#FFFFFF", acc: "#FFFFFF" },
    { id: "poppyblack", name: "Poppy Black", a: "#2A2A2A", b: "#050505", ink: "#FFFFFF", acc: "#E0343F" },
    { id: "poppywhite", name: "Poppy White", a: "#FFFFFF", b: "#EFEFEF", ink: "#111111", acc: "#C8102E" },
    { id: "berry", name: "Berry", a: "#B03A6F", b: "#4A1030", ink: "#FFFFFF", acc: "#F2BCD3" },
    { id: "meadow", name: "Meadow", a: "#5F8F6B", b: "#23352B", ink: "#FFFFFF", acc: "#D6EBD9" },
    { id: "blush", name: "Blush", a: "#FFF1F4", b: "#F6CFDB", ink: "#4A1830", acc: "#D46FA3" }
  ];
  const HEADS = { remembrance: "Lest We Forget", graduation: "Congratulations, Graduate!", valentines: "Happy Valentine's Day", familyday: "Happy Family Day", stpats: "Happy St. Patrick's Day", easter: "Happy Easter", mothers: "Happy Mother's Day", fathers: "Happy Father's Day", endschool: "Happy Summer!", canadaday: "Happy Canada Day", july4: "Happy Fourth of July", presidents: "Happy Presidents' Day", memorial: "Remembering Together", juneteenth: "Happy Juneteenth", labor: "Happy Labor Day", veterans: "Thank You, Veterans", firstschool: "Happy First Day of School", thanksgiving: "Happy Thanksgiving", halloween: "Happy Halloween", bd: "Happy Birthday", hb: "Happy Half Birthday", an: "Happy Anniversary", gd: "Happy Gotcha Day" };
  const MSGS = {
    valentines: ["You are my favourite person to celebrate with. Happy Valentine's Day!", "Sending you all my love today and always.", "Lucky me, to have you in my life. Happy Valentine's Day.", "Hearts full and smiles wide. Thinking of you today."],
    familyday: ["Wishing you a cozy, happy Family Day together.", "Here's to time with the people who matter most.", "Hope your day is full of games, snacks and laughter."],
    stpats: ["Wishing you a day full of luck and laughter.", "May your day be lucky, bright and a little bit silly.", "Happy St. Patrick's Day to you and yours!"],
    easter: ["Wishing you a bright and beautiful Easter.", "Hoping your Easter is full of sunshine, treats and family.", "Happy Easter! May your day be sweet and your baskets full."],
    mothers: ["Thank you for everything you do. Happy Mother's Day!", "You make the world warmer. I love you.", "Today is all about you. You deserve the best day."],
    fathers: ["Thanks for always being there. Happy Father's Day!", "You're the best, and we love you.", "Hope your day is relaxed, delicious and all yours."],
    graduation: ["Congratulations, graduate! We are so proud of you.", "You did it! Here's to the next chapter.", "So much hard work, and you made it. Congratulations!", "Proud of who you are and everything you've done. Congratulations!"],
    endschool: ["Summer is here! Wishing you a season of fun.", "Congratulations on finishing the school year!", "Sleep in, play out and enjoy every minute."],
    canadaday: ["Happy Canada Day! Wishing you a day in the sunshine.", "Red, white and so grateful for you.", "Enjoy the fireworks and the long summer day."],
    july4: ["Happy Fourth of July! Wishing you a sparkling day with the people you love.", "Red, white, blue and so grateful for you.", "Enjoy the fireworks and the long summer evening."],
    presidents: ["Wishing you a cozy, happy Presidents' Day weekend.", "Enjoy the long weekend with the people you love."],
    memorial: ["Remembering and honouring those who served, today and always.", "Thinking of you this Memorial Day weekend."],
    juneteenth: ["Happy Juneteenth! Wishing you a day of freedom, family and joy.", "Celebrating together today."],
    labor: ["Happy Labor Day! Enjoy the last long weekend of summer.", "You've earned a day of rest and a good barbecue."],
    remembrance: ["Lest we forget. Thank you for your service.", "Remembering with gratitude today and always.", "We will remember them."],
    veterans: ["Thank you for your service. We are so grateful.", "Honouring you today and every day."],
    firstschool: ["Wishing you a wonderful first day. You've got this!", "New year, new adventures. Proud of you.", "Have a great day and make new friends."],
    thanksgiving: ["I'm so grateful for you. Happy Thanksgiving!", "Wishing you a table full of good food and the people you love.", "Thankful for family, friends and days like this.", "Warm wishes for a cozy, delicious Thanksgiving."],
    halloween: ["Wishing you a spooky, sweet and happy Halloween!", "Boo! Hope your night is full of treats.", "Have a fang-tastic Halloween!"],
    bd: ["Happy Birthday, NAME! Wishing you a day as wonderful as you are.", "Another year of you is a gift. Happy Birthday, NAME!", "Cake, candles and a whole lot of love for you today.", "Hope your birthday is everything you wished for."],
    hb: ["Half a year closer to cake! Happy half birthday, NAME.", "Why wait? Celebrating you today, NAME.", "Happy half birthday! Make a little wish."],
    an: ["Happy Anniversary! Here's to many more years.", "Celebrating your love today and every day.", "Congratulations on another beautiful year together."],
    gd: ["Happy Gotcha Day, NAME! So glad you're part of the family.", "The best day was the day you came home.", "Extra treats and belly rubs today!"],
    _: ["Thinking of you and wishing you a happy day.", "Sending you warm wishes and lots of love."]
  };
  const DESIGN_FOR = { remembrance: "poppyblack", veterans: "poppyblack", graduation: "midnight", valentines: "valentine", easter: "easter", thanksgiving: "thanksgiving", bd: "birthday", hb: "birthday", gd: "birthday", an: "valentine", mothers: "spring", endschool: "summer", canadaday: "summer", july4: "summer", presidents: "sky", memorial: "ivory", juneteenth: "summer", labor: "summer", firstschool: "thanks", familyday: "spring" };
  const SONG_OCC = { valentines: "valentine", easter: "easter", thanksgiving: "thanksgiving", bd: "birthday", hb: "birthday", gd: "birthday", an: "valentine", mothers: "spring", endschool: "summer", canadaday: "summer", july4: "summer", presidents: "sky", memorial: "ivory", juneteenth: "summer", labor: "summer", veterans: "ivory", firstschool: "thanks", familyday: "spring", stpats: "spring", halloween: "thanksgiving", fathers: "summer" };
  const songFor = (design, key) => (window.NAIS_SONGS && window.NAIS_SONGS[design] ? design : SONG_OCC[key] || "thanks");
  const b64buf = uri => { const b = atob(uri.split(",")[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
  const designFor = key => DESIGN_FOR[key] || "plum";
  const msgsFor = key => (MSGS[key] || MSGS._).slice();
  const headFor = key => HEADS[key] || "Happy Celebration";

  const FUNNY = {
    remembrance: ["Lest we forget. Thank you."],
    bd: ["Happy Birthday, NAME! You're not old, you're vintage.", "Another year older? Think of it as free upgrades. Happy Birthday, NAME!", "Eat the cake, skip the math. Happy Birthday, NAME!"],
    hb: ["Half a birthday, full-size cake? Let's make it happen, NAME.", "Happy half birthday, NAME! Technically a reason to eat dessert."],
    an: ["Happy Anniversary! Still choosing each other, even on laundry day.", "Congrats on another year of putting up with each other. Cheers!"],
    mothers: ["Happy Mother's Day! Thanks for not returning us.", "You were right about everything. Happy Mother's Day!"],
    fathers: ["Happy Father's Day! Thanks for the dad jokes, and for never running out.", "World's okayest dad? No, you're the best. Happy Father's Day!"],
    thanksgiving: ["Happy Thanksgiving! Eat now, nap later, regret nothing.", "Wishing you stretchy pants and a second plate of pie.", "I'm thankful for you, and for whoever invented stuffing."],
    valentines: ["You had me at \"I'll cook tonight.\" Happy Valentine's Day!", "You're my favourite person to share the last fry with."],
    halloween: ["Happy Halloween! Hope your candy stash is bigger than your guilt.", "Boo! Don't eat all the good chocolate before the kids see it."],
    easter: ["Hop to it! The chocolate won't eat itself. Happy Easter!", "Some bunny loves you. Happy Easter!"],
    canadaday: ["Happy Canada Day! Sorry for being late. Enjoy the fireworks!", "Eh, it's your day. Hope your patio is full of snacks."],
    july4: ["Happy Fourth of July! May your grill be hot and your sparklers be safe.", "Hope your burgers are juicy and your fireworks are loud."],
    presidents: ["Happy Presidents' Day! Nobody remembers why we have the day off, but we're taking it.", "Hope your long weekend involves pie."],
    labor: ["Happy Labor Day! The only day we celebrate work by not doing any.", "Last chance to wear white. Enjoy it!"],
    stpats: ["May the luck of the Irish find you, and may your plans stay green.", "Happy St. Patrick's Day! Wear green and stay lucky."],
    graduation: ["You did it! Now you get to adult. Sorry. Congratulations!", "Congrats, graduate. The real homework starts now.", "All that studying and you still can't find your keys. Proud of you!"],
    endschool: ["Summer is here! Parents, you made it.", "School's out! Time to survive the \"I'm bored\" season."],
    firstschool: ["First day of school: where parents celebrate quietly.", "Back to school! Pack the lunch, find the shoes, breathe."],
    familyday: ["Happy Family Day! Hope the snacks outnumber the arguments.", "A whole day with the family. Wishing you strength and good snacks."],
    gd: ["Happy Gotcha Day, NAME! Still the best decision we ever made. Treats are due.", "Another year of fur everywhere and zero regrets."],
    _: ["Hope your day is great. Or at least full of snacks."]
  };
  const HEART = {
    bd: ["NAME, the world is brighter with you in it. Happy Birthday.", "Wishing you a year full of joy, health and everything you hope for."],
    hb: ["Every day with you is worth celebrating, NAME."],
    an: ["Thank you for every year, every laugh and every hand held.", "My favourite place is wherever you are."],
    mothers: ["Everything good in me started with you. Happy Mother's Day.", "Thank you for your love, your patience and your hugs."],
    fathers: ["You taught me so much just by being you. Happy Father's Day.", "Thank you for always showing up."],
    thanksgiving: ["I'm grateful for your love, your laughter and your place at our table.", "Thankful for the people who make a house a home."],
    valentines: ["My heart is yours today and always.", "Thank you for loving me exactly as I am."],
    halloween: ["Wishing you a night full of wonder and good company."],
    easter: ["Wishing you renewal, joy and time with those you love."],
    canadaday: ["Grateful for this country, and for the people who make it home."],
    july4: ["Grateful for the people who make this country feel like home."],
    memorial: ["Grateful for every sacrifice, and for the people who remember."],
    juneteenth: ["Grateful for freedom, for family, and for this day to celebrate together."],
    remembrance: ["Grateful for your service, and for everything you gave."],
    veterans: ["Grateful for your service, and for everything you gave."],
    stpats: ["Wishing you luck, health and good friends."],
    graduation: ["Watching you grow into this moment has been the joy of my life. I am so proud of you."],
    endschool: ["So proud of how hard you worked this year."],
    firstschool: ["A new beginning. We believe in you."],
    familyday: ["Family is the best thing we have. Thank you for being mine."],
    gd: ["The day you joined us was the day our home felt complete."],
    _: ["Thinking of you with love."]
  };
  const TONES = [["sweet", "Sweet"], ["funny", "Funny"], ["heart", "Heartfelt"]];
  const msgsTone = (key, tone) => { const src = tone === "funny" ? FUNNY : tone === "heart" ? HEART : MSGS; return (src[key] || src._).slice(); };
  const MOTIONS = [["balloons", "Balloons"], ["sparkles", "Sparkles"], ["confetti", "Confetti"], ["hearts", "Hearts"], ["leaves", "Leaves"], ["none", "None"]];
  const EXTRA = [["lucky", "Lucky charms", "stpats"], ["clovers", "Shamrocks", "stpats"], ["coins", "Gold coins", "stpats"],
    ["flowers", "Flowers", "easter mothers an valentines familyday"], ["eggs", "Easter eggs", "easter"], ["fireworks", "Fireworks", "july4 canadaday juneteenth graduation"],
    ["maple", "Maple leaves", "canadaday"], ["usa", "Red, white & blue stars", "july4 memorial veterans presidents labor"], ["poppies", "Poppies", "remembrance veterans memorial"], ["flagsus", "American flags", "veterans july4 memorial presidents labor juneteenth"], ["flagsca", "Canadian flags", "remembrance canadaday"], ["pumpkins", "Pumpkins", "halloween thanksgiving"], ["bats", "Bats", "halloween"],
    ["cupcakes", "Cupcakes", "bd hb"], ["school", "Apples & pencils", "endschool firstschool"]];
  const EXTRA_IDS = {}; EXTRA.forEach(x => EXTRA_IDS[x[0]] = 1);
  const motionsFor = key => MOTIONS.filter(m => !EXTRA_IDS[m[0]]).slice(0, -1).concat(EXTRA.filter(x => x[2].split(" ").indexOf(key) >= 0).map(x => [x[0], x[1]]), [["none", "None"]]);
  const MOTION_FOR = { remembrance: "poppies", veterans: "poppies", graduation: "confetti", bd: "balloons", hb: "balloons", gd: "confetti", an: "hearts", valentines: "hearts", mothers: "hearts", fathers: "balloons", thanksgiving: "leaves", easter: "sparkles", halloween: "sparkles", canadaday: "confetti", july4: "confetti", presidents: "sparkles", memorial: "sparkles", juneteenth: "confetti", labor: "confetti", stpats: "lucky", endschool: "balloons", firstschool: "balloons", familyday: "sparkles" };
  const motionFor = key => MOTION_FOR[key] || "sparkles";
  function flowerShape(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; for (let k = 0; k < 5; k++) { ctx.save(); ctx.rotate(k * 1.2566); ctx.beginPath(); ctx.ellipse(0, -s * .42, s * .26, s * .4, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.fillStyle = "#F6D55C"; ctx.beginPath(); ctx.arc(0, 0, s * .2, 0, 7); ctx.fill(); ctx.restore(); }
  function eggShape(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .3); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, s * .42, s * .56, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = s * .1; ctx.beginPath(); ctx.moveTo(-s * .4, -s * .05); ctx.quadraticCurveTo(0, s * .15, s * .4, -s * .05); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .3, s * .25); ctx.quadraticCurveTo(0, s * .4, s * .3, s * .25); ctx.stroke(); ctx.restore(); }
  function maplePath(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; const P = [[0, -1], [.2, -.5], [.5, -.62], [.42, -.2], [.9, -.3], [.65, .1], [.8, .35], [.3, .3], [.2, .55], [0, .45]]; ctx.beginPath(); P.forEach(([a, b], k) => ctx[k ? "lineTo" : "moveTo"](a * s, b * s)); P.slice().reverse().forEach(([a, b]) => ctx.lineTo(-a * s, b * s)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = s * .1; ctx.beginPath(); ctx.moveTo(0, s * .4); ctx.lineTo(0, s * .95); ctx.stroke(); ctx.restore(); }
  function pumpkinShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * .3); ctx.fillStyle = "#E8872A"; [[-.3, .38], [.3, .38], [0, .42]].forEach(([a, w]) => { ctx.beginPath(); ctx.ellipse(a * s, 0, w * s, .46 * s, 0, 0, 7); ctx.fill(); }); ctx.fillStyle = "#5B8A3C"; ctx.fillRect(-s * .05, -s * .62, s * .1, s * .22); ctx.restore(); }
  function batShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); const fl = Math.sin(rot * 6) * .35; ctx.fillStyle = "#9A78C8"; ctx.beginPath(); ctx.ellipse(0, 0, s * .12, s * .2, 0, 0, 7); ctx.fill(); [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * s * .08, -s * .05); ctx.quadraticCurveTo(d * s * .5, -s * (.5 + fl), d * s * .9, -s * (.1 + fl * .5)); ctx.quadraticCurveTo(d * s * .65, s * .05, d * s * .5, s * .12); ctx.quadraticCurveTo(d * s * .3, s * .02, d * s * .08, s * .2); ctx.fill(); }); ctx.restore(); }
  function cupcakeShape(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * .25); ctx.fillStyle = "#E9C79A"; ctx.beginPath(); ctx.moveTo(-s * .38, 0); ctx.lineTo(s * .38, 0); ctx.lineTo(s * .27, s * .5); ctx.lineTo(-s * .27, s * .5); ctx.closePath(); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -s * .05, s * .4, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.arc(0, -s * .38, s * .22, 0, 7); ctx.fill(); ctx.fillStyle = "#D6334C"; ctx.beginPath(); ctx.arc(0, -s * .62, s * .09, 0, 7); ctx.fill(); ctx.restore(); }
  function appleShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * .3); ctx.fillStyle = "#D6453D"; ctx.beginPath(); ctx.arc(-s * .17, 0, s * .32, 0, 7); ctx.arc(s * .17, 0, s * .32, 0, 7); ctx.fill(); ctx.fillStyle = "#5B8A3C"; ctx.beginPath(); ctx.ellipse(s * .12, -s * .36, s * .16, s * .07, -.6, 0, 7); ctx.fill(); ctx.restore(); }
  function pencilShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .5); ctx.fillStyle = "#F2C230"; ctx.fillRect(-s * .08, -s * .5, s * .16, s * .85); ctx.fillStyle = "#F1D3B0"; ctx.beginPath(); ctx.moveTo(-s * .08, s * .35); ctx.lineTo(s * .08, s * .35); ctx.lineTo(0, s * .55); ctx.fill(); ctx.fillStyle = "#E58AA5"; ctx.fillRect(-s * .08, -s * .6, s * .16, s * .1); ctx.restore(); }
  function burst(ctx, x, y, r, u, col) { ctx.save(); ctx.globalAlpha = Math.max(0, 1 - u * u); ctx.fillStyle = col; for (let k = 0; k < 14; k++) { const a = Math.PI * 2 / 14 * k; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * u, y + Math.sin(a) * r * u + u * u * 30, 5 * (1 - u * .5), 0, 7); ctx.fill(); } ctx.restore(); }
  function poppyShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = "#D6232F"; for (let k = 0; k < 5; k++) { ctx.save(); ctx.rotate(k * 1.2566); ctx.beginPath(); ctx.ellipse(0, -s * .42, s * .36, s * .46, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.fillStyle = "#B01C26"; ctx.beginPath(); ctx.arc(0, 0, s * .3, 0, 7); ctx.fill(); ctx.fillStyle = "#151515"; ctx.beginPath(); ctx.arc(0, 0, s * .16, 0, 7); ctx.fill(); for (let k = 0; k < 8; k++) { ctx.fillRect(Math.cos(k * .785) * s * .24 - 1, Math.sin(k * .785) * s * .24 - 1, 2.4, 2.4); } ctx.restore(); }
  function flagUS(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .25); const w = s * 1.5, h = s; ctx.fillStyle = "#6B5B4B"; ctx.fillRect(-w / 2 - 3, -h / 2, 3, h * 1.5); for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? "#FFFFFF" : "#C8242F"; ctx.fillRect(-w / 2, -h / 2 + k * h / 7, w, h / 7 + .5); } ctx.fillStyle = "#2E4F9A"; ctx.fillRect(-w / 2, -h / 2, w * .42, h * 4 / 7); ctx.fillStyle = "#FFFFFF"; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) ctx.fillRect(-w / 2 + 3 + b * w * .12, -h / 2 + 3 + a * h * .17, 2, 2); ctx.restore(); }
  function flagCA(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .25); const w = s * 1.6, h = s; ctx.fillStyle = "#6B5B4B"; ctx.fillRect(-w / 2 - 3, -h / 2, 3, h * 1.5); ctx.fillStyle = "#D6232F"; ctx.fillRect(-w / 2, -h / 2, w / 4, h); ctx.fillRect(w / 4, -h / 2, w / 4, h); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-w / 4, -h / 2, w / 2, h); maplePath(ctx, 0, -h * .04, h * .32, "#D6232F", 0); ctx.restore(); }
  function cloverShape(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a * s * .42, b * s * .42, s * .42, 0, 7); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, s * .3); ctx.quadraticCurveTo(s * .1, s * .9, s * .5, s * 1.1); ctx.stroke(); ctx.restore(); }
  function coinShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.scale(Math.abs(Math.cos(rot)) * .8 + .2, 1); ctx.fillStyle = "#E3B34A"; ctx.beginPath(); ctx.arc(0, 0, s * .5, 0, 7); ctx.fill(); ctx.strokeStyle = "#B8842A"; ctx.lineWidth = s * .08; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.arc(-s * .14, -s * .14, s * .12, 0, 7); ctx.fill(); ctx.restore(); }
  function horseshoeShape(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .4); ctx.strokeStyle = "#D8B24E"; ctx.lineWidth = s * .2; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(0, 0, s * .45, Math.PI * .85, Math.PI * .15 + Math.PI * 2, false); ctx.stroke(); ctx.restore(); }

  function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function star(ctx, x, y, r) { ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 4 * k - Math.PI / 2, rr = k % 2 ? r * 0.28 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
  function wrap(ctx, text, maxW) {
    const out = [];
    String(text || "").split("\n").forEach(par => {
      let line = ""; par.split(/\s+/).filter(Boolean).forEach(w => { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
      out.push(line);
    });
    return out;
  }
  function fitText(ctx, text, family, weight, style, max, min, maxW, maxH, lh) {
    for (let s = max; s >= min; s -= 2) { ctx.font = `${style} ${weight} ${s}px ${family}`; const lines = wrap(ctx, text, maxW); if (lines.length * s * lh <= maxH) return { size: s, lines }; }
    ctx.font = `${style} ${weight} ${min}px ${family}`; return { size: min, lines: wrap(ctx, text, maxW) };
  }
  const HEAD = "Cinzel, 'Times New Roman', serif", BODY = "Lora, Georgia, serif";
  function base(ctx, d) {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, d.a); g.addColorStop(1, d.b);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = rng(d.id); ctx.fillStyle = d.acc;
    for (let k = 0; k < 30; k++) { const x = r() * W, y = r() * H, s = 6 + r() * 14; ctx.globalAlpha = 0.10 + r() * 0.16; if (k % 3 === 0) star(ctx, x, y, s * 1.3); else { ctx.beginPath(); ctx.arc(x, y, s / 2, 0, 7); ctx.fill(); } }
    ctx.globalAlpha = 0.55; ctx.strokeStyle = d.acc; ctx.lineWidth = 3; ctx.strokeRect(34, 34, W - 68, H - 68); ctx.globalAlpha = 0.3; ctx.lineWidth = 1.5; ctx.strokeRect(48, 48, W - 96, H - 96); ctx.globalAlpha = 1;
  }
  function center(ctx, lines, y, size, lh, color) { ctx.fillStyle = color; ctx.textAlign = "center"; lines.forEach((l, k) => ctx.fillText(l, W / 2, y + k * size * lh)); return y + lines.length * size * lh; }
  const ARTIMG = {};
  function loadArt() {
    const A = window.NOEL_ART || {};
    return Promise.all(Object.keys(A).map(k => ARTIMG[k] ? 0 : new Promise(res => { const i = new Image(); i.onload = () => { ARTIMG[k] = i; res(); }; i.onerror = res; i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="800" height="800">${A[k]()}</svg>`); })));
  }
  function frontArt(ctx, d, s) {
    base(ctx, d); const im = ARTIMG[d.id]; if (im) ctx.drawImage(im, W / 2 - 245, 80, 490, 490);
    ctx.textBaseline = "alphabetic";
    const h = fitText(ctx, s.type === "invite" ? "You're invited" : s.head, HEAD, 600, "normal", 58, 34, 560, 200, 1.2);
    let y = center(ctx, h.lines, 650, h.size, 1.2, d.acc);
    const sub = s.type === "invite" ? s.head : s.to ? "For " + s.to : d.sub;
    if (sub) { const t = fitText(ctx, sub, BODY, 400, "italic", 36, 24, 520, 160, 1.3); center(ctx, t.lines, y + 30, t.size, 1.3, d.ink); }
  }
  function front(ctx, d, s) {
    if (d.art) return frontArt(ctx, d, s);
    base(ctx, d); ctx.fillStyle = d.acc; star(ctx, W / 2, 250, 78); ctx.globalAlpha = 0.5; star(ctx, W / 2 - 120, 300, 26); star(ctx, W / 2 + 125, 215, 20); ctx.globalAlpha = 1;
    ctx.textBaseline = "alphabetic";
    const h = fitText(ctx, s.type === "invite" ? "You're invited" : s.head, HEAD, 600, "normal", 70, 40, 520, 300, 1.2);
    let y = center(ctx, h.lines, 470, h.size, 1.2, d.ink);
    ctx.fillStyle = d.acc; ctx.fillRect(W / 2 - 50, y - 10, 100, 3);
    const sub = s.type === "invite" ? s.head : s.to ? "For " + s.to : "";
    if (sub) { const t = fitText(ctx, sub, BODY, 400, "italic", 40, 26, 500, 200, 1.3); center(ctx, t.lines, y + 50, t.size, 1.3, d.ink); }
  }
  function inside(ctx, d, s) {
    base(ctx, d); ctx.textBaseline = "alphabetic";
    if (s.type === "invite") {
      ctx.font = `600 34px ${HEAD}`; let y = center(ctx, [s.head], 170, 34, 1.2, d.ink) + 20;
      const rows = [["When", s.when], ["Time", s.time], ["Where", s.where], ["Please reply by", s.rsvp]].filter(r => r[1]);
      rows.forEach(r => { const ly = y + 40; ctx.font = `600 22px ${HEAD}`; center(ctx, [r[0].toUpperCase()], ly, 22, 1.2, d.acc); const t = fitText(ctx, r[1], BODY, 400, "normal", 36, 22, 520, 110, 1.25), vy = ly + 12 + t.size; center(ctx, t.lines, vy, t.size, 1.25, d.ink); y = vy + (t.lines.length - 1) * t.size * 1.25 + 16; });
      if (s.note) { const t = fitText(ctx, s.note, BODY, 400, "italic", 30, 20, 520, 150, 1.3); center(ctx, t.lines, y + 50, t.size, 1.3, d.ink); }
      if (s.from) { ctx.font = `italic 400 30px ${BODY}`; center(ctx, ["From " + s.from], H - 100, 30, 1.2, d.ink); }
      return;
    }
    let y = 150;
    if (s.to) { ctx.font = `italic 400 38px ${BODY}`; ctx.textAlign = "center"; y = center(ctx, ["Dear " + s.to + ","], y + 40, 38, 1.2, d.acc); }
    const t = fitText(ctx, s.msg, BODY, 400, "normal", 44, 26, 520, 540, 1.4);
    y = center(ctx, t.lines, Math.max(y + 60, 300), t.size, 1.4, d.ink);
    if (s.from) { ctx.font = `italic 400 36px ${BODY}`; center(ctx, ["With love, " + s.from], H - 110, 36, 1.2, d.ink); }
  }
  async function ready() { try { await loadArt(); await Promise.all([document.fonts.load("600 40px Cinzel"), document.fonts.load("400 30px Lora"), document.fonts.load("italic 400 30px Lora")]); } catch (e) {} }
  function draw(canvas, face, spec) {
    const d = DESIGNS.find(x => x.id === spec.design) || DESIGNS[0];
    canvas.width = W; canvas.height = H; const ctx = canvas.getContext("2d"); ctx.clearRect(0, 0, W, H);
    (face === "inside" ? inside : front)(ctx, d, spec);
  }
  async function picture(spec) {
    await ready();
    const c = document.createElement("canvas"), gap = 40; c.width = W * 2 + gap * 3; c.height = H + gap * 2;
    const ctx = c.getContext("2d"); ctx.fillStyle = "#F7F4FB"; ctx.fillRect(0, 0, c.width, c.height);
    ["front", "inside"].forEach((f, k) => { const t = document.createElement("canvas"); draw(t, f, spec); motif(t.getContext("2d"), DESIGNS.find(x => x.id === spec.design) || DESIGNS[0], spec.motion, 3.4); ctx.save(); ctx.shadowColor = "rgba(42,23,64,.25)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.drawImage(t, gap + k * (W + gap), gap); ctx.restore(); });
    return new Promise(res => c.toBlob(res, "image/png"));
  }

  // ---------- floating motifs and the flip-open player ----------
  const PAL = d => [d.acc, "#D46FA3", "#5FA58A", "#CDB6EE", "#F2A6CB"];
  function balloonShape(ctx, x, y, s, col, sway) {
    ctx.save(); ctx.translate(x, y); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, s * .66); ctx.quadraticCurveTo(sway, s * 1.1, -sway * .6, s * 1.7); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, s * .5, s * .62, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, s * .6); ctx.lineTo(-s * .07, s * .72); ctx.lineTo(s * .07, s * .72); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.beginPath(); ctx.ellipse(-s * .17, -s * .22, s * .08, s * .17, -.5, 0, 7); ctx.fill(); ctx.restore();
  }
  function heartShape(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, s * .35); ctx.bezierCurveTo(-s * .9, -s * .2, -s * .4, -s * .8, 0, -s * .3); ctx.bezierCurveTo(s * .4, -s * .8, s * .9, -s * .2, 0, s * .35); ctx.fill(); ctx.restore(); }
  function leafShape(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * .8, 0, 0, s); ctx.quadraticCurveTo(-s * .8, 0, 0, -s); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -s * .8); ctx.lineTo(0, s * .9); ctx.stroke(); ctx.restore(); }
  const MOTIF_CACHE = {};
  function parts(m, id) { const k = m + id; if (MOTIF_CACHE[k]) return MOTIF_CACHE[k]; const r = rng(k), n = m === "sparkles" ? 22 : m === "confetti" ? 28 : m === "balloons" ? 9 : m === "fireworks" ? 5 : 14, out = []; for (let i = 0; i < n; i++) out.push({ x: 50 + r() * (W - 100), o: r(), sp: 45 + r() * 55, s: 0.6 + r() * 0.8, ph: r() * 6.28, c: Math.floor(r() * 5), y: r() * H }); return (MOTIF_CACHE[k] = out); }
  function motif(ctx, d, m, t) {
    if (!m || m === "none") return; const pal = PAL(d), P = parts(m, d.id), cyc = H + 320;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    P.forEach(p => {
      const col = pal[p.c % pal.length], rise = H + 160 - ((t * p.sp + p.o * cyc) % cyc), fall = -160 + ((t * p.sp * 0.9 + p.o * cyc) % cyc), sw = Math.sin(t * 1.3 + p.ph);
      if (m === "balloons") balloonShape(ctx, p.x + sw * 18, rise, 52 * p.s + 20, col, sw * 14);
      else if (m === "hearts") { ctx.globalAlpha = .85; heartShape(ctx, p.x + sw * 22, rise, 26 * p.s + 10, col, sw * .3); ctx.globalAlpha = 1; }
      else if (m === "leaves") leafShape(ctx, p.x + sw * 40, fall, 26 * p.s + 14, pal[[0, 2, 1, 3, 0][p.c]], t * (.6 + p.o) + p.ph);
      else if (m === "flowers") flowerShape(ctx, p.x + sw * 30, fall, 24 * p.s + 20, ["#F2A6CB", "#CDB6EE", "#F6D55C", "#FFFFFF", "#F28B82"][p.c % 5], t * (.4 + p.o) + p.ph);
      else if (m === "eggs") eggShape(ctx, p.x + sw * 24, fall, 40 * p.s + 24, ["#F2A6CB", "#CDB6EE", "#9ED8C0", "#F6D55C", "#9CC8F0"][p.c % 5], t + p.ph);
      else if (m === "maple") maplePath(ctx, p.x + sw * 40, fall, 24 * p.s + 14, "#D52B1E", t * (.6 + p.o) + p.ph);
      else if (m === "poppies") poppyShape(ctx, p.x + sw * 26, fall, 20 * p.s + 20, t * (.4 + p.o) + p.ph);
      else if (m === "flagsus") flagUS(ctx, p.x + sw * 22, fall, 20 * p.s + 20, Math.sin(t + p.ph));
      else if (m === "flagsca") flagCA(ctx, p.x + sw * 22, fall, 20 * p.s + 20, Math.sin(t + p.ph));
      else if (m === "usa") { ctx.save(); ctx.translate(p.x + sw * 30, fall); ctx.rotate(t * (.8 + p.o) + p.ph); ctx.fillStyle = ["#D6333F", "#FFFFFF", "#3C6DC5"][p.c % 3]; star(ctx, 0, 0, 14 * p.s + 12); ctx.restore(); }
      else if (m === "pumpkins") pumpkinShape(ctx, p.x + sw * 24, fall, 40 * p.s + 24, t + p.ph);
      else if (m === "bats") batShape(ctx, p.x + sw * 50, fall * .9 + sw * 20, 34 * p.s + 24, t + p.ph);
      else if (m === "cupcakes") cupcakeShape(ctx, p.x + sw * 24, fall, 40 * p.s + 24, ["#F2A6CB", "#CDB6EE", "#9ED8C0", "#FFE3A3", "#9CC8F0"][p.c % 5], t + p.ph);
      else if (m === "school") { if (p.c % 2) appleShape(ctx, p.x + sw * 26, fall, 40 * p.s + 26, t + p.ph); else pencilShape(ctx, p.x + sw * 26, fall, 50 * p.s + 30, t + p.ph); }
      else if (m === "fireworks") burst(ctx, p.x, 120 + p.y * .6, 90 + 70 * p.s, (t * .35 + p.o) % 1, ["#F6D55C", "#F2A6CB", "#9CC8F0", "#FFFFFF", "#F28B82"][p.c % 5]);
      else if (m === "clovers") cloverShape(ctx, p.x + sw * 30, fall, 22 * p.s + 18, ["#2E8B57", "#3FA66B", "#8ED1A0", "#1F6F45"][p.c % 4], t * (.5 + p.o) + p.ph);
      else if (m === "coins") coinShape(ctx, p.x + sw * 24, fall, 34 * p.s + 24, t * (1.5 + p.o * 2) + p.ph);
      else if (m === "lucky") { const k = p.c % 3, sz = 22 * p.s + 18; if (k === 0) cloverShape(ctx, p.x + sw * 30, fall, sz, ["#2E8B57", "#3FA66B", "#8ED1A0"][p.c % 3], t * (.5 + p.o) + p.ph); else if (k === 1) coinShape(ctx, p.x + sw * 24, fall, sz + 10, t * (1.5 + p.o * 2) + p.ph); else horseshoeShape(ctx, p.x + sw * 24, fall, sz + 14, t + p.ph); }
      else if (m === "confetti") { ctx.save(); ctx.translate(p.x + sw * 26, fall); ctx.rotate(t * (1 + p.o * 3) + p.ph); ctx.fillStyle = col; ctx.fillRect(-6, -10, 12, 20 * p.s); ctx.restore(); }
      else { const al = .15 + .85 * (.5 + .5 * Math.sin(t * 2.2 + p.ph)); ctx.globalAlpha = al; ctx.fillStyle = p.c % 2 ? "#FFFFFF" : d.acc; star(ctx, p.x, p.y, 10 + 18 * p.s); ctx.globalAlpha = 1; }
    });
    ctx.restore();
  }
  const LOOP = 10, T1 = 1.6, T2 = 2.6;
  function Player(canvas) {
    this.cv = canvas; canvas.width = W; canvas.height = H; this.ctx = canvas.getContext("2d");
    this.mode = "anim"; this.face = "front"; this.t0 = performance.now(); this.raf = 0; this.spec = null; this.f = document.createElement("canvas"); this.i = document.createElement("canvas");
    const self = this; this.tick = now => { self.frame((now - self.t0) / 1000); self.raf = requestAnimationFrame(self.tick); };
  }
  Player.prototype.set = function (spec) { if (this.audio && this.audio._k !== spec.song) this.stopAudio(); this.spec = spec; draw(this.f, "front", spec); draw(this.i, "inside", spec); };
  Player.prototype.startAudio = function () {
    const s = this.spec, uri = s && s.music && window.NAIS_SONGS && window.NAIS_SONGS[s.song]; if (!uri) return;
    try { if (!this.audio) { this.audio = new Audio(uri); this.audio._k = s.song; this.audio.loop = true; this.audio.volume = .8; } this.audio.currentTime = 0; const p = this.audio.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  };
  Player.prototype.stopAudio = function () { if (this.audio) { try { this.audio.pause(); } catch (e) {} this.audio = null; } };
  Player.prototype.play = function (silent) { this.mode = "anim"; this.t0 = performance.now(); if (!silent) this.startAudio(); this.start(); };
  Player.prototype.show = function (face) { this.stopAudio(); this.mode = "still"; this.face = face; this.start(); };
  Player.prototype.start = function () { if (!this.raf) this.raf = requestAnimationFrame(this.tick); };
  Player.prototype.stop = function () { cancelAnimationFrame(this.raf); this.raf = 0; this.stopAudio(); };
  Player.prototype.frame = function (t) {
    if (!this.spec) return; const ctx = this.ctx, d = DESIGNS.find(x => x.id === this.spec.design) || DESIGNS[0]; ctx.clearRect(0, 0, W, H);
    if (this.mode === "still") ctx.drawImage(this.face === "inside" ? this.i : this.f, 0, 0);
    else {
      const tt = t % LOOP;
      if (tt < T1) ctx.drawImage(this.f, 0, 0);
      else if (tt < T2) { const p = (tt - T1) / (T2 - T1), e = p * p * (3 - 2 * p); ctx.drawImage(this.i, 0, 0); if (e < .5) { const sx = 1 - 2 * e; ctx.save(); ctx.scale(sx, 1); ctx.drawImage(this.f, 0, 0); ctx.fillStyle = `rgba(0,0,0,${.45 * e * 2})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(W * sx, 0, 14, H); } }
      else ctx.drawImage(this.i, 0, 0);
    }
    motif(ctx, d, this.spec.motion, t);
  };
  // one shared sound engine: made and woken inside the first tap, then reused for every video
  let _ac = null;
  function sharedAC() { if (!_ac) { const AC = window.AudioContext || window.webkitAudioContext; try { _ac = AC ? new AC() : null; } catch (e) { _ac = null; } } return _ac; }
  function wakeAC() {
    const ac = sharedAC(); if (!ac) return;
    try { if (ac.state !== "running") ac.resume(); const b = ac.createBuffer(1, 1, 22050), s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(0); } catch (e) {}
  }
  ["touchstart", "touchend", "click"].forEach(ev => document.addEventListener(ev, wakeAC, { capture: true, passive: true }));
  // record the flip-open animation from the preview canvas (MP4 where the phone allows it, else WebM)
  Player.prototype.record = async function (secs) {
    const self = this, wantMusic = !!(this.spec && this.spec.music), aac = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=h264,aac"],
      types = wantMusic ? aac.concat(["video/webm;codecs=vp9,opus", "video/webm;codecs=vp9", "video/webm", "video/mp4"]) : ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"],   // sound needs AAC inside an MP4, or phones say "codec not supported"
      mt = window.MediaRecorder && types.find(x => MediaRecorder.isTypeSupported(x));
    if (!mt || !this.cv.captureStream) throw new Error("no video");
    const ac = sharedAC();      // one sound engine, woken by the first tap anywhere, so the phone always allows sound
    if (ac && ac.state !== "running") { try { await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 800))]); } catch (e) {} }
    this.stopAudio(); const stream = this.cv.captureStream(30), prev = { mode: this.mode, face: this.face }; let src = null, gain = null;
    const uri = this.spec && this.spec.music && window.NAIS_SONGS && window.NAIS_SONGS[this.spec.song];
    if (ac && uri) {
      try {
        const raw = b64buf(uri), buf = await new Promise((res, rej) => { const p = ac.decodeAudioData(raw, res, rej); if (p && p.then) p.then(res, rej); });
        const dest = ac.createMediaStreamDestination(); src = ac.createBufferSource(); src.buffer = buf; gain = ac.createGain(); src.connect(gain).connect(dest);
        dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));
      } catch (e) { src = null; }      // no music is better than no video
    }
    return new Promise((res, rej) => {
      const chunks = [], rec = new MediaRecorder(stream, { mimeType: mt, videoBitsPerSecond: 4e6 });
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onerror = e => rej(e.error || new Error("record"));
      rec.onstop = () => { try { if (src) { src.stop(); src.disconnect(); } } catch (e) {} if (prev.mode === "still") self.show(prev.face); res(new Blob(chunks, { type: mt.split(";")[0] })); };
      this.play(true); rec.start(250);
      if (src) { gain.gain.setValueAtTime(1, ac.currentTime + secs - 1.2); gain.gain.linearRampToValueAtTime(0, ac.currentTime + secs); src.start(); }
      setTimeout(() => rec.stop(), secs * 1000);
    });
  };
  return { DESIGNS, TONES, MOTIONS, designFor, songFor, msgsFor: (k, tone) => msgsTone(k, tone || "sweet"), motionFor, motionsFor, headFor, draw, picture, ready, Player };
})();
