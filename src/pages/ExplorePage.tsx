import { Star, Flame, MessageCircle, ArrowLeft } from 'lucide-react'
import MediaCard from '../components/MediaCard'
import { useApp } from '../context/AppContext'
import type { Page } from '../App'
import type { ExploreCategory } from '../types'

interface Props {
  onNavigate: (page: Page) => void
}

const categoryConfig: { key: ExploreCategory; label: string; icon: React.ReactNode; description: string }[] = [
  {
    key: 'top_rated',
    label: '8–10 IMDB Score',
    icon: <Star size={18} className="text-yellow-400 fill-yellow-400" />,
    description: 'Critically acclaimed, audience-loved',
  },
  {
    key: 'popular_platforms',
    label: 'Trending on Platforms',
    icon: <Flame size={18} className="text-orange-400" />,
    description: 'Most watched on Netflix, Apple TV+, Disney+ & more',
  },
  {
    key: 'reddit_picks',
    label: 'Reddit Recommends',
    icon: <MessageCircle size={18} className="text-sky-400" />,
    description: 'Community favorites from r/movies & r/television',
  },
]

export default function ExplorePage({ onNavigate }: Props) {
  const { state } = useApp()

  return (
    <div className="min-h-screen bg-zinc-950 pb-16">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-white">Explore</h1>
      </div>

      {/* Categories */}
      <div className="px-4 pt-4 space-y-8">
        {categoryConfig.map(({ key, label, icon, description }) => {
          const items = state.exploreItems[key]
          return (
            <section key={key}>
              {/* Category header */}
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-zinc-800 rounded-lg">
                  {icon}
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">{label}</h2>
                  <p className="text-xs text-zinc-500">{description}</p>
                </div>
              </div>

              {/* Horizontal scroll row */}
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {items.map(media => (
                  <MediaCard key={media.id} media={media} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
