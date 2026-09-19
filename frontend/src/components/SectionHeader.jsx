export default function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-sand">
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>}
    </div>
  )
}
