# Changelog

All notable changes to Captain Coral are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

Things we're working on but haven't shipped yet:

- Voice input via Web Speech API
- Shareable mission logs
- Server-side API proxy for production use

---

## [0.1.0] — 2025-07-XX — Hackathon Release

The first version. Built in 48 hours at Pirates of Coral-Bean.

### Added

- **Captain Coral agent** — conversational AI first mate powered by Claude claude-sonnet-4
- **Chat interface** — multi-turn conversation with full history, typing indicator, and quick-command buttons
- **Sprint planner tool** — describe your project and team, get a realistic time breakdown
- **Pitch generator tool** — tell it what you built, get back a structured narrative for judges
- **Role assignment tool** — maps team skills to pirate archetypes (Captain, Navigator, Quartermaster, Cannoneer)
- **Coral Powers tab** — interactive explorer showing how the coral metaphor shapes the architecture
- **Mission Log tab** — quest tracker and crew manifest that persists across page refreshes
- **How It Works tab** — technical breakdown of the 5 layers of coral usage
- **Bleach mode** — graceful error recovery with pirate-voiced fallback messages
- **Coral design system** — full 7-stop ramp, CSS custom properties, dark/light mode support
- **Cinzel Decorative + Crimson Pro typography** — warm, specific, not generic

### Technical notes

- Zero backend infrastructure — static React app, direct Anthropic API calls
- Vite build system for fast development iteration
- Full conversation history passed on every API call (no external state)
- LocalStorage persistence for mission log only

---

*"The ocean doesn't care about your tech stack. It cares whether you ship." — Captain Coral*
