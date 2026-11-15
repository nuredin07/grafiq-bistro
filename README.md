# Bistro – digital menu (React + Vite + Tailwind)

    npm install
    npm run dev        # open the printed localhost link in VS Code's browser or your own
    npm run build      # production build in /dist

## Edit the menu
`src/data/menu.js`: prices, names (4 languages), categories, contact texts. Contact details are in `src/App.jsx`.

## Photos
1. **Quick:** click **Edit photos** in the top bar, then **Add photo** on any dish. Saved in that browser only.
2. **Permanent (for everyone):** drop `public/images/<dish-id>.jpg`, e.g. `kuru-fasulye.jpg`, `mercimek-corbasi.jpg`.
   The id is the Turkish name in lower case without accents.
Without a photo, a stylised plate illustration is shown.
