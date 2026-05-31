/**
 * storage.js — Mission log persistence
 *
 * Saves the mission log to localStorage so it survives page refreshes.
 * Deliberately minimal — we only persist what needs to survive a reload.
 * Conversation history resets on refresh (by design, see ARCHITECTURE.md).
 */

const MISSION_LOG_KEY = 'captain-coral:mission-log'
const CREW_KEY = 'captain-coral:crew'

/**
 * Load the mission log from localStorage.
 * Returns the default quests if nothing is saved yet.
 * @returns {Array<{id, title, description, status, color}>}
 */
export function loadMissionLog() {
  try {
    const saved = localStorage.getItem(MISSION_LOG_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // localStorage can fail in private browsing or if quota is exceeded
    // Fail silently and return defaults
  }
  return getDefaultMissions()
}

/**
 * Save the mission log to localStorage.
 * @param {Array} missions
 */
export function saveMissionLog(missions) {
  try {
    localStorage.setItem(MISSION_LOG_KEY, JSON.stringify(missions))
  } catch {
    // Quota exceeded — not worth crashing over
    console.warn('[Captain Coral] Could not save mission log to localStorage')
  }
}

/**
 * Load the crew manifest from localStorage.
 * @returns {Array<{name, role, skills}>}
 */
export function loadCrew() {
  try {
    const saved = localStorage.getItem(CREW_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // Silently fail
  }
  return getDefaultCrew()
}

/**
 * Save the crew manifest to localStorage.
 * @param {Array} crew
 */
export function saveCrew(crew) {
  try {
    localStorage.setItem(CREW_KEY, JSON.stringify(crew))
  } catch {
    console.warn('[Captain Coral] Could not save crew to localStorage')
  }
}

/**
 * Clear all saved data. Called when starting a fresh session.
 */
export function clearAll() {
  try {
    localStorage.removeItem(MISSION_LOG_KEY)
    localStorage.removeItem(CREW_KEY)
  } catch {
    // Silently fail
  }
}

// Default missions for a fresh hackathon session
function getDefaultMissions() {
  return [
    { id: 1, title: 'Design the agent UI',       status: 'active', color: 'coral',  description: 'Craft a pirate-themed shell that won\'t scare the judges' },
    { id: 2, title: 'Hook up the Claude API',     status: 'active', color: 'teal',   description: 'Chain the parrot to the crow\'s nest for real-time wisdom' },
    { id: 3, title: 'Build the Coral Powers tab', status: 'active', color: 'amber',  description: 'Map the c-coral ramp to all agent capabilities' },
    { id: 4, title: 'Write the pitch deck',       status: 'pending', color: 'coral', description: '3 slides: problem, coral solution, demo treasure chest' },
    { id: 5, title: 'Demo rehearsal',             status: 'pending', color: 'teal',  description: '2 min live demo + 1 min Q&A storm survival' },
    { id: 6, title: 'Submit the treasure map',    status: 'pending', color: 'amber', description: 'GitHub repo + devpost + a bottle with a note' },
  ]
}

function getDefaultCrew() {
  return [
    { role: 'Captain',       description: 'Product vision & pitch, keeps the ship from sinking' },
    { role: 'Navigator',     description: 'Backend & API integrations, charts the course' },
    { role: 'Quartermaster', description: 'Frontend & UI/UX, guards the treasure chest\'s look' },
    { role: 'Cannoneer',     description: 'Demo & testing, fires the final salvo' },
  ]
}
