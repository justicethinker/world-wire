const WebSocket = require('ws')

const wss = new WebSocket.Server({ port: 8765 })

function makeMsg(i) {
  const sources = ['Reuters','BBC','Al Jazeera','TechCrunch','AP','Bloomberg']
  const langs = ['EN','FR','ES','DE','AR','ZH']
  const s = sources[i % sources.length]
  return JSON.stringify({
    id: `msg-${Date.now()}-${i}`,
    ts: new Date().toISOString(),
    source: s,
    title: `${s} live headline ${i}`,
    url: 'https://example.com',
    lang: langs[i % langs.length],
    favicon: `https://www.google.com/s2/favicons?domain=${s.toLowerCase().replace(/ /g,'')}.com`
  })
}

wss.on('connection', (ws) => {
  console.log('Client connected')
  let i = 0
  const t = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(makeMsg(i++))
    }
  }, 1200)

  ws.on('close', () => {
    clearInterval(t)
  })
})

console.log('Dummy WS server running on ws://localhost:8765')
