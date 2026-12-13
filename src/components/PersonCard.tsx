import { Handle, Position, type NodeProps } from '@xyflow/react'
import { Lock } from 'lucide-react'
import type { PersonNode } from '../data/graph'

export default function PersonCard({ data: { person: p, role, matchId, sent, shared }, id }: NodeProps<PersonNode>) {
  return (
    <div className={`relative h-[140px] w-[210px] rounded-xl bg-white p-3 text-left ${matchId ? 'cursor-pointer' : ''}`}>
      <div aria-hidden className={`absolute inset-0 rounded-xl ${matchId ? 'border-[3px] border-yellow-400 motion-safe:animate-pulse' : shared ? 'border-[3px] border-green-600' : 'border border-line'}`} />
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <div className="text-xs text-slate-500">{role}</div>
      <div className="line-clamp-2 text-sm font-bold leading-tight">{p.name}</div>
      <div className="text-xs text-slate-600">{p.deathYear ? `${p.year}–${p.deathYear}` : p.year && `${p.year} г.р.`}</div>
      <div className="mt-1 space-y-0.5 text-[11px]">
        {p.status === 'VERIFIED_OWN' && <div>🟢 Подтверждён ЕСИА (демо)</div>}
        {shared && <div className="inline-block rounded-full bg-green-100 px-2 font-medium">🟢 Общий узел (2 дерева)</div>}
        {p.alive && id !== 'me' && <div className="flex items-center gap-1 text-accent"><Lock size={12} />Скрыто по 152-ФЗ</div>}
        {p.status === 'ARCHIVE_VERIFIED' && <span className="inline-block rounded-full border border-gold bg-slate-100 px-2">⚪ Архив / ЗАГС</span>}
        {p.award && <button className="block underline">🎖 Карточка подвига</button>}
        {matchId && <button className="relative block rounded-full bg-yellow-100 px-2 font-medium">🟡 {sent ? 'Запрос отправлен' : 'Возможное совпадение'}</button>}
      </div>
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  )
}
