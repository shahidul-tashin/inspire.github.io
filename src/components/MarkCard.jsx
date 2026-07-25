// Styled like a tabulated result slip: a subject code, a big
// monospace figure standing in for a "mark", and a remark line.
export default function MarkCard({ code, figure, label, remark }) {
  return (
    <div className="mark-card rounded-sm p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-ink/50">
        <span>{code}</span>
        <span>Result</span>
      </div>
      <div className="font-mono text-4xl font-semibold text-board leading-none">
        {figure}
      </div>
      <div className="font-display text-lg text-ink">{label}</div>
      <div className="perforated pt-2 text-sm text-ink/60">{remark}</div>
    </div>
  )
}
