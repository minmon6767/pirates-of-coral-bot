# ☠️ Pirates of Coral-Bean — Captain Coral

> *"The ocean doesn't care about your tech stack. It cares whether you ship."*

**Captain Coral** is an AI-powered personal agent built for the Pirates of Coral-Bean Hackathon. It's your crew's first mate — helping you plan, pitch, code, and navigate the chaos of a 48-hour build sprint, all wrapped in a pirate aesthetic that actually makes you want to use it.

We didn't set out to build a chatbot. We set out to build the thing we wished existed when the clock started ticking.

---

## 🌊 What it does

Most hackathon tools are built for teams that already know what they're doing. Captain Coral is built for the moment right after the kickoff when everyone looks at each other and nobody knows where to start.

You talk to it like a teammate. It talks back like one.

- **Plan your sprint** — give it your hours and your team size, it breaks down the build into realistic chunks
- **Brainstorm features** — describe your idea in plain English, get back a prioritized feature list with effort estimates
- **Draft your pitch** — tell it what you built, it helps you tell the story judges actually want to hear
- **Assign crew roles** — it maps your team's skills to pirate archetypes (Captain, Navigator, Quartermaster, Cannoneer) so everyone knows their job
- **Keep you honest** — tracks your mission log so you don't forget what you said you'd build at 2am

All of this runs in a single-page React app that talks directly to the Claude API. No backend to deploy, no database to configure. You clone it, drop in your API key, and you're sailing.

---

## 🪸 The coral angle

The hackathon is called Pirates of *Coral-Bean*, and we took that seriously — not just as a naming gimmick but as a genuine design system and architectural metaphor.

**In the UI:** Every color in the interface comes from a 7-stop coral color ramp. The warm palette (#FAECE7 through #993C1D) isn't just pretty — it's readable, accessible, and cohesive in a way that most hackathon projects aren't.

**In the architecture:** Coral reefs are modular, resilient, and built by accretion — each polyp adds a tiny layer until something enormous exists. We structured the agent the same way. Every conversation turn layers context onto the previous one. Every feature is a polyp. The reef grows.

**In the error handling:** Coral bleaching happens when reefs are stressed — they expel their zooxanthellae and turn white. Our agent detects "stress events" (API failures, hallucinations, tool errors) and enters a graceful degradation mode we call bleach mode. It strips to safe defaults, logs the event, and recovers. It doesn't crash the whole ship.

**In the growth model:** Coral reefs leave growth rings you can read like tree rings. Our Mission Log tab is exactly that — a visible record of what the team built and when, sprint by sprint.

We didn't just theme the app. We let the coral teach us how to build it.

---

## 🚀 Getting started

You'll need Node 18+ and an Anthropic API key.

```bash
git clone https://github.com/your-username/pirates-of-coral-bean
cd pirates-of-coral-bean
npm install
```

Create a `.env` file in the root:

```
VITE_ANTHROPIC_API_KEY=your_key_here
```

Then:

```bash
npm run dev
```

Open `http://localhost:5173` and say hello to Captain Coral.

---

## 🏗️ How it's built

```
pirates-of-coral-bean/
├── src/
│   ├── agent/
│   │   ├── captain.js        # Core agent logic, system prompt, conversation loop
│   │   ├── tools.js          # Tool definitions (schedule, pitch, roles)
│   │   └── bleach.js         # Error recovery / bleach mode handler
│   ├── ui/
│   │   ├── App.jsx           # Root component
│   │   ├── ChatWindow.jsx    # Message thread + typing indicator
│   │   ├── CoralPowers.jsx   # The coral metaphor explorer tab
│   │   ├── MissionLog.jsx    # Quest tracker and crew manifest
│   │   └── HowItWorks.jsx    # Technical breakdown tab
│   └── utils/
│       ├── colors.js         # Coral ramp constants
│       └── storage.js        # LocalStorage mission log persistence
├── docs/
│   ├── ARCHITECTURE.md       # Deeper technical breakdown
│   └── CORAL_DESIGN.md       # Design system documentation
└── assets/
    └── demo.gif              # Live demo recording
```

The agent brain lives in `src/agent/captain.js`. It holds the system prompt, manages conversation history, and routes tool calls. We kept it under 150 lines on purpose — complexity is the enemy of a hackathon demo.

The UI is React with no component library. Every style is hand-written using CSS variables that map to the coral ramp. It renders in dark mode and light mode without a single hardcoded hex value outside of the design token file.

---

## 🛠️ Tech stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | React + Vite | Fast setup, no config hell |
| Styling | CSS variables + coral ramp | Cohesive without a library |
| AI | Claude claude-sonnet-4-20250514 via Anthropic API | Best instruction-following we found |
| State | React useState + localStorage | No backend needed |
| Deploy | Vercel (one command) | We had 48 hours |

---

## 🎯 Why we think this wins

Honestly? Most hackathon projects are impressive in one dimension — the demo is slick, or the idea is novel, or the code is clean. We tried to be consistent across all three.

The idea is simple enough to explain in 30 seconds but specific enough to actually be useful. The demo works live — no "let me refresh that" moments. And the code is readable by someone who didn't write it.

We also just genuinely liked building this. That probably shows.

---

## 👥 The crew

| Role | Pirate Title | What they actually did |
|---|---|---|
| [Your Name] | Captain | Product vision, system prompt engineering, pitch |
| [Crew 2] | Navigator | API integration, agent loop, tool definitions |
| [Crew 3] | Quartermaster | UI/UX, coral design system, React components |
| [Crew 4] | Cannoneer | Testing, demo recording, deployment |

---

## 📄 License

MIT. Use it, fork it, sail with it.

---

*Built with 💙, bad coffee, and a deep respect for coral reefs at the Pirates of Coral-Bean Hackathon.*
