/**
 * colors.js — The coral color ramp
 *
 * Every color in the Captain Coral UI comes from here.
 * Don't hardcode hex values in components — import from this file
 * or use the CSS custom properties defined in index.css.
 *
 * The ramp runs from 50 (lightest, backgrounds) to 900 (darkest, text on coral).
 * Stop 400 is the "primary" — works on both light and dark backgrounds.
 */

export const CORAL = {
  50:  '#FAECE7',
  100: '#F5C4B3',
  200: '#F0997B',
  400: '#D85A30',
  600: '#993C1D',
  800: '#712B13',
  900: '#4A1B0C',
}

// Semantic aliases — use these in component code for clarity
export const CORAL_TOKENS = {
  // Backgrounds
  bgSubtle:   CORAL[50],    // Hover fills, selected states
  bgLight:    CORAL[100],   // Light badges, pills
  
  // Borders
  borderHover:   CORAL[200],  // Border on hover
  borderActive:  CORAL[400],  // Active/focused border
  
  // Actions
  primary:       CORAL[400],  // Buttons, links, active indicators
  primaryStrong: CORAL[600],  // Button backgrounds (dark variant)
  
  // Text on coral backgrounds
  textOnLight:   CORAL[800],  // Text on CORAL[50] or CORAL[100] fills
  textOnMid:     CORAL[900],  // Text on CORAL[200] fills
}

// Teal accent — used for the "sea" elements (navigation, success states)
export const TEAL = {
  50:  '#E1F5EE',
  400: '#1D9E75',
  600: '#0F6E56',
  900: '#04342C',
}

// Amber — used for warnings and the mission log indicators
export const AMBER = {
  50:  '#FAEEDA',
  400: '#BA7517',
  600: '#854F0B',
}
