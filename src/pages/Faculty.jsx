const faculty = [
  {
    initials: 'RA',
    name: 'Rafiqul Alam',
    subject: 'Physics',
    note: 'MSc, DU. Teaching Physics here since the two-room-flat days.',
  },
  {
    initials: 'SB',
    name: 'Sharmin Begum',
    subject: 'Higher Math',
    note: 'BSc Engg, BUET. Sets every weekly test paper herself.',
  },
  {
    initials: 'MK',
    name: 'Mahfuzur Kabir',
    subject: 'Chemistry',
    note: 'MSc, JU. Runs the Saturday problem-solving clinic.',
  },
  {
    initials: 'FN',
    name: 'Farhana Nasrin',
    subject: 'Biology',
    note: 'MBBS. Leads the medical admission batch.',
  },
  {
    initials: 'TI',
    name: 'Tanvir Islam',
    subject: 'English',
    note: 'MA English, DU. Also handles admission-test writing drills.',
  },
  {
    initials: 'AH',
    name: 'Ayesha Haque',
    subject: 'ICT & Analytical Ability',
    note: 'BSc CSE. Newest teacher, already has a waitlist.',
  },
]

export default function Faculty() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-4">
        Faculty
      </p>
      <h1 className="font-display text-4xl md:text-5xl text-board font-semibold mb-4">
        The people behind the register.
      </h1>
      <p className="text-ink/70 max-w-2xl mb-12 leading-relaxed">
        Six full-time teachers, each covering one subject across every
        batch — so a student never has more than one Physics teacher to
        get used to.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {faculty.map((f) => (
          <div key={f.initials} className="border border-ink/15 rounded-sm bg-white/40 p-6 flex gap-4">
            <div className="shrink-0 h-14 w-14 rounded-sm bg-board text-chalk font-display font-semibold text-lg flex items-center justify-center">
              {f.initials}
            </div>
            <div>
              <div className="font-display text-lg font-semibold text-ink">
                {f.name}
              </div>
              <div className="font-mono text-xs uppercase tracking-widest text-brick mt-0.5 mb-2">
                {f.subject}
              </div>
              <p className="text-sm text-ink/70 leading-relaxed">{f.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
