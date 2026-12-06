// The Bora's parts as a graph: nodes are parts, edges point from a part to the parts below it.
// The design doc is the root (DOC). A part can have several parents: that's a merge.
// Pure functions, so the layout and rules can be tested and later run against saved data.

export const DOC = 'doc'

export const parentsOf = (id, edges) => edges.filter((e) => e.to === id).map((e) => e.from)
export const childrenOf = (id, edges) => edges.filter((e) => e.from === id).map((e) => e.to)

/** Everything above `id`, all the way up to the design doc. */
export function ancestorsOf(id, edges) {
  const seen = new Set()
  const stack = [id]
  while (stack.length) {
    for (const parent of parentsOf(stack.pop(), edges)) {
      if (!seen.has(parent)) {
        seen.add(parent)
        stack.push(parent)
      }
    }
  }
  return seen
}

/** A new edge must not duplicate one, point at itself or the doc, or loop back up. */
export function canConnect(from, to, edges) {
  if (from === to || to === DOC) return false
  if (edges.some((e) => e.from === from && e.to === to)) return false
  return !ancestorsOf(from, edges).has(to)
}

/**
 * Layered layout: a part sits one row below its deepest parent. Within a row, parts are ordered
 * by where their parents sit (barycentre), which keeps wires short and mostly uncrossed.
 * Returns rows of nodes, top to bottom.
 */
export function layoutRows(nodes, edges) {
  const depth = new Map([[DOC, 0]])
  const depthOf = (id) => {
    if (!depth.has(id)) depth.set(id, 1 + Math.max(0, ...parentsOf(id, edges).map(depthOf)))
    return depth.get(id)
  }

  const rows = []
  for (const node of nodes) (rows[depthOf(node.id) - 1] ??= []).push(node)

  const position = new Map([[DOC, 0.5]]) // 0..1 across its row
  const average = (values) => values.reduce((sum, v) => sum + v, 0) / values.length
  return rows.map((row, r) => {
    const ordered = r === 0
      ? row
      : row
        .map((node, i) => ({ node, i, x: average(parentsOf(node.id, edges).map((p) => position.get(p) ?? 0.5)) }))
        .sort((a, b) => a.x - b.x || a.i - b.i)
        .map(({ node }) => node)
    ordered.forEach((node, i) => position.set(node.id, (i + 0.5) / ordered.length))
    return ordered
  })
}

/**
 * Removes a part. Its children that would be left without a parent are handed to its parents,
 * so deleting a step in the middle keeps the chain connected.
 */
export function removeNode(id, { nodes, edges }) {
  const parents = parentsOf(id, edges)
  const rest = edges.filter((e) => e.from !== id && e.to !== id)
  for (const child of childrenOf(id, edges)) {
    if (!rest.some((e) => e.to === child)) {
      for (const parent of parents) if (canConnect(parent, child, rest)) rest.push({ from: parent, to: child })
    }
  }
  return { nodes: nodes.filter((n) => n.id !== id), edges: rest }
}
