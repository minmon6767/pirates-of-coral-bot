# Contributing to Captain Coral

First off — thanks for even being here. This started as a 48-hour hackathon project and we'd love to see where it goes beyond that.

This doc is short because we think long contribution guides mostly get ignored. Here's what actually matters.

---

## The spirit of the thing

Captain Coral exists to help people at hackathons — specifically the chaotic, exhausted, exciting first few hours when nobody knows what to build. Any contribution that makes the agent more useful, more delightful, or more honest about what it doesn't know is welcome.

Any contribution that makes it more complex without making it more useful probably isn't.

---

## Before you open a PR

Check the [issues](https://github.com/your-username/pirates-of-coral-bean/issues) to see if someone's already working on the thing you want to fix. If you're planning something big (a new tab, a new tool, a design overhaul), open an issue first and describe what you're thinking. We'd rather discuss it than review a 400-line PR that goes in a direction we weren't planning.

For small stuff — typos, bug fixes, minor UI tweaks — just open the PR. No need to ask.

---

## Setting up

```bash
git clone https://github.com/your-username/pirates-of-coral-bean
cd pirates-of-coral-bean
npm install
cp .env.example .env
# Add your Anthropic API key to .env
npm run dev
```

That's it. There's no database, no Docker setup, no microservices. It's a React app that talks to an API.

---

## Code style

We don't have a linter config because we didn't have time to set one up during the hackathon. Here's what we care about:

- **Readable over clever.** If you have to think about what a line does, add a comment or rewrite it.
- **Small functions.** If a function is longer than 40 lines, it's probably doing two things.
- **CSS variables only.** Don't hardcode colors. The coral ramp is in `src/utils/colors.js` — use it.
- **Name things what they are.** `handleSubmit` is fine. `doTheThing` is not.

We use 2-space indentation and single quotes. The `.editorconfig` file handles most of this automatically.

---

## The coral design system

If you're touching the UI, read `docs/CORAL_DESIGN.md` first. The whole visual language is built around the coral color ramp and we'd like to keep it coherent. Adding a random blue button will stick out like a tourist on a pirate ship.

The short version: every color should be a CSS variable. Every CSS variable should map to a coral ramp stop. The ramp goes from `--coral-pale` (#FAECE7) at the light end to `--coral-deep` (#993C1D) at the dark end.

---

## Adding new agent tools

The tools live in `src/agent/tools.js`. Each tool is an object with:

- `name` — what the agent calls it
- `description` — what it does (this is what the LLM reads, so be precise)
- `parameters` — JSON Schema for the inputs
- `execute` — the actual function

Look at the existing tools before writing a new one. They're deliberately simple. The LLM does the reasoning; the tools do the plumbing.

---

## Reporting bugs

Open an issue with:

1. What you expected to happen
2. What actually happened
3. Steps to reproduce (even rough ones help)
4. Your browser and OS if it's a UI bug

You don't need a perfect bug report. A rough one is infinitely better than no report.

---

## What we're not going to add

- A backend server (the whole point is zero infrastructure)
- User accounts or authentication
- A paid tier or any monetization
- Features that only make sense if you're not at a hackathon

---

## Thank you

Seriously. Open source only works because people put time into things they didn't have to.

⚓
