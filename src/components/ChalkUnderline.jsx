// A wobbly hand-drawn underline, like chalk dragged under a word on
// a blackboard. Wraps a word/phrase and draws the stroke beneath it.
export default function ChalkUnderline({ children, color = '#D4A017' }) {
  return (
    <span className="chalk-underline">
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 12 C 40 18, 70 6, 100 11 C 130 16, 160 6, 198 10"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
