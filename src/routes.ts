import { Home, ClipboardList, Users, Network, ShieldCheck } from 'lucide-react'
export const routes = [
  { id: 'landing', label: 'Вход', icon: Home },
  { id: 'wizard', label: 'Анкета', icon: ClipboardList },
  { id: 'matches', label: 'Поиск', icon: Users },
  { id: 'tree', label: 'Дерево', icon: Network },
  { id: 'privacy', label: '152-ФЗ', icon: ShieldCheck },
] as const
export type RouteId = (typeof routes)[number]['id']
