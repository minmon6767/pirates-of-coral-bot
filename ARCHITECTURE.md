# Architecture

Captain Coral is deliberately simple. We made that choice on purpose and we'd like to explain why.

---

## The 48-hour constraint

When you have 48 hours, every layer of complexity you add is a risk. A database means migrations, schema design, and connection strings to debug at 3am. A backend server means deployment configuration, environment variables, CORS headers, and at least one outage you didn't see coming. A component library means fighting the library instead of building your feature.

We eliminated all of that. Captain Coral is a static React app that talks directly to the Anthropic API. There's no server to deploy, no database to configure, no infrastructure to maintain. You clone it, add an API key, and it works.

The tradeoff is that API keys live in the browser. For a hackathon demo this is fine — you're not shipping this to production. If you want to extend this for a real product, moving the API call to a server-side function is a 30-minute job.

---

## Component layout

```
┌─────────────────────────────────────────────┐
│                  App.jsx                    │
│  ┌─────────┐  ┌──────────────────────────┐  │
│  │  Nav    │  │      Active Panel        │  │
│  │  Tabs   │  │                          │  │
│  └─────────┘  │  ChatWindow.jsx  ←──┐    │  │
│               │  CoralPowers.jsx    │    │  │
│               │  MissionLog.jsx     │    │  │
│               │  HowItWorks.jsx     │    │  │
│               └──────────────────┬─┘    │  │
└─────────────────────────────────────────────┘
                                   │
                              agent/captain.js
                                   │
                         ┌─────────┴──────────┐
                         │   Anthropic API     │
                         │  claude-sonnet-4    │
                         └─────────┬──────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
              tools.js       bleach.js       storage.js
          (tool defs)    (error recovery)  (localStorage)
```

---

## The agent loop

The core agent loop in `captain.js` is a standard multi-turn conversation pattern:

```js
// Simplified version of what captain.js does
const history = []

async function chat(userMessage) {
  history.push({ role: 'user', content: userMessage })

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    system: CAPTAIN_SYSTEM_PROMPT,
    messages: history,
    tools: TOOLS,
    max_tokens: 1000
  })

  const reply = extractText(response)
  history.push({ role: 'assistant', content: reply })
  return reply
}
```

Every call includes the full conversation history. This is how the agent "remembers" what you said earlier — it's all in the context window. For a hackathon project this is ideal: no database, no session management, no state synchronization. The downside is that very long conversations will eventually hit the context limit, but in practice nobody has a 4-hour hackathon planning session with an AI agent.

---

## Tool use

The agent has access to three tools defined in `tools.js`:

**`plan_sprint`** — Takes a description of the project, available hours, and team size. Returns a structured breakdown of phases (design, build, polish, demo) with time allocations.

**`generate_pitch`** — Takes a project description and audience. Returns a structured pitch with problem, solution, demo moment, and ask. The agent then voices this naturally rather than reading it verbatim.

**`assign_roles`** — Takes a list of team members with skills. Returns role assignments mapped to the pirate archetypes (Captain, Navigator, Quartermaster, Cannoneer).

Tools are only invoked when the agent decides they're needed. For casual conversation ("what should we call our project?") the agent just responds directly without calling any tool.

---

## Bleach mode

When something goes wrong — API timeout, rate limit, malformed response — the agent enters bleach mode.

```js
// bleach.js
export function handleBleachEvent(error, context) {
  logBleachEvent({ error, context, timestamp: Date.now() })

  if (isRateLimit(error)) return BLEACH_RESPONSES.rate_limit
  if (isTimeout(error)) return BLEACH_RESPONSES.timeout
  if (isContextOverflow(error)) {
    pruneHistory()
    return BLEACH_RESPONSES.memory_reset
  }

  return BLEACH_RESPONSES.generic
}
```

The bleach responses are written in the Captain Coral voice so the user experience stays coherent even during failures. "The seas be rough — I lost my train of thought, try again" is more honest and more usable than a generic error toast.

---

## State management

We use React's `useState` for UI state (active tab, loading indicator, chat history rendered in the component) and `localStorage` for the mission log persistence. There's no Redux, no Zustand, no Context — because we didn't need it.

The only thing that persists across page refreshes is the mission log. The conversation history resets when you close the tab. This is intentional — each hackathon planning session should start fresh.

---

## Design system

The visual layer is documented in `docs/CORAL_DESIGN.md`. The short version: everything maps to a 7-stop coral color ramp defined in `src/utils/colors.js`. CSS custom properties cascade from there. Dark mode works because the variables resolve differently in `prefers-color-scheme: dark` — there are no conditional class names, no JavaScript theme switching, no flicker on load.

---

## What we'd build next

If this weren't a hackathon project:

1. **Server-side API proxy** — Move the Anthropic call to a Vercel Edge Function so the API key never touches the browser
2. **Persistent session storage** — Save the conversation history to localStorage so you can pick up where you left off after a refresh
3. **Team mode** — Shareable mission logs via a tiny Cloudflare KV store, so distributed teams stay in sync
4. **Voice input** — The Web Speech API is good enough now. Talking to your agent while you're writing code is better than typing to it

We'd only add these if each one made the hackathon experience genuinely better. Complexity for its own sake is how projects die.
