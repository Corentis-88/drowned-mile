# The Drowned Mile

**[Play in your browser](https://corentis-88.github.io/drowned-mile/)** · Landscape · WebGL 2 · Headphones recommended

[![Mara hears a voice on the radio above the flooded high street](preview/title.webp)](https://corentis-88.github.io/drowned-mile/)

It's Christmas Eve in St. Oran. The tide has taken the high street and the last train has gone. A voice cuts through the static. Liv is still at the lighthouse.

Play as Mara, wearing the red hat her sister knitted. Cross ten flooded districts to get a light burning before the rescue boat passes. There’s a letter to find in each one. The things in the water hunt by sound. Throw a bottle down a side street to clear your route, or spend a precious round and risk drawing a crowd.

![Crossing the flooded high street in first person](preview/street.webp)

## What changed in 4.4

All five weapons now have first-person 3D models. Watch the cylinder swing out, the shotgun open and the crossbow string pull back. Fresh rounds, cases and the bolt follow the same clock as the new mechanism sounds. Flares cast light on nearby surfaces. Bodies disturb the water, and the walking, charging and falling animation now bends at the knees and elbows.

The new cartridge was built in Bob, unwrapped and checked in Blender, and packed for WebGL. Short sound effects were made with jsfxr. These tools run during production. You only need a browser to play. The original ten districts, dialogue, enemy types and 4.3 saves carry forward.

## Playing

Hold the phone sideways. Tap **Begin** to start the story and enable audio. **Field guide** and the pause menu offer Story assist for easier aiming and lower damage, reduced motion and an audio toggle. Dialogue is captioned. Checkpoints and preferences are saved in the current browser when local storage is available.

The original three checkpoints transfer to their matching locations in chapters 1, 4 and 10. **Chapters** lets you replay unlocked routes with a fresh kit. Starting a replay replaces the active checkpoint after confirmation. Choose **New story** to play all ten in sequence.

| Action | Phone | Desktop |
| --- | --- | --- |
| Move | Drag on the left | WASD, hold left Shift to sprint |
| Look | Drag on the right | Drag or use arrow keys |
| Fire once or strike up close | Tap the crosshair or blade | Space, F or right click |
| Sneak | Tap the crouching figure | C |
| Throw a bottle | Tap the bottle | B |
| Reload | Tap the ammunition counter | R |
| Cycle weapons | Tap the weapon name, or pause and choose Weapons | Q or 1–5 |
| Toggle rifle scope | Tap 2.5× | Z |
| Heal | Tap the cross | H |
| Use an objective | Tap the prompt | E |
| Pause | Tap pause | Esc |

Follow the amber diamond. Walk over supplies and look out for a letter in each chapter. You can avoid most encounters by slowing down before you enter hearing range.

## The crossing

| Chapter | What to look for |
| --- | --- |
| 01 • The High Street | Reach the flood lock with a six-shot revolver. |
| 02 • The Salt Exchange | The Skitters hide below the market counters. Aim low. |
| 03 • The Sunken Nave | Cut the bell ropes. The double-barrel shotgun hits several enemies up close. Silence the red-throated Cantor before it calls the others. |
| 04 • The Glasshouse | Restore the station generators. Use cover when the Brinejaw spits. |
| 05 • The Red Line | Shut off the steam. A scoped rifle lets you cover the length of the tunnel. |
| 06 • Winter Gardens | Find a cutting of Mum’s roses. Watch for movement under the leaves. |
| 07 • Blackpine | Take the quiet crossbow through the snow and signal the harbour. |
| 08 • Dry Dock Nine | Step out of the Iron Diver’s path. Its armour leaves it slow to recover. |
| 09 • The Lantern Walk | Light a path for the lifeboat. Use the flare pistol to stun a group. |
| 10 • The Breakwater | Find fuel, light the beacon and hold out until you can reach Liv. |

A new weapon is equipped when you first reach its chapter. Every weapon has a separate magazine and reserve. Supply boxes restock your whole kit. Each shot requires a press. Up close, a blade replaces the crosshair.

![The chapel windows reflected in floodwater](preview/nave.webp)

![Sunlight reaches the flooded platforms of Oran Central](preview/station.webp)

## How it runs

An original Corentis Studio 4.4 browser game. The ten chapters run in real time using Three.js, custom WebGL shaders, a reflected view of the scene and animated creatures. The narrative cuts between illustrated close-ups, four pre-rendered LivePortrait performances with approximate mouth motion and real-time tracking shots in the playable environments. The Web Audio mix combines voiced radio calls, directional creature sounds, weather, music and a separate tension track that responds to danger. Generative tools and code were used for original art, performances, music and effects. [21 Poly Haven models](MODELS.md) were adapted for phones.

![A flare pistol on the Lantern Walk](preview/lantern.webp)

The repository includes the built game. To run locally, serve the root folder over HTTP with `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/).

Use Node.js 22 or later to work on the source.

```sh
npm ci
npm test
npm run build
```

The tests exercise navigation, supplies, checkpoint recovery, weapon unlocks, ammunition, reload interruption, impact response, cover, noise, special attacks and two complete simulated runs, including one that collects every letter. Commit the rebuilt `mile.js` alongside source changes for static hosting. The game loads all runtime files from the same site.

The bundle includes [Three.js](THREE-LICENSE.txt) and the [meshoptimizer decoder](MESHOPT-LICENSE.txt) under their respective MIT licenses.
