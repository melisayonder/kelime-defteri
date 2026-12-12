// Uygulama ilk açıldığında defter boş görünmesin diye örnek kelimeler
const now = Date.now()

export const SEVIYELER = ['Kolay', 'Orta', 'Zor']

export const sampleWords = [
  { word: 'curious', meaning: 'meraklı', example: 'She is curious about everything.', level: 'Kolay' },
  { word: 'achieve', meaning: 'başarmak', example: 'You can achieve your goals.', level: 'Orta' },
  { word: 'reliable', meaning: 'güvenilir', example: 'He is a reliable friend.', level: 'Orta' },
  { word: 'improve', meaning: 'geliştirmek', example: 'I want to improve my English.', level: 'Kolay' },
  { word: 'efficient', meaning: 'verimli', example: 'This method is more efficient.', level: 'Zor' },
  { word: 'opportunity', meaning: 'fırsat', example: 'This job is a great opportunity.', level: 'Orta' },
].map((w, i) => ({
  ...w,
  id: `ornek-${i + 1}`,
  learned: i === 0,
  correct: 0,
  wrong: 0,
  createdAt: now - i * 60000,
}))
