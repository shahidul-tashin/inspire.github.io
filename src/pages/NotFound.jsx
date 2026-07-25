import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-28 text-center">
      <div className="font-mono text-sm text-brick uppercase tracking-widest mb-4">
        Roll not found
      </div>
      <h1 className="font-display text-5xl md:text-6xl text-board font-semibold mb-6">
        404
      </h1>
      <p className="text-ink/70 mb-10">
        That page didn't turn up in our register. It may have moved, or
        the address was typed wrong — like a roll number missing a digit.
      </p>
      <Link to="/" className="btn bg-gold hover:bg-gold-soft border-none text-ink font-semibold rounded-sm px-6">
        Back to Home
      </Link>
    </div>
  )
}
