import { useEffect, useState } from 'react'
import { externalMatches, seedFamily, type Family, type Match, type Person } from './seedData'

export interface Relative { id: string; link: string; rel: 'parent' | 'child'; person: Person }
export interface State { family: Family; hidden: string[]; extra: Relative[]; requests: Record<string, string>
  confirmed: boolean; declined: boolean; mariaDeleted: boolean; inherited: Person[]
  settings: { hideLiving: boolean; blindSearch: boolean }
  log: { at: string; text: string }[] // {M} заменяется на имя второго участника
}
const KEY = 'stemma:v1'
export const initial = (): State => ({ family: structuredClone(seedFamily), hidden: [], extra: [], requests: {},
  confirmed: false, declined: false, mariaDeleted: false, inherited: [],
  settings: { hideLiving: true, blindSearch: true },
  log: [{ at: new Date().toISOString(), text: 'Денис К.: согласие на обработку ПДн (демо-вход ЕСИА)' }],
})

const logged = (s: State, text: string): State => ({ ...s, log: [{ at: new Date().toISOString(), text }, ...s.log] })

export const sendRequest = (s: State, id: string, text: string): State =>
  logged({ ...s, requests: { ...s.requests, [id]: text } },
    `Денис К. отправил запрос на подтверждение: ${id === 'maria' ? '{M}' : 'Игорь П.'}. Статус REQUESTED`)

// Наследуются только умершие.
export const confirmKinship = (s: State): State =>
  logged({ ...s, confirmed: true, inherited: externalMatches.find(m => m.id === 'maria')!.ancestors.filter(p => !p.alive) },
    '{M} подтвердил(а) родство (CONFIRMED). Денису К. открыта историческая ветвь: 2 предка')

export const declineKinship = (s: State): State =>
  logged({ ...s, declined: true }, '{M} отклонил(а) запрос. Доступ к ветви не предоставлен')

export const deleteMaria = (s: State): State => {
  const { maria: _, ...requests } = s.requests
  return logged({ ...s, requests, mariaDeleted: true, confirmed: false },
    'Аккаунт второго участника удалён, его живые ПДн и переписка по запросу стёрты')
}

export const available = (s: State, found: Match[]) =>
  found.filter(m => !(m.id === 'maria' && (s.mariaDeleted || s.declined)))

function load(): State {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (saved?.family?.me && Array.isArray(saved.hidden)) return { ...initial(), ...saved }
  } catch { /* повреждённые данные или хранилище недоступно */ }
  return initial()
}

export function useStore() {
  const [state, setState] = useState<State>(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* работаем в памяти */ }
  }, [state])
  return [state, setState] as const
}

// Демонстрация сравнения по хешам. Это НЕ обезличивание: такие хеши можно подобрать перебором.
export async function fingerprint(p: Person): Promise<string> {
  const text = `${p.name}|${p.year}`.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim()
  if (!crypto.subtle) return text // небезопасный контекст (http по IP в локальной сети)
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('')
}

export function useMatches(family: Family, enabled: boolean) {
  const [found, setFound] = useState<Match[] | null>(null)
  useEffect(() => {
    let stale = false
    if (!enabled) { setFound([]); return }
    Promise.all(externalMatches.map(async m =>
      await fingerprint(family[m.on]) === await fingerprint(m.person) ? m : null,
    )).then(r => { if (!stale) setFound(r.filter(m => m !== null)) })
    return () => { stale = true }
  }, [family, enabled])
  return found
}
