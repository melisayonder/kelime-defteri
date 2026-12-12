import { useState } from 'react'
import { SEVIYELER } from '../data/sampleWords'

const empty = { word: '', meaning: '', example: '', level: 'Orta' }

// Yeni kelime ekleme ve mevcut kelimeyi düzenleme formu
export default function WordForm({ onSave, editing, onCancel, existingWords }) {
  // Bileşen, düzenlenen kelime değişince App içindeki "key" sayesinde yeniden oluşur
  const [form, setForm] = useState(() => (editing ? { ...editing } : empty))
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const word = form.word.trim()
    const meaning = form.meaning.trim()
    if (!word || !meaning) {
      setError('Kelime ve anlam alanları boş bırakılamaz.')
      return
    }
    const duplicate = existingWords.some(
      (w) => w.word.toLowerCase() === word.toLowerCase() && w.id !== editing?.id,
    )
    if (duplicate) {
      setError(`"${word}" zaten defterinde var.`)
      return
    }
    onSave({ ...form, word, meaning, example: form.example.trim() })
    setForm(empty)
    setError('')
  }

  const input =
    'w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-display mb-4 text-xl font-bold text-slate-900">
        {editing ? 'Kelimeyi düzenle' : 'Yeni kelime ekle'}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">İngilizce kelime *</span>
          <input className={input} value={form.word} onChange={update('word')} placeholder="ör. brave" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Türkçe anlamı *</span>
          <input className={input} value={form.meaning} onChange={update('meaning')} placeholder="ör. cesur" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-slate-700">Örnek cümle</span>
          <input
            className={input}
            value={form.example}
            onChange={update('example')}
            placeholder="ör. She was very brave."
          />
        </label>
        <div className="sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-slate-700">Zorluk</span>
          <div className="flex gap-2">
            {SEVIYELER.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => setForm({ ...form, level: s })}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  form.level === s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      {error && <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-700"
        >
          {editing ? 'Değişiklikleri kaydet' : '+ Deftere ekle'}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl px-5 py-2.5 font-medium text-slate-600 hover:bg-slate-100"
          >
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}
