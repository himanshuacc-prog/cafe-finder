import { ArrowUpRight, BookOpen, Camera, Coffee, Wallet } from 'lucide-react'
import { discoveryModes } from '../data/discoveryModes.js'

const categories = [
  {
    id: discoveryModes.study,
    title: discoveryModes.study,
    description: 'Cafes to focus, read, or get some work done.',
    icon: BookOpen,
    tint: 'sage',
  },
  {
    id: discoveryModes.hangout,
    title: discoveryModes.hangout,
    description: 'A friendly space to catch up with friends or family.',
    icon: Coffee,
    tint: 'clay',
  },
  {
    id: discoveryModes.budget,
    title: discoveryModes.budget,
    description: 'Affordable cafes for when you are on a tight budget.',
    icon: Wallet,
    tint: 'butter',
  },
  {
    id: discoveryModes.aesthetic,
    title: discoveryModes.aesthetic,
    description: 'Beautiful interiors and photo-worthy ambience.',
    icon: Camera,
    tint: 'mauve',
  },
]

function DiscoveryCategories({ onCategorySelect }) {
  return (
    <section className="discovery-section" id="discover">
      <div className="section-wrap">
        <div className="section-heading discovery-heading">
          <div>
            <h2>What’s the mood today?</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map(({ id, number, title, description, icon: Icon, tint }) => (
            <button
              className={`category-card category-${tint}`}
              key={id}
              onClick={() => onCategorySelect(id)}
              type="button"
            >
              <span className="category-topline">
                <span className="category-icon"><Icon size={20} strokeWidth={1.7} /></span>
              </span>
              <span className="category-title">{title}</span>
              <span className="category-description">{description}</span>
              <span className="category-arrow"><ArrowUpRight size={16} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DiscoveryCategories
