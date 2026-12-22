import { Link } from 'react-router-dom'
import { ChevronRight, Phone } from 'lucide-react'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Immortal Automotive"
        description="The page you're looking for doesn't exist. Find our truck and diesel repair services, or call 780-504-7505."
        noindex
      />
      <section className="relative pt-36 pb-24 bg-brand-dark overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-orange" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label block mb-4">Error 404</span>
          <h1 className="font-display text-6xl md:text-7xl text-white leading-none tracking-wide mb-6">
            Page <span className="text-gradient">Not Found</span>
          </h1>
          <p className="text-white/60 text-lg mb-10">
            That page doesn't exist or has moved. Here's where you can go instead.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/" className="btn-primary text-base px-8 py-4">
              Home
              <ChevronRight size={18} />
            </Link>
            <Link to="/services" className="btn-outline text-base px-8 py-4">
              Services & Pricing
            </Link>
            <a href="tel:7805047505" className="btn-outline text-base px-8 py-4">
              <Phone size={18} />
              780-504-7505
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
