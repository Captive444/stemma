import { ArrowRight, KeyRound } from 'lucide-react'
import type { RouteId } from '../routes'

const Person = ({ name, years, mark }: { name: string; years: string; mark?: boolean }) => (
  <div className={`rounded-lg border bg-white px-3 py-2 text-center ${mark ? 'border-gold border-2' : 'border-line'}`}>
    <div className="text-sm font-medium">{name}</div><div className="text-xs text-slate-500">{years}</div>
  </div>
)
const Join = () => <div aria-hidden className="mx-[25%] h-7 border-x-2 border-b-2 border-accent/40 rounded-b-lg" />
const Stem = () => <div aria-hidden className="mx-auto h-5 w-0.5 bg-accent/40" />

export default function Landing({ go }: { go: (id: RouteId) => void }) {
  return (
    <div className="grid gap-10 md:grid-cols-2 md:items-center">
      <section>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Стемма</h1>
        <p className="mt-2 text-lg text-accent font-medium">социальная сеть поколений и родов</p>
        <p className="mt-5 max-w-prose leading-relaxed text-slate-700">
          Заполните то, что помните о близких. Система безопасно найдёт пересечения с другими ветвями вашей семьи с соблюдением 152-ФЗ
        </p>
        <div className="mt-7 flex flex-col gap-3 max-w-sm">
          <button onClick={() => go('wizard')} className="min-h-12 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 font-medium text-white hover:bg-navy">
            <KeyRound size={18} className="shrink-0" />Войти через Госуслуги (ЕСИА) — Демо
          </button>
          <button onClick={() => go('matches')} className="min-h-12 flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-3 font-medium hover:border-accent">
            Быстрый старт с готовым деревом<ArrowRight size={18} className="shrink-0" />
          </button>
        </div>
      </section>

      <figure className="w-full max-w-md mx-auto">
        <div className="grid grid-cols-2 gap-3"><Person name="Семён" years="1921–1987" mark /><Person name=" Анна" years="1924–2001" /></div>
        <Join /><Stem />
        <div className="mx-auto w-1/2"><Person name="Александр" years="1950" /></div>
        <Stem />
        <div className="mx-auto w-1/2"><Person name="Денис" years="ваша ветвь" /></div>
        <figcaption className="mt-4 text-center text-sm text-slate-600">Пример: общий предок в золотой рамке связывает ветви</figcaption>
      </figure>
    </div>
  )
}
