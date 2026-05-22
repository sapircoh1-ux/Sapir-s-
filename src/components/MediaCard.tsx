import { useState } from 'react'
import { BookmarkPlus, Ban, Star, Check, X } from 'lucide-react'
import type { Media } from '../types'
import { useApp } from '../context/AppContext'
import PlatformBadge from './PlatformBadge'

interface Props {
  media: Media
}

export default function MediaCard({ media }: Props) {
  const { addToWatchlist, addToBlacklist, isInWatchlist, isInBlacklist } = useApp()
  const [recommendedBy, setRecommendedBy] = useState('')
  const [showWatchlistInput, setShowWatchlistInput] = useState(false)
  const [blacklistReason, setBlacklistReason] = useState('')
  const [showBlacklistInput, setShowBlacklistInput] = useState(false)
  const [imgError, setImgError] = useState(false)

  const inWatchlist = isInWatchlist(media.id)
  const inBlacklist = isInBlacklist(media.id)

  function handleAddToWatchlist() {
    if (inWatchlist || inBlacklist) return
    if (showWatchlistInput) {
      addToWatchlist(media, recommendedBy || undefined)
      setShowWatchlistInput(false)
      setRecommendedBy('')
    } else {
      setShowBlacklistInput(false)
      setShowWatchlistInput(true)
    }
  }

  function handleAddToBlacklist() {
    if (inWatchlist || inBlacklist) return
    if (showBlacklistInput) {
      addToBlacklist(media, blacklistReason || undefined)
      setShowBlacklistInput(false)
      setBlacklistReason('')
    } else {
      setShowWatchlistInput(false)
      setShowBlacklistInput(true)
    }
  }

  return (
    <div className="relative flex-shrink-0 w-40 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 group transition-transform hover:scale-105 hover:border-zinc-600">
      {/* Poster */}
      <div className="relative h-56 bg-zinc-800">
        {!imgError ? (
          <img
            src={media.poster}
            alt={media.title}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500 text-xs text-center px-2">
            {media.title}
          </div>
        )}

        {/* IMDB badge */}
        {media.imdbScore && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded px-1.5 py-0.5">
            <Star size={10} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-bold text-yellow-400">{media.imdbScore}</span>
          </div>
        )}

        {/* Status overlay */}
        {(inWatchlist || inBlacklist) && (
          <div className={`absolute inset-0 flex items-center justify-center ${inWatchlist ? 'bg-emerald-900/60' : 'bg-red-900/60'}`}>
            {inWatchlist
              ? <Check size={36} className="text-emerald-400" />
              : <Ban size={36} className="text-red-400" />
            }
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-2">
        <p className="text-xs font-semibold text-white truncate">{media.title}</p>
        <p className="text-xs text-zinc-500">{media.year}</p>
        <div className="mt-1">
          <PlatformBadge platform={media.platform} />
        </div>
      </div>

      {/* Inline input (watchlist) */}
      {showWatchlistInput && (
        <div className="p-2 border-t border-zinc-800 bg-zinc-900">
          <input
            autoFocus
            value={recommendedBy}
            onChange={e => setRecommendedBy(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddToWatchlist()}
            placeholder="Recommended by..."
            className="w-full text-xs bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
          />
          <div className="flex gap-1 mt-1">
            <button
              onClick={handleAddToWatchlist}
              className="flex-1 text-xs bg-emerald-600 hover:bg-emerald-500 text-white rounded px-2 py-1 transition-colors"
            >
              Add
            </button>
            <button
              onClick={() => setShowWatchlistInput(false)}
              className="text-xs text-zinc-400 hover:text-white px-1 py-1 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      )}

      {/* Inline input (blacklist) */}
      {showBlacklistInput && (
        <div className="p-2 border-t border-zinc-800 bg-zinc-900">
          <input
            autoFocus
            value={blacklistReason}
            onChange={e => setBlacklistReason(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddToBlacklist()}
            placeholder="Why? (optional)"
            className="w-full text-xs bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-white placeholder-zinc-500 outline-none focus:border-red-500"
          />
          <div className="flex gap-1 mt-1">
            <button
              onClick={handleAddToBlacklist}
              className="flex-1 text-xs bg-red-600 hover:bg-red-500 text-white rounded px-2 py-1 transition-colors"
            >
              Ban
            </button>
            <button
              onClick={() => setShowBlacklistInput(false)}
              className="text-xs text-zinc-400 hover:text-white px-1 py-1 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      )}

      {/* Action buttons */}
      {!inWatchlist && !inBlacklist && !showWatchlistInput && !showBlacklistInput && (
        <div className="p-2 border-t border-zinc-800 flex gap-1">
          <button
            onClick={handleAddToWatchlist}
            title="Add to Watchlist"
            className="flex-1 flex items-center justify-center gap-1 text-xs bg-zinc-800 hover:bg-emerald-700 text-zinc-300 hover:text-white rounded px-2 py-1.5 transition-colors"
          >
            <BookmarkPlus size={12} />
          </button>
          <button
            onClick={handleAddToBlacklist}
            title="Add to Blacklist"
            className="flex-1 flex items-center justify-center gap-1 text-xs bg-zinc-800 hover:bg-red-800 text-zinc-300 hover:text-white rounded px-2 py-1.5 transition-colors"
          >
            <Ban size={12} />
          </button>
        </div>
      )}
    </div>
  )
}
