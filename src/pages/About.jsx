import ChalkUnderline from '../components/ChalkUnderline.jsx'

const principles = [
  {
    title: 'Small batches, by design',
    body: 'No batch runs past 30 seats, so a teacher can still call every student by name and know their weak chapter.',
  },
  {
    title: 'Weekly tests, not just monthly',
    body: 'Every subject is tested weekly on a rolling syllabus, so gaps surface before the board exam does.',
  },
  {
    title: 'Hand-graded scripts',
    body: 'Every answer script is marked by hand with margin notes — not just a score, but where the mark was lost.',
  },
  {
    title: 'Parents in the loop',
    body: 'A printed progress card goes home every month, and parents are invited to sit with a teacher each term.',
  },
]

export default function About() {
  return (
    <div>
      <section className="max-w-4xl mx-auto px-4 md:px-6 pt-16 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-4">
          About the academy
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-board font-semibold leading-tight">
          Started in a two-room flat in{' '}
          <ChalkUnderline color="#A63D2F">2015</ChalkUnderline>.
        </h1>
        <p className="mt-6 text-ink/75 text-lg leading-relaxed">
          Prottasha Academy began with fourteen SSC candidates and one
          whiteboard, run by three teachers who'd just finished their own
          university admission tests. Eleven years on, the batches are
          bigger, the building has three floors, but the register still
          gets called out loud every single day — because that's the part
          that actually works.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-6 pb-6">
        <div className="flex gap-6">
          <div className="margin-rule shrink-0 hidden sm:block" />
          <div className="space-y-6 text-ink/75 leading-relaxed">
            <p>
              We coach three groups: SSC and HSC science students working
              toward board exams, and admission-test candidates preparing
              for public university, engineering and medical entrance.
              Each group sits a different routine, but the same method —
              teach, test weekly, mark by hand, correct the gap.
            </p>
            <p>
              Class sizes stay under thirty on purpose. It costs more per
              student to run it this way, and it's the one thing we've
              never cut, even in years when everything else got tighter.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-6 py-14">
        <h2 className="font-display text-3xl text-board font-semibold mb-10">
          How a batch actually runs
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {principles.map((p) => (
            <div key={p.title} className="border border-ink/15 rounded-sm p-6 bg-white/40">
              <div className="font-display text-lg font-semibold text-ink mb-2">
                {p.title}
              </div>
              <p className="text-sm text-ink/70 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
