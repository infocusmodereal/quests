# Quests for macOS

Quests lets you save a series of Codex prompts as a workflow, pass inputs to each run and restart a step using earlier results. The macOS plugin is in private beta.

This repository contains the static website, an interactive illustration and a captioned recording. The illustration runs in the browser. It cannot access your Codex account or start a workflow.

[Website](https://infocusmodereal.github.io/quests/) | [Support](https://infocusmodereal.github.io/quests/support/) | [Privacy](https://infocusmodereal.github.io/quests/privacy/) | [Terms](https://infocusmodereal.github.io/quests/terms/)

## Preview locally

Run this command from the repository root and open [the local site](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

The website uses the `docs/` folder on `main` as its [GitHub Pages source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). It needs no build step.

## Support

Read the [setup and troubleshooting guide](https://infocusmodereal.github.io/quests/support/) before filing a report on [GitHub Issues](https://github.com/infocusmodereal/quests/issues). Use a synthetic example and omit personal information, private prompts, paths, credentials, screenshots with private content and raw logs.

For security vulnerabilities, use [private reporting](https://github.com/infocusmodereal/quests/security/advisories/new).
