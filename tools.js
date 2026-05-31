/**
 * tools.js — Tool definitions for Captain Coral
 *
 * These are passed to the Anthropic API so the model knows what it can call.
 * Each tool description is written for the model to read, not for humans —
 * be specific about what inputs it needs and what it returns.
 */

export const TOOLS = [
  {
    name: 'plan_sprint',
    description: `Break a hackathon project into a realistic sprint plan.
      Call this when the user wants to plan their time, build a schedule,
      or figure out what's achievable in the hours they have.
      Returns phases with time allocations and key deliverables per phase.`,
    input_schema: {
      type: 'object',
      properties: {
        project_description: {
          type: 'string',
          description: 'What the team is building, in plain English',
        },
        available_hours: {
          type: 'number',
          description: 'Total hours available for the hackathon',
        },
        team_size: {
          type: 'number',
          description: 'Number of people on the team',
        },
        has_design: {
          type: 'boolean',
          description: 'Whether the team has someone focused on UI/UX',
        },
      },
      required: ['project_description', 'available_hours', 'team_size'],
    },
  },

  {
    name: 'generate_pitch',
    description: `Generate a structured pitch for the hackathon demo.
      Call this when the user wants help with their presentation, pitch,
      or how to explain their project to judges.
      Returns a narrative structure: problem, solution, demo moment, and ask.`,
    input_schema: {
      type: 'object',
      properties: {
        project_description: {
          type: 'string',
          description: 'What was built and how it works',
        },
        target_audience: {
          type: 'string',
          description: 'Who the judges are (technical, business, general public)',
        },
        time_limit_minutes: {
          type: 'number',
          description: 'How many minutes the pitch has to be',
        },
        key_differentiator: {
          type: 'string',
          description: "What makes this project different from the obvious approach — the 'why us' angle",
        },
      },
      required: ['project_description'],
    },
  },

  {
    name: 'assign_roles',
    description: `Map team members to pirate crew roles based on their skills.
      Call this when the user wants to divide responsibilities or clarify who does what.
      Returns role assignments with specific responsibilities for each person.
      The four roles are: Captain (product/pitch), Navigator (backend/API),
      Quartermaster (frontend/UX), Cannoneer (testing/demo).`,
    input_schema: {
      type: 'object',
      properties: {
        team_members: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              skills: {
                type: 'array',
                items: { type: 'string' },
                description: 'e.g. ["React", "design", "Python", "public speaking"]',
              },
            },
            required: ['name'],
          },
          description: 'List of team members with their skills',
        },
        project_type: {
          type: 'string',
          description: 'What kind of project this is — affects how roles are weighted',
        },
      },
      required: ['team_members'],
    },
  },
]

/**
 * Execute a tool call from the model.
 * In the current implementation these return structured data that
 * the agent incorporates into its response.
 *
 * @param {string} toolName
 * @param {object} inputs
 * @returns {object}
 */
export function executeTool(toolName, inputs) {
  switch (toolName) {
    case 'plan_sprint':
      return buildSprintPlan(inputs)
    case 'generate_pitch':
      return buildPitch(inputs)
    case 'assign_roles':
      return buildRoleAssignment(inputs)
    default:
      return { error: `Unknown tool: ${toolName}` }
  }
}

function buildSprintPlan({ project_description, available_hours, team_size }) {
  // Simple heuristic allocation — the model will narrate this sensibly
  const phases = [
    { name: 'Design & setup',    pct: 0.15, focus: 'Architecture decisions, UI wireframes, repo setup' },
    { name: 'Core build',        pct: 0.50, focus: 'The main feature — the thing that has to work for the demo' },
    { name: 'Integration & bug', pct: 0.20, focus: 'Connecting pieces, fixing the obvious breaks' },
    { name: 'Polish & demo',     pct: 0.15, focus: 'Demo script, edge case handling, final cuts' },
  ]

  return {
    project: project_description,
    total_hours: available_hours,
    team_size,
    phases: phases.map(p => ({
      ...p,
      hours: Math.round(available_hours * p.pct * 10) / 10,
    })),
  }
}

function buildPitch({ project_description, target_audience, time_limit_minutes = 3, key_differentiator }) {
  return {
    structure: {
      hook:       '15 seconds — one sentence that makes the judge lean forward',
      problem:    `${Math.round(time_limit_minutes * 0.25 * 60)}s — the pain, made real with a specific example`,
      solution:   `${Math.round(time_limit_minutes * 0.30 * 60)}s — what you built and how it solves the pain`,
      demo:       `${Math.round(time_limit_minutes * 0.30 * 60)}s — live demo, the single most impressive moment`,
      close:      `${Math.round(time_limit_minutes * 0.15 * 60)}s — what you'd build next, invite questions`,
    },
    audience: target_audience ?? 'general',
    differentiator: key_differentiator ?? 'not specified — consider adding this',
  }
}

function buildRoleAssignment({ team_members, project_type }) {
  const roles = ['Captain', 'Navigator', 'Quartermaster', 'Cannoneer']
  const assigned = team_members.slice(0, 4).map((member, i) => ({
    name: member.name,
    role: roles[i] ?? 'Crew',
    skills: member.skills ?? [],
  }))

  return { assignments: assigned, project_type: project_type ?? 'general' }
}
