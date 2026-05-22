import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import WatchlistPage from './pages/WatchlistPage'
import BlacklistPage from './pages/BlacklistPage'
import './index.css'

export type Page = 'home' | 'explore' | 'watchlist' | 'blacklist'

function AppInner() {
  const [page, setPage] = useState<Page>('home')

  return (
    <div className="max-w-md mx-auto min-h-screen">
      {page === 'home' && <HomePage onNavigate={setPage} />}
      {page === 'explore' && <ExplorePage onNavigate={setPage} />}
      {page === 'watchlist' && <WatchlistPage onNavigate={setPage} />}
      {page === 'blacklist' && <BlacklistPage onNavigate={setPage} />}
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
