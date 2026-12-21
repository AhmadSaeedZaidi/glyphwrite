# Glyphwright Inkfall — web build

**Play:** <https://rolaficus.tech/glyphwrite/>

---

## :warning: This code is obfuscated on purpose

**The readable source is private.** Glyphwright Inkfall is still in active
development and the owner does not want the game cloned yet.

What is published here is the web build as it ships, passed through a JavaScript
obfuscator ([`javascript-obfuscator`](https://github.com/javascript-obfuscator/javascript-obfuscator))
before it is released:

- identifiers are renamed to hexadecimal names (`_0x1234`),
- string literals are moved into an encoded, rotating string array,
- control flow is lightly flattened.

There are **no source maps, no TypeScript sources, no tests and no build scripts**
in this repository. Please don't open issues asking for the readable source — it
will not be published while the game is unfinished. Bug reports and feedback
about *playing* the game are very welcome.

---

## Build status

The full game is not wired up yet. Until integration lands, the bundle in this
repository is the **pipeline smoke-test bundle** produced by the same
build → obfuscate pipeline the game will ship through: `index.html` is the
"build pending" page and `game.js` is a small obfuscated script used to verify
that the pipeline, the local server and the trailer capture work end to end. The
real game bundle replaces it, with the same layout, as soon as it is integrated.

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
| Built | 2026-12-21T20:27:53.170Z |
| Obfuscator | javascript-obfuscator 4.2.2 (profile: `standard`) |
| Bundle before obfuscation | 540110 bytes |
| Bundle after obfuscation | 857194 bytes |
| `game.js` SHA-256 | `773a790d57b5ed7d6126d9a2250812bef1334d2e48775c30b83f7379da94ac24` |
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

Obfuscation is **not** a security guarantee, and it is not meant as one. It is
here so that the readable, commented source stays private while the game is
unfinished; a determined reader can still reverse-engineer the bundle. If you
find something genuinely broken in the game, or want to share a cool spell or
route you found, open an issue — just please don't paste decompiled code.

## Feedback

Open a GitHub issue for bugs, balance feedback or "this stuttered on my machine"
reports (include browser, OS and rough hardware). The game is a work in progress
and the web port is an honest port of an unfinished design, so some rough edges
are expected.

## License

All rights reserved. No license is granted to copy, redistribute, or reuse the
code or its assets. See [`LICENSE`](LICENSE).
