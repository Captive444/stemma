import { useEffect, useState } from 'react'
import { Lock, X } from 'lucide-react'
import type { Match } from '../data/seedData'

interface Props { match: Match; sent?: string; onSend: (text: string) => void; onReject: () => void; onClose: () => void }

export default function MatchDrawer({ match: m, sent, onSend, onReject, onClose }: Props) {
  const [text, setText] = useState('')
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [onClose])
  return (
    <>
      <div className="fixed inset-0 z-20 bg-navy/40 md:bg-navy/20" onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label="Проверка совпадения"
        className="fixed inset-x-0 bottom-0 z-30 max-h-[85dvh] overflow-y-auto rounded-t-2xl bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl md:left-auto md:top-0 md:max-h-none md:w-96 md:rounded-none md:border-l md:border-line">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold">Дерево «{m.owner} (г. {m.city})», {m.score}%</h2>
          <button autoFocus onClick={onClose} aria-label="Закрыть" className="grid size-11 shrink-0 place-items-center"><X /></button>
        </div>
        {m.person.alive ? (
          <p className="mt-3 flex gap-2 rounded-lg border border-gold bg-amber-50 p-3 text-sm"><Lock size={18} className="shrink-0" />
            Совпадение по живому родственнику ({m.person.year} г.р.). Его персональные данные скрыты по 152-ФЗ до подтверждения.</p>
        ) : (
          <p className="mt-3 text-sm">Совпадение: <b>{m.person.name}</b>, {m.person.year}–{m.person.deathYear}</p>
        )}
        {m.ancestors.length > 0 && <p className="mt-3 text-sm">Выше по ветке есть умершие предки: {m.ancestors.length}. Они откроются после подтверждения родства.</p>}
        {sent !== undefined ? (
          <p role="status" className="mt-4 rounded-lg bg-green-100 p-3 text-sm text-green-900">REQUESTED: ожидает ответа (демо).{sent && ` Ваше сообщение: «${sent}»`}</p>
        ) : (
          <label className="mt-4 block text-sm">Сообщение или контрольный факт
            <textarea value={text} onChange={e => setText(e.target.value)} rows={3} maxLength={500}
              placeholder="Например: как бабушку называли дома" className="mt-1 w-full rounded-lg border border-line p-3 text-base" />
          </label>
        )}
        <div className="mt-4 grid gap-2">
          {sent === undefined && <button onClick={() => onSend(text.trim())} className="min-h-12 rounded-lg bg-accent font-medium text-white">Отправить запрос на подтверждение</button>}
          <button onClick={onReject} className="min-h-12 rounded-lg border border-line font-medium">Это не мой родственник</button>
        </div>
      </aside>
    </>
  )
}
