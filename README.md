# RANA

A first-person military shooter for Android phones and the browser. You hold a jungle ridge around old temple ruins and fight waves of enemy soldiers.

## Play on Android

1. On your phone, open https://github.com/haroon218/shooting-arena/raw/main/apk/RANA.apk to download the app (or build it yourself, see below).
2. On your phone, open the file. Android asks you to allow installs from your browser or file manager. Allow it once.
3. Tap **Install**, then open **RANA**. The game runs in landscape, full screen, and works offline.

The APK is a debug build signed with a development key, so Google Play Protect may warn that the app is from an unknown developer. That is expected for apps installed outside the Play Store. If you later install a newer build and Android says it conflicts with the installed app, uninstall the old one first.

### Touch controls

| Control | Action |
| --- | --- |
| Left thumb, anywhere on the left side | Move. Push all the way forward to sprint |
| Right thumb, drag | Aim |
| Red buttons | Fire. Drag the big one to aim while you shoot |
| Scope button | Aim down the sights (tap to toggle) |
| Reload / Switch / Jump / Crouch buttons | As labelled |
| Pause button or Android Back | Pause |

Light aim assist slows your aim and pulls gently toward an enemy when you fire or aim near one, as in other mobile shooters. The menu has a **Graphics** setting (Low, Medium, High). Use Low on older phones.

## Features

- **Weapons:** M4A1 with a holographic sight, AK-47 with iron sights (a textured PBR model), and a P226 pistol. Shells eject, the magazine drops on reload, the bolt cycles, and firing leaves muzzle smoke and recoil.
- **Sound:** recorded gunshots (a 7.62 mm SKS for the rifles, a CZ-52 for the pistol, a Mosin-Nagant echo for distant fire) and recorded reloads, mixed with a jungle reverb tail. Enemy fire comes from its real direction in 3D and is delayed by distance.
- **Map:** photo-textured grass and mud, a river with wooden bridges, temple ruins, bunkers, huts, watchtowers and a camp fire. About 15,000 plants move in the wind, and parrots fly overhead.
- **Enemies:** soldiers with skeletal animation who carry AK-47s held with inverse kinematics. They flank you, fire in bursts and take cover behind terrain. Hits are scored separately for the head, torso and legs.
- **Rendering:** HDR with bloom, ACES tone mapping, soft shadows and exponential fog.

## Keyboard and mouse

| Key | Action |
| --- | --- |
| Mouse | Aim. Left click fires, right click aims down the sights |
| W A S D | Move |
| Shift | Sprint |
| Space | Jump |
| C | Crouch |
| R | Reload |
| 1 / 2 / 3 / mouse wheel | M4A1, AK-47, pistol |
| Esc | Pause |

Walk over an ammo crate (shown as yellow squares on the radar) to refill your reserve ammo.

## Run it in a browser

Browsers will not load the game's files from `file://`, so serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. To put it online, turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch, root folder).

## Build the APK

The Android app lives in `mobile/`. It wraps the same `index.html` with [Capacitor](https://capacitorjs.com). You need Node.js 20+, JDK 21 and the Android SDK (platform 35, build-tools 35).

```bash
cd mobile
npm install
npm run apk
```

The APK is written to `mobile/android/app/build/outputs/apk/debug/app-debug.apk`. After changing the game, run `npm run apk` again; it copies the latest `index.html`, `assets/` and `vendor/` into the app.

## Credits

- [three.js](https://threejs.org) r147, MIT license (`vendor/three`).
- Rajdhani and Inter fonts, SIL Open Font License (`vendor/fonts`).
- AK-47 model: ["AK" on OpenGameArt](https://opengameart.org/content/ak), CC0.
- Gunshot recordings: ["Gunshot Sounds" by Vincent Sevedge (Tabasco)](https://opengameart.org/content/gunshot-sounds). The download includes a CC-BY 3.0 notice, so the author is credited here.
- Reload recordings: ["Gun Reload Sounds" by SpringySpringo](https://opengameart.org/content/gun-reload-sounds), CC0.
- The soldier model (Mixamo), the parrot model and the ground, stone, wood, crate and water textures come from the three.js example assets. Some textures were recoloured for this game.

The soldier model and textures are meant for a prototype. For a commercial release, replace them with assets you hold a licence for.
