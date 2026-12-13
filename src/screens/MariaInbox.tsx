import type { State } from '../data/store'

export default function MariaInbox({ state, onConfirm, onDecline, onBack }: { state: State; onConfirm: () => void; onDecline: () => void; onBack: () => void }) {
  const sent = state.requests.maria
  const f = state.family.father
  const done = state.confirmed ? 'Родство подтверждено.' : state.declined ? 'Запрос отклонён.' : sent === undefined ? 'Входящих запросов нет.' : null
  return (
    <section role="dialog" aria-label="Входящий запрос" className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-xl">
      <h1 className="text-xl font-bold">Входящий запрос</h1>
      {done ? <p className="mt-3">{done}</p> : <>
        <p className="mt-3">Пользователь Денис К. (подтверждён ЕСИА) указывает на общего родственника. Сообщение: «{sent || 'без сообщения'}»</p>
        <p className="mt-3 rounded-lg bg-paper p-3 text-sm">
          {f.alive && state.settings.hideLiving ? `🔒 Живой родственник, ${f.year} г.р.` : `${f.name}, ${f.year} г.р.`}
        </p>
        <div className="mt-5 grid gap-2">
          <button onClick={onConfirm} className="min-h-12 rounded-lg bg-accent font-medium text-white">Подтвердить родство</button>
          <button onClick={onDecline} className="min-h-12 rounded-lg border border-line font-medium">Отклонить</button>
        </div>
      </>}
      {done && <button onClick={onBack} className="mt-4 min-h-11 text-accent underline">Вернуться к дереву Дениса</button>}
    </section>
  )
}
