type PitchDeckModalProps = {
  open: boolean
  onClose: () => void
  startupName: string
  slideCount?: number
}

const MOCK_SLIDES = [
  'Problem & opportunity',
  'Solution',
  'Product demo',
  'Market size',
  'Business model',
  'Traction',
  'Team',
  'Funding ask',
  'Use of funds',
  'Vision',
]

export function PitchDeckModal({ open, onClose, startupName, slideCount = 10 }: PitchDeckModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Close overlay"
      />
      <div
        className="relative w-full max-w-2xl max-h-[90vh] rounded-2xl border border-white/10 bg-pitpn-dark shadow-[0_0_60px_-10px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="font-semibold text-white">Pitch deck — {startupName}</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-white p-1 rounded-lg hover:bg-white/10"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center mb-4">
            <p className="text-gray-500 text-sm">Slide 1 of {slideCount}</p>
            <p className="text-2xl font-semibold text-white mt-2">Problem & opportunity</p>
            <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto">
              Mock pitch deck preview. In production, this would display the actual deck or embed.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {MOCK_SLIDES.slice(0, slideCount).map((title, i) => (
              <div
                key={i}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-gray-400"
              >
                {i + 1}. {title}
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-white/10 flex justify-between items-center">
          <span className="text-xs text-gray-500">{slideCount} slides</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 hover:bg-white/20 px-4 py-2 text-sm font-medium text-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
