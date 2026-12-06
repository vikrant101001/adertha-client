import { Flag, Link2, Paperclip, PenLine, Rocket } from 'lucide-react'

/** Mirrors the core's validation (Bora.NAME_MAX, VISION_MAX, DESCRIPTION_MAX). */
export const BORA_LIMITS = { name: 100, vision: 500, description: 5000 }

/** Ways to bring in a Bora's design doc, in display order. */
export const DOC_SOURCES = [
  { id: 'link', label: 'Enter doc link', hint: 'Google Docs, Notion, Confluence…', icon: Link2 },
  { id: 'file', label: 'Attach file', hint: 'PDF, Markdown, Word', icon: Paperclip },
  { id: 'adertha', label: 'Create in Adertha', hint: 'Write it right here', icon: PenLine, comingSoon: true },
]

export const DOC_FILE_TYPES = '.pdf,.md,.txt,.doc,.docx'

/** Copy for the Bora flow: the design doc is the root, the next level branches below it. */
export const BORA_FLOW_TEXT = {
  startTitle: 'Start your Bora',
  startSubtitle: 'Link or create your design doc here',
  chooseTitle: 'Add your design doc',
  docLabel: 'Design doc',
  comingSoon: 'Coming soon',
  newPartPlaceholder: 'Name this part',
  addPart: 'Add a part',
  addBelow: 'Add below',
  addBelowHint: 'Add a part below this one',
  connectHint: 'Drag to connect this part to another',
  connecting: 'Drop on a glowing part to connect · Esc to cancel',
  nothingToConnect: 'No part can take a connection from here · Esc to cancel',
  mergeHint: (count) => `Brings together ${count} parts`,
  finishLine: 'Finish line',
  connected: (from, to) => `Connected ${from} → ${to}`,
}

/**
 * The empty slots under the design doc. The first two cycle through example parts;
 * the last always suggests a Sub-Bora. Once a slot is filled it becomes a part node.
 */
export const PART_SLOTS = {
  count: 3, // empty slots shown while the Bora has no parts; at least one always stays
  cycling: [
    ['Frontend', 'Mobile app', 'Auth'],
    ['Backend', 'API', 'Payments'],
  ],
  fixed: 'Sub-Bora',
  flipEveryMs: 2600,
  flipStaggerMs: 180, // second slot flips just after the first
}

export const PART_NAME_MAX = 100

/**
 * The milestones every Bora works towards, in order. All parts feed the first; each leads to the next.
 * Marked reached by hand for now; later they can follow the parts' progress.
 */
export const MILESTONES = [
  { id: 'mvp', label: 'MVP', hint: 'The smallest version that proves the idea', icon: Flag },
  { id: 'shipped', label: 'Shipped', hint: 'The Bora is complete', icon: Rocket },
]

export const MILESTONE_TEXT = {
  markReached: 'Click to mark as reached',
  reached: 'Reached · click to undo',
  locked: 'Reach the previous milestone first',
}

/** Keyboard and mouse help shown under the flow. */
export const FLOW_SHORTCUTS = [
  { keys: ['Tab'], label: 'add below' },
  { keys: ['Enter'], label: 'rename' },
  { keys: ['Del'], label: 'remove' },
  { keys: ['Drag ●'], label: 'connect two parts' },
]

export const FLOW_STATS = [
  { id: 'parts', label: (n) => (n === 1 ? 'part' : 'parts') },
  { id: 'levels', label: (n) => (n === 1 ? 'level' : 'levels') },
  { id: 'merges', label: (n) => (n === 1 ? 'merge' : 'merges') },
]
