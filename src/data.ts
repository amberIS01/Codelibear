export type TxnDirection = 'in' | 'out'

export interface Transaction {
  id: string
  party: string
  category: string
  date: string
  amount: number
  direction: TxnDirection
}

export interface MonthStat {
  label: string
  value: number
}

export const user = {
  name: 'Toni Kross',
  greeting: 'Good Morning',
  email: 'tonikross@gmai.com',
  balance: 42295.0,
}

export const recentActivity: Transaction[] = [
  { id: 't1', party: 'To Jin', category: 'Work', date: '12 jun 2022', amount: 59, direction: 'out' },
  { id: 't2', party: 'From Google', category: 'Salary', date: '10 jun 2022', amount: 859, direction: 'in' },
  { id: 't3', party: 'To David', category: 'Work', date: '7 jun 2022', amount: 479, direction: 'out' },
  { id: 't4', party: 'From Google', category: 'Bonus', date: '10 jun 2022', amount: 859, direction: 'in' },
]

export const monthlyStats: MonthStat[] = [
  { label: 'Jan', value: 0.62 },
  { label: 'Feb', value: 0.6 },
  { label: 'Mar', value: 1.0 },
  { label: 'Apr', value: 0.66 },
  { label: 'May', value: 0.64 },
  { label: 'Jun', value: 0.63 },
]

export const monthlyBalance = {
  period: 'March 2022',
  total: 8295.0,
  income: 453.0,
  spend: 453.0,
  highlightIndex: 2,
}

export const formatUSD = (value: number, withSign = false): string => {
  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const sign = withSign ? (value < 0 ? '-' : '+') : ''
  return `${sign}$${Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: formatted.includes('.') ? 2 : 0,
    maximumFractionDigits: 2,
  })}`
}
