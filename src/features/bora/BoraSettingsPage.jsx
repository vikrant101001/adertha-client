import { useState } from 'react'
import { Button } from '../../components/ui/Button.jsx'
import { Field } from '../../components/ui/Field.jsx'
import { BORA_LIMITS as LIMITS } from '../../constants/bora.js'
import { FocusLayout } from '../../app/layouts/FocusLayout.jsx'
import { useUpdateBora } from '../boras/hooks.js'
import { BoraGate } from './components/BoraGate.jsx'
import { boraCrumbs } from './crumbs.js'
import styles from './BoraSettingsPage.module.css'

export function BoraSettingsPage() {
  return <BoraGate>{(bora) => <BoraSettings bora={bora} />}</BoraGate>
}

// Only vision and description are editable for now.
const editable = (bora) => ({ vision: bora.vision ?? '', description: bora.description ?? '' })

function BoraSettings({ bora }) {
  const [form, setForm] = useState(() => editable(bora))
  const update = useUpdateBora(bora.id)

  const saved = editable(bora)
  const dirty = form.vision.trim() !== saved.vision || form.description.trim() !== saved.description
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!dirty || update.isPending) return
    // Empty clears the field.
    update.mutate({ vision: form.vision.trim() || null, description: form.description.trim() || null })
  }

  return (
    <FocusLayout crumbs={boraCrumbs(bora, { label: 'Settings' })}>
      <div className={styles.page}>
        <h1 className={styles.title}>Settings</h1>

        <form className={styles.section} onSubmit={submit}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>General</h2>
            <p className={styles.sectionHint}>What this Bora is for. Everyone on it sees this.</p>
          </div>

          <Field label="Name" value={bora.name} disabled hint="Renaming isn't available yet." />
          <Field label="Vision" optional multiline value={form.vision} onChange={set('vision')} maxLength={LIMITS.vision}
            placeholder="Why does this Bora exist? One or two lines." hint="The north star everyone's work should point to." />
          <Field label="Description" optional multiline rows={6} value={form.description} onChange={set('description')}
            maxLength={LIMITS.description} placeholder="What's being built, and what's in scope." />

          {update.isError && <p className={styles.error} role="alert">{update.error.message}</p>}

          <div className={styles.actions}>
            {update.isSuccess && !dirty && <span className={styles.saved}>Saved</span>}
            <Button type="button" variant="ghost" disabled={!dirty} onClick={() => setForm(saved)}>Discard</Button>
            <Button type="submit" disabled={!dirty} loading={update.isPending}>
              {update.isPending ? 'Saving…' : 'Save changes'}
            </Button>
          </div>
        </form>
      </div>
    </FocusLayout>
  )
}
