export default function StatsBar({ words }) {
  const total = words.length
  const learned = words.filter((w) => w.learned).length
  const correct = words.reduce((s, w) => s + w.correct, 0)
  const wrong = words.reduce((s, w) => s + w.wrong, 0)
  const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : null
  const progress = total > 0 ? Math.round((learned / total) * 100) : 0

  const cards = [
    { label: 'Toplam kelime', value: total },
    { label: 'Öğrenilen', value: learned },
    { label: 'Öğrenilecek', value: total - learned },
    { label: 'Test başarısı', value: accuracy === null ? '—' : `%${accuracy}` },
  ]

  return (
    <section className="mb-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">{c.label}</p>
            <p className="font-display text-3xl font-bold text-slate-900">{c.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-sm text-slate-600">
          <span>İlerleme</span>
          <span>%{progress} öğrenildi</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  )
}
