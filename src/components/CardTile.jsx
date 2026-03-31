function CardTile({ card, onSelect, size = 'normal' }) {
  const isSmall = size === 'small'
  const isReversed = card.reversed

  return (
    <button
      className={`card-tile ${isSmall ? 'card-tile--small' : ''} ${isReversed ? 'card-tile--reversed' : ''}`}
      onClick={() => onSelect(card.id)}
      title={`${card.name}${isReversed ? ' (Ters)' : ''}`}
    >
      <div className="card-tile__img-wrap">
        <img
          className="card-tile__img"
          src={card.image}
          alt={card.name}
          loading="lazy"
        />
      </div>
      <span className="card-tile__name">
        {card.name}
        {isReversed && <span className="card-tile__reversed-tag">Ters</span>}
      </span>
    </button>
  )
}

export default CardTile
