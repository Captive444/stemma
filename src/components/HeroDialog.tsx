import { useEffect, useRef } from 'react'
import { Award } from 'lucide-react'
import type { Person } from '../data/seedData'

export default function HeroDialog({ person: p, onClose }: { person: Person; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal() }, [])
  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(92vw,24rem)] rounded-xl border-4 border-gold p-6 text-center text-navy backdrop:bg-navy/40">
      <Award size={48} className="mx-auto text-gold" />
      <p className="mt-2 text-sm">Участник Великой Отечественной войны</p>
      <h2 className="mt-1 text-xl font-bold">{p.name}</h2>
      <p>{p.year}–{p.deathYear}</p>
      <p className="mt-3 font-medium">{p.award}</p>
      <p className="mt-3 text-xs text-slate-500">Вымышленный персонаж. Отметка «Архив / ЗАГС» имитирует проверку.</p>
      <button onClick={onClose} className="mt-4 min-h-11 rounded-lg bg-accent px-6 text-white">Закрыть</button>
    </dialog>
  )
}
