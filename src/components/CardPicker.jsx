import { useState, useMemo, useCallback } from 'react'
import { tarotDeck, shuffleDeck, assignReversals } from '../data/tarot-deck'

function CardPicker({ onSelect }) {
  const [shuffleKey, setShuffleKey] = useState(0)
  const [flippedIds, setFlippedIds] = useState(new Set())

  const shuffledCards = useMemo(
    () => assignReversals(shuffleDeck(tarotDeck)),
    [shuffleKey]
  )

  const handleShuffle = useCallback(() => {
    setShuffleKey(k => k + 1)
    setFlippedIds(new Set())
  }, [])

  function handleCardClick(card) {
    if (flippedIds.has(card.id)) return
    setFlippedIds(prev => new Set(prev).add(card.id))
    setTimeout(() => onSelect(card.id, card.reversed), 650)
  }

  const flippedCount = flippedIds.size
  const remaining = shuffledCards.length - flippedCount

  return (
    <div className="picker">
      <div className="picker__bar">
        <div className="picker__info">
          <span className="picker__remaining">{remaining} kart kaldi</span>
        </div>
        <button className="picker__shuffle" onClick={handleShuffle}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
            <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
            <line x1="4" y1="4" x2="9" y2="9"/>
          </svg>
          Karistir
        </button>
      </div>
      <div className="picker__grid">
        {shuffledCards.map((card, i) => {
          const isFlipped = flippedIds.has(card.id)
          return (
            <div
              key={card.id + '-' + shuffleKey}
              className="flip-card"
              style={{ animationDelay: `${Math.min(i * 8, 400)}ms` }}
            >
              <button
                className={`flip-card__btn ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => handleCardClick(card)}
                disabled={isFlipped}
              >
                <div className="flip-card__inner">
                  <div className="flip-card__back">
                    <div className="back-art">
                      <div className="back-art__frame">
                        <div className="back-art__diamond">◆</div>
                      </div>
                    </div>
                  </div>
                  <div className="flip-card__front">
                    <div className={`flip-card__image ${card.reversed ? 'is-reversed' : ''}`}>
                      <img src={card.image} alt={card.name} loading="lazy" />
                    </div>
                    <div className="flip-card__label">
                      <span className="flip-card__name">{card.name}</span>
                      {card.reversed && <span className="tag tag--reversed">TERS</span>}
                    </div>
                  </div>
                </div>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CardPicker
