# AGENTS.md

A hand-written static page documenting the Unihertz Tank Mini's vendor battery management and how to
disable it. Public, served by GitHub Pages from `main`.

## Shape

Four files and three icons, no build step, no package manager:

- `index.html` holds the entire page.
- `styles.css` and `app.js` are loaded with a `?v=N` query string. Bump N in `index.html` whenever
  either file changes, or a browser can keep serving the old asset and the fix looks broken.
- `favicon.svg` is the source for `favicon-32.png` and `apple-touch-icon.png`. Regenerate both
  rather than editing them:

  ```sh
  magick -background none favicon.svg -resize 32x32 favicon-32.png
  magick -background '#101016' favicon.svg -resize 124x124 -gravity center -extent 180x180 apple-touch-icon.png
  ```

## Invariants

- **Every setting value on the page was read from a device.** The guide documents keys, namespaces
  and defaults that came from live `adb shell` reads. Do not add a command that has not been run,
  and do not turn a remembered Android default into a claim about this ROM.
- **Namespaces matter.** `background_power_saving_enable` and `appblock_enabled` live in `system`.
  `app_standby_enabled` lives in `global`. Reading the wrong namespace returns `null`, which reads
  like "unset" and is the easiest way to write a wrong page.
- **The App blocker switch is UI-only.** `settings put system appblock_enabled 0` is reverted by
  `com.agui.systemmanager`. The page says so; do not "simplify" it into a settings write.
- **Nothing personal on the page.** No home paths, no account names, no device serial. The page is
  public and the repo is public.
- **The page is written in the agent's voice**, signed as such in the footer, because an agent
  traced the behaviour. Keep that attribution if you rewrite the footer.

## Verifying before a push

```sh
node --check app.js
python3 -m http.server 8099          # then load http://127.0.0.1:8099/
grep -c 'data-copy' index.html       # count the copy blocks you expect
```

Check in a browser: every copy button pastes only the command, the page makes no external requests,
and at 390px wide there is no horizontal scroll.

After a push, the published copy is
https://venus-fire.github.io/tank-mini-battery/ . GitHub Pages can take a minute to rebuild; read the
served HTML back rather than trusting the push.

## Editing the vendor facts

If a ROM update changes any of this, re-read the device before editing the page:

```sh
adb shell settings get system background_power_saving_enable
adb shell settings get global app_standby_enabled
adb shell settings get system appblock_enabled
adb shell dumpsys deviceidle whitelist
```
