import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Virtuoso } from 'react-virtuoso'
import useFeedStore from '../store/useFeedStore'
import { formatDistanceToNowStrict, format } from 'date-fns'

type Props = { keyword?: string }

export const Feed: React.FC<Props> = ({ keyword = '' }) => {
  const items = useFeedStore((s) => s.items)
  const addOlder = useFeedStore((s) => s.addOlder)
  const muteSource = useFeedStore((s) => s.muteSource)
  const [showNewBadge, setShowNewBadge] = useState(false)
  const virtuosoRef = useRef<any>()

  const filtered = useMemo(() => {
    return items.filter((it) => {
      if (muteSource.has(it.source)) return false
      if (keyword && !it.title.toLowerCase().includes(keyword.toLowerCase())) return false
      return true
    })
  }, [items, keyword, muteSource])

  useEffect(() => {
    // Preload older on mount if empty
    if (items.length < 1000) addOlder(1200)
  }, [])

  return (
    <div>
      <div className="mb-2">
        <button
          className="text-sm px-2 py-1 border rounded"
          onClick={() => useFeedStore.getState().toggleThumbnail()}
        >
          Toggle Thumbnails
        </button>
      </div>

      <div className="border rounded">
        <Virtuoso
          ref={virtuosoRef}
          data={filtered}
          itemContent={(index, item) => (
            <article tabIndex={0} className="p-3 border-b flex gap-3 items-start">
              <img src={item.favicon} alt="" className="w-6 h-6" />
              <div className="flex-1">
                <div className="text-xs text-slate-500">
                  <span title={format(new Date(item.ts), 'PPpp')}>
                    {formatDistanceToNowStrict(new Date(item.ts))} ago
                  </span>
                  {' '}| {item.source} | [{item.lang}]
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm leading-5"
                >
                  {item.title}
                </a>
              </div>
            </article>
          )}
          endReached={() => addOlder(200)}
          overscan={200}
          style={{ height: '70vh' }}
        />
      </div>

      <div aria-live="polite" className="sr-only">
        {useFeedStore((s) => s.newCount)} new items
      </div>
    </div>
  )
}
