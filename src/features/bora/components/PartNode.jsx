import { useState } from 'react'
import { GitMerge, Plus } from 'lucide-react'
import { BORA_FLOW_TEXT as TEXT } from '../../../constants/bora.js'
import { ICON } from '../../../constants/ui.js'
import { NodeNameInput } from './NodeNameInput.jsx'
import styles from './PartNode.module.css'

/**
 * A part of the Bora. Lights up when named. On hover or focus it shows a connection dot on its
 * bottom edge (drag it onto another part to connect them) and "Add below" hanging from it (click).
 * While a connection is being dragged, parts that can take it show a glowing dot on their top edge.
 *
 * Keyboard (when the part has focus): Tab adds below, Enter or F2 renames, Delete removes, Esc leaves.
 * state: { active, inLineage, dropTarget, canDrop, connecting, parentCount } (all visual; canDrop is undefined when not connecting)
 */
export function PartNode({ node, state, onName, onAddBelow, onRemove, onHandleDown, onHover, onFocusChange }) {
  const [renaming, setRenaming] = useState(false)
  const editing = node.draft || renaming
  const merge = state.parentCount > 1

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return // keys inside the name field or on the handle
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); onAddBelow() }
    else if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); setRenaming(true) }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); onRemove() }
    else if (e.key === 'Escape') e.currentTarget.blur()
  }

  return (
    <div
      className={`${styles.node} ${styles.part}`}
      data-flow-node={node.id}
      data-draft={node.draft}
      data-active={state.active}
      data-lineage={state.inLineage}
      data-drop={state.dropTarget}
      data-can-drop={state.canDrop}
      data-connecting={state.connecting}
      tabIndex={editing ? -1 : 0}
      role="group"
      aria-label={node.name || TEXT.newPartPlaceholder}
      onKeyDown={onKeyDown}
      onDoubleClick={() => !editing && setRenaming(true)}
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      onFocus={() => onFocusChange(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onFocusChange(false)}
    >
      {editing
        ? <NodeNameInput initial={node.name} onDone={(name) => { setRenaming(false); onName(name) }} />
        : (
          <div className={styles.partBody} title={node.name}>
            <span className={styles.dot} aria-hidden />
            <span className={styles.partName}>{node.name}</span>
          </div>
        )}

      {merge && !editing && (
        <span className={styles.merge} title={TEXT.mergeHint(state.parentCount)}>
          <GitMerge {...ICON.xs} />
        </span>
      )}

      {/* Where incoming connections land; only shown while one is being dragged. */}
      <span className={styles.portIn} aria-hidden />

      {!editing && (
        <>
          <span className={styles.port} title={TEXT.connectHint} onPointerDown={onHandleDown} aria-hidden />
          <button type="button" className={styles.handle} title={TEXT.addBelowHint} tabIndex={-1}
            onPointerDown={onHandleDown}>
            <Plus {...ICON.xs} />
            {TEXT.addBelow}
          </button>
        </>
      )}
    </div>
  )
}
