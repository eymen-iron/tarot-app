import { useReducer, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'tarot-selections'

function insertChild(nodes, parentId, newNode) {
  return nodes.map(node => {
    if (node.id === parentId) {
      return { ...node, children: [...node.children, newNode] }
    }
    return { ...node, children: insertChild(node.children, parentId, newNode) }
  })
}

function removeById(nodes, targetId) {
  return nodes
    .filter(node => node.id !== targetId)
    .map(node => ({ ...node, children: removeById(node.children, targetId) }))
}

function countNodes(nodes) {
  return nodes.reduce((sum, node) => sum + 1 + countNodes(node.children), 0)
}

function selectionReducer(state, action) {
  switch (action.type) {
    case 'ADD_CARD': {
      const newNode = {
        id: crypto.randomUUID(),
        cardId: action.cardId,
        reversed: action.reversed || false,
        children: [],
      }
      if (action.parentId === null) {
        return { selections: [...state.selections, newNode] }
      }
      return { selections: insertChild(state.selections, action.parentId, newNode) }
    }
    case 'REMOVE_CARD':
      return { selections: removeById(state.selections, action.nodeId) }
    case 'CLEAR_ALL':
      localStorage.removeItem(STORAGE_KEY)
      return { selections: [] }
    default:
      return state
  }
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed.selections)) return parsed
    }
  } catch {}
  return { selections: [] }
}

export function useSelectionReducer() {
  const [state, dispatch] = useReducer(selectionReducer, null, loadFromStorage)

  useEffect(() => {
    if (state.selections.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }
  }, [state])

  return {
    selections: state.selections,
    totalCount: countNodes(state.selections),
    dispatch,
  }
}
