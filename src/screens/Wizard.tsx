import { useEffect, useState } from 'react'
import { BadgeCheck, Loader2, Lock } from 'lucide-react'
import type { Family, Person, RelativeKey } from '../data/seedData'

const steps = ['Ваши данные', 'Родители', 'Бабушки и дедушки']
const titles: Record<RelativeKey, string> = {
  father: 'Отец', mother: 'Мать',
  pgf: 'Дедушка по отцу', pgm: 'Бабушка по отцу', mgf: 'Дедушка по матери', mgm: 'Бабушка по матери',
}
const fields = [['name', 'ФИО'], ['year', 'Год рождения'], ['place', 'Место рождения']] as const

function Card({ title, value, onChange }: { title: string; value: Person; onChange: (p: Person) => void }) {
  return (
    <fieldset className="rounded-xl border border-line bg-white p-4">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center justify-between font-bold">
        {title}
        {value.alive && <span className="flex items-center gap-1 text-xs font-medium text-accent"><Lock size={14} />Скрыт от других</span>}
      </div>
      {fields.map(([key, label]) => (
        <label key={key} className="mt-3 block text-sm text-slate-600">{label}
          <input value={value[key]} inputMode={key === 'year' ? 'numeric' : undefined}
            onChange={e => onChange({ ...value, [key]: key === 'year' ? e.target.value.replace(/\D/g, '').slice(0, 4) : e.target.value })}
            className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-base text-navy" />
        </label>
      ))}
      <label className="mt-3 flex min-h-11 items-center gap-2 text-sm">
        <input type="checkbox" checked={value.alive} className="size-5 accent-accent"
          onChange={e => onChange({ ...value, alive: e.target.checked, deathYear: e.target.checked ? undefined : value.deathYear, status: e.target.checked ? 'PRIVATE' : 'UNVERIFIED' })} />
        Человек жив
      </label>
    </fieldset>
  )
}

export default function Wizard({ family, onSave, onDone }: { family: Family; onSave: (f: Family) => void; onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(family)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!busy) return
    const t = setTimeout(onDone, 1500)
    return () => clearTimeout(t)
  }, [busy, onDone])

  // «Пропустить» отбрасывает правки текущего шага, «Далее» сохраняет их.
  const advance = (save: boolean) => {
    if (save) onSave(draft); else setDraft(family)
    if (step < 2) { setStep(step + 1); window.scrollTo(0, 0) } else setBusy(true)
  }

  if (busy) return (
    <div role="status" className="flex flex-col items-center gap-4 py-20 text-center">
      <Loader2 size={48} className="animate-spin text-gold" />
      <p className="font-medium">Вычисляем обезличенные хеши SHA-256 (152-ФЗ)...</p>
    </div>
  )

  const keys: RelativeKey[] = step === 1 ? ['father', 'mother'] : ['pgf', 'pgm', 'mgf', 'mgm']
  return (
    <form className="mx-auto max-w-3xl" onSubmit={e => { e.preventDefault(); advance(true) }}>
      <p className="text-sm text-slate-600">Шаг {step + 1} из 3</p>
      <div aria-hidden className="mt-2 flex gap-1">{steps.map((s, i) => <span key={s} className={`h-1.5 flex-1 rounded ${i <= step ? 'bg-gold' : 'bg-line'}`} />)}</div>
      <h1 className="mt-4 mb-4 text-2xl font-bold">{steps[step]}</h1>

      {step === 0 ? (
        <div className="rounded-xl border border-line bg-white p-5">
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800"><BadgeCheck size={16} />Подтверждено ЕСИА (демо)</span>
          <dl className="mt-4 space-y-3">{fields.map(([k, label]) => <div key={k}><dt className="text-sm text-slate-500">{label}</dt><dd className="font-medium">{draft.me[k]}</dd></div>)}</dl>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {keys.map(k => <Card key={k} title={titles[k]} value={draft[k]} onChange={p => setDraft({ ...draft, [k]: p })} />)}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
        <button type="submit" className="min-h-12 rounded-lg bg-accent px-6 font-medium text-white hover:bg-navy">{step < 2 ? 'Далее' : 'Завершить и найти совпадения'}</button>
        <button type="button" onClick={() => advance(false)} className="min-h-12 rounded-lg border border-line bg-white px-6 font-medium">Пропустить</button>
      </div>
    </form>
  )
}
