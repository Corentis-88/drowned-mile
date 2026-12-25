# The Drowned Mile

**[Play in your browser](https://corentis-88.github.io/drowned-mile/)** · Landscape · WebGL 2 · Headphones recommended

[![Mara hears a voice on the radio above the flooded high street](preview/title.webp)](https://corentis-88.github.io/drowned-mile/)

It's Christmas Eve in St. Oran. The tide has taken the high street and the last train has gone. A voice cuts through the static. Liv is still at the lighthouse.

Play as Mara, wearing the red hat her sister knitted. Cross the floodwater, restore power to the station and get a light burning before the rescue boat passes. The things in the water hunt by sound. Throw a bottle down a side street to clear your route, or spend a precious round and risk drawing a crowd.

![Crossing the flooded high street in first person](preview/street.webp)

## Playing

Hold the phone sideways. Tap **Begin** to start the story and enable audio. **Field guide** and the pause menu offer Story assist for easier aiming and lower damage, reduced motion and an audio toggle. Dialogue is captioned. Checkpoints and preferences are saved in the current browser when local storage is available.

| Action | Phone | Desktop |
| --- | --- | --- |
| Move | Drag on the left | WASD, hold left Shift to sprint |
| Look | Drag on the right | Drag or use arrow keys |
| Fire once or strike up close | Tap the crosshair or blade | Space, F or right click |
| Sneak | Tap the crouching figure | C |
| Throw a bottle | Tap the bottle | B |
| Reload | Tap the ammunition counter | R |
| Heal | Tap the cross | H |
| Use an objective | Tap the prompt | E |
| Pause | Tap pause | Esc |

Follow the amber diamond. Walk over supplies and look out for a letter in each chapter. You can avoid most encounters by slowing down before you enter hearing range.

![Sunlight reaches the flooded platforms of Oran Central](preview/station.webp)

## How it runs

An original Corentis Studio 4.2 browser game. The three chapters run in real time using Three.js, custom WebGL shaders, a reflected view of the scene and animated creatures. The narrative cuts between illustrated close-ups and tracking shots in the playable environments. The Web Audio mix combines voiced radio calls, directional creature sounds, weather, music and a separate tension track that responds to danger. Artwork, voices, music and effects were made for this game with generative tools and code.

The repository includes the built game. To run locally, serve the root folder over HTTP with `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/).

Use Node.js 22 or later to work on the source.

```sh
npm ci
npm test
npm run build
```

The tests exercise navigation, supplies, checkpoint recovery and two complete simulated runs, including one that collects every letter. Commit the rebuilt `mile.js` alongside source changes for static hosting. The game loads all runtime files from the same site.

Three.js is distributed under the [MIT license](THREE-LICENSE.txt).