/**
 * bleach.js — Agent stress detection and recovery
 *
 * Named after coral bleaching: when reefs are stressed, they expel their
 * symbiotic algae and turn white. They don't die immediately — they strip
 * down and wait for conditions to improve. That's the model here.
 *
 * When something goes wrong, we don't crash. We give a pirate-voiced
 * response that's honest about the problem, and we let the user try again.
 */

// Pirate-voiced fallback messages for different failure types.
// Written to be honest about what went wrong without being technical.
const BLEACH_RESPONSES = {
  rate_limit: `Arr, we've hit the rate limit — too many messages in too short a time. 
Give it a minute and try again. The seas will calm. ⚓`,

  timeout: `The signal got lost somewhere between here and the Anthropic servers. 
Might be the network, might be a busy moment. Try again — it usually works second time. 🌊`,

  context_overflow: `My memory's full, matey. We've had a long voyage together and I've hit 
my context limit. I've cleared the log so we can keep sailing — you may need to 
re-share key details. ☠️`,

  auth_error: `There's a problem with the API key. Check that VITE_ANTHROPIC_API_KEY 
is set in your .env file and that the key is valid at console.anthropic.com. 🔑`,

  generic: `Something went wrong below decks. I didn't catch what — check the browser 
console for the full error. Try again and I'll do better. 🪸`,
}

// Bleach event log — useful for debugging during a hackathon
const bleachLog = []

/**
 * Handle an agent error with appropriate recovery.
 *
 * @param {Error} error — The error that was thrown
 * @param {object} context — { history, userMessage } for context-aware recovery
 * @returns {string} — A pirate-voiced recovery message
 */
export function handleBleachEvent(error, context = {}) {
  const event = {
    timestamp: Date.now(),
    error: error.message,
    type: classifyError(error),
    historyLength: context.history?.length ?? 0,
  }

  bleachLog.push(event)

  // Log to console so developers can see what happened
  console.warn('[Captain Coral] Bleach event:', event)

  return BLEACH_RESPONSES[event.type]
}

/**
 * Classify an error into a bleach event type.
 * @param {Error} error
 * @returns {string}
 */
function classifyError(error) {
  const msg = error.message?.toLowerCase() ?? ''

  if (msg.includes('429') || msg.includes('rate limit')) return 'rate_limit'
  if (msg.includes('401') || msg.includes('403') || msg.includes('auth')) return 'auth_error'
  if (msg.includes('timeout') || msg.includes('network') || msg.includes('fetch')) return 'timeout'
  if (msg.includes('context') || msg.includes('token') || msg.includes('length')) return 'context_overflow'

  return 'generic'
}

/**
 * Get the bleach event log.
 * Useful for debugging — call this from the browser console.
 * @returns {Array}
 */
export function getBleachLog() {
  return [...bleachLog]
}

/**
 * Clear the bleach log.
 */
export function clearBleachLog() {
  bleachLog.length = 0
}
