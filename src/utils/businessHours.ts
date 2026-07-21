export const BUSINESS_HOURS = {
  openHour: 10,
  openMinute: 30,
  closeHour: 21,
  closeMinute: 0,
  display: '10:30 AM – 9:00 PM',
} as const

function getISTDate(): Date {
  return new Date(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }),
  )
}

export function isBusinessOpen(): boolean {
  const ist = getISTDate()
  const now = ist.getHours() * 60 + ist.getMinutes()
  const open = BUSINESS_HOURS.openHour * 60 + BUSINESS_HOURS.openMinute
  const close = BUSINESS_HOURS.closeHour * 60 + BUSINESS_HOURS.closeMinute
  return now >= open && now < close
}
