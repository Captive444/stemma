import { useCallback, useEffect, useState } from 'react'
import { routes, type RouteId } from './routes'
import Landing from './screens/Landing'
import Privacy from './screens/Privacy'
import MariaInbox from './screens/MariaInbox'
import Wizard from './screens/Wizard'
import Matches from './screens/Matches'
import Tree from './screens/Tree'
import { confirmKinship, declineKinship, initial, useStore } from './data/store'

const read = (): RouteId => routes.find(r => r.id === location.hash.slice(1))?.id ?? 'landing'

export default function App() {
  const [route, setRoute] = useState<RouteId>(read)
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((id: RouteId) => { location.hash = id }, [])
  const [state, setState] = useStore()
  const [focus, setFocus] = useState<string | null>(null)
  const clearFocus = useCallback(() => setFocus(null), [])
  const [asMaria, setAsMaria] = useState(false)
  const maria = asMaria && !state.mariaDeleted
  const pending = 'maria' in state.requests && !state.confirmed && !state.declined
  const roleButton = 'rounded-md px-3 py-2 text-xs font-medium aria-pressed:bg-white aria-pressed:text-navy disabled:opacity-50'
  const toMatches = useCallback(() => go('matches'), [go])
  // Быстрый старт на главной восстанавливает готовое демо-дерево.
  const fromLanding = (id: RouteId) => { if (id === 'matches') setState(initial()); go(id) }

  return (
    <div className="min-h-dvh flex flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <header className="bg-navy text-white border-b-4 border-gold pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-5xl h-14 px-4 flex items-center justify-between">
          <a href="#landing" className="text-xl font-bold">Стемма</a>
          <nav className="hidden md:flex gap-1" aria-label="Разделы">
            {!maria && routes.map(({ id, label, icon: Icon }) => (
              <a key={id} href={`#${id}`} aria-current={route === id ? 'page' : undefined}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white/75 hover:bg-white/10 aria-[current=page]:bg-accent aria-[current=page]:text-white">
                <Icon size={16} />{label}
              </a>
            ))}
          </nav>
        </div>
        <div role="group" aria-label="Роль в демо" className="mx-auto max-w-5xl grid grid-cols-2 gap-1 px-4 pb-2 md:flex md:justify-end">
          <button aria-pressed={!maria} onClick={() => setAsMaria(false)} className={roleButton}>Режим: Денис К.</button>
          <button aria-pressed={maria} disabled={state.mariaDeleted} onClick={() => setAsMaria(true)} className={roleButton}>
            {state.mariaDeleted ? 'Аккаунт удалён' : 'Входящий запрос у Марии К.'}
            {pending && <span className="ml-2 rounded-full bg-red-600 px-2 py-0.5 text-white">(1)</span>}
          </button>
        </div>
      </header>

      <p role="note" className="bg-white border-b border-line px-4 py-1.5 text-center text-xs text-slate-600">
        Стемма (Stemma) — демонстрационный стенд. Все персональные данные синтетические (152-ФЗ)
      </p>

      <main className="flex-1 w-full mx-auto max-w-5xl px-4 py-6 md:py-14">
        {maria ? <MariaInbox state={state} onConfirm={() => setState(confirmKinship)} onDecline={() => setState(declineKinship)}
            onBack={() => { setAsMaria(false); go('tree') }} />
          : route === 'landing' ? <Landing go={fromLanding} />
          : route === 'wizard' ? <Wizard family={state.family} onSave={family => setState(s => ({ ...s, family }))} onDone={toMatches} />
          : route === 'matches' ? <Matches state={state} setHidden={hidden => setState(s => ({ ...s, hidden }))} openTree={id => { setFocus(id); go('tree') }} />
          : route === 'tree' ? <Tree state={state} setState={setState} focus={focus} clearFocus={clearFocus} />
          : <Privacy state={state} setState={setState} />}
      </main>

      {!maria && <nav aria-label="Разделы" className="md:hidden fixed bottom-0 inset-x-0 grid grid-cols-5 bg-white border-t border-line pb-[env(safe-area-inset-bottom)]">
        {routes.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#${id}`} aria-current={route === id ? 'page' : undefined}
            className="h-16 flex flex-col items-center justify-center gap-1 text-[11px] text-slate-500 border-t-2 border-transparent aria-[current=page]:border-gold aria-[current=page]:text-accent aria-[current=page]:font-medium">
            <Icon size={20} />{label}
          </a>
        ))}
      </nav>}
    </div>
  )
}
