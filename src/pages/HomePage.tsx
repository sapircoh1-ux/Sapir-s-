import { useState } from 'react'
import { Search, Compass, Bookmark, Ban, ChevronRight } from 'lucide-react'
import type { Page } from '../App'
import { useApp } from '../context/AppContext'

interface Props {
  onNavigate: (page: Page) => void
}

export default function HomePage({ onNavigate }: Props) {
  const [query, setQuery] = useState('')
  const { state } = useApp()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) onNavigate('explore')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 flex flex-col">
      {/* Hero section */}
      <div className="flex flex-col items-center justify-center px-6 pt-20 pb-12">
        <div className="mb-2">
          <span className="text-5xl">🎬</span>
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight mb-1">Sapir's Picks</h1>
        <p className="text-zinc-400 text-sm mb-10">Your personal movie & series hub</p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="w-full max-w-md relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search movies & series..."
            className="w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 rounded-2xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
          {query && (
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-xl transition-colors"
            >
              Go
            </button>
          )}
        </form>
      </div>

      {/* Nav cards */}
      <div className="px-6 pb-10 flex flex-col gap-4 max-w-md mx-auto w-full">
        <NavCard
          icon={<Compass size={24} className="text-indigo-400" />}
          iconBg="bg-indigo-500/10"
          title="Explore"
          description="Discover top-rated picks, trending titles, and Reddit gems"
          onClick={() => onNavigate('explore')}
          accent="border-indigo-500/30 hover:border-indigo-500/60"
        />
        <NavCard
          icon={<Bookmark size={24} className="text-emerald-400" />}
          iconBg="bg-emerald-500/10"
          title="Watchlist"
          description={`${state.watchlist.length} title${state.watchlist.length !== 1 ? 's' : ''} saved to watch`}
          onClick={() => onNavigate('watchlist')}
          accent="border-emerald-500/30 hover:border-emerald-500/60"
          count={state.watchlist.length}
        />
        <NavCard
          icon={<Ban size={24} className="text-red-400" />}
          iconBg="bg-red-500/10"
          title="Blacklist"
          description={`${state.blacklist.length} title${state.blacklist.length !== 1 ? 's' : ''} you're not watching`}
          onClick={() => onNavigate('blacklist')}
          accent="border-red-500/30 hover:border-red-500/60"
          count={state.blacklist.length}
        />
      </div>
    </div>
  )
}

interface NavCardProps {
  icon: React.ReactNode
  iconBg: string
  title: string
  description: string
  onClick: () => void
  accent: string
  count?: number
}

function NavCard({ icon, iconBg, title, description, onClick, accent, count }: NavCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 bg-zinc-900 border ${accent} rounded-2xl px-5 py-4 text-left transition-all hover:bg-zinc-800 group`}
    >
      <div className={`p-2.5 rounded-xl ${iconBg} shrink-0`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white text-base">{title}</p>
        <p className="text-zinc-400 text-xs mt-0.5 truncate">{description}</p>
      </div>
      {count !== undefined && count > 0 && (
        <span className="text-xs bg-zinc-700 text-zinc-300 rounded-full px-2 py-0.5 font-medium">
          {count}
        </span>
      )}
      <ChevronRight size={16} className="text-zinc-600 group-hover:text-zinc-400 transition-colors shrink-0" />
    </button>
  )
}
