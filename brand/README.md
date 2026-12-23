# Giggler Games: studio logo

The studio's own brand, independent of any single game. Everything here is original work made for Giggler Games.

| File | What it is |
|---|---|
| `giggler-logo.js` | The logo as a live 3D scene for three.js (r128 and later), with its opening animation (1.74 s) |
| `giggler-logo.png` | The finished logo on a transparent background, for light or dark pages |
| `giggler-logo-dark.png` | The logo on its own deep purple wall, as at the end of the animation |
| `giggler-icon.png` | The face alone (the two golden g's), for profile pictures and small sizes |
| `giggler-signature.mp3` | The sound that goes with the animation: seven giggling notes, one per letter, then the plate |

## Using the animation in another game

```js
// paste giggler-logo.js into the page (or load it with a script tag), then:
const logo = gigglerLogo(THREE, { env: someEnvironmentTexture });   // env is optional: nicer reflections
logo.fit(width / height);
// every frame, t = seconds since the start:
logo.update(t);  renderer.render(logo.scene, logo.cam);
// while the game still loads: hold on the finished logo, it blinks and looks around
logo.update(logo.hold, secondsWaited);
// at the end (t >= logo.len):
logo.dispose();
```

- The letters land at 0.22 s + 0.095 s each, the GAMES plate at 1.02 s; the last picture is a plain dark purple (`#0d0326`), so any
  game can fade in from there.
- Play the sound at t = 0. Browsers on phones keep a page silent until its first touch, so there it is often not heard.

Colours: letters `#fff6ea`, gold `#ffbe0a`, pink `#ff4f8b`, turquoise `#3fe0e8`, wall `#4c1db4` to `#110539`.

The pictures are made with `node tools/studio/brand.js <three.js> <out.png> logo|dark|icon`.
