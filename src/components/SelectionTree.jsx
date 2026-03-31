import SelectionNode from './SelectionNode'

function SelectionTree({ selections, onAddChild, onRemove }) {
  return (
    <div className="tree">
      {selections.map(node => (
        <SelectionNode
          key={node.id}
          node={node}
          onAddChild={onAddChild}
          onRemove={onRemove}
          depth={0}
        />
      ))}
    </div>
  )
}

export default SelectionTree
