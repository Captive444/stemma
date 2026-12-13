import { Award, Lock } from 'lucide-react'
import { type Person } from '../data/seedData'
import { available, useMatches, type State } from '../data/store'

const years = (p: Person) => p.deathYear ? `${p.year}–${p.deathYear}` : `${p.year} г.р.`
// Имя живого человека из чужого дерева не выводится.
const Row = ({ p }: { p: Person }) => p.alive ? (
  <p className="flex items-center gap-2"><Lock size={16} className="text-accent" />Живой родственник, {p.year} г.р. (скрыт по 152-ФЗ)</p>
) : (
  <div>
    <p className="font-medium">{p.name}</p>
    <p className="text-sm text-slate-600">{years(p)}{p.status === 'ARCHIVE_VERIFIED' && ', подтверждено архивом'}</p>
    {p.award && <p className="flex items-center gap-1 text-sm"><Award size={16} className="text-gold" />{p.award}</p>}
  </div>
)

export default function Matches({ state, setHidden, openTree }: { state: State; setHidden: (ids: string[]) => void; openTree: (id: string) => void }) {
  const found = useMatches(state.family, state.settings.blindSearch)

  if (!found) return <p role="status">Ищем пересечения…</p>
  const visible = available(state, found).filter(m => !state.hidden.includes(m.id))

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="mb-4 text-2xl font-bold">Результаты поиска</h1>
      {!visible.length && <p className="text-slate-600">{found.length ? 'Нет активных совпадений.' : state.settings.blindSearch ? 'Совпадений нет. Проверьте ФИО и годы рождения в анкете.' : 'Слепой поиск отключён в разделе «152-ФЗ».'}</p>}
      <ul className="grid gap-4">
        {visible.map(m => (
          <li key={m.id} className="rounded-xl border border-line bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-bold">Дерево «{m.owner} (г. {m.city})»</h2>
              <span className="shrink-0 rounded-full border border-gold px-3 py-1 text-sm font-bold">{m.score}%</span>
            </div>
            <p className="mt-3 mb-1 text-sm text-slate-500">{m.on === 'father' ? 'Совпадение по вашему отцу' : 'Совпадение по вашей бабушке'}</p>
            <Row p={m.person} />
            {m.id === 'maria' && <p className="mt-2 text-sm font-medium">{state.confirmed ? '🟢 Родство подтверждено' : 'maria' in state.requests ? 'Ожидает ответа' : ''}</p>}
            {m.ancestors.length > 0 && !(m.id === 'maria' && state.confirmed) && <p className="mt-2 text-sm text-slate-600">Умершие предки выше по ветке ({m.ancestors.length}) откроются после двойного согласия.</p>}
            {m.id === 'maria' && state.confirmed && <div className="mt-4 space-y-3 border-l-2 border-gold pl-4">
              <p className="text-sm text-slate-500">Выше по ветке</p>
              {m.ancestors.map(a => <Row key={a.name} p={a} />)}
            </div>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => openTree(m.id)} className="min-h-11 rounded-lg bg-accent px-4 font-medium text-white hover:bg-navy">Посмотреть в дереве</button>
              <button onClick={() => setHidden([...state.hidden, m.id])} className="min-h-11 rounded-lg border border-line px-4 font-medium">Скрыть</button>
            </div>
          </li>
        ))}
      </ul>
      {state.hidden.length > 0 && <button onClick={() => setHidden([])} className="mt-4 min-h-11 text-accent underline">Показать скрытые</button>}
    </section>
  )
}
