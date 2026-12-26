const actions = [
  'button.primary',
  'a.primary',
  '.account-link',
  '.auth-options button',
  '.code-panel button',
  '.sync-tools button',
  '.notebook-entry .presets button',
  '.student-box form button',
  '.student-box .presets button',
].join(',')

// Capture before a route change or form submission can remove the tapped button.
export function pulseAction(event: MouseEvent) {
  if (!(event.target instanceof Element)) return
  const action = event.target.closest(actions)
  if (!action || action.matches(':disabled, [aria-disabled="true"]')) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const { left, top, width, height } = action.getBoundingClientRect()
  if (!width || !height) return
  const pulse = document.createElement('span')
  pulse.className = 'action-pulse'
  pulse.setAttribute('aria-hidden', 'true')
  // The account link stays mounted but can move and resize during navigation.
  if (action.matches('.account-link')) {
    action.append(pulse)
    const feedback = pulse.animate([{ opacity: 0.14 }, { opacity: 0 }], {
      duration: 250,
      easing: 'ease-out',
    })
    feedback.onfinish = feedback.oncancel = () => pulse.remove()
    return
  }
  Object.assign(pulse.style, {
    left: left + 'px',
    top: top + 'px',
    width: width + 'px',
    height: height + 'px',
    borderRadius: getComputedStyle(action).borderRadius,
  })
  document.body.append(pulse)
  const animation = pulse.animate(
    [
      { boxShadow: '0 0 0 1px #31b796', opacity: 0.65 },
      { boxShadow: '0 0 0 10px #31b796', opacity: 0 },
    ],
    { duration: 360, easing: 'ease-out' },
  )
  animation.onfinish = animation.oncancel = () => pulse.remove()
}
