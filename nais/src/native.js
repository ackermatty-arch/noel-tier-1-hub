/* ============================================================
   📱 NAÏS NATIVE: iPhone app extras (does nothing in a browser)
   - Celebration reminders become phone notifications, scheduled on
     the phone itself. Nothing is sent anywhere.
   - Share sheet for backups and spreadsheet exports.
   ============================================================ */
(function () {
  "use strict";
  const plugins = {};
  function isNative() { const C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform()); }
  function plugin(name) {
    if (!isNative()) return null;
    if (plugins[name]) return plugins[name];
    const C = window.Capacitor, reg = (window.capacitorExports && window.capacitorExports.registerPlugin) || C.registerPlugin;
    plugins[name] = reg ? reg(name) : (C.Plugins && C.Plugins[name]) || null;
    return plugins[name];
  }
  const LN = () => plugin("LocalNotifications");
  const BASE = 7000, MAX = 60;   // iPhone keeps at most 64 pending reminders

  async function allowed(ask) {
    const ln = LN(); if (!ln) return false;
    try {
      let p = await ln.checkPermissions();
      if (ask && (p.display === "prompt" || p.display === "prompt-with-rationale")) p = await ln.requestPermissions();
      return p.display === "granted";
    } catch (e) { return false; }
  }
  let queue = Promise.resolve();
  const Native = {
    isNative,
    plugin,
    // replaces every Naïs reminder with this list of { t (ms), title, body }
    syncReminders(items, ask) {
      if (!isNative()) return;
      queue = queue.then(async () => {
        const ln = LN(); if (!ln) return;
        try {
          const { notifications } = await ln.getPending();
          const ids = (notifications || []).filter(n => n.id >= BASE && n.id < BASE + 100).map(n => ({ id: n.id }));
          if (ids.length) await ln.cancel({ notifications: ids });
        } catch (e) { /* nothing pending */ }
        const fut = items.filter(x => x.t > Date.now() + 1000).sort((a, b) => a.t - b.t), list = fut.filter(x => x.pri).concat(fut.filter(x => !x.pri)).slice(0, MAX).sort((a, b) => a.t - b.t);
        if (!list.length || !(await allowed(ask))) return;
        await ln.schedule({ notifications: list.map((x, i) => ({ id: BASE + i, title: x.title, body: x.body || "", schedule: { at: new Date(x.t), allowWhileIdle: true } })) });
      }).catch(() => {});
    },
    // phone share sheet (iPhone app), else the browser's, else a download
    async shareBlob(blob, name) {
      const fs = plugin("Filesystem"), sh = plugin("Share");
      if (fs && sh) {
        const data = await new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
        const { uri } = await fs.writeFile({ path: name, data, directory: "CACHE" });
        await sh.share({ title: name, files: [uri] });
        return "shared";
      }
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return "shared"; }
      const dataUrl = await new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => res(""); r.readAsDataURL(blob); });
      const a = document.createElement("a");
      a.href = dataUrl || URL.createObjectURL(blob);
      a.download = name; document.body.appendChild(a); a.click(); a.remove();
      return "saved";
    },
    async share(text, name, mime) {
      const fs = plugin("Filesystem"), sh = plugin("Share");
      if (fs && sh) {
        const { uri } = await fs.writeFile({ path: name, data: text, directory: "CACHE", encoding: "utf8" });
        await sh.share({ title: name, files: [uri] });
        return "shared";
      }
      const blob = new Blob([text], { type: mime || "text/plain" });
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      return "saved";
    }
  };
  window.EverNative = Native;
})();
