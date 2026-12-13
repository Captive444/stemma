import dagre from 'dagre'
import type { Edge, Node } from '@xyflow/react'
import type { Match, Person, RelativeKey } from './seedData'
import { available, type State } from './store'

export type PersonNode = Node<{ person: Person; role: string; matchId?: string; sent?: boolean; shared?: boolean }, 'person'>
const W = 210, H = 140
const slots: [RelativeKey | 'me', string, string?][] = [
  ['me', 'Вы'], ['father', 'Отец', 'me'], ['mother', 'Мать', 'me'],
  ['pgf', 'Дедушка', 'father'], ['pgm', 'Бабушка', 'father'], ['mgf', 'Дедушка', 'mother'], ['mgm', 'Бабушка', 'mother'],
]

export function buildGraph(state: State, matches: Match[]) {
  const nodes: PersonNode[] = [], edges: Edge[] = []
  const has = (id: string) => nodes.some(n => n.id === id)
  const add = (id: string, person: Person, role: string, matchId?: string) =>
    nodes.push({ id, type: 'person', position: { x: 0, y: 0 }, data: { person, role, matchId, sent: !!matchId && matchId in state.requests } })
  const link = (parent: string, child: string, pending = false) =>
    edges.push({ id: `${parent}-${child}`, source: parent, target: child, type: 'smoothstep', animated: pending })
  const active = available(state, matches).filter(m => !state.hidden.includes(m.id) && !(m.id === 'maria' && state.confirmed))

  for (const [key, role, child] of slots) {
    const p = state.family[key]
    if (!p.name.trim() || (child && !has(child))) continue
    add(key, p, role, active.find(m => m.on === key)?.id)
    if (child) link(key, child)
  }
  // Предки из чужого дерева появляются только после двойного согласия.
  let child = 'father'
  for (const [i, person] of state.inherited.entries()) {
    if (!has(child)) break
    const slot = i === 0 ? 'pgf' : `inherited-${i}`
    const existing = nodes.find(n => n.id === slot)
    if (existing) { if (existing.data.person.name !== person.name) break }
    else { add(slot, person, 'Предок'); link(slot, child) }
    child = slot
  }
  const father = nodes.find(n => n.id === 'father')
  if (father && state.confirmed) father.data.shared = true
  for (const r of state.extra) {
    if (!has(r.link)) continue
    add(r.id, r.person, r.rel === 'parent' ? 'Родитель' : 'Ребёнок')
    if (r.rel === 'parent') link(r.id, r.link); else link(r.link, r.id)
  }

  const g = new dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}))
  g.setGraph({ rankdir: 'TB', nodesep: 30, ranksep: 50 })
  nodes.forEach(n => g.setNode(n.id, { width: W, height: H }))
  edges.forEach(e => g.setEdge(e.source, e.target))
  dagre.layout(g)
  nodes.forEach(n => { const { x, y } = g.node(n.id); n.position = { x: x - W / 2, y: y - H / 2 } })
  return { nodes, edges }
}
