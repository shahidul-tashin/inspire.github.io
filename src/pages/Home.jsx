import { Link } from 'react-router-dom'
import ChalkUnderline from '../components/ChalkUnderline.jsx'
import MarkCard from '../components/MarkCard.jsx'

const courses = [
  {
    code: 'SSC-24',
    name: 'SSC Science Batch',
    desc: 'Physics, Chemistry, Higher Math & Biology — class 9–10, board-aligned.',
  },
  {
    code: 'HSC-24',
    name: 'HSC Science Batch',
    desc: 'Full syllabus coverage plus weekly model tests for class 11–12.',
  },
  {
    code: 'ADM-VARSITY',
    name: 'University Admission (Ka/Kha/Gha)',
    desc: 'Unit-wise prep for Dhaka, Jahangirnagar, Rajshahi and cluster admission tests.',
  },
  {
    code: 'ADM-ENGG/MED',
    name: 'Engineering & Medical Admission',
    desc: 'BUET/engineering & medical entrance drills with daily problem sets.',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="chalkboard relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-4">
              Batch admissions open — Autumn 2026
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk font-semibold leading-[1.08]">
              Where discipline turns into a{' '}
              <ChalkUnderline>result slip</ChalkUnderline> you're proud of.
            </h1>
            <p className="mt-6 font-body text-chalk/75 text-lg max-w-lg leading-relaxed">
              Prottasha Academy has coached SSC, HSC and admission-test
              candidates in Dhaka for eleven years — small batches, weekly
              tests, and teachers who know your roll number by heart.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn bg-gold hover:bg-gold-soft border-none text-ink font-semibold rounded-sm px-6">
                Book a Free Seat Test
              </Link>
              <Link to="/courses" className="btn btn-outline border-chalk/40 text-chalk hover:bg-chalk/10 hover:border-chalk/40 rounded-sm px-6">
                See Batch Routine
              </Link>
            </div>
          </div>

          {/* Mock "notice board" card */}
          <div className="mark-card rounded-sm p-6 rotate-1">
            <div className="font-mono text-xs uppercase tracking-widest text-ink/50 border-b border-ink/10 pb-2 mb-3">
              Notice Board — This Week
            </div>
            <ul className="space-y-3 font-body text-sm text-ink/80">
              <li className="flex gap-2">
                <span className="text-brick font-semibold">Sat</span>
                Physics weekly test — Chapter 4, Room 3
              </li>
              <li className="flex gap-2">
                <span className="text-brick font-semibold">Mon</span>
                Higher Math doubt-clearing, 5:00 pm
              </li>
              <li className="flex gap-2">
                <span className="text-brick font-semibold">Wed</span>
                Admission-test mock exam (Ka unit)
              </li>
              <li className="flex gap-2">
                <span className="text-brick font-semibold">Thu</span>
                Parents' meeting, HSC batch
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mark-sheet stats */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 -mt-10 md:-mt-14 relative z-10">
        <div className="grid sm:grid-cols-3 gap-5">
          <MarkCard code="YRS" figure="11" label="Years running" remark="Since 2015, same building." />
          <MarkCard code="A+" figure="212" label="A+ in SSC/HSC, 2026" remark="Out of 340 appeared." />
          <MarkCard code="ADM" figure="38" label="Public university seats" remark="Ka/Kha/Gha units combined." />
        </div>
      </section>

      {/* Courses preview */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-20">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-display text-3xl md:text-4xl text-board font-semibold">
            Current Batches
          </h2>
          <Link to="/courses" className="font-mono text-sm text-brick hover:underline">
            Full routine →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {courses.map((c) => (
            <div key={c.code} className="border border-ink/15 rounded-sm p-6 bg-white/40 hover:bg-white/70 transition-colors">
              <div className="font-mono text-xs uppercase tracking-widest text-brick mb-2">
                {c.code}
              </div>
              <div className="font-display text-xl font-semibold text-ink mb-2">
                {c.name}
              </div>
              <p className="text-sm text-ink/70 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / testimonial */}
      <section className="chalkboard py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <p className="font-display text-2xl md:text-3xl text-chalk leading-snug">
            "Every teacher here remembers which mistake you made last week —
            that's the whole method."
          </p>
          <p className="mt-4 font-mono text-sm text-gold">
            — Nusrat Jahan, HSC 2025 batch, now at DU
          </p>
        </div>
      </section>
    </div>
  )
}
