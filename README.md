# Tank Mini battery guide

A single page about the power management that the Unihertz Tank Mini ships on top of Android 13,
and how to turn all of it off over adb.

Published at https://venus-fire.github.io/tank-mini-battery/

## What the page covers

The Tank runs an Agold/Agui vendor layer that adds a second power manager beside Android's own.
Four things block background apps, and the Settings app exposes none of them:

1. A vendor Battery Saver, setting `background_power_saving_enable` in the system namespace.
2. App standby buckets, `app_standby_enabled` in the global namespace.
3. The App blocker, `appblock_enabled`, with per-app Boot blocker and Start blocker on for every
   installed app. This is the one that stops apps starting themselves.
4. Doze, which needs a per-package whitelist.

The page gives the UI path for each, the setting key, the adb command, and a read-back that proves
the state. It also documents the one trap found on the device: writing `appblock_enabled` with
`settings put` does not hold, because the vendor app rewrites the value. The switch in the vendor
panel is the only change that persists.

## Running it locally

No build step. Open `index.html`, or serve the directory:

```sh
python3 -m http.server 8099
```

Clipboard buttons need a real origin, so use the server rather than `file://`.

## Files

- `index.html`: the whole page, one file.
- `styles.css`: dark palette, section bands, print rules.
- `app.js`: copy buttons for the command blocks.
- `favicon.svg` plus the 32px and touch renders generated from it.

## Provenance

Every command and every setting value on the page was read from a real device with
`adb shell` and from screenshots of the vendor panel. Nothing is quoted from a forum.
