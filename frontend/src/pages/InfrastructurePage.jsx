import { useEffect, useMemo, useState } from 'react'
import { Building2, Compass, Droplets, Factory, HardHat, Truck, Wrench } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { equipmentCatalog, equipmentCategories, infrastructureSectors } from '../data/siteContent'
import { fetchEquipmentItems } from '../lib/supabase'
import { AnimatePresence, motion } from 'motion/react'
import TabBar from '../components/motion/TabBar'
import AutoHeight from '../components/motion/AutoHeight'
import CountUp from '../components/motion/CountUp'
import { ClipReveal, Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { EASE_OUT } from '../components/motion/hooks'
import BlueprintLayerExplorer from '../components/infra/BlueprintLayerExplorer'
import { fleetPhotos, sitePhotos } from '../data/sitePhotos'

// Captions are names from the equipment catalog shown in each photo.
const fleetCaptions = ['Concrete Boom Placer', 'Transit Mixer Truck', 'Trailer', 'Dumper Truck (HCV)']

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
      <PageHero title="Infrastructure & Equipment" description="A strong resource base built around industrial execution, machinery capability, and project-ready operational support." breadcrumb="Infrastructure" image={sitePhotos.equipmentFleet} />

      <section className="section-shell py-16 md:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Sector focus"
            title="Infrastructure designed for reliability and long-term performance"
            description="Our infrastructure expertise spans core sectors where safety, durability, and efficient civil execution are essential to operational continuity."
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3" stagger={0.07}>
          {infrastructureSectors.map((sector, index) => {
            const Icon = [Building2, Factory, Truck, Wrench][index] || Building2
            return (
              <StaggerItem key={sector.title} className="h-full">
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-slate-300">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-bold text-navy">{sector.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{sector.description}</p>
              </div>
              </StaggerItem>
            )
          })}
        </Stagger>

        <div className="mt-14">
          <BlueprintLayerExplorer />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Resource base"
              title="Plant & machinery and tools & tackles"
              description="Adhvik Infra Projects Pvt Ltd operates with a strong equipment and resource base that supports efficient execution, rapid mobilization, and field-ready project support."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {fleetPhotos.map((photo, index) => (
              <ClipReveal key={photo.src} className="group relative h-40 overflow-hidden rounded-2xl bg-obsidian md:h-56" delay={index * 0.08}>
                <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" loading="lazy" decoding="async" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white md:text-[11px]">{fleetCaptions[index]}</span>
              </ClipReveal>
            ))}
          </div>

          <TabBar
            tabs={equipmentCategories.map((category) => ({ key: category, label: category }))}
            active={activeCategory}
            onChange={setActiveCategory}
            layoutId="equipment-tab-pill"
          />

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
            <AutoHeight className="mt-4 -mb-4">
            <Reveal className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
              <div className="hidden border-b border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 md:grid md:grid-cols-[1.4fr_0.7fr_0.5fr]">
                <span>Equipment</span>
                <span>Category</span>
                <span className="text-right">Qty</span>
              </div>

              <div className="relative divide-y divide-slate-200">
                <AnimatePresence mode="popLayout" initial={false}>
                {visibleEquipment.map((item) => {
                  const Icon = iconMap[item.icon] || Factory
                  return (
                    <motion.div
                      layout="position"
                      key={`${item.category}-${item.name}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.35, ease: EASE_OUT, layout: { type: 'spring', stiffness: 360, damping: 36 } }}
                      className="grid gap-3 bg-white px-5 py-4 transition-colors hover:bg-slate-50 md:grid-cols-[1.4fr_0.7fr_0.5fr] md:items-center"
                    >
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
                          {/^Qty \d+$/.test(item.quantity) ? <CountUp value={item.quantity} duration={0.9} /> : item.quantity}
                        </span>
                      </div>
                    </motion.div>
                  )
                })}
                </AnimatePresence>
              </div>
            </Reveal>
            </AutoHeight>
          )}
        </div>
      </section>
    </>
  )
}
