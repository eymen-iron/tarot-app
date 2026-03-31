const IMG_BASE = 'https://raw.githubusercontent.com/metabismuth/tarot-json/master/cards'

const majorArcana = [
  { number: 0, name: 'Deli' },
  { number: 1, name: 'Sihirbaz' },
  { number: 2, name: 'Azize' },
  { number: 3, name: 'Imparatoriçe' },
  { number: 4, name: 'Imparator' },
  { number: 5, name: 'Aziz' },
  { number: 6, name: 'Asiklar' },
  { number: 7, name: 'Savas Arabasi' },
  { number: 8, name: 'Güç' },
  { number: 9, name: 'Erenis' },
  { number: 10, name: 'Kader Çarki' },
  { number: 11, name: 'Adalet' },
  { number: 12, name: 'Asilan Adam' },
  { number: 13, name: 'Ölüm' },
  { number: 14, name: 'Denge' },
  { number: 15, name: 'Seytan' },
  { number: 16, name: 'Kule' },
  { number: 17, name: 'Yildiz' },
  { number: 18, name: 'Ay' },
  { number: 19, name: 'Günes' },
  { number: 20, name: 'Mahkeme' },
  { number: 21, name: 'Dünya' },
].map(card => ({
  ...card,
  id: `major-${card.number}`,
  arcana: 'major',
  suit: null,
  image: `${IMG_BASE}/m${String(card.number).padStart(2, '0')}.jpg`,
}))

const suits = [
  { key: 'cups', prefix: 'c', name: 'Kupa' },
  { key: 'wands', prefix: 'w', name: 'Asa' },
  { key: 'swords', prefix: 's', name: 'Kiliç' },
  { key: 'pentacles', prefix: 'p', name: 'Talisman' },
]

const minorNames = [
  'As', 'Iki', 'Üç', 'Dört', 'Bes', 'Alti', 'Yedi',
  'Sekiz', 'Dokuz', 'On', 'Sovalye', 'Atli', 'Kraliçe', 'Kral',
]

const minorArcana = suits.flatMap(suit =>
  minorNames.map((name, i) => ({
    id: `${suit.key}-${i + 1}`,
    name: `${suit.name} ${name}`,
    arcana: 'minor',
    suit: suit.key,
    number: i + 1,
    image: `${IMG_BASE}/${suit.prefix}${String(i + 1).padStart(2, '0')}.jpg`,
  }))
)

export const tarotDeck = [...majorArcana, ...minorArcana]

export function getCardById(cardId) {
  return tarotDeck.find(c => c.id === cardId)
}

export function shuffleDeck(cards) {
  const shuffled = [...cards]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function assignReversals(cards) {
  return cards.map(card => ({
    ...card,
    reversed: Math.random() < 0.3,
  }))
}
