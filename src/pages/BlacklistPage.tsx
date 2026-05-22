import { useState } from 'react'
import { ArrowLeft, Trash2, Edit2, Check, X } from 'lucide-react'
import type { Page } from '../App'
import { useApp } from '../context/AppContext'

interface Props {
  onNavigate: (page: Page) => void
}

export default function BlacklistPage({ onNavigate }: Props) {
  const { state, removeFromBlacklist, updateBlacklistItem } = useApp()
  const [editing, setEditing] = useState<string | null>(null)
  const [editReason, setEditReason] = useState('')

  function startEdit(id: string) {
    const item = state.blacklist.find(b => b.id === id)
    if (!item) return
    setEditing(id)
    setEditReason(item.reason ?? '')
  }

  function saveEdit(id: string) {
    updateBlacklistItem(id, editReason)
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
        <h1 className="text-lg font-bold text-white">Blacklist</h1>
        <span className="ml-auto text-xs text-zinc-500">{state.blacklist.length} titles</span>
      </div>

      {state.blacklist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-600">
          <span className="text-5xl mb-4">🚫</span>
          <p className="text-base font-medium text-zinc-500">Blacklist is empty</p>
          <p className="text-sm text-zinc-600 mt-1">Ban titles from Explore that you never want to watch</p>
        </div>
      ) : (
        <ul className="px-4 pt-4 space-y-3">
          {state.blacklist.map(item => (
            <li key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="flex gap-3 p-3">
                <img
                  src={item.poster}
                  alt={item.title}
                  className="w-14 h-20 object-cover rounded-lg shrink-0 bg-zinc-800 opacity-50 grayscale"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-zinc-400 text-sm line-through">{item.title}</p>
                  <p className="text-xs text-zinc-600 capitalize">{item.type} · {new Date(item.addedAt).toLocaleDateString()}</p>

                  {editing === item.id ? (
                    <div className="mt-2 space-y-2">
                      <input
                        autoFocus
                        value={editReason}
                        onChange={e => setEditReason(e.target.value)}
                        placeholder="Why are you banning this?"
                        className="w-full text-xs bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 rounded-lg px-2 py-1.5 outline-none"
                      />
                      <div className="flex gap-2">
                        <button onClick={() => saveEdit(item.id)} className="flex items-center gap-1 text-xs bg-red-800 hover:bg-red-700 text-white px-2.5 py-1 rounded-lg transition-colors">
                          <Check size={12} /> Save
                        </button>
                        <button onClick={() => setEditing(null)} className="flex items-center gap-1 text-xs bg-zinc-700 hover:bg-zinc-600 text-white px-2.5 py-1 rounded-lg transition-colors">
                          <X size={12} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    item.reason && (
                      <p className="mt-1.5 text-xs text-red-400/80 italic bg-red-900/10 border border-red-900/20 px-2 py-1 rounded-lg">
                        "{item.reason}"
                      </p>
                    )
                  )}
                </div>

                {editing !== item.id && (
                  <div className="flex flex-col gap-2 shrink-0">
                    <button onClick={() => startEdit(item.id)} className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded-lg transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => removeFromBlacklist(item.id)} className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors">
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
