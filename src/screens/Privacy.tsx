import type { Dispatch, SetStateAction } from 'react'
import Notice from '../components/Notice'
import { deleteMaria, type State } from '../data/store'

const toggles = [
  ['hideLiving', 'Автоматически скрывать живых родственников', 'Другие участники видят вместо имени замок и год рождения.'],
  ['blindSearch', 'Слепой поиск по хешам SHA-256', 'Если выключить, поиск совпадений останавливается. Хеш не обезличивает данные.'],
] as const

export default function Privacy({ state, setState }: { state: State; setState: Dispatch<SetStateAction<State>> }) {
  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Приватность и 152-ФЗ</h1>
      <Notice state={state} />
      <div className="divide-y divide-line rounded-xl border border-line bg-white px-4">
        {toggles.map(([key, label, hint]) => (
          <label key={key} className="flex items-center justify-between gap-4 py-4">
            <span><span className="block font-medium">{label}</span><span className="text-sm text-slate-600">{hint}</span></span>
            <input type="checkbox" role="switch" checked={state.settings[key]} className="size-6 shrink-0 accent-accent"
              onChange={e => { const on = e.target.checked; setState(s => ({ ...s, settings: { ...s.settings, [key]: on } })) }} />
          </label>
        ))}
      </div>
      <div className="rounded-xl border border-line bg-white p-4">
        <h2 className="font-bold">Журнал согласий ИСПДн</h2>
        <ol className="mt-2 divide-y divide-line">
          {state.log.map((e, i) => (
            <li key={e.at + i} className="py-2 text-sm">
              <time className="block text-xs text-slate-500">{new Date(e.at).toLocaleString('ru-RU')}</time>
              {e.text.replace('{M}', state.mariaDeleted ? 'Удалённый участник' : 'Мария К.')}
            </li>
          ))}
        </ol>
        <button disabled={state.mariaDeleted} onClick={() => setState(deleteMaria)}
          className="mt-3 min-h-11 rounded-lg border border-red-700 px-4 font-medium text-red-700 disabled:opacity-40">
          {state.mariaDeleted ? 'Аккаунт удалён' : 'Симулировать удаление аккаунта Марии К.'}
        </button>
      </div>
    </section>
  )
}
