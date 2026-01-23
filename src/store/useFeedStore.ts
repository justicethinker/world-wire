import create from 'zustand'

type Item = {
  id: string
  ts: string
  source: string
  title: string
  url: string
  lang: string
  favicon: string
  thumbnail?: string
}

type State = {
  items: Item[]
  status: 'closed' | 'connecting' | 'open'
  newCount: number
  muted: Set<string>
  connect: () => void
  add: (it: Item) => void
  addOlder: (count: number) => void
  muteSource: (src: string) => void
  toggleThumbnail: () => void
}

const sampleSources = ['Reuters', 'BBC', 'Al Jazeera', 'TechCrunch', 'AP', 'Bloomberg']
const langs = ['EN', 'FR', 'ES', 'DE', 'AR', 'ZH']

function randInt(n = 100) {
  return Math.floor(Math.random() * n)
}

function makeItem(i: number, offsetMs = 0): Item {
  const src = sampleSources[i % sampleSources.length]
  const lang = langs[i % langs.length]
  return {
    id: `id-${Date.now()}-${Math.random()}`,
    ts: new Date(Date.now() - offsetMs - i * 1000 * 30).toISOString(),
    source: src,
    title: `${src} headline ${i} — ${['Update', 'Breaking', 'Report'][randInt(3)]}`,
    url: 'https://example.com',
    lang,
    favicon: `https://www.google.com/s2/favicons?domain=${src.toLowerCase()}.com`,
    thumbnail: ''
  }
}

const useFeedStore = create<State>((set, get) => ({
  items: [],
  status: 'closed',
  newCount: 0,
  muted: new Set<string>(),
  connect: () => {
    if (get().status !== 'closed') return
    set({ status: 'connecting' })
    const ws = new WebSocket('ws://localhost:8765')
    let reconnectAttempts = 0
    ws.onopen = () => {
      reconnectAttempts = 0
      set({ status: 'open' })
    }
    ws.onmessage = (ev) => {
      try {
        const payload = JSON.parse(ev.data)
        get().add(payload)
        set({ newCount: get().newCount + 1 })
      } catch (e) {}
    }
    ws.onclose = () => {
      set({ status: 'closed' })
      const backoff = Math.min(30000, 500 * Math.pow(2, reconnectAttempts++))
      setTimeout(() => get().connect(), backoff)
    }
  },
  add: (it) => set((s) => ({ items: [it, ...s.items].slice(0, 5000) })),
  addOlder: (count) => {
    const curr = get().items.length
    const older = Array.from({ length: count }).map((_, i) => makeItem(curr + i, 1000 * 60 * 60))
    set((s) => ({ items: [...s.items, ...older] }))
  },
  muteSource: (src) => set((s) => { const m = new Set(s.muted); m.add(src); return { muted: m } }),
  toggleThumbnail: () => null as any,
}))

export type { Item }
export default useFeedStore
