// Days the shop is closed for holidays: Alberta's general (statutory) holidays plus
// Christmas Eve, Heritage Day and Boxing Day.
// Calculated per year so the list never needs updating.

// nth weekday of a month, e.g. nthWeekday(2027, 1, 1, 3) = 3rd Monday of February 2027. Months are 0-based.
const nthWeekday = (year, month, weekday, n) => {
  const first = new Date(year, month, 1).getDay()
  return new Date(year, month, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7)
}

// Easter Sunday (Anonymous Gregorian algorithm).
const easterSunday = year => {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(year, month, day)
}

const MON = 1

const isWeekend = d => d.getDay() === 0 || d.getDay() === 6
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

// Holidays that fall on a weekend move to the next weekday that isn't already a closure.
// Handled in date order, so Christmas on Saturday + Boxing Day on Sunday become Monday + Tuesday.
// Christmas Eve is not a stat holiday, so it never moves.
const observeOnWeekdays = holidays => {
  const taken = new Set(holidays.filter(h => !isWeekend(h.date)).map(h => h.date.toDateString()))
  return holidays.map(h => {
    if (!isWeekend(h.date) || h.name === 'Christmas Eve') return h
    let d = h.date
    while (isWeekend(d) || taken.has(d.toDateString())) d = addDays(d, 1)
    taken.add(d.toDateString())
    return { name: `${h.name} (observed)`, date: d }
  })
}

export const albertaClosures = year => {
  const easter = easterSunday(year)
  const may24 = new Date(year, 4, 24)
  return observeOnWeekdays([
    { name: "New Year's Day", date: new Date(year, 0, 1) },
    { name: 'Family Day', date: nthWeekday(year, 1, MON, 3) },
    { name: 'Good Friday', date: new Date(year, easter.getMonth(), easter.getDate() - 2) },
    // Victoria Day: the last Monday before May 25.
    { name: 'Victoria Day', date: new Date(year, 4, 24 - ((may24.getDay() + 6) % 7)) },
    { name: 'Canada Day', date: new Date(year, 6, 1) },
    { name: 'Heritage Day', date: nthWeekday(year, 7, MON, 1) }, // optional in Alberta; shop closes
    { name: 'Labour Day', date: nthWeekday(year, 8, MON, 1) },
    { name: 'Thanksgiving', date: nthWeekday(year, 9, MON, 2) },
    { name: 'Remembrance Day', date: new Date(year, 10, 11) },
    { name: 'Christmas Eve', date: new Date(year, 11, 24) },
    { name: 'Christmas Day', date: new Date(year, 11, 25) },
    { name: 'Boxing Day', date: new Date(year, 11, 26) }, // optional in Alberta; shop closes
  ])
}

const cache = new Map()
/** Name of the holiday on this date, or null. */
export const holidayName = date => {
  const year = date.getFullYear()
  if (!cache.has(year)) {
    cache.set(year, new Map(albertaClosures(year).map(h => [h.date.toDateString(), h.name])))
  }
  return cache.get(year).get(date.toDateString()) ?? null
}
