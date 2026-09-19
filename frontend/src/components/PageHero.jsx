export default function PageHero({ title, description, breadcrumb = 'Home' }) {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F4] py-20 text-[#252525]">
      <div className="absolute inset-0 bg-hero-grid bg-[size:36px_36px] opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(184,155,94,0.12),transparent_38%)]" />
      <div className="section-shell relative">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-sand">{breadcrumb}</div>
        <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-[#252525] md:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-base leading-7 text-[#64748B] md:text-lg">{description}</p>}
      </div>
    </section>
  )
}
