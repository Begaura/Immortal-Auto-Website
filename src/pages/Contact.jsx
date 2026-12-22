import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Globe, CheckCircle2, Send } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import GrayscaleImage from '../components/GrayscaleImage'
import Seo from '../components/Seo'
import DatePicker, { formatLongDate } from '../components/DatePicker'

import { holidayName } from '../utils/holidays'
import { track } from '../utils/analytics'

// Shop is closed Saturday (6), Sunday (0), and on holidays (see utils/holidays.js).
const isShopClosed = date => date.getDay() === 0 || date.getDay() === 6 || holidayName(date) !== null

const serviceOptions = [
  'Oil Change',
  'Brake Repair',
  'Engine Diagnostics / Repair',
  'Transmission Service / Repair',
  'Suspension & Steering',
  'Electrical & Diagnostics',
  'HVAC System Repair',
  'Performance Tuning',
  'General Repair',
  'Other',
]

// Field names must match the hidden "contact" form in index.html (Netlify Forms),
// except `date`, which is sent as "Preferred Service Date" (see handleSubmit).
const emptyForm = {
  name: '',
  email: '',
  phone: '',
  year: '',
  make: '',
  model: '',
  engine: '',
  mileage: '',
  vin: '',
  service: '',
  date: '',
  message: '',
}

