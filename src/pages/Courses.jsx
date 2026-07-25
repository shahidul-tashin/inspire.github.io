import { Link } from 'react-router-dom'

const batches = [
  {
    code: 'SSC-24-A',
    name: 'SSC Science — Morning',
    days: 'Sat, Mon, Wed',
    time: '7:00 – 9:00 am',
    subjects: 'Physics, Chemistry, Higher Math, Biology',
    seats: '6 of 30 open',
  },
  {
    code: 'SSC-24-B',
    name: 'SSC Science — Afternoon',
    days: 'Sun, Tue, Thu',
    time: '3:00 – 5:00 pm',
    subjects: 'Physics, Chemistry, Higher Math, Biology',
    seats: '12 of 30 open',
  },
  {
    code: 'HSC-24-A',
    name: 'HSC Science — Batch A',
    days: 'Sat, Mon, Wed',
    time: '5:30 – 8:00 pm',
    subjects: 'Physics, Chemistry, Higher Math, Biology, ICT',
    seats: 'Full — waitlist only',
  },
  {
    code: 'ADM-KA',
    name: 'Admission — Ka Unit (Engineering/Science)',
    days: 'Sun, Tue, Thu',
    time: '4:00 – 6:30 pm',
    subjects: 'Physics, Chemistry, Math, English',
    seats: '4 of 25 open',
  },
  {
    code: 'ADM-GA',
    name: 'Admission — Gha Unit (Commerce/Arts crossover)',
    days: 'Sat, Mon, Wed',
    time: '6:30 – 8:30 pm',
    subjects: 'Bangla, English, GK, Analytical Ability',
    seats: '9 of 25 open',
  },
  {
    code: 'MED-PRE',
    name: 'Medical Admission Prep',
    days: 'Daily except Fri',
    time: '9:00 – 11:00 am',
    subjects: 'Biology, Chemistry, Physics, English',
    seats: '3 of 20 open',
  },
]

export default function Courses() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-4">
        Batch routine
      </p>
      <h1 className="font-display text-4xl md:text-5xl text-board font-semibold mb-4">
        Find a seat that fits your day.
      </h1>
      <p className="text-ink/70 max-w-2xl mb-10 leading-relaxed">
        Every batch runs three sessions a week except the daily medical
        batch. Fees are billed monthly and include weekly test papers.
        Ask at the front desk about sibling and merit discounts.
      </p>

      <div className="overflow-x-auto border border-ink/15 rounded-sm bg-white/40">
        <table className="table">
          <thead>
            <tr className="font-mono text-xs uppercase tracking-widest text-ink/60 border-b border-ink/15">
              <th>Code</th>
              <th>Batch</th>
              <th>Days</th>
              <th>Time</th>
              <th>Subjects</th>
              <th>Seats</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((b) => (
              <tr key={b.code} className="border-b border-ink/10 last:border-none">
                <td className="font-mono text-sm text-brick">{b.code}</td>
                <td className="font-display font-semibold text-ink">{b.name}</td>
                <td className="text-sm text-ink/70">{b.days}</td>
                <td className="text-sm text-ink/70 whitespace-nowrap">{b.time}</td>
                <td className="text-sm text-ink/70">{b.subjects}</td>
                <td className="text-sm">
                  <span
                    className={
                      b.seats.startsWith('Full')
                        ? 'text-brick font-semibold'
                        : 'text-board font-semibold'
                    }
                  >
                    {b.seats}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 chalkboard rounded-sm p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="font-display text-xl text-chalk max-w-md">
          Not sure which batch fits? Sit a free diagnostic test first.
        </p>
        <Link to="/contact" className="btn bg-gold hover:bg-gold-soft border-none text-ink font-semibold rounded-sm px-6 shrink-0">
          Book a Free Seat Test
        </Link>
      </div>
    </div>
  )
}
