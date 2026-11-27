'use client'

import { motion } from 'framer-motion'
import { Users, Puzzle, Cpu, Eye, TrendingUp, Headphones } from 'lucide-react'

const reasons = [
  {
    number: '01',
    title: 'Expert team, proven track record',
    short: 'Battle-tested expertise',
    description:
      'Engineers and AI specialists with 20+ years of combined experience, building intelligent systems for startups and Fortune 500 teams.',
    points: ['20+ years combined experience', 'AI and engineering specialists', 'End-to-end delivery teams'],
    icon: Users,
    tone: 'ink',
  },
  {
    number: '02',
    title: 'Customized solutions, not templates',
    short: 'Built around your workflow',
    description:
      'Every product is architected around your business logic, integrations, and goals — never adapted from a generic boilerplate.',
    points: ['Deep discovery', 'Stack-specific architecture', 'Iterative feedback'],
    icon: Puzzle,
    tone: 'paper',
  },
  {
    number: '03',
    title: 'A modern, AI-first stack',
    short: 'Built to stay fast',
    description:
      'Current AI frameworks, cloud-native infrastructure, and architectures that stay quick as the product grows.',
    points: ['Latest AI and ML frameworks', 'Cloud-native and scalable', 'Performance-first engineering'],
    icon: Cpu,
    tone: 'paper',
  },
  {
    number: '04',
    title: 'A process you can see',
    short: 'Transparent and collaborative',
    description:
      'Shared dashboards, weekly syncs, and async updates. You are in the build with us, not waiting on a handoff.',
    points: ['Weekly sprint reviews', 'Live project dashboards', 'Always-on communication'],
    icon: Eye,
    tone: 'paper',
  },
  {
    number: '05',
    title: 'Results you can measure',
    short: 'Outcomes, not activity',
    description:
      'Clients see the shift in the first quarter after go-live: less manual work, and delivery cycles that move faster.',
    metrics: [
      { value: '40%', label: 'Less manual work' },
      { value: '3×', label: 'Faster delivery' },
      { value: 'Day 1', label: 'KPIs in place' },
    ],
    icon: TrendingUp,
    tone: 'metrics',
  },
  {
    number: '06',
    title: 'Support that stays on',
    short: 'After launch, too',
    description:
      'Monitoring, tuning, and a dedicated team that treats uptime with the same care as the build.',
    points: ['24/7 system monitoring', 'Proactive performance tuning', 'Dedicated account manager'],
    icon: Headphones,
    tone: 'paper',
  },
]

const ease = [0.22, 1, 0.36, 1]
const view = { once: true, amount: 0.28 }

function cardEnter(index) {
  return {
    initial: { opacity: 0, y: 42, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: view,
    transition: { delay: index * 0.09, duration: 0.65, ease },
  }
}

function piece(index, extra = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: view,
    transition: { delay: index * 0.09 + extra, duration: 0.45, ease },
  }
}

const lift = { y: -6, transition: { duration: 0.35, ease } }

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="why-us relative scroll-mt-24 overflow-hidden py-16 text-[#0B1224]">
      <div className="why-glow pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full blur-3xl" aria-hidden="true" />

      <div className="am-frame relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="eyebrow">Why AiMantra</p>
            <h2 className="why-title mt-2 max-w-[14ch] text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:max-w-none sm:text-5xl">
              Six reasons teams stay
              <br className="hidden sm:block" /> with <span className="text-gradient">AI Mantra.</span>
            </h2>
          </div>
          <p className="why-copy max-w-sm text-[15px] leading-relaxed text-[#475569] lg:pb-1 lg:text-base">
            AI, automation, and senior engineering in one practice — so the system is built to scale with the business.
          </p>
        </motion.div>

        <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 justify-center gap-x-6 gap-y-6 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <ReasonCard key={reason.number} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ReasonCard({ reason, index }) {
  const span = 'h-full'
  const brand = index % 2 === 0 ? 'why-blue' : 'why-red'
  const delay = { '--why-d': `${0.15 + index * 0.12}s` }

  if (reason.tone === 'ink') return <InkCard reason={reason} span={span} delay={delay} brand={brand} index={index} />
  if (reason.tone === 'metrics') return <MetricsCard reason={reason} span={span} delay={delay} brand={brand} index={index} />
  return <PaperCard reason={reason} span={span} delay={delay} brand={brand} index={index} />
}

