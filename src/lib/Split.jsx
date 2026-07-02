// Split text into per-character / per-word spans wrapped in overflow-hidden
// masks. The hidden start state is set by GSAP (fromTo yPercent:105) inside each
// component's layout effect — NOT via an inline CSS transform. That matters:
// a CSS `translateY(105%)` gets parsed by GSAP into a residual pixel `y`, which
// then survives yPercent animations and leaves the text stuck off-screen.

export function SplitChars({ text, className = '', charClass = '' }) {
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {word.split('').map((ch, ci) => (
            <span key={ci} className="inline-block overflow-hidden align-bottom">
              <span data-char className={`inline-block will-change-transform ${charClass}`}>
                {ch}
              </span>
            </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

export function SplitWords({ text, className = '', wordClass = '' }) {
  const parts = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {parts.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <span data-word className={`inline-block will-change-transform ${wordClass}`}>
            {word}
          </span>
          {i < parts.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}
