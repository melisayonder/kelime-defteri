import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { sampleWords } from './data/sampleWords'
import { newId } from './utils'
import StatsBar from './components/StatsBar'
import WordForm from './components/WordForm'
import WordList from './components/WordList'
import Quiz from './components/Quiz'

// Bir kelime testte bu kadar kez doğru bilinince otomatik "öğrenildi" sayılır
const OGRENME_ESIGI = 3

export default function App() {
  const [words, setWords] = useLocalStorage('kelime-defteri:words', sampleWords)
  const [tab, setTab] = useState('defter')
  const [editing, setEditing] = useState(null)

  const saveWord = (data) => {
    if (editing) {
      setWords(words.map((w) => (w.id === editing.id ? { ...w, ...data } : w)))
      setEditing(null)
    } else {
      setWords([
        { ...data, id: newId(), learned: false, correct: 0, wrong: 0, createdAt: Date.now() },
        ...words,
      ])
    }
  }

  const toggleLearned = (id) =>
    setWords(words.map((w) => (w.id === id ? { ...w, learned: !w.learned } : w)))

  const deleteWord = (id) => {
    const w = words.find((x) => x.id === id)
    if (w && window.confirm(`"${w.word}" kelimesini silmek istediğine emin misin?`)) {
      setWords(words.filter((x) => x.id !== id))
      if (editing?.id === id) setEditing(null)
    }
  }

  const startEdit = (w) => {
    setEditing(w)
    setTab('defter')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Test cevabını kaydeder; yeterince doğru bilinen kelimeyi öğrenildi yapar
  const recordAnswer = (id, ok) =>
    setWords((prev) =>
      prev.map((w) => {
        if (w.id !== id) return w
        const correct = w.correct + (ok ? 1 : 0)
        return {
          ...w,
          correct,
          wrong: w.wrong + (ok ? 0 : 1),
          learned: w.learned || correct >= OGRENME_ESIGI,
        }
      }),
    )

  const tabs = [
    { key: 'defter', label: '📒 Defterim' },
    { key: 'test', label: '🎯 Kendini sına' },
  ]

  return (
    <div className="min-h-screen">
      <header className="bg-indigo-700 text-white">
        <div className="mx-auto max-w-5xl px-5 pb-16 pt-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">İngilizce kelime çalışma</p>
          <h1 className="font-display mt-1 text-4xl font-bold sm:text-5xl">Kelime Defteri</h1>
          <p className="mt-2 max-w-xl text-indigo-100">
            Yeni öğrendiğin kelimeleri kaydet, telaffuzlarını dinle ve testlerle kendini sına. Verilerin tarayıcında saklanır.
          </p>
        </div>
      </header>

      <main className="mx-auto -mt-8 max-w-5xl px-5 pb-16">
        <nav className="mb-8 inline-flex rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-xl px-5 py-2.5 font-semibold transition ${
                tab === t.key ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <StatsBar words={words} />

        {tab === 'defter' ? (
          <div className="space-y-8">
            <WordForm
              key={editing?.id ?? 'yeni'}
              onSave={saveWord}
              editing={editing}
              onCancel={() => setEditing(null)}
              existingWords={words}
            />
            <WordList words={words} onToggle={toggleLearned} onEdit={startEdit} onDelete={deleteWord} />
          </div>
        ) : (
          <Quiz words={words} onAnswer={recordAnswer} />
        )}
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Melisa Yönder · React + Vite + Tailwind CSS · Yapay zeka destekli geliştirildi
      </footer>
    </div>
  )
}
