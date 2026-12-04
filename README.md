# Waypoint

A travel map you can install on your phone. Mark countries and European cities you have visited, add trip dates, keep a wish list.

## Files

- `index.html` is the whole app: page, styles and script.
- `manifest.json` gives the app its name, colors and icons.
- `sw.js` is the service worker. It saves the app so it works offline.
- `icons/` holds the app icons.

## Try it on your computer

Open a terminal in this folder and run:

```
ψ
```

Then open http://localhost:8000 in your browser. Service workers do not run when you double-click `index.html` (a `file://` address), so use this command to test installing and offline use.

## Put it online for free

Option A, GitHub Pages:

1. Create a new repository on github.com and upload every file, keeping the `icons` folder.
2. Open Settings, then Pages. Choose the `main` branch and the root folder, then save.
3. After a minute your app is at `https://YOUR-NAME.github.io/REPOSITORY-NAME/`.

Option B, Netlify Drop: drag this whole folder onto app.netlify.com/drop. You get an address straight away.

The address must start with `https://`. Both options do that for you.

## Install it on your phone

- iPhone: open the address in Safari, tap Share, then Add to Home Screen.
- Android: open the address in Chrome, open the menu, then Install app.

## Move your existing data

Your data is saved per web address, so the new address starts empty.

1. On the old Waypoint page, open Backup and restore and press Copy.
2. In the installed app, open Backup and restore, paste the text into the box and press Restore.

The complete city list from GeoNames is not part of the backup. Load the `cities15000.txt` file again in the new app.

## Offline use

Open the app once with internet. The service worker then saves the page, the map outlines and the fonts. After that it opens without internet.

## Changing the app

Edit `index.html`, then change `VERSION` at the top of `sw.js` (for example to `waypoint-v2`) before you upload. Without that, phones keep showing the old saved copy.

## Credits

- Map outlines: jsvectormap (MIT licence).
- City list and populations: GeoNames, https://www.geonames.org (CC BY 4.0).
