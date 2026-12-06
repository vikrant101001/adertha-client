import { useReducer } from 'react'
import { canConnect, DOC, removeNode } from './graph.js'

// Local state for now; this becomes server state once the core can save a Bora's parts.
// A node is { id, name, draft }: a draft is a part being named that doesn't exist yet.

function reducer(graph, action) {
  switch (action.type) {
    case 'add':
      return {
        nodes: [...graph.nodes, { id: action.id, name: action.name ?? '', draft: !action.name }],
        edges: [...graph.edges, { from: action.parent, to: action.id }],
      }
    case 'name': {
      const node = graph.nodes.find((n) => n.id === action.id)
      if (!node) return graph
      if (!action.name) return node.draft ? removeNode(action.id, graph) : graph // empty: drop a draft, keep a rename's old name
      return { ...graph, nodes: graph.nodes.map((n) => (n.id === action.id ? { ...n, name: action.name, draft: false } : n)) }
    }
    case 'connect':
      return canConnect(action.from, action.to, graph.edges)
        ? { ...graph, edges: [...graph.edges, { from: action.from, to: action.to }] }
        : graph
    case 'remove':
      return removeNode(action.id, graph)
    default:
      throw new Error(`Unknown action ${action.type}`)
  }
}

export function useBoraGraph() {
  const [graph, dispatch] = useReducer(reducer, { nodes: [], edges: [] })
  return {
    graph,
    /** Adds a part under `parent` (DOC or a part id). With a name it's created at once; without, it starts as a draft. */
    add: (parent = DOC, name) => {
      const id = crypto.randomUUID()
      dispatch({ type: 'add', id, parent, name })
      return id
    },
    rename: (id, name) => dispatch({ type: 'name', id, name }),
    connect: (from, to) => dispatch({ type: 'connect', from, to }),
    remove: (id) => dispatch({ type: 'remove', id }),
  }
}
