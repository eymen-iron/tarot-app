import { useState } from 'react'
import { getCardById } from '../data/tarot-deck'

function SelectionNode({ node, onAddChild, onRemove, depth = 0 }) {
  const [open, setOpen] = useState(true)
  const card = getCardById(node.cardId)
  const hasChildren = node.children.length > 0

  return (
    <div className={`tree-node ${depth > 0 ? 'tree-node--nested' : ''}`}>
      <div className="tree-node__row">
        <div className="tree-node__left" onClick={() => hasChildren && setOpen(!open)}>
          {hasChildren && (
            <span className={`tree-node__chevron ${open ? 'is-open' : ''}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </span>
          )}
          <div className={`tree-node__thumb ${node.reversed ? 'is-reversed' : ''}`}>
            <img src={card.image} alt="" />
          </div>
          <div className="tree-node__info">
            <span className="tree-node__name">{card.name}</span>
            {node.reversed && <span className="tag tag--reversed-sm">Ters</span>}
            {hasChildren && (
              <span className="tree-node__sub-count">{node.children.length} alt kart</span>
            )}
          </div>
        </div>
        <div className="tree-node__actions">
          <button
            className="action-btn action-btn--add"
            onClick={() => onAddChild(node.id)}
            aria-label="Alt kart ekle"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <button
            className="action-btn action-btn--del"
            onClick={() => onRemove(node.id)}
            aria-label="Kaldir"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
      {hasChildren && open && (
        <div className="tree-node__children">
          {node.children.map(child => (
            <SelectionNode
              key={child.id}
              node={child}
              onAddChild={onAddChild}
              onRemove={onRemove}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default SelectionNode
