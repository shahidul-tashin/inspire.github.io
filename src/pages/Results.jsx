import MarkCard from '../components/MarkCard.jsx'

const achievers = [
  { name: 'Nusrat Jahan', batch: 'HSC 2025', result: 'GPA 5.00', placed: 'University of Dhaka' },
  { name: 'Imtiaz Chowdhury', batch: 'Admission 2025', result: 'Ka Unit, Rank 112', placed: 'BUET' },
  { name: 'Sadia Islam', batch: 'HSC 2024', result: 'GPA 5.00', placed: 'Dhaka Medical College' },
  { name: 'Rakibul Hasan', batch: 'SSC 2024', result: 'GPA 5.00', placed: 'Notre Dame College' },
  { name: 'Proma Akter', batch: 'Admission 2024', result: 'Gha Unit, Rank 34', placed: 'Jahangirnagar University' },
  { name: 'Shafiul Azam', batch: 'HSC 2024', result: 'GPA 4.92', placed: 'BUET (Civil)' },
]

export default function Results() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-4">
        Results
      </p>
      <h1 className="font-display text-4xl md:text-5xl text-board font-semibold mb-4">
        A decade of result slips.
      </h1>
      <p className="text-ink/70 max-w-2xl mb-12 leading-relaxed">
        Figures below are pooled across every batch, not our best single
        year — ask the front desk for the full board-exam breakdown by
        subject.
      </p>

      <div className="grid sm:grid-cols-3 gap-5 mb-16">
        <MarkCard code="SSC" figure="98%" label="Pass rate, 2026" remark="164 of 167 appeared." />
        <MarkCard code="HSC" figure="94%" label="Pass rate, 2026" remark="141 of 150 appeared." />
        <MarkCard code="ADM" figure="38" label="Public university seats" remark="Ka/Kha/Gha combined, 2026." />
      </div>

      <h2 className="font-display text-2xl md:text-3xl text-board font-semibold mb-8">
        Where our students landed
      </h2>
      <div className="overflow-x-auto border border-ink/15 rounded-sm bg-white/40">
        <table className="table">
          <thead>
            <tr className="font-mono text-xs uppercase tracking-widest text-ink/60 border-b border-ink/15">
              <th>Name</th>
              <th>Batch</th>
              <th>Result</th>
              <th>Now at</th>
            </tr>
          </thead>
          <tbody>
            {achievers.map((a) => (
              <tr key={a.name} className="border-b border-ink/10 last:border-none">
                <td className="font-display font-semibold text-ink">{a.name}</td>
                <td className="font-mono text-sm text-brick">{a.batch}</td>
                <td className="text-sm text-ink/70">{a.result}</td>
                <td className="text-sm text-ink/70">{a.placed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
