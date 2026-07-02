// Central animation config + helpers.

// When true, entrance/reveal animations are skipped and content renders in its
// natural (visible) state. Enabled via ?static in the URL or the OS
// reduced-motion preference. Keeps the design accessible and easy to verify.
export const REDUCE_MOTION =
  typeof window !== 'undefined' &&
  (new URLSearchParams(window.location.search).has('static') ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

// Touch / coarse pointer — used to disable the custom cursor and heavy pins.
export const IS_TOUCH =
  typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches

export const EASE = 'power4.out'
export const EASE_SOFT = 'power2.out'
