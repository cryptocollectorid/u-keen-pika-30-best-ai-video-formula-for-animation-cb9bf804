# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![make.fun · rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/cryptocollectorid/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![make.fun · reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/cryptocollectorid/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that another creator
could rerun the next day: a prompt template, a step-by-step workflow, the
tool chain with exact settings, and locks for character (sheet + fixed seed
+ reference image), sound (one voice per character, sound design, music
plan), and visual quality (resolution, one style, smooth motion) — applied
scene by scene to "Milo the Orange Cat and the Rain Lantern", ending with a
consistency handoff from one scene to the next.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Requires Node 22+. The program is fully self-contained (no network, no
secrets) and writes the formula (985 characters, within the 1–1000 gate) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), failing loudly if the
text is empty or over 1000 characters.

## Entry

Built for the [make.fun bounty](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804).

## License

MIT — see [LICENSE](LICENSE).
