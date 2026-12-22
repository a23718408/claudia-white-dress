import { expect, test } from 'claude-code/testing'

const glass = { blur: 64, opacity: 0.9 }

for (const scene of ['soft', 'vivid'] as const) {
  test(`the ${scene} scene is drawn on desktop`, async $ => {
    const ui = await $.ui.mount({
      plugin: 'claudia-white-dress',
      surface: 'desktop',
      component: 'Backdrop',
      props: { scene, plugin: 'claudia-white-dress', glass },
    })
    expect(await ui.find({ type: 'Svg' })).toBeDefined()
    await ui.unmount()
  })
}
