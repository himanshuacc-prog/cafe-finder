import { ArrowUpRight, Coffee } from 'lucide-react'

function Footer({ currentPage = 'home', onNavigate }) {
  const homeHref = (section) => currentPage === 'home' ? `#${section}` : `/#${section}`
  const navigateHomeSection = (event, section) => {
    if (currentPage === 'home' || !onNavigate) return
    event.preventDefault()
    onNavigate(`/#${section}`)
  }
  const topHref =
    currentPage === 'home'
      ? '#home'
      : currentPage === 'explore'
        ? '#explore-top'
        : currentPage === 'detail'
          ? '#cafe-detail-top'
          : '#main-content'

  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a
              className="brand footer-brand"
              href={homeHref('home')}
              onClick={(event) => navigateHomeSection(event, 'home')}
            >
              <span className="brand-mark"><Coffee size={19} strokeWidth={1.8} /></span>
              <span className="brand-name">cafe<span>finder</span></span>
            </a>
            <p>
              A little guide to finding your kind of cafe, somewhere in
              Kathmandu Valley.
            </p>
            <span className="footer-place">Made with care in Kathmandu, Nepal</span>
          </div>
          <div className="footer-nav-column">
            <span className="footer-label">FIND YOUR WAY</span>
            <a href={homeHref('home')} onClick={(event) => navigateHomeSection(event, 'home')}>Home</a>
            <a href="/explore">Explore cafes</a>
            <a href={homeHref('discover')} onClick={(event) => navigateHomeSection(event, 'discover')}>Explore by mood</a>
            <a href={homeHref('cafes')} onClick={(event) => navigateHomeSection(event, 'cafes')}>Popular cafes</a>
            <a href={homeHref('locations')} onClick={(event) => navigateHomeSection(event, 'locations')}>Around the valley</a>
          </div>
          <div className="footer-nav-column">
            <span className="footer-label">THE PROJECT</span>
            <a href={homeHref('about')} onClick={(event) => navigateHomeSection(event, 'about')}>About Cafe Finder</a>
            <a href={homeHref('discover')} onClick={(event) => navigateHomeSection(event, 'discover')}>How it works <ArrowUpRight size={13} /></a>
            <span className="footer-social-note">A student project, growing locally.</span>
          </div>
          <div className="footer-note">
            <span className="footer-note-mark">“</span>
            <p>Here’s to finding the place you didn’t know you were looking for.</p>
            <span className="footer-note-line" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Cafe Finder. Made for Kathmandu Valley.</span>
          <a href={topHref}>Back to top ↑</a>
          <span className="footer-demo">Preview experience · Sample listings</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
