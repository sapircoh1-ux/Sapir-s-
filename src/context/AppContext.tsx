import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AppState, Media, WatchlistItem, BlacklistItem, ExploreCategory } from '../types'
import { topRatedMedia, popularOnPlatforms, redditPicks } from '../data/mockData'

const STORAGE_KEY = 'movie-app-state'

const defaultExploreItems: Record<ExploreCategory, Media[]> = {
  top_rated: topRatedMedia,
  popular_platforms: popularOnPlatforms,
  reddit_picks: redditPicks,
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Partial<AppState>
      return {
        watchlist: saved.watchlist ?? [],
        blacklist: saved.blacklist ?? [],
        exploreItems: saved.exploreItems ?? defaultExploreItems,
        lastRefreshed: saved.lastRefreshed ?? Date.now(),
      }
    }
  } catch {
    // ignore
  }
  return {
    watchlist: [],
    blacklist: [],
    exploreItems: defaultExploreItems,
    lastRefreshed: Date.now(),
  }
}

interface AppContextValue {
  state: AppState
  addToWatchlist: (media: Media, recommendedBy?: string) => void
  addToBlacklist: (media: Media, reason?: string) => void
  removeFromWatchlist: (id: string) => void
  removeFromBlacklist: (id: string) => void
  isInWatchlist: (mediaId: string) => boolean
  isInBlacklist: (mediaId: string) => boolean
  updateWatchlistItem: (id: string, updates: Partial<Pick<WatchlistItem, 'platform' | 'recommendedBy'>>) => void
  updateBlacklistItem: (id: string, reason: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  function addToWatchlist(media: Media, recommendedBy?: string) {
    if (state.watchlist.some(w => w.mediaId === media.id)) return
    const item: WatchlistItem = {
      id: crypto.randomUUID(),
      mediaId: media.id,
      title: media.title,
      type: media.type,
      poster: media.poster,
      platform: media.platform,
      recommendedBy,
      addedAt: Date.now(),
    }
    setState(s => ({ ...s, watchlist: [item, ...s.watchlist] }))
  }

  function addToBlacklist(media: Media, reason?: string) {
    if (state.blacklist.some(b => b.mediaId === media.id)) return
    const item: BlacklistItem = {
      id: crypto.randomUUID(),
      mediaId: media.id,
      title: media.title,
      type: media.type,
      poster: media.poster,
      reason,
      addedAt: Date.now(),
    }
    setState(s => ({ ...s, blacklist: [item, ...s.blacklist] }))
  }

  function removeFromWatchlist(id: string) {
    setState(s => ({ ...s, watchlist: s.watchlist.filter(w => w.id !== id) }))
  }

  function removeFromBlacklist(id: string) {
    setState(s => ({ ...s, blacklist: s.blacklist.filter(b => b.id !== id) }))
  }

  function isInWatchlist(mediaId: string) {
    return state.watchlist.some(w => w.mediaId === mediaId)
  }

  function isInBlacklist(mediaId: string) {
    return state.blacklist.some(b => b.mediaId === mediaId)
  }

  function updateWatchlistItem(id: string, updates: Partial<Pick<WatchlistItem, 'platform' | 'recommendedBy'>>) {
    setState(s => ({
      ...s,
      watchlist: s.watchlist.map(w => w.id === id ? { ...w, ...updates } : w),
    }))
  }

  function updateBlacklistItem(id: string, reason: string) {
    setState(s => ({
      ...s,
      blacklist: s.blacklist.map(b => b.id === id ? { ...b, reason } : b),
    }))
  }

  return (
    <AppContext.Provider value={{
      state,
      addToWatchlist,
      addToBlacklist,
      removeFromWatchlist,
      removeFromBlacklist,
      isInWatchlist,
      isInBlacklist,
      updateWatchlistItem,
      updateBlacklistItem,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