const vehicleFields = [
  { name: 'year', label: 'Year', placeholder: '2018', inputMode: 'numeric', span: 'sm:col-span-2' },
  { name: 'make', label: 'Make', placeholder: 'Ford', span: 'sm:col-span-2' },
  { name: 'model', label: 'Model', placeholder: 'F-350', span: 'sm:col-span-2' },
  { name: 'engine', label: 'Engine', placeholder: '6.7L Power Stroke', span: 'sm:col-span-3' },
  { name: 'mileage', label: 'Mileage (km)', placeholder: '185,000', inputMode: 'numeric', span: 'sm:col-span-3' },
  {
    name: 'vin',
    label: 'VIN',
    placeholder: 'On the dash or door jamb',
    maxLength: 17,
    span: 'col-span-2 sm:col-span-6',
    extraClass: 'uppercase placeholder:normal-case tracking-wider',
  },
]

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { date: _date, ...withoutDate } = form
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        // The field name is the label in Netlify's notification email, and the date is written out
        // ("Monday, January 5, 2027") so the email is easy to read.
        body: new URLSearchParams({
          'form-name': 'contact',
          ...withoutDate,
          'Preferred Service Date': formatLongDate(form.date),
        }).toString(),
      })

      if (!res.ok) throw new Error('Failed to send message')

      track('generate_lead', { service: form.service || 'not specified' })
      setSubmitted(true)
      setForm(emptyForm)
    } catch (err) {
      setError('Sorry, your message could not be sent. Please call or text us at 780-504-7505.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Seo
        title="Contact Us | Book Truck & Diesel Repair | Immortal Automotive, Sherwood Park AB"
        description="Book your truck or diesel repair at Immortal Automotive in Sherwood Park, AB. Call 780-504-7505 or request an appointment online — fast response, straight answers."
        path="/contact"
      />
      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          {/* Mechanic with diagnostic tool */}
          <GrayscaleImage
            src="https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=1600&q=80"
            alt="Mechanic with diagnostic tool"
            overlayIntensity="strong"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 to-brand-dark" />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-orange" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label block mb-4">Get in Touch</span>
            <h1 className="font-display text-7xl md:text-8xl lg:text-9xl leading-none text-white mb-4 tracking-wide">
              <span className="text-gradient">Contact Us</span>
            </h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              Tell us what's going on with your truck. We'll give you a straight answer — not a runaround.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Main ── */}
      <section className="py-20 md:py-28 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Contact Info */}
            <AnimatedSection direction="right">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Let's Talk About Your Truck</h2>
                  <p className="text-white/60">
                    Call, text, or fill out the form. We'll get back to you fast with straight answers — no fluff.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: Phone,
                      label: 'Phone',
                      value: '780-504-7505',
                      href: 'tel:7805047505',
                      sub: 'Call or text anytime',
                    },
                    {
                      icon: Globe,
                      label: 'Website',
                      value: 'immortalauto.com',
                      href: 'https://immortalauto.com',
                      sub: 'Visit our website',
                    },
                    {
                      icon: MapPin,
                      label: 'Location',
                      value: '114 Sioux Rd, Sherwood Park, AB',
                      href: 'https://maps.google.com/?q=114+Sioux+Rd+Sherwood+Park+AB',
                      sub: 'Get directions',
                    },
                  ].map(({ icon: Icon, label, value, href, sub }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-4 p-4 card-dark rounded-xl hover:border-brand-orange/40 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-orange/20 transition-colors">
                        <Icon size={18} className="text-brand-orange" />
                      </div>
                      <div>
                        <div className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{label}</div>
                        <div className="text-white font-semibold text-sm group-hover:text-brand-orange transition-colors">{value}</div>
                        <div className="text-white/40 text-xs">{sub}</div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Hours */}
                <div className="card-dark p-5 rounded-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={16} className="text-brand-orange" />
                    <span className="text-white font-bold text-sm uppercase tracking-wider">Business Hours</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { day: 'Monday – Friday', hours: '9:00 AM – 5:00 PM', open: true },
                      { day: 'Saturday', hours: 'Closed', open: false },
                      { day: 'Sunday', hours: 'Closed', open: false },
                    ].map(({ day, hours, open }) => (
                      <div key={day} className="flex justify-between items-center text-sm py-1.5 border-b border-white/5 last:border-0">
                        <span className="text-white/60">{day}</span>
                        <span className={open ? 'text-white font-medium' : 'text-white/30'}>{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live embedded map */}
                <div className="relative rounded-xl overflow-hidden h-48 border border-white/10">
                  <iframe
                    title="Immortal Automotive Performance Inc. location map"
                    src="https://www.google.com/maps?q=114+Sioux+Rd,+Sherwood+Park,+AB&output=embed"
                    className="absolute inset-0 w-full h-full grayscale contrast-125 brightness-90"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-brand-orange/10 mix-blend-overlay" />
                  <a
                    href="https://maps.google.com/?q=114+Sioux+Rd+Sherwood+Park+AB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 right-3 btn-primary text-xs py-2 px-4"
                  >
                    <MapPin size={13} />
                    Get Directions
                  </a>
                  {/* Orange bottom bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange pointer-events-none" />
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.15}>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="card-dark p-8 rounded-xl flex flex-col items-center justify-center text-center min-h-96"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center mb-6">
                    <CheckCircle2 size={32} className="text-brand-orange" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
                  <p className="text-white/60 leading-relaxed max-w-xs">
                    Thanks for reaching out. We'll get back to you within one business day to confirm your appointment.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 btn-outline text-sm"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form name="contact" onSubmit={handleSubmit} className="card-dark p-6 md:p-8 rounded-xl space-y-5">
                  <h3 className="text-xl font-black text-white mb-2">Request a Booking</h3>
                  <p className="text-white/50 text-sm">Fill out the form below and we'll be in touch within one business day.</p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full bg-brand-dark border border-white/10 focus:border-brand-orange text-white placeholder-white/20 rounded-lg px-4 py-3 text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="780-000-0000"
                        className="w-full bg-brand-dark border border-white/10 focus:border-brand-orange text-white placeholder-white/20 rounded-lg px-4 py-3 text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-brand-dark border border-white/10 focus:border-brand-orange text-white placeholder-white/20 rounded-lg px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>

                  <fieldset className="space-y-3">
                    <legend className="text-white text-sm font-bold uppercase tracking-wider mb-1">Your Vehicle</legend>
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-4">
                      {vehicleFields.map(({ name, label, placeholder, inputMode, maxLength, span, extraClass = '' }) => (
                        <div key={name} className={span}>
                          <label htmlFor={`vehicle-${name}`} className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">{label}</label>
                          <input
                            id={`vehicle-${name}`}
                            type="text"
                            name={name}
                            inputMode={inputMode}
                            maxLength={maxLength}
                            value={form[name]}
                            onChange={handleChange}
                            placeholder={placeholder}
                            className={`w-full bg-brand-dark border border-white/10 focus:border-brand-orange text-white placeholder-white/20 rounded-lg px-4 py-3 text-sm outline-none transition-colors ${extraClass}`}
                          />
                        </div>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Service Type</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-brand-dark border border-white/10 focus:border-brand-orange text-white rounded-lg px-4 py-3 text-sm outline-none transition-colors appearance-none"
                    >
                      <option value="">Select a service…</option>
                      {serviceOptions.map(s => (
                        <option key={s} value={s} className="bg-brand-dark-3">{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="preferred-date" className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Preferred Service Date</label>
                    <DatePicker
                      id="preferred-date"
                      value={form.date}
                      onChange={date => setForm(f => ({ ...f, date }))}
                      isDisabled={isShopClosed}
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Leave a Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Describe the issue or service you need…"
                      className="w-full bg-brand-dark border border-white/10 focus:border-brand-orange text-white placeholder-white/20 rounded-lg px-4 py-3 text-sm outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-red-400 text-sm text-center">{error}</p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    className="w-full btn-primary justify-center py-4 text-base"
                  >
                    <Send size={16} />
                    {loading ? 'Sending…' : 'Submit Request'}
                  </motion.button>

                  <p className="text-white/25 text-xs text-center">
                    Your information is confidential and will never be shared with third parties.
                  </p>
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Our Promise — full width B&W image with orange overlay ── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <GrayscaleImage
            src="https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1600&q=80"
            alt="Mechanic shop"
            overlayIntensity="medium"
          />
          <div className="absolute inset-0 bg-brand-dark/80" />
        </div>
        {/* Orange accent bars */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Promise"
            title="Honest. Strong. Reliable."
            center
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: 'Honest Diagnostics', desc: 'We explain exactly what\'s wrong and what it will cost before any work begins.' },
              { title: 'Quality Workmanship', desc: 'Every job is done with attention to detail using the right tools and parts.' },
              { title: 'Built to Last', desc: 'Our repairs are built for longevity — we stand behind everything we do.' },
              { title: 'Respect for Your Time', desc: 'We work efficiently so your truck is back in service as fast as possible.' },
              { title: 'Customer First', desc: 'We communicate clearly and treat every customer with respect.' },
              { title: 'Fair Pricing', desc: 'Transparent rates with no surprises. You approve every cost upfront.' },
            ].map(({ title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 0.08}>
                <div className="flex gap-3 p-4">
                  <CheckCircle2 size={18} className="text-brand-orange flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm mb-1">{title}</div>
                    <div className="text-white/50 text-sm">{desc}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
