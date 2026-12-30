# Clifford’s Tower · York

A browser-based history game and 3D viewer for Clifford’s Tower in York, England. Explore the mound, gate, hall and rooftop, then test your observations at four learning stations. Game text is in Korean.

## Run locally

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the game](http://127.0.0.1:8000/walk.html) or [the viewer](http://127.0.0.1:8000/). Use a browser with WebGL 2. Opening the HTML directly from disk can prevent module and asset loading.

## Controls

- WASD to walk, Shift to run, drag or arrow keys to look around
- V to switch first and third person
- E to investigate, J to open the journal
- 1, 2 and 3 jump to the approach, interior and rooftop. R returns to the start.

## Source and assets

The current game uses `dist/game.js`, `pilgrim.js`, `scene.js`, `sky.js` and `York_MVP_v05.glb`. Edit the corresponding .blend file in Blender. The character is generated in JavaScript. The web viewer displays the exported GLB for both preview modes. Earlier models are retained for comparison.

## Credits

- [English Heritage](https://www.english-heritage.org.uk/visit/places/cliffords-tower-york/history-and-stories/history/) and [Hugh Broughton Architects](https://hbarchitects.co.uk/projects/cliffords-tower). Architectural reference also includes FAS Heritage, Clifford’s Tower York, report 836 (2023).
- Modern context uses [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL and © Environment Agency copyright and/or database right 2022, [1 m DSM](https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178) under OGL v3.0. The scene is an educational interpretation, not a measured reconstruction.
- Three.js and its loaders and controls are covered by [their MIT licence](dist/LICENSE).
- Code and models were developed with ChatGPT assistance.
