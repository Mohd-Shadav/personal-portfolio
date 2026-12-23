const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// 'YYYY-MM' to a running month count, so that bars can be drawn to scale.
export const toMonth = (value) => {
  const [year, month] = value.split('-').map(Number)
  return year * 12 + month - 1
}

export const thisMonth = () => {
  const now = new Date()
  return now.getFullYear() * 12 + now.getMonth()
}

export const formatMonth = (value) => {
  if (!value) return 'Present'
  const [year, month] = value.split('-').map(Number)
  return `${MONTHS[month - 1]} ${year}`
}

export const formatRange = (start, end) => `${formatMonth(start)} – ${formatMonth(end)}`

// First and last month covered by a list of { start, end }. End is exclusive.
export const span = (items) => {
  const from = Math.min(...items.map((i) => toMonth(i.start)))
  const to = Math.max(...items.map((i) => (i.end ? toMonth(i.end) : thisMonth()))) + 1
  return { from, to, length: to - from }
}
