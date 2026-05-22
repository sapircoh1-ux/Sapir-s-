export type MediaType = 'movie' | 'series'
export type Platform = 'Netflix' | 'Apple TV+' | 'Disney+' | 'HBO Max' | 'Amazon Prime' | 'Hulu' | 'Paramount+'

export interface Media {
  id: string
  title: string
  type: MediaType
  poster: string
  year: number
  imdbScore?: number
  genre: string[]
  description: string
  platform?: Platform
}

export interface WatchlistItem {
  id: string
  mediaId: string
  title: string
  type: MediaType
  poster: string
  platform?: Platform
  recommendedBy?: string
  addedAt: number
}

export interface BlacklistItem {
  id: string
  mediaId: string
  title: string
  type: MediaType
  poster: string
  reason?: string
  addedAt: number
}

export type ExploreCategory = 'top_rated' | 'popular_platforms' | 'reddit_picks'

export interface AppState {
  watchlist: WatchlistItem[]
  blacklist: BlacklistItem[]
  exploreItems: Record<ExploreCategory, Media[]>
  lastRefreshed: number
}
