# Hanzi Hearth

A cosy spaced-repetition flashcard app for Chinese characters, words and phrases. It installs as an offline app on Android from GitHub Pages.

- **Install:** open https://marielandwehr.github.io/Hanzi-Learning-App/ in Chrome on the phone → ⋮ → *Install app*.
- **Data:** cards, progress and settings are stored only on the phone (browser storage). Use *Add → Backup* to save a backup file, and *Restore from backup* to bring it back.
- **Cards:** `cards.json` holds the bundled cards (`cards` and `phrases`, keyed by id). Cards pasted into the Add tab are saved on the phone and win over bundled cards with the same id.
- **Offline:** `sw.js` caches the app and the fonts. Bump `VERSION` in `sw.js` when the list of app files changes.
