# RANA

A first-person military shooter that runs in the browser. You hold a jungle ridge around old temple ruins and fight waves of enemy soldiers.

## Features

- **Weapons:** an M4A1 with a holographic sight and a P226 pistol. Both are modelled from beveled side profiles and held in gloved hands. Shells eject, the magazine drops on reload, and firing leaves muzzle smoke and recoil.
- **Sound:** layered gunshots with a jungle reverb tail. Enemy fire comes from its real direction in 3D and is delayed by distance. You hear bullets crack past you, reload clicks, brass hitting the ground, footsteps, birds and insects.
- **Map:** photo-textured grass and mud, a river with wooden bridges, temple ruins, bunkers, huts, watchtowers and a camp fire. The jungle has about 15,000 plants that move in the wind, and parrots fly overhead.
- **Enemies:** soldiers with skeletal animation. Their arms hold the rifle using inverse kinematics. They flank you, fire in bursts and take cover behind terrain. Hits are scored separately for the head, torso and legs.
- **Rendering:** HDR with bloom, ACES tone mapping, soft shadows and exponential fog.

## Controls

| Key | Action |
| --- | --- |
| Mouse | Aim. Left click fires, right click aims down the sights |
| W A S D | Move |
| Shift | Sprint |
| Space | Jump |
| C | Crouch |
| R | Reload |
| 1 / 2 / mouse wheel | Switch between rifle and pistol |
| Esc | Pause |

Walk over an ammo crate (shown as yellow squares on the radar) to refill your reserve ammo.

## Run it

The game is a static site, but browsers will not load its textures from `file://`. Serve the folder over HTTP instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

To put it online, turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch, root folder).

## Credits

- [three.js](https://threejs.org) r147 (MIT license).
- The soldier model (Mixamo), the parrot model and the ground, stone, wood, crate and water textures come from the three.js example assets. Some textures were recoloured for this game.

The soldier model and textures are meant for a prototype. For a commercial release, replace them with assets you hold a licence for.
