import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { hubThreads, hubMessages } from '../../data/mock'

export function HubMessages() {
  const [selectedId, setSelectedId] = useState<string | null>(hubThreads[0]?.id ?? null)
  const selected = hubThreads.find((t) => t.id === selectedId)

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Thread list */}
      <Card className="w-80 shrink-0 overflow-hidden flex flex-col p-0">
        <div className="p-4 border-b border-white/10">
          <h3 className="font-semibold text-white">Messages</h3>
          <p className="text-xs text-gray-500 mt-0.5">Select a conversation</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {hubThreads.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`w-full text-left px-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors ${
                selectedId === t.id ? 'bg-blue-500/10 border-l-2 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-white truncate">{t.name}</span>
                {t.unread > 0 && (
                  <span className="shrink-0 size-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
                    {t.unread}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 truncate mt-0.5">{t.lastMessage}</p>
              <p className="text-xs text-gray-600 mt-1">{t.time}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Chat panel mock */}
      <Card className="flex-1 flex flex-col overflow-hidden p-0 min-w-0">
        {selected ? (
          <>
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">{selected.name}</h3>
                <p className="text-xs text-gray-500">Active now</p>
              </div>
              <Button variant="ghost" size="sm">View profile</Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {hubMessages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-xl px-4 py-2.5 ${
                      m.from === 'me'
                        ? 'bg-blue-500/30 text-white'
                        : 'bg-white/10 text-gray-200'
                    }`}
                  >
                    <p className="text-sm">{m.text}</p>
                    <p className="text-xs text-gray-500 mt-1">{m.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
                <Button size="md">Send</Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            Select a conversation
          </div>
        )}
      </Card>
    </div>
  )
}
