# Roblox Cinematic Animation Engine

A starter project for building stylized, block-character 3D stories with code.

## What is included

- Remotion composition and MP4 rendering pipeline
- React Three Fiber / Three.js scene
- Procedural block-style character built from primitives
- Simple facial features and walking animation
- A small procedural street environment
- A deterministic sample scene that can be extended into a script-to-video system

> This is a starter engine, not a finished automatic story generator. The first milestone is a reliable 3D scene and render pipeline. Later milestones can add imported character rigs, detailed facial rigs, dialogue timing, asset libraries, scene generation and a script parser.

## Requirements

- Node.js 20 or newer
- npm
- A computer capable of running Chromium and WebGL
- GitHub account

## Run locally

```bash
npm install
npm run dev
```

Open the Remotion Studio page shown in the terminal and select `Main`.

Render an MP4:

```bash
npm run render
```

Create a still preview:

```bash
npm run still
```

Rendered files are written to `out/`.

## Project structure

```text
src/
  index.ts                 Remotion entry point
  Root.tsx                 Composition registration
  Main.tsx                 Main video composition
  scene/
    CinematicScene.tsx     Three-dimensional scene
    Character.tsx          Reusable block character
```

## Planned milestones

1. **Foundation:** stable 3D composition and MP4 rendering.
2. **Character system:** reusable models, outfits, rigs and expression controls.
3. **Animation system:** walk, run, idle, gestures and interaction clips.
4. **Environment system:** reusable houses, streets, schools and interiors.
5. **Cinematic camera:** tracking, close-ups, establishing shots and transitions.
6. **Story compiler:** convert a structured script into timed scenes.
7. **Audio and dialogue:** narration, lip-sync timing, subtitles and sound design.

## Licensing note

The project code is provided as a starter. Check the licence and usage terms of every downloaded model, texture, sound and font you add. Do not assume that assets found online are free for commercial use.
