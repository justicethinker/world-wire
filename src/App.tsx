import React, { useEffect, useMemo, useState } from 'react'
import { Feed } from './components/Feed'
import useFeedStore from './store/useFeedStore'

export default function App() {
  const connect = useFeedStore((s) => s.connect)
  const status = useFeedStore((s) => s.status)
  const [query, setQuery] = useState('')

  useEffect(() => {
    connect()
  }, [connect])

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="font-semibold">Firehose</div>
          <div className="flex-1">
            <input
              aria-label="Filter by keyword"
              placeholder="Filter by keyword..."
              className="w-full border rounded px-3 py-1 text-sm bg-white dark:bg-slate-800"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm">Status</span>
            <span aria-hidden className={status === 'open' ? 'text-green-500' : 'text-red-400'}>
              ●
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-4">
        <Feed keyword={query} />
      </main>
    </div>
  )
}
