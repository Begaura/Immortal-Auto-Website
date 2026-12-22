import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react'

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const sameDay = (a, b) => a && b && a.getTime() === b.getTime()

// "2027-01-05" <-> Date, in local time (avoids the UTC off-by-one of new Date('2027-01-05')).
const toIso = d =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const fromIso = s => {
  if (!s) return null
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatLongDate = iso =>
  iso
    ? fromIso(iso).toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : ''

/**
 * Drop-down month calendar. `value` / `onChange` use "YYYY-MM-DD" strings ('' when empty).
 * `isDisabled(date)` marks days that can't be picked (past days are always disabled).
 */
export default function DatePicker({ id, value, onChange, isDisabled = () => false, placeholder = 'Select a date' }) {
  const today = startOfDay(new Date())
  const selected = fromIso(value)
  const [open, setOpen] = useState(false)
  const [month, setMonth] = useState(() => new Date((selected || today).getFullYear(), (selected || today).getMonth(), 1))
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = e => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = () => {
    if (!open && selected) setMonth(new Date(selected.getFullYear(), selected.getMonth(), 1))
    setOpen(o => !o)
  }

  const firstOfThisMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  const canGoBack = month > firstOfThisMonth
  const shiftMonth = n => setMonth(m => new Date(m.getFullYear(), m.getMonth() + n, 1))

  const leadingBlanks = month.getDay()
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))

  return (
    <div ref={ref} className="relative">
      <button
        id={id}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-3 bg-brand-dark border ${
          open ? 'border-brand-orange' : 'border-white/10'
        } hover:border-white/25 focus:border-brand-orange rounded-lg px-4 py-3 text-sm text-left outline-none transition-colors`}
      >
        <span className={selected ? 'text-white' : 'text-white/20'}>
          {selected ? formatLongDate(value) : placeholder}
        </span>
        <CalendarDays size={16} className="text-brand-orange flex-shrink-0" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Choose a date"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute z-30 mt-2 w-full sm:w-80 bg-brand-dark-3 border border-white/10 rounded-xl shadow-2xl shadow-black/60 p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                disabled={!canGoBack}
                aria-label="Previous month"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="text-white font-bold text-sm tracking-wide">
                {month.toLocaleDateString('en-CA', { month: 'long', year: 'numeric' })}
              </div>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map(d => (
                <div key={d} className="text-white/30 text-[11px] font-semibold uppercase py-1">{d}</div>
              ))}
              {Array.from({ length: leadingBlanks }, (_, i) => <div key={`blank-${i}`} />)}
              {days.map(day => {
                const disabled = day < today || isDisabled(day)
                const isSelected = sameDay(day, selected)
                const isToday = sameDay(day, today)
                return (
                  <button
                    key={day.getDate()}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      onChange(toIso(day))
                      setOpen(false)
                    }}
                    aria-label={day.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })}
                    aria-pressed={isSelected}
                    className={`h-9 rounded-lg text-sm transition-colors ${
                      isSelected
                        ? 'bg-brand-orange-deep text-white font-bold'
                        : disabled
                          ? 'text-white/15 cursor-not-allowed'
                          : `text-white hover:bg-brand-orange/20 ${isToday ? 'ring-1 ring-brand-orange/60' : ''}`
                    }`}
                  >
                    {day.getDate()}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10 text-xs">
              <span className="text-white/40">Open Mon–Fri · 9 AM – 5 PM</span>
              {selected && (
                <button
                  type="button"
                  onClick={() => {
                    onChange('')
                    setOpen(false)
                  }}
                  className="flex items-center gap-1 text-white/50 hover:text-brand-orange transition-colors"
                >
                  <X size={12} /> Clear
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
