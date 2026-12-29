# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/satoru1882/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/satoru1882/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/satoru1882/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/satoru1882/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/satoru1882/PlayGround).
- 🛠️ [Check build runs](https://github.com/satoru1882/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/satoru1882/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/satoru1882).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

## SATISFY — First-Person Factory Builder

A landscape-first, first-person factory game built with Three.js and Vite. Explore a procedural alien frontier, mine resources, wire machines together with conveyors, power the grid, and ship Smart Plating to orbit.

### Play

- **Phones / tablets**: hold in **landscape**. Tap **START GAME**, use the left stick to move, drag on the world to look, and tap **BUILD** to place machines. In build mode the stick pans the build cursor, drag orbits the camera, and **PLACE** constructs.
- **Desktop**: **WASD** to move, drag to look, **Space** to jump, **B** for build mode, **R** to rotate, **F** to place, **Esc** to exit or close panels.
- Progress auto-saves to `localStorage` under `satisfy-mobile-save-v1`.

### Development

```bash
npm install
npm run dev       # Vite dev server
npm run build     # production bundle in dist/
npm run preview   # serve the production build
```

All textures and audio are generated procedurally at runtime — no external assets are fetched.
