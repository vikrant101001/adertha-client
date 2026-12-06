import { useRef, useState } from 'react'
import { ArrowUpRight, FileText, Paperclip, Link2, X } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import { BORA_FLOW_TEXT as TEXT, DOC_FILE_TYPES, DOC_SOURCES } from '../../../constants/bora.js'
import { ICON } from '../../../constants/ui.js'
import { LinkDocDialog } from './LinkDocDialog.jsx'
import styles from './DesignDocNode.module.css'

/**
 * The root of a Bora's flow: its design doc. Everything else branches out below it.
 * doc: null | { type: 'link', url } | { type: 'file', name }
 */
export function DesignDocNode({ doc, onChange }) {
  const [choosing, setChoosing] = useState(false)
  const [linking, setLinking] = useState(false)
  const fileInput = useRef(null)

  const choose = (source) => {
    if (source === 'link') setLinking(true)
    if (source === 'file') fileInput.current.click()
  }

  const save = (next) => {
    onChange(next)
    setLinking(false)
    setChoosing(false)
  }

  const onFile = (e) => {
    const file = e.target.files[0]
    e.target.value = '' // so choosing the same file again still fires onChange
    if (file) save({ type: 'file', name: file.name })
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && choosing && !linking) setChoosing(false)
  }

  let body
  if (choosing) body = <SourceOptions onChoose={choose} onCancel={() => setChoosing(false)} />
  else if (doc) body = <LinkedDoc doc={doc} onReplace={() => setChoosing(true)} />
  else body = <StartPrompt onStart={() => setChoosing(true)} />

  return (
    <section className={styles.node} data-state={choosing ? 'choosing' : doc ? 'linked' : 'empty'} onKeyDown={onKeyDown}>
      {body}
      <input ref={fileInput} type="file" accept={DOC_FILE_TYPES} hidden onChange={onFile} />
      <LinkDocDialog open={linking} onClose={() => setLinking(false)} onSave={(url) => save({ type: 'link', url })} />
    </section>
  )
}

function StartPrompt({ onStart }) {
  return (
    <button type="button" className={styles.start} onClick={onStart}>
      <span className={styles.startIcon}><FileText {...ICON.lg} /></span>
      <span className={styles.startTitle}>{TEXT.startTitle}</span>
      <span className={styles.startSubtitle}>{TEXT.startSubtitle}</span>
    </button>
  )
}

function SourceOptions({ onChoose, onCancel }) {
  return (
    <div className={styles.choose}>
      <div className={styles.chooseHeader}>
        <span className={styles.chooseTitle}>{TEXT.chooseTitle}</span>
        <button type="button" className={styles.close} onClick={onCancel} aria-label="Cancel">
          <X {...ICON.sm} />
        </button>
      </div>
      <div className={styles.options}>
        {DOC_SOURCES.map(({ id, label, hint, icon: Icon, comingSoon }, i) => (
          <button key={id} type="button" className={styles.option} onClick={() => onChoose(id)}
            disabled={comingSoon} autoFocus={i === 0}>
            <Icon {...ICON.md} className={styles.optionIcon} />
            <span className={styles.optionLabel}>{label}</span>
            <span className={styles.optionHint}>{comingSoon ? <span className={styles.soon}>{TEXT.comingSoon}</span> : hint}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function LinkedDoc({ doc, onReplace }) {
  const isLink = doc.type === 'link'
  const Icon = isLink ? Link2 : Paperclip
  const title = isLink ? new URL(doc.url).hostname : doc.name

  return (
    <div className={styles.linked}>
      <span className={styles.startIcon}><Icon {...ICON.lg} /></span>
      <div className={styles.linkedText}>
        <span className={styles.linkedLabel}>{TEXT.docLabel}</span>
        <span className={styles.linkedTitle} title={isLink ? doc.url : doc.name}>{title}</span>
      </div>
      <div className={styles.linkedActions}>
        {isLink && (
          <a href={doc.url} target="_blank" rel="noreferrer" className={styles.open}>
            Open <ArrowUpRight {...ICON.sm} />
          </a>
        )}
        <Button variant="ghost" onClick={onReplace}>Replace</Button>
      </div>
    </div>
  )
}
