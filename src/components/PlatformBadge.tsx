import type { Platform } from '../types'

const colors: Record<Platform, string> = {
  'Netflix': 'bg-red-600 text-white',
  'Apple TV+': 'bg-gray-800 text-white border border-gray-600',
  'Disney+': 'bg-blue-700 text-white',
  'HBO Max': 'bg-purple-700 text-white',
  'Amazon Prime': 'bg-sky-600 text-white',
  'Hulu': 'bg-green-600 text-white',
  'Paramount+': 'bg-blue-500 text-white',
}

export default function PlatformBadge({ platform }: { platform?: Platform }) {
  if (!platform) return null
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[platform]}`}>
      {platform}
    </span>
  )
}
