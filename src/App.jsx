import { useState } from 'react'
import { useSelectionReducer } from './hooks/useSelectionReducer'
import CardPicker from './components/CardPicker'
import SelectionTree from './components/SelectionTree'
import CardPickerModal from './components/CardPickerModal'

function App() {
  const { selections, totalCount, dispatch } = useSelectionReducer()
  const [modalParentId, setModalParentId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  function handleRootSelect(cardId, reversed) {
    dispatch({ type: 'ADD_CARD', parentId: null, cardId, reversed })
  }

  function handleAddChild(parentId) {
    setModalParentId(parentId)
    setIsModalOpen(true)
  }

  function handleModalSelect(cardId, reversed) {
    dispatch({ type: 'ADD_CARD', parentId: modalParentId, cardId, reversed })
    setIsModalOpen(false)
    setModalParentId(null)
  }

  function handleModalClose() {
    setIsModalOpen(false)
    setModalParentId(null)
  }

  function handleRemove(nodeId) {
    dispatch({ type: 'REMOVE_CARD', nodeId })
  }

  function handleClearAll() {
    dispatch({ type: 'CLEAR_ALL' })
    setResetKey(k => k + 1)
  }

  return (
    <div className="app">
      <header className="topbar">
        <span className="topbar__brand">🔮 Tarot Fali</span>
        {totalCount > 0 && (
          <button className="topbar__clear" onClick={handleClearAll}>
            Sifirla ({totalCount})
          </button>
        )}
      </header>

      <div className="layout">
        <section className="spread">
          <CardPicker key={resetKey} onSelect={handleRootSelect} />
        </section>

        {totalCount > 0 && (
          <section className="reading">
            <div className="reading__header">
              <h2 className="reading__title">Okuma</h2>
              <span className="reading__count">{totalCount} kart</span>
            </div>
            <SelectionTree
              selections={selections}
              onAddChild={handleAddChild}
              onRemove={handleRemove}
            />
          </section>
        )}
      </div>

      {isModalOpen && (
        <CardPickerModal onSelect={handleModalSelect} onClose={handleModalClose} />
      )}
    </div>
  )
}

export default App
