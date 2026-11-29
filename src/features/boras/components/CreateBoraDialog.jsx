import { useState } from 'react'
import { Dialog } from '../../../components/ui/Dialog.jsx'
import { Field } from '../../../components/ui/Field.jsx'
import { Button } from '../../../components/ui/Button.jsx'
import { useCreateBora } from '../hooks.js'
import styles from './CreateBoraDialog.module.css'

// Limits mirror the core's validation (Bora.NAME_MAX etc.).
const LIMITS = { name: 100, vision: 500, description: 5000 }
const SUBMIT_HINT = /Mac/.test(navigator.platform) ? '⌘ ↵' : 'Ctrl ↵'

export function CreateBoraDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} title="New Bora">
      {/* Mounted only while open, so every opening starts with an empty form and a fresh request state. */}
      {open && <CreateBoraForm onDone={onClose} />}
    </Dialog>
  )
}

function CreateBoraForm({ onDone }) {
  const [form, setForm] = useState({ name: '', vision: '', description: '' })
  const create = useCreateBora()

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const canSubmit = form.name.trim() && !create.isPending

  const submit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    create.mutate(
      {
        name: form.name,
        vision: form.vision.trim() || undefined,
        description: form.description.trim() || undefined,
      },
      { onSuccess: onDone },
    )
  }

  // Ctrl/Cmd + Enter submits from any field.
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit(e)
  }

  return (
    <form className={styles.form} onSubmit={submit} onKeyDown={onKeyDown}>
      <Field label="Name" value={form.name} onChange={set('name')} maxLength={LIMITS.name}
        placeholder="e.g. Adertha" autoFocus required />
      <Field label="Vision" optional multiline value={form.vision} onChange={set('vision')} maxLength={LIMITS.vision}
        placeholder="Why does this Bora exist? One or two lines." hint="The north star everyone's work should point to." />
      <Field label="Description" optional multiline value={form.description} onChange={set('description')}
        maxLength={LIMITS.description} placeholder="What's being built, and what's in scope." />

      {create.isError && <p className={styles.error} role="alert">{create.error.message}</p>}

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={!canSubmit} loading={create.isPending} kbd={SUBMIT_HINT}>
          {create.isPending ? 'Creating…' : 'Create Bora'}
        </Button>
      </div>
    </form>
  )
}