function InkCard({ reason, span, delay, brand, index }) {
  const Icon = reason.icon
  return (
    <motion.article {...cardEnter(index)} whileHover={lift} style={delay} className={`${span} ${brand} why-card relative flex flex-col overflow-hidden p-4`}>
      <div className="why-ink-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative flex items-center justify-between gap-4">
        <motion.div {...piece(index, 0.08)}>
          <p className="why-num text-[11px] font-semibold tracking-[0.28em]">{reason.number}</p>
          <p className="mt-1.5 text-[13px] text-[#64748b]">{reason.short}</p>
        </motion.div>
        <motion.span {...piece(index, 0.12)} className="why-badge grid h-11 w-11 place-items-center rounded-full border">
          <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
        </motion.span>
      </div>

      <motion.h3 {...piece(index, 0.16)} className="relative mt-3 line-clamp-2 text-[1.15rem] font-semibold leading-snug tracking-[-0.025em] text-[#0B1224]">
        {reason.title}
      </motion.h3>
      <motion.p {...piece(index, 0.22)} className="relative mt-2 line-clamp-3 text-[13px] leading-snug text-[#475569]">{reason.description}</motion.p>

      <ul className="relative mt-3 border-t border-[color:var(--am-line)] pt-1">
        {reason.points.map((point, i) => (
          <motion.li key={point} {...piece(index, 0.28 + i * 0.06)} className="why-point border-b border-[color:var(--am-line)] py-1.5 text-[12.5px] leading-snug last:border-b-0">
            {point}
          </motion.li>
        ))}
      </ul>
    </motion.article>
  )
}

function PaperCard({ reason, span, delay, brand, index }) {
  const Icon = reason.icon
  return (
    <motion.article
      {...cardEnter(index)}
      whileHover={lift}
      style={delay}
      className={`${span} ${brand} why-card group relative z-[1] flex h-full flex-col overflow-hidden p-4`}
    >
      <div className="relative z-[1] flex items-start justify-between gap-4">
        <motion.div {...piece(index, 0.08)}>
          <p className="why-num text-[11px] font-semibold tracking-[0.24em]">{reason.number}</p>
          <p className="why-muted mt-1.5 text-[13px]">{reason.short}</p>
        </motion.div>
        <motion.span {...piece(index, 0.12)} className="why-badge grid h-10 w-10 shrink-0 place-items-center rounded-full border">
          <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
        </motion.span>
      </div>
      <motion.h3 {...piece(index, 0.16)} className="relative z-[1] mt-3 line-clamp-2 text-[1.15rem] font-semibold leading-snug tracking-[-0.025em]">{reason.title}</motion.h3>
      <motion.p {...piece(index, 0.22)} className="why-muted relative z-[1] mt-2 line-clamp-3 text-[13px] leading-snug">{reason.description}</motion.p>
      <ul className="relative z-[1] mt-3 border-t border-[color:var(--am-line)] pt-1">
        {reason.points.map((point, i) => (
          <motion.li key={point} {...piece(index, 0.28 + i * 0.06)} className="border-b border-[color:var(--am-line)] py-1.5 text-[12.5px] leading-snug last:border-b-0">
            {point}
          </motion.li>
        ))}
      </ul>
    </motion.article>
  )
}

function MetricsCard({ reason, span, delay, brand, index }) {
  const Icon = reason.icon
  return (
    <motion.article {...cardEnter(index)} whileHover={lift} style={delay} className={`${span} ${brand} why-card relative z-[1] flex h-full flex-col overflow-hidden p-4`}>
      <div className="relative z-[1] flex items-start justify-between gap-4">
        <motion.div {...piece(index, 0.08)}>
          <p className="why-num text-[11px] font-semibold tracking-[0.24em]">{reason.number}</p>
          <p className="why-muted mt-1.5 text-[13px]">{reason.short}</p>
        </motion.div>
        <motion.span {...piece(index, 0.12)} className="why-badge grid h-10 w-10 place-items-center rounded-full border">
          <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
        </motion.span>
      </div>
      <motion.h3 {...piece(index, 0.16)} className="relative z-[1] mt-3 line-clamp-2 text-[1.15rem] font-semibold leading-snug tracking-[-0.025em]">{reason.title}</motion.h3>
      <motion.p {...piece(index, 0.22)} className="why-muted relative z-[1] mt-2 line-clamp-3 text-[13px] leading-snug">{reason.description}</motion.p>
      <dl className="relative z-[1] mt-3 grid grid-cols-3 gap-3 border-t border-[color:var(--am-line)] pt-3">
        {reason.metrics.map((metric, i) => (
          <motion.div key={metric.label} {...piece(index, 0.3 + i * 0.07)}>
            <dt className="why-num text-[1.35rem] font-semibold leading-none tracking-[-0.04em]">{metric.value}</dt>
            <dd className="why-muted mt-2 text-[11px] uppercase leading-tight tracking-[0.12em]">{metric.label}</dd>
          </motion.div>
        ))}
      </dl>
    </motion.article>
  )
}
