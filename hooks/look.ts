import type { ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const { theme, problems } = makeColors({
  label: 'claudia 白裙',
  only: 'light',
  light: {
    gray: {
      anchors: {
        'surface-0': '#f7e6da', // sidebar side, the darkest surface
        'surface-1': '#fdf7f2', // main background
        'surface-2': '#fffdfb', // panels, code, message box
        'text-primary': '#3a2422',
        'text-secondary': '#7a5247',
        'text-muted': '#7a5247',
      },
    },
    roles: {
      // 500 fills buttons, 550 is their hover, 600 is link and keyword text, 450 (the flower) tints selections.
      accent: {
        seed: '#b9471f',
        stops: { 450: '#d9602f', 500: '#b9471f', 550: '#a83e19', 600: '#a83e19', 700: '#7d2c10' },
        fillShade: 500,
      },
      success: { seed: '#4d6420', stops: { 600: '#4d6420' }, fillShade: 600 }, // strings
      pro: { seed: '#8a3a5c', stops: { 600: '#8a3a5c' } }, // numbers
      warning: { seed: '#e9b25a', stops: { 200: '#e9b25a', 600: '#7a4a00' } }, // gold
      danger: '#b3261e', // stays a red, so errors still read as errors
    },
    // The app tints diff lines with 20% of these, so they are as light as 4.5:1 allows.
    git: {
      added: '#4d661b',
      removed: '#a03c2d',
      modified: '#6b5000',
      merged: '#6a3fb0',
      closed: '#a3271c',
      conflicting: '#8a3f0c',
      draft: '#5f5550',
    },
  },
})

const light = { ...theme.inputs.light, 'role-accent-on': '#ffffff' as const }

export const PROBLEMS = problems

export const REPLY: ThemeMessageRule = {
  color: '#3a2422',
  backgroundColor: '#fffdfbe0', // 88%
  radius: 12,
  paddingX: 14,
  paddingY: 10,
}

export const LOOK: ThemeSetArgs = {
  overrideColorScheme: 'light',
  colors: { ...theme, inputs: { light } },
  style: {
    UserMessage: { color: '#3a2422', backgroundColor: '#f7e6da' },
    AssistantMessage: REPLY,
  },
}
