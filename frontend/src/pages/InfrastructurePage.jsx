import { useEffect, useMemo, useState } from 'react'
import { Building2, Compass, Droplets, Factory, HardHat, Truck, Wrench } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { equipmentCatalog, equipmentCategories, infrastructureSectors } from '../data/siteContent'
import { fetchEquipmentItems } from '../lib/supabase'

const iconMap = {
  Truck,
  Building2,
  HardHat,
  Wrench,
  Factory,
  Droplets,
  Compass,
}

export default function InfrastructurePage() {
  const [equipment, setEquipment] = useState(equipmentCatalog)
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const load = async () => {
      setLoading(true)
      const { data, error } = await fetchEquipmentItems()
      if (!active) return

      if (!error && data.length) {
        setEquipment(data)
      } else {
        setEquipment(equipmentCatalog)
      }
      setLoading(false)
    }

    load()

    return () => {
      active = false
    }
  }, [])

  const visibleEquipment = useMemo(() => {
    if (activeCategory === 'All') return equipment
    return equipment.filter((item) => item.category === activeCategory)
  }, [activeCategory, equipment])

  return (
    <>
      <PageHero title="Infrastructure & Equipment" description="A strong resource base built around industrial execution, machinery capability, and project-ready operational support." breadcrumb="Infrastructure" />

      <section className="section-shell py-16 md:py-20">
        <SectionHeader
          eyebrow="Sector focus"
          title="Infrastructure designed for reliability and long-term performance"
          description="Our infrastructure expertise spans core sectors where safety, durability, and efficient civil execution are essential to operational continuity."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {infrastructureSectors.map((sector, index) => {
            const Icon = [Building2, Factory, Truck, Wrench][index] || Building2
            return (
              <div key={sector.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-slate-300">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-bold text-navy">{sector.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{sector.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Resource base"
            title="Plant & machinery and tools & tackles"
            description="Adhvik Infra Projects Pvt Ltd operates with a strong equipment and resource base that supports efficient execution, rapid mobilization, and field-ready project support."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {equipmentCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse rounded-2xl border border-slate-200 bg-slate-100 p-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-200" />
                  <div className="mt-4 h-5 w-2/3 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-1/3 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
              <div className="hidden border-b border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 md:grid md:grid-cols-[1.4fr_0.7fr_0.5fr]">
                <span>Equipment</span>
                <span>Category</span>
                <span className="text-right">Qty</span>
              </div>

              <div className="divide-y divide-slate-200">
                {visibleEquipment.map((item) => {
                  const Icon = iconMap[item.icon] || Factory
                  return (
                    <div key={`${item.category}-${item.name}`} className="grid gap-3 px-5 py-4 transition hover:bg-slate-50 md:grid-cols-[1.4fr_0.7fr_0.5fr] md:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="font-semibold text-navy">{item.name}</div>
                        </div>
                      </div>

                      <div className="text-sm text-slate-600 md:font-medium">{item.category}</div>

                      <div className="md:text-right">
                        <span className="inline-flex rounded-full bg-sand px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                          {item.quantity}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
