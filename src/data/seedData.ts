// Все персоны вымышлены: синтетический демонстрационный сценарий.
export type Status = 'VERIFIED_OWN' | 'PRIVATE' | 'ARCHIVE_VERIFIED' | 'UNVERIFIED'
export interface Person {
  name: string; year: string; place: string; alive: boolean
  deathYear?: string; status: Status; award?: string
}
export type RelativeKey = 'father' | 'mother' | 'pgf' | 'pgm' | 'mgf' | 'mgm'
export type Family = { me: Person } & Record<RelativeKey, Person>

const person = (name = '', year = '', place = '', extra: Partial<Person> = {}): Person =>
  ({ name, year, place, alive: false, status: 'UNVERIFIED', ...extra })
const living = { alive: true, status: 'PRIVATE' } as const

export const seedFamily: Family = {
  me: person('Кузнецов Денис Александрович', '1990', 'Москва', { alive: true, status: 'VERIFIED_OWN' }),
  father: person('Кузнецов Александр Семёнович', '1962', 'Армавир', living),
  mother: person('Кузнецова (Воронова) Елена Ивановна', '1965', 'Воронеж', living),
  pgf: person(),
  pgm: person('Кузнецова (Соколова) Анна Петровна', '1938', 'Армавир', { deathYear: '2015' }),
  mgf: person(),
  mgm: person(),
}

export interface Match {
  id: string; owner: string; city: string; score: number
  on: RelativeKey          // по какому родственнику пересечение
  person: Person           // запись из чужого дерева
  ancestors: Person[]      // что откроется выше по ветке
}

export const externalMatches: Match[] = [
  {
    id: 'igor', owner: 'Игорь П.', city: 'Самара', score: 95, on: 'pgm',
    person: seedFamily.pgm, ancestors: [],
  },
  {
    id: 'maria', owner: 'Мария К.', city: 'Казань', score: 92, on: 'father',
    person: seedFamily.father,
    ancestors: [
      person('Кузнецов Семён Михайлович', '1935', '', { deathYear: '2010' }),
      person('Кузнецов Михаил Васильевич', '1910', '', { deathYear: '1943', status: 'ARCHIVE_VERIFIED', award: 'Орден Красной Звезды' }),
    ],
  },
]
