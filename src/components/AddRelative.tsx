import { useEffect, useRef, type FormEvent } from 'react'
import type { PersonNode } from '../data/graph'
import type { Relative } from '../data/store'

const field = 'mt-1 w-full rounded-lg border border-line px-3 py-2 text-base'

export default function AddRelative({ nodes, onAdd, onClose }: { nodes: PersonNode[]; onAdd: (r: Relative) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal() }, [])
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name')).trim()
    if (!name) return
    const alive = f.has('alive')
    onAdd({
      id: `x${Date.now()}`, link: String(f.get('link')), rel: f.get('rel') as Relative['rel'],
      person: { name, year: String(f.get('year')), place: '', alive, status: alive ? 'PRIVATE' : 'UNVERIFIED' },
    })
  }
  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(92vw,24rem)] rounded-xl p-5 text-navy backdrop:bg-navy/40">
      <form onSubmit={submit} className="space-y-3 text-sm">
        <h2 className="text-lg font-bold">Новый родственник</h2>
        <label className="block">ФИО<input name="name" required className={field} /></label>
        <label className="block">Год рождения<input name="year" inputMode="numeric" pattern="\d{4}" title="4 цифры" className={field} /></label>
        <label className="block">Кем приходится<select name="rel" className={field}><option value="child">Ребёнок</option><option value="parent">Родитель</option></select></label>
        <label className="block">Кому<select name="link" className={field}>{nodes.map(n => <option key={n.id} value={n.id}>{n.data.person.name}</option>)}</select></label>
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="alive" className="size-5" />Человек жив</label>
        <div className="flex gap-2">
          <button className="min-h-11 flex-1 rounded-lg bg-accent font-medium text-white">Добавить</button>
          <button type="button" onClick={onClose} className="min-h-11 flex-1 rounded-lg border border-line">Отмена</button>
        </div>
      </form>
    </dialog>
  )
}
