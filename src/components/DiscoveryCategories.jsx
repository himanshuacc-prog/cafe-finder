import { ArrowUpRight, BookOpen, Camera, Coffee, Wallet } from 'lucide-react'
import { discoveryModes } from '../data/discoveryModes.js'

const categories = [
  {
    id: discoveryModes.study,
    number: '01',
    title: discoveryModes.study,
    description: 'Quiet corners, Wi-Fi, charging, and a comfy seat.',
    icon: BookOpen,
    tint: 'sage',
  },
  {
    id: discoveryModes.hangout,
    number: '02',
    title: discoveryModes.hangout,
    description: 'A social atmosphere with room for your people.',
    icon: Coffee,
    tint: 'clay',
  },
  {
    id: discoveryModes.budget,
    number: '03',
    title: discoveryModes.budget,
    description: 'Affordable cafe ideas for a lighter spend.',
    icon: Wallet,
    tint: 'butter',
  },
  {
    id: discoveryModes.aesthetic,
    number: '04',
    title: discoveryModes.aesthetic,
    description: 'Beautiful interiors and photo-worthy ambience.',
    icon: Camera,
    tint: 'mauve',
  },
]

function DiscoveryCategories({ activeCategory, onCategorySelect }) {
  return (
    <section className="discovery-section" id="discover">
      <div className="section-wrap">
        <div className="section-heading discovery-heading">
          <div>
            <span className="eyebrow">PICK YOUR KIND OF PLACE</span>
            <h2>What’s the mood today?</h2>
          </div>
          <p>Every day calls for a different kind of corner.</p>
        </div>
        <div className="category-grid">
          {categories.map(({ id, number, title, description, icon: Icon, tint }) => (
            <button
              aria-pressed={activeCategory === id}
              className={`category-card category-${tint}${activeCategory === id ? ' is-active' : ''}`}
              key={id}
              onClick={() => onCategorySelect(id)}
              type="button"
            >
              <span className="category-topline">
                <span className="category-number">{number} / 04</span>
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
