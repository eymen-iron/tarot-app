import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import CardPicker from './CardPicker'

function CardPickerModal({ onSelect, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet__handle" />
        <div className="sheet__head">
          <h3 className="sheet__title">Alt Kart Sec</h3>
          <button className="sheet__close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="sheet__body">
          <CardPicker onSelect={onSelect} />
        </div>
      </div>
    </div>,
    document.body
  )
}

export default CardPickerModal
