import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import { Background, Controls, ReactFlow } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Plus, RotateCcw } from 'lucide-react'
import AddRelative from '../components/AddRelative'
import MatchDrawer from '../components/MatchDrawer'
import PersonCard from '../components/PersonCard'
import type { Person } from '../data/seedData'
import { buildGraph } from '../data/graph'
import HeroDialog from '../components/HeroDialog'
import Notice from '../components/Notice'
import { available, initial, sendRequest, useMatches, type State } from '../data/store'

const nodeTypes = { person: PersonCard }
const button = 'flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium'
interface Props { state: State; setState: Dispatch<SetStateAction<State>>; focus: string | null; clearFocus: () => void }

export default function Tree({ state, setState, focus, clearFocus }: Props) {
  const matches = useMatches(state.family, state.settings.blindSearch)
  const [open, setOpen] = useState<string | null>(focus)
  const [adding, setAdding] = useState(false)
  useEffect(clearFocus, [clearFocus])
  const { nodes, edges } = useMemo(() => buildGraph(state, matches ?? []), [state, matches])
  const [hero, setHero] = useState<Person | null>(null)
  const match = available(state, matches ?? []).find(m => m.id === open && !state.hidden.includes(m.id) && !(m.id === 'maria' && state.confirmed))

  return (
    <section>
      <h1 className="text-2xl font-bold">Моё дерево</h1>
      <Notice state={state} />
      <div className="my-3 flex flex-wrap gap-2">
        <button onClick={() => setAdding(true)} disabled={!nodes.length} className={`${button} bg-accent text-white`}><Plus size={18} />Добавить родственника</button>
        <button onClick={() => confirm('Вернуть демо-данные? Ваши изменения удалятся.') && setState(initial())} className={`${button} border border-line bg-white`}><RotateCcw size={18} />Сбросить демо</button>
      </div>
      <div className="h-[60dvh] min-h-96 overflow-hidden rounded-xl border border-line bg-white md:h-[65dvh]">
        {matches && <ReactFlow key={nodes.length} nodes={nodes} edges={edges} nodeTypes={nodeTypes}
          onNodeClick={(_, n) => n.data.matchId ? setOpen(n.data.matchId) : n.data.person.award && setHero(n.data.person)}
          fitView fitViewOptions={{ padding: 0.1 }} minZoom={0.25} maxZoom={1.5}
          panOnDrag zoomOnPinch nodesDraggable={false} nodesConnectable={false}>
          <Background color="#CBD5E1" />
          <Controls showInteractive={false} />
        </ReactFlow>}
      </div>
      {match && <MatchDrawer key={match.id} match={match} sent={state.requests[match.id]} onClose={() => setOpen(null)}
        onSend={text => setState(s => sendRequest(s, match.id, text))}
        onReject={() => { setState(s => ({ ...s, hidden: [...s.hidden, match.id] })); setOpen(null) }} />}
      {hero && <HeroDialog person={hero} onClose={() => setHero(null)} />}
      {adding && <AddRelative nodes={nodes} onClose={() => setAdding(false)}
        onAdd={r => { setState(s => ({ ...s, extra: [...s.extra, r] })); setAdding(false) }} />}
    </section>
  )
}
