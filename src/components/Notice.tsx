import type { State } from '../data/store'

export default function Notice({ state }: { state: State }) {
  if (!state.mariaDeleted) return null
  return <p role="status" className="my-3 rounded-lg border border-gold bg-amber-50 p-3 text-sm">
    {state.inherited.length ? 'Живые ПДн удалены по 152-ФЗ. Унаследованная историческая ветвь сохранена' : 'Живые ПДн удалены по 152-ФЗ.'}
  </p>
}
