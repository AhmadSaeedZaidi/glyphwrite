# Glyphwrite Inkfall — web build

**Play:** <https://rolaficus.tech/glyphwrite/>

---

## :warning: This code is obfuscated on purpose

What is published here is the web build as it ships, passed through a JavaScript
obfuscator ([`javascript-obfuscator`](https://github.com/javascript-obfuscator/javascript-obfuscator))
before it is released:

- identifiers are renamed to hexadecimal names (`_0x1234`),
- string literals are moved into an encoded, rotating string array,
- control flow is lightly flattened.

There are **no source maps, no TypeScript sources, no tests and no build scripts**
in this repository.

The game is also playable at <https://rolaficus.tech/glyphwrite/>, and that site
serves the **readable** build: the owner traded obfuscation for frame time on the
live site, because the obfuscated bundle cost about five times the frame work of
the source and dropped frames in heavy fights. The readable code is therefore not
secret — it is one request away from the play URL. This repository keeps the
obfuscated artifact as the published build of record. Bug reports and feedback
about *playing* the game are very welcome.

---

## Build status

This is the shipped game. A run is five main fights plus three optional combat
rooms, with cardinal doors, a revealing minimap and safe backtracking; four spell
cards follow each of the first four main fights, and every card rolls a rarity.
Rooms start on their own about a second after entry, and holding Shift slows
combat at an ink cost.

## What's in this repository

| Path | What it is |
|---|---|
| `index.html` | Page shell that loads the build |
| `game.js` | The single bundled game script — **obfuscated** |
| `assets/` | Fonts and other static files the build references |
| `build-info.json` | Version, build time, obfuscation settings, bundle sizes and SHA-256 |
| `serve.mjs` | A small zero-dependency static file server so you can run the build locally |
| `LICENSE` | All rights reserved |

## Current build

| | |
|---|---|
| Version | 0.9.0 |
| Built | 2026-12-23T13:56:20.265Z |
| Obfuscator | javascript-obfuscator 4.2.2 (profile: `standard`) |
| Bundle before obfuscation | 673908 bytes |
| Bundle after obfuscation | 1060685 bytes |
| `game.js` SHA-256 | `84e8e66107dec5a6d1d5798728e916200877038b0698aa3801be0fb9f873a552` |
| Source maps | none |

## Run it locally

Requires [Node.js](https://nodejs.org/) 20 or newer and a desktop browser with
Canvas2D and Web Audio.

```sh
node serve.mjs              # serves this folder at http://127.0.0.1:8080/
node serve.mjs --port 9000  # pick another port
```

Any other static file server works too — there is no build step in this
repository; `index.html` and `game.js` are the artifact.

## Checking that the build is the obfuscated one

```sh
# 1. game.js should hash to the value recorded in build-info.json
sha256sum game.js     # macOS: shasum -a 256 game.js

# 2. No source maps are referenced
grep -c sourceMappingURL game.js   # expected: 0

# 3. The first bytes look like obfuscated output
head -c 120 game.js
```

## A note on the obfuscation

Obfuscation is **not** a security guarantee, and it is not meant as one. It keeps
the artifact in this repository hard to read; it does not hide the game, which is
playable in readable form at the link at the top of this page. If you find
something genuinely broken in the game, or want to share a cool spell or route
you found, open an issue — just please don't paste decompiled code.

## Feedback

Open a GitHub issue for bugs, balance feedback or "this stuttered on my machine"
reports (include browser, OS and rough hardware). The game is a work in progress
and the web port is an honest port of an unfinished design, so some rough edges
are expected.

## License

All rights reserved. No license is granted to copy, redistribute, or reuse the
code or its assets. See [`LICENSE`](LICENSE).
