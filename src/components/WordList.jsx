import { useMemo, useState } from 'react'
import { levelStyles, speak } from '../utils'

const FILTRELER = [
  { key: 'hepsi', label: 'Hepsi' },
  { key: 'ogrenilecek', label: 'Öğrenilecek' },
  { key: 'ogrenildi', label: 'Öğrenildi' },
]

export default function WordList({ words, onToggle, onEdit, onDelete }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('hepsi')

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    return [...words]
      .sort((a, b) => b.createdAt - a.createdAt)
      .filter((w) => (filter === 'hepsi' ? true : filter === 'ogrenildi' ? w.learned : !w.learned))
      .filter(
        (w) =>
          !q ||
          w.word.toLocaleLowerCase('tr').includes(q) ||
          w.meaning.toLocaleLowerCase('tr').includes(q),
      )
  }, [words, query, filter])

  return (
    <section>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Kelime veya anlam ara…"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:max-w-xs"
        />
        <div className="flex gap-2">
          {FILTRELER.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === f.key ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          {words.length === 0 ? 'Defterin boş. Yukarıdan ilk kelimeni ekle! ✍️' : 'Aramana uyan kelime bulunamadı.'}
        </div>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {visible.map((w) => (
            <li
              key={w.id}
              className={`rounded-2xl border bg-white p-5 transition ${
                w.learned ? 'border-emerald-200' : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display truncate text-xl font-bold text-slate-900">{w.word}</h3>
                    <button
                      onClick={() => speak(w.word)}
                      title="Telaffuzu dinle"
                      aria-label={`${w.word} kelimesini dinle`}
                      className="rounded-full p-1 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      🔊
                    </button>
                  </div>
                  <p className="text-slate-700">{w.meaning}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${levelStyles[w.level]}`}>
                  {w.level}
                </span>
              </div>
              {w.example && <p className="mt-2 text-sm italic text-slate-500">“{w.example}”</p>}
              {(w.correct > 0 || w.wrong > 0) && (
                <p className="mt-2 text-xs text-slate-500">
                  Testte: {w.correct} doğru · {w.wrong} yanlış
                </p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <button
                  onClick={() => onToggle(w.id)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    w.learned
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {w.learned ? '✓ Öğrenildi' : 'Öğrendim olarak işaretle'}
                </button>
                <button onClick={() => onEdit(w)} className="rounded-lg px-3 py-1.5 text-slate-600 hover:bg-slate-100">
                  Düzenle
                </button>
                <button
                  onClick={() => onDelete(w.id)}
                  className="rounded-lg px-3 py-1.5 text-rose-600 hover:bg-rose-50"
                >
                  Sil
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
