import { useRef, useState } from 'react'
import { BORA_FLOW_TEXT as TEXT, PART_NAME_MAX } from '../../../constants/bora.js'
import styles from './PartNode.module.css'

/**
 * Inline name field for a part. Enter or leaving the field finishes with the trimmed name;
 * Esc finishes with '' (the caller decides what empty means: drop a draft, keep an old name).
 */
export function NodeNameInput({ initial = '', placeholder = TEXT.newPartPlaceholder, onDone }) {
  const [name, setName] = useState(initial)
  const done = useRef(false)
  const finish = (value) => {
    if (done.current) return // Enter unmounts the input, which would blur and finish twice
    done.current = true
    onDone(value.trim())
  }

  return (
    <input
      className={styles.input}
      value={name}
      onChange={(e) => setName(e.target.value)}
      onKeyDown={(e) => {
        e.stopPropagation() // typing here must not trigger the node's shortcuts
        if (e.key === 'Enter') finish(name)
        if (e.key === 'Escape') finish('')
      }}
      onBlur={() => finish(name)}
      onFocus={(e) => e.target.select()}
      placeholder={placeholder}
      maxLength={PART_NAME_MAX}
      aria-label={TEXT.newPartPlaceholder}
      autoFocus
    />
  )
}
