import { motion } from 'motion/react'

/**
 * Filter pills with a shared-layout active background that slides between tabs.
 * Scrolls horizontally on phones so long labels never wrap into a tall stack.
 */
export default function TabBar({ tabs, active, onChange, layoutId }) {
  return (
    <div className="-mx-4 mt-8 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
      {tabs.map((tab) => {
        const isActive = active === tab.key
        return (
          <button
            key={tab.key}
            type="button"
            aria-pressed={isActive}
            onClick={(event) => {
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
              onChange(tab.key)
            }}
            className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 active:scale-[0.97] ${
              isActive ? 'border-navy text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                aria-hidden="true"
                className="absolute -inset-px rounded-full bg-navy"
                transition={{ type: 'spring', stiffness: 460, damping: 38 }}
              />
            )}
            <span className="relative">{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span className={`relative ml-2 font-mono text-[11px] tabular-nums ${isActive ? 'text-white/70' : 'text-slate-400'}`}>
                {String(tab.count).padStart(2, '0')}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
