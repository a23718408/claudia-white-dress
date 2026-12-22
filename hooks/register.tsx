import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { LOOK, REPLY } from './look'
import { SOFT, VIVID } from './scene'

const COMMAND = 'claudia-theme'
const PLUGIN = 'claudia-white-dress'
const MODES = ['soft', 'vivid', 'plain'] as const
type Mode = (typeof MODES)[number]

const isMode = (value: unknown): value is Mode => MODES.some(mode => mode === value)

// A chat column with little room beside it is covered whole by this glass, so keep it thin.
const lookFor = (mode: Mode): ThemeSetArgs => {
  if (mode === 'plain') {
    return LOOK
  }
  if (mode === 'soft') {
    return { ...LOOK, backdrop: { scene: mode, glass: { blur: 0, opacity: 0.42 } } }
  }

  return {
    ...LOOK,
    backdrop: { scene: mode, glass: { blur: 0, opacity: 0.5 } },
    style: { ...LOOK.style, AssistantMessage: { ...REPLY, backgroundColor: '#fffdfb99' } },
  }
}

const apply = async ($: EngineInterface) => {
  const saved = await $.store.get('mode')
  const look = lookFor(isMode(saved) ? saved : 'soft')

  // A build that takes no `style` refuses the whole set, so fall back without it.
  try {
    return await $.theme.set(look)
  } catch (error) {
    $.ui.log(String(error))
    const { style: _style, ...rest } = look

    return $.theme.set(rest)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'claudia 白裙主題:on 啟用、off 停用、soft 柔和背景、vivid 全彩背景、plain 只有配色',
      argumentHint: 'on|off|soft|vivid|plain',
    })

    if ((await $.store.get('isOff')) !== true) {
      await apply($)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.plugin.split('@')[0] !== PLUGIN) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={e.props.scene === 'vivid' ? VIVID : SOFT} alt="橘髮白裙的女孩抱著書,站在橘色與白色的花田裡" />
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const wanted = e.args.trim().toLowerCase()

    if (wanted === 'off') {
      await $.store.set('isOff', true)
      await $.theme.clear()

      return { text: 'claudia 白裙已停用,之後的對話也不會套用。' }
    }

    if (wanted !== 'on' && !isMode(wanted)) {
      return { text: '用法:/claudia-theme on、off、soft(柔和背景)、vivid(全彩背景)或 plain(只有配色)' }
    }

    if (isMode(wanted)) {
      await $.store.set('mode', wanted)
    }
    await $.store.set('isOff', false)
    const set = await apply($)

    return { text: set.isDrawn ? 'claudia 白裙已套用。' : `已設為啟用,但目前沒有畫面套用:${set.reason}` }
  })
}
