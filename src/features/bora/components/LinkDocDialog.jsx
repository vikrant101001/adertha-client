import { useState } from 'react'
import { Dialog } from '../../../components/ui/Dialog.jsx'
import { Field } from '../../../components/ui/Field.jsx'
import { Button } from '../../../components/ui/Button.jsx'
import styles from './LinkDocDialog.module.css'

export function LinkDocDialog({ open, onClose, onSave }) {
  return (
    <Dialog open={open} onClose={onClose} title="Link your design doc">
      {/* Mounted only while open, so each opening starts empty. */}
      {open && <LinkDocForm onCancel={onClose} onSave={onSave} />}
    </Dialog>
  )
}

function isWebUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

function LinkDocForm({ onCancel, onSave }) {
  const [url, setUrl] = useState('')
  const valid = isWebUrl(url.trim())

  const submit = (e) => {
    e.preventDefault()
    if (valid) onSave(url.trim())
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <Field label="Doc link" type="url" value={url} onChange={(e) => setUrl(e.target.value)}
        placeholder="https://" hint="Anyone on the team should be able to open it." autoFocus required />
      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={!valid}>Link doc</Button>
      </div>
    </form>
  )
}
