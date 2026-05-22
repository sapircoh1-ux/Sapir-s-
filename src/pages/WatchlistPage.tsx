import { useState } from 'react'
import { ArrowLeft, Trash2, Edit2, Check, X } from 'lucide-react'
import type { Page } from '../App'
import { useApp } from '../context/AppContext'
import type { Platform } from '../types'
import PlatformBadge from '../components/PlatformBadge'

const PLATFORMS: Platform[] = ['Netflix', 'Apple TV+', 'Disney+', 'HBO Max', 'Amazon Prime', 'Hulu', 'Paramount+']

interface Props {
  onNavigate: (page: Page) => void
}

export default function WatchlistPage({ onNavigate }: Props) {
  const { state, removeFromWatchlist, updateWatchlistItem } = useApp()
  const [editing, setEditing] = useState<string | null>(null)
  const [editPlatform, setEditPlatform] = useState<Platform | undefined>()
  const [editRecommender, setEditRecommender] = useState('')

  function startEdit(id: string) {
    const item = state.watchlist.find(w => w.id === id)
    if (!item) return
    setEditing(id)
    setEditPlatform(item.platform)
    setEditRecommender(item.recommendedBy ?? '')
  }

  function saveEdit(id: string) {
    updateWatchlistItem(id, { platform: editPlatform, recommendedBy: editRecommender || undefined })
    setEditing(null)
  }

  return (
    <div className="min-h-screen bg-zinc-950 pb-16">
      <div className="sticky top-0 z-10 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-white">Watchlist</h1>
        <span className="ml-auto text-xs text-zinc-500">{state.watchlist.length} titles</span>
      </div>

      {state.watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-600">
          <span className="text-5xl mb-4">🎞️</span>
          <p className="text-base font-medium text-zinc-500">Nothing saved yet</p>
          <p className="text-sm text-zinc-600 mt-1">Head to Explore and add titles you want to watch</p>
          <button
            onClick={() => onNavigate('explore')}
            className="mt-6 text-sm bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-xl transition-colors"
          >
            Go to Explore
          </button>
        </div>
      ) : (
        <ul className="px-4 pt-4 space-y-3">
          {state.watchlist.map(item => (
            <li key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="flex gap-3 p-3">
                <img
                  src={item.poster}
                  alt={item.title}
                  className="w-14 h-20 object-cover rounded-lg shrink-0 bg-zinc-800"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">{item.title}</p>
                  <p className="text-xs text-zinc-500 capitalize">{item.type} · {new Date(item.addedAt).toLocaleDateString()}</p>

                  {editing === item.id ? (
                    <div className="mt-2 space-y-2">
                      <select
                        value={editPlatform ?? ''}
                        onChange={e => setEditPlatform(e.target.value as Platform || undefined)}
                        className="w-full text-xs bg-zinc-800 border border-zinc-700 text-white rounded-lg px-2 py-1.5 outline-none"
                      >
                        <option value="">No platform</option>
                        {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                      <input
                        value={editRecommender}
                        onChange={e => setEditRecommender(e.target.value)}
                        placeholder="Recommended by..."
                        className="w-full text-xs bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 rounded-lg px-2 py-1.5 outline-none"
                      />
                      <div className="flex gap-2">
                        <button onClick={() => saveEdit(item.id)} className="flex items-center gap-1 text-xs bg-emerald-700 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-lg transition-colors">
                          <Check size={12} /> Save
                        </button>
                        <button onClick={() => setEditing(null)} className="flex items-center gap-1 text-xs bg-zinc-700 hover:bg-zinc-600 text-white px-2.5 py-1 rounded-lg transition-colors">
                          <X size={12} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-1.5 flex flex-wrap gap-1.5 items-center">
                      {item.platform && <PlatformBadge platform={item.platform} />}
                      {item.recommendedBy && (
                        <span className="text-xs text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-full">
                          👤 {item.recommendedBy}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {editing !== item.id && (
                  <div className="flex flex-col gap-2 shrink-0">
                    <button onClick={() => startEdit(item.id)} className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded-lg transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => removeFromWatchlist(item.id)} className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
