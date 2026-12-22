// GA4 lead tracking. gtag is loaded in index.html; these calls do nothing if it's missing or blocked.
// No personal details (name, email, phone, VIN) are ever sent.

export function track(event, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params)
  }
}

// Where on the page a link sits: header, footer, or the page itself.
const linkLocation = el => (el.closest('nav, header') ? 'header' : el.closest('footer') ? 'footer' : 'page')

/**
 * One listener for the whole site, so every phone link and booking button is tracked without
 * touching each one:
 * - phone_click: any tel: link
 * - book_click:  any link to /contact (Book Your Service, Schedule Service, Request Booking, …)
 */
export function trackLeadClicks() {
  const onClick = e => {
    const link = e.target.closest?.('a[href]')
    if (!link) return
    const href = link.getAttribute('href')
    const params = { link_location: linkLocation(link), page_path: window.location.pathname }
    if (href.startsWith('tel:')) track('phone_click', params)
    else if (href === '/contact' && window.location.pathname !== '/contact') track('book_click', params)
  }
  // Capture phase: runs before React Router's Link handler changes the URL.
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
