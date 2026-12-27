import { ArrowLeft, ArrowUpRight } from 'lucide-react'

function NotFoundPage({ onNavigate }) {
  const navigate = (event, path) => {
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <section className="detail-not-found section-wrap" id="page-not-found">
      <span className="eyebrow">404 · WRONG TURN</span>
      <h1>This page isn’t on the map.</h1>
      <p>The link may be out of date. Head home or explore the sample cafes.</p>
      <div className="not-found-actions">
        <a
          className="button button-dark"
          href="/"
          onClick={(event) => navigate(event, '/')}
        >
          <ArrowLeft size={16} /> Back home
        </a>
        <a
          className="text-link"
          href="/explore"
          onClick={(event) => navigate(event, '/explore')}
        >
          Explore cafes <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  )
}

export default NotFoundPage
