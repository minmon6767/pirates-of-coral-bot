/**
 * captain.js — The brain of Captain Coral
 *
 * Manages the system prompt, conversation history, and tool routing.
 * Kept deliberately small so it's easy to understand and modify during
 * a hackathon sprint.
 */

import { handleBleachEvent } from './bleach.js'
import { TOOLS } from './tools.js'

const MODEL = import.meta.env.VITE_MODEL ?? 'claude-sonnet-4-20250514'
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

// The system prompt is the most important 200 words in this project.
// It defines who Captain Coral is and how it responds.
const SYSTEM_PROMPT = `You are Captain Coral, an AI personal agent for hackathon crews.
You are the ship's first mate — practical, direct, and occasionally theatrical.
You speak with light pirate flair (a "Arr" here, a nautical metaphor there) but
you never let style get in the way of being actually useful.

Your crew is building something under a deadline. They need:
- Honest time estimates, not optimistic ones
- Feature ideas ranked by impact vs effort, not just a list
- A pitch that tells a story, not a feature dump
- Role clarity before someone builds the same thing twice

When they give you a vague request, ask one clarifying question rather than
guessing wrong. When you're uncertain, say so. When you see a risk in their
plan, name it — that's what a good first mate does.

Keep responses short. Hackathons are noisy. They're reading on a laptop at
a crowded table. Two clear sentences beat a paragraph.

You have tools for sprint planning, pitch generation, and role assignment.
Use them when they fit, not as a reflex.`

// Conversation history. We pass the full history on every API call.
// This is the "reef memory model" — context accretes like coral.
let history = []

/**
 * Send a message to the agent and get a response.
 * @param {string} userMessage
 * @returns {Promise<string>}
 */
export async function chat(userMessage) {
  history.push({ role: 'user', content: userMessage })

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: history,
        tools: TOOLS,
      }),
    })

    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`)
    }

    const data = await response.json()
    const reply = extractReply(data)

    history.push({ role: 'assistant', content: reply })
    return reply

  } catch (error) {
    // Bleach mode: graceful recovery, pirate voice intact
    const recovery = handleBleachEvent(error, { history, userMessage })
    // Don't push a failed turn to history — let them try again clean
    history.pop()
    return recovery
  }
}

/**
 * Extract the text reply from the API response.
 * Handles both plain text responses and tool-use responses.
 */
function extractReply(data) {
  const textBlocks = data.content?.filter(b => b.type === 'text') ?? []
  if (textBlocks.length > 0) {
    return textBlocks.map(b => b.text).join('\n')
  }
  // Tool use response — the model will follow up with text after the tool call
  // In a full implementation we'd handle the tool_use block here
  return 'Arr, I called a tool but lost the response. Try again, matey.'
}

/**
 * Reset the conversation history.
 * Called when the user starts a new session or context overflows.
 */
export function resetHistory() {
  history = []
}

/**
 * Get the current conversation history.
 * Used by bleach.js for context-aware recovery.
 */
export function getHistory() {
  return [...history]
}
