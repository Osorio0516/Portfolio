export function formatClock(date) {
  const hours24 = date.getHours()
  const hours12 = hours24 % 12 || 12
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const meridiem = hours24 >= 12 ? 'pm' : 'am'
  const time = `${hours12}:${minutes}${meridiem}`

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]
  const formattedDate = `${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}`
  return { time, date: formattedDate }
}
