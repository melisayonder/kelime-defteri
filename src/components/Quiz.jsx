import { useMemo, useState } from 'react'
import { shuffle, speak } from '../utils'

const SORU_SAYISI = 10

// Çoktan seçmeli test: İngilizce kelime gösterilir, 4 Türkçe anlamdan doğrusu seçilir
function MultipleChoice({ words, onAnswer }) {
  const [round, setRound] = useState(0)
  const questions = useMemo(() => {
    const pool = shuffle(words).slice(0, Math.min(SORU_SAYISI, words.length))
    return pool.map((q) => {
      const wrongs = shuffle(words.filter((w) => w.id !== q.id)).slice(0, 3)
      return { word: q, options: shuffle([q, ...wrongs]) }
    })
    // round değişince yeni test oluşturulur
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round])

  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)

  const restart = () => {
    setRound((r) => r + 1)
    setIndex(0)
    setPicked(null)
    setScore(0)
  }

  if (index >= questions.length) {
    const ratio = Math.round((score / questions.length) * 100)
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-5xl">{ratio >= 80 ? '🏆' : ratio >= 50 ? '👏' : '💪'}</p>
        <h3 className="font-display mt-4 text-3xl font-bold text-slate-900">
          {score} / {questions.length} doğru
        </h3>
        <p className="mt-2 text-slate-600">
          {ratio >= 80 ? 'Harika gidiyorsun!' : ratio >= 50 ? 'Güzel, biraz daha tekrar!' : 'Tekrar ettikçe gelişeceksin.'}
        </p>
        <button
          onClick={restart}
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Yeni test başlat
        </button>
      </div>
    )
  }

  const { word, options } = questions[index]

  const choose = (opt) => {
    if (picked) return
    setPicked(opt.id)
    const ok = opt.id === word.id
    if (ok) setScore((s) => s + 1)
    onAnswer(word.id, ok)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between text-sm text-slate-500">
        <span>
          Soru {index + 1} / {questions.length}
        </span>
        <span>Puan: {score}</span>
      </div>
      <p className="text-sm text-slate-500">Bu kelimenin anlamı ne?</p>
      <div className="mt-1 flex items-center gap-2">
        <h3 className="font-display text-4xl font-bold text-slate-900">{word.word}</h3>
        <button onClick={() => speak(word.word)} aria-label="Dinle" className="rounded-full p-2 hover:bg-indigo-50">
          🔊
        </button>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {options.map((opt) => {
          let style = 'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50'
          if (picked) {
            if (opt.id === word.id) style = 'border-emerald-500 bg-emerald-50 text-emerald-900'
            else if (opt.id === picked) style = 'border-rose-500 bg-rose-50 text-rose-900'
            else style = 'border-slate-200 opacity-60'
          }
          return (
            <button
              key={opt.id}
              onClick={() => choose(opt)}
              className={`rounded-xl border-2 px-4 py-3 text-left font-medium transition ${style}`}
            >
              {opt.meaning}
            </button>
          )
        })}
      </div>
      {picked && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className={picked === word.id ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'}>
            {picked === word.id ? '✓ Doğru!' : `✗ Doğrusu: ${word.meaning}`}
          </p>
          <button
            onClick={() => {
              setIndex((i) => i + 1)
              setPicked(null)
            }}
            className="rounded-xl bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-700"
          >
            {index + 1 === questions.length ? 'Sonucu gör' : 'Sonraki →'}
          </button>
        </div>
      )}
    </div>
  )
}

// Bilgi kartları: kartın önünde kelime, arkasında anlam ve örnek cümle
function Flashcards({ words, onAnswer }) {
  const [deck, setDeck] = useState(() => shuffle(words))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  if (index >= deck.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-5xl">🎉</p>
        <h3 className="font-display mt-4 text-2xl font-bold text-slate-900">Bütün kartları bitirdin!</h3>
        <button
          onClick={() => {
            setDeck(shuffle(words))
            setIndex(0)
            setFlipped(false)
          }}
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Baştan başla
        </button>
      </div>
    )
  }

  const card = deck[index]
  const next = (knew) => {
    onAnswer(card.id, knew)
    setFlipped(false)
    setIndex((i) => i + 1)
  }

  return (
    <div>
      <p className="mb-3 text-center text-sm text-slate-500">
        Kart {index + 1} / {deck.length} · Çevirmek için karta tıkla
      </p>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="flip-card mx-auto block h-64 w-full max-w-lg"
        aria-label="Kartı çevir"
      >
        <div className={`flip-inner relative h-full w-full ${flipped ? 'flipped' : ''}`}>
          <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-indigo-600 p-6 text-white">
            <span className="text-sm uppercase tracking-widest text-indigo-200">İngilizce</span>
            <span className="font-display mt-2 text-5xl font-bold">{card.word}</span>
          </div>
          <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-indigo-200 bg-white p-6">
            <span className="text-sm uppercase tracking-widest text-slate-400">Türkçe</span>
            <span className="font-display mt-2 text-4xl font-bold text-slate-900">{card.meaning}</span>
            {card.example && <span className="mt-4 text-center italic text-slate-500">“{card.example}”</span>}
          </div>
        </div>
      </button>
      <div className="mt-6 flex justify-center gap-3">
        <button
          onClick={() => next(false)}
          className="rounded-xl border-2 border-rose-200 bg-white px-5 py-2.5 font-semibold text-rose-700 hover:bg-rose-50"
        >
          ✗ Bilemedim
        </button>
        <button
          onClick={() => speak(card.word)}
          className="rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 hover:bg-slate-50"
          aria-label="Dinle"
        >
          🔊
        </button>
        <button
          onClick={() => next(true)}
          className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700"
        >
          ✓ Bildim
        </button>
      </div>
    </div>
  )
}

export default function Quiz({ words, onAnswer }) {
  const [mode, setMode] = useState('test')

  if (words.length < 4) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
        Kendini sınamak için defterinde en az <b>4 kelime</b> olmalı. Şu an {words.length} kelime var.
      </div>
    )
  }

  return (
    <section>
      <div className="mb-6 flex justify-center gap-2">
        {[
          { key: 'test', label: '📝 Çoktan seçmeli test' },
          { key: 'kart', label: '🃏 Bilgi kartları' },
        ].map((m) => (
          <button
            key={m.key}
            onClick={() => setMode(m.key)}
            className={`rounded-full px-5 py-2 font-medium transition ${
              mode === m.key ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      {mode === 'test' ? (
        <MultipleChoice words={words} onAnswer={onAnswer} />
      ) : (
        <Flashcards words={words} onAnswer={onAnswer} />
      )}
    </section>
  )
}
