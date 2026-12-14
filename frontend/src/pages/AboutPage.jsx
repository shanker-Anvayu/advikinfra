import { motion, useReducedMotion } from 'motion/react'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { sitePhotos } from '../data/sitePhotos'
import { businessGrowthTrend, companyProfile, expertise, strengths, stats } from '../data/siteContent'
import StatValue from '../components/StatValue'
import WordLightUp from '../components/motion/WordLightUp'
import { ClipReveal, Reveal, SettleImage, Stagger, StaggerItem } from '../components/motion/Reveal'
import { EASE_OUT } from '../components/motion/hooks'
import {
  CheckCircle2,
  Factory,
  Gauge,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'

const expertiseIcons = [Zap, Factory, Landmark, Users]

const growthVariants = {
  line: { hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.3, ease: 'easeInOut' } } },
  area: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.7, delay: 1.0, ease: EASE_OUT } } },
  point: {
    hidden: { scale: 0, opacity: 0 },
    show: (index) => ({ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 380, damping: 18, delay: 0.05 + index * 0.62 } }),
  },
}

export default function AboutPage() {
  const reduce = useReducedMotion()
  const growthPoints = businessGrowthTrend.map((item, index) => ({
    ...item,
    x: 112 + index * 248,
    y: 220 - item.level * 1.55,
  }))
  const growthLine = growthPoints.map((point) => `${point.x},${point.y}`).join(' ')
  const growthArea = `112,220 ${growthLine} 608,220`

  return (
    <>
      <PageHero
        title="About Adhvik Infra Projects Pvt Ltd"
        description="A disciplined civil and infrastructure contracting partner delivering quality-driven execution across industrial, commercial, residential, and power-sector projects."
        breadcrumb="About"
        image={sitePhotos.siteTeam}
      />

      <section className="section-shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <ClipReveal className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-soft">
            <SettleImage
              src={sitePhotos.controlBuilding.src}
              alt={sitePhotos.controlBuilding.alt}
              className="h-full min-h-[420px] w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </ClipReveal>

          <Reveal delay={0.1}>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Company overview</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">
              Established {companyProfile.established} | Civil Engineering & Infrastructure
            </h2>

            <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
              <p>{companyProfile.natureOfBusiness}</p>
              <p>{companyProfile.description}</p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-concrete p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-sand">Status</div>
                <div className="mt-2 text-lg font-bold text-navy">{companyProfile.msmeRegistered}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-concrete p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-sand">Reach</div>
                <div className="mt-2 text-lg font-bold text-navy">{companyProfile.panIndia}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-concrete p-7 shadow-soft">
              <div className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Vision</div>
              <WordLightUp className="text-3xl font-black text-navy" text="“To be a trusted infrastructure partner known for excellence, integrity, and innovation.”" />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-concrete p-7 shadow-soft">
              <div className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Mission</div>
              <WordLightUp className="text-3xl font-black text-navy" text="“To deliver high-quality, cost-effective, and sustainable construction solutions while fostering long-term relationships with clients, employees, and stakeholders.”" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-16 md:py-20">
        <Reveal>
          <SectionHeader
          eyebrow="Why Adhvik Infra Projects Pvt Ltd"
          title="Why clients choose Adhvik Infra Projects Pvt Ltd"
          description="Our project delivery is rooted in execution capability, resource strength, and long-term quality focus."
        />
        </Reveal>

        <Stagger className="mt-10 grid gap-6 lg:grid-cols-2" stagger={0.07}>
          {strengths.map((strength, index) => {
            const Icon = [Gauge, TrendingUp, Factory, ShieldCheck, Users][index] || CheckCircle2
            return (
              <StaggerItem key={strength} className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon size={20} />
                </div>
                <p className="text-base leading-8 text-slate-700">{strength}</p>
              </StaggerItem>
            )
          })}
        </Stagger>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
            eyebrow="Future Outlook"
            title="Building a stronger future in specialized infrastructure"
            description={companyProfile.futureOutlook}
          />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
            eyebrow="Our expertise"
            title="Sectors served"
          />
          </Reveal>

          <Stagger className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4" stagger={0.07}>
            {expertise.map((item, index) => {
              const Icon = expertiseIcons[index] || Landmark
              return (
                <StaggerItem key={item.title} className="h-full">
                <div className="group h-full rounded-3xl border border-slate-200 bg-concrete p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-slate-300">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                  {item.subtitle && <div className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-sand">{item.subtitle}</div>}
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="section-shell py-16 md:py-20">
        <Reveal>
          <SectionHeader
          eyebrow="Business growth"
          title="Annual Business Growth"
          align="center"
        />
        </Reveal>

        <Reveal className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
          <div className="flex flex-col gap-5 border-b border-slate-100 bg-slate-50 px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-navy">Sustained growth trajectory</p>
              <p className="mt-1 text-sm text-slate-500">A directional view of the company’s expanding delivery capacity.</p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#FCE5DA] px-3 py-1.5 text-xs font-semibold text-sand">
              <TrendingUp size={15} /> Consistent upward trend
            </div>
          </div>
          <div className="p-5 sm:p-8">
            <motion.svg
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.45 }}
              viewBox="0 0 720 270"
              className="h-auto w-full"
              role="img"
              aria-label="Annual business growth trend showing steady growth from financial year 2023-24 through 2025-26"
            >
              <defs>
                <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#EA580C" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#EA580C" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[55, 110, 165, 220].map((y) => (
                <line key={y} x1="72" x2="650" y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="5 7" />
              ))}
              <motion.polygon points={growthArea} fill="url(#growth-fill)" variants={growthVariants.area} />
              <motion.polyline points={growthLine} fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" variants={growthVariants.line} />
              {growthPoints.map((point, index) => (
                <g key={point.label}>
                  <motion.circle
                    cx={point.x}
                    cy={point.y}
                    r="10"
                    fill="white"
                    stroke="#EA580C"
                    strokeWidth="5"
                    custom={index}
                    variants={growthVariants.point}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  />
                  <text x={point.x} y="252" textAnchor="middle" className="fill-slate-500 text-[14px] font-semibold">{point.label}</text>
                </g>
              ))}
              <text x="72" y="35" className="fill-slate-400 text-[12px] font-semibold uppercase tracking-[2px]">Growth momentum</text>
            </motion.svg>
          </div>
          <p className="px-7 pb-7 text-center text-sm text-slate-500">Directional growth trend shown without publishing financial amounts.</p>
        </Reveal>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-4" stagger={0.08}>
            {stats.map((stat) => (
              <StaggerItem key={stat.label} className="rounded-2xl border border-slate-200 bg-concrete p-8 text-center shadow-soft">
                <div className="text-4xl font-black text-navy"><StatValue value={stat.value} /></div>
                <div className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{stat.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
