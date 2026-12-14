# Naïs Tier 1 Hub 

Sister app to Noël and Noëma: a private, offline planner for the whole family year.
Built from the Noël code (same encrypted vault, PIN / Face ID lock, native reminders, Capacitor).

- `python3 nais/build.py` writes `nais/index.html` (one file, fonts inside).
- Source is in `nais/src/` (data.js = celebrations, app.js = screens, style.css, vault/lock/native).
- To ship on iPhone: copy `nais/index.html` into `www/` like `scripts/build_www.py` does, use bundle id e.g. `com.naistier1hub.app`, and add an "nais" choice to `.github/workflows/ios.yml` (same pattern as the Noëma step).

Celebrations follow the "Year-Round Family Celebrations" PDF, minus New Year's Day and New Year's Eve.
Christmas is left to Noël.
