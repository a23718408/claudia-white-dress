import { expect, mock, test } from 'claude-code/testing'

import { LOOK, PROBLEMS } from './look'

test('Desktop paints the palette and it keeps the asked colors', () => {
  expect(PROBLEMS.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  const light = LOOK.colors?.inputs.light ?? {}
  expect(light['gray-10']).toBe('#fdf7f2')
  expect(light['gray-0']).toBe('#fffdfb')
  expect(light['gray-900']).toBe('#3a2422')
  expect(light['role-accent-fill']).toBe('#b9471f')
  expect(light['role-accent-600']).toBe('#a83e19')
})
