const filters = [
  { key: 'all', label: 'Tumu' },
  { key: 'major', label: '🔮 Major' },
  { key: 'cups', label: '🏆 Cups' },
  { key: 'wands', label: '🪄 Wands' },
  { key: 'swords', label: '⚔️ Swords' },
  { key: 'pentacles', label: '⭐ Pentacles' },
]

function SuitFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="suit-filter">
      {filters.map(f => (
        <button
          key={f.key}
          className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
          onClick={() => onFilterChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}

export default SuitFilter
