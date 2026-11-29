import { useEffect, useState } from 'react'
import { getHealthStatus, type HealthStatus } from './lib/api'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Home01Icon,
  Calendar03Icon,
  Video01Icon,
  Clock01Icon,
  Note01Icon,
  Task01Icon,
  Share01Icon,
  Message01Icon,
  ChartLineData01Icon,
  Plug01Icon,
  Settings01Icon,
  Notification01Icon,
  Upload04Icon,
  UserCircleIcon,
  NetworkIcon,
  GitBranchIcon,
  MessageQuestionIcon,
  SparklesIcon,
  CheckmarkCircle02Icon,
} from '@hugeicons/core-free-icons'

const navigation = [
  { label: 'Dashboard', icon: Home01Icon },
  { label: 'My Meetings', icon: Calendar03Icon },
  { label: 'Live Meetings', icon: Video01Icon },
  { label: 'Meeting History', icon: Clock01Icon },
  { label: 'AI Notes', icon: Note01Icon },
  { label: 'Decisions & Tasks', icon: Task01Icon },
  { label: 'Meeting Memory', icon: Share01Icon },
  { label: 'Ask Meeting AI', icon: MessageQuestionIcon },
  { label: 'Analytics', icon: ChartLineData01Icon },
  { label: 'Integrations', icon: Plug01Icon },
  { label: 'Settings', icon: Settings01Icon },
]

const stats = [
  { label: 'Total Meetings', value: '0', icon: Calendar03Icon, accent: 'violet' },
  { label: 'Hours Recorded', value: '0', icon: Clock01Icon, accent: 'cyan' },
  { label: 'AI Notes Created', value: '0', icon: SparklesIcon, accent: 'pink' },
  { label: 'Pending Actions', value: '0', icon: CheckmarkCircle02Icon, accent: 'green' },
]

const intelligence = [
  {
    title: 'Meeting Memory Graph',
    description: 'Connect people, projects and decisions across meetings.',
    icon: NetworkIcon,
    color: 'violet',
  },
  {
    title: 'Decision Conflict Detector',
    description: 'Find possible contradictions between past and new decisions.',
    icon: GitBranchIcon,
    color: 'pink',
  },
  {
    title: 'Unresolved Discussions',
    description: 'Track unanswered questions and postponed topics.',
    icon: Message01Icon,
    color: 'cyan',
  },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [healthError, setHealthError] = useState(false)

  useEffect(() => {
    getHealthStatus()
      .then(setHealth)
      .catch(() => setHealthError(true))
  }, [])
                                                             
  return (
    <div className="min-h-screen bg-[#0D0916] text-[#F8F5FF] md:flex">

      {/* Sidebar */}
      <aside className="sidebar w-full border-b border-[#30203F] p-5 md:sticky md:top-0 md:h-screen md:w-[260px] md:shrink-0 md:overflow-y-auto md:border-b-0 md:border-r">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#C4A3FF] to-[#8538D6] shadow-lg shadow-purple-950/50">
            <HugeiconsIcon icon={SparklesIcon} size={25} color="#170C27" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide text-white">MeetMind AI</h1>
            <p className="text-xs text-[#B7A4CE]">Meeting Intelligence</p>
          </div>
        </div>

        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#88769F]">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => (
            <button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              className={`nav-item flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-medium transition-all duration-200 ${
                activePage === item.label
                  ? 'nav-active text-[#F1E7FF]'
                  : 'text-[#B5A6C7] hover:bg-[#24182F] hover:text-white'
              }`}
            >
              <HugeiconsIcon
                icon={item.icon}
                size={19}
                strokeWidth={1.8}
                className={activePage === item.label ? 'text-[#D6B8FF]' : 'text-[#9985B1]'}
              />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-10 rounded-2xl border border-[#68439A]/40 bg-gradient-to-br from-[#35204E] via-[#261735] to-[#1B1228] p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#A66BE8]/20 text-[#D8B8FF]">
            <HugeiconsIcon icon={SparklesIcon} size={21} />
          </div>
          <p className="text-sm font-bold text-[#E8D4FF]">MeetMind Pro</p>
          <p className="mt-1 text-xs leading-relaxed text-[#B9A4D0]">
            Your meetings. Your memory. Your next move.
          </p>
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-[#49335C]">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#A66BE8] to-[#D9B5FF]" />
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 border-t border-[#30203F] pt-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#352344] text-[#DCC2FF]">
            <HugeiconsIcon icon={UserCircleIcon} size={23} />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">My Workspace</p>
            <p className="text-[11px] text-[#9D89B1]">Personal account</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-5 md:p-8 xl:px-10">

        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#9D8BAF]">
              Workspace <span className="mx-1 text-[#604B75]">/</span> {activePage}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              {activePage}
            </h2>
            <p className="mt-1 text-sm text-[#B4A3C5]">
              Welcome to your meeting intelligence workspace.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Notifications"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#392747] bg-[#1C1425] text-[#C5AFDB] transition hover:border-[#A66BE8] hover:text-white"
            >
              <HugeiconsIcon icon={Notification01Icon} size={20} />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B77BF0]/50 bg-gradient-to-br from-[#B77BF0] to-[#6633A1] text-sm font-bold text-white shadow-lg shadow-purple-950/40">
              S
            </div>
          </div>
        </header>

        {/* Backend health status */}
        <section className="mb-8 rounded-2xl border border-[#392747] bg-[#1C1425] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white">System Status</h3>
              <p className="mt-1 text-xs text-[#9886A9]">
                Live connection to your MeetMind AI backend
              </p>
            </div>

            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
              healthError
                ? 'bg-red-500/15 text-red-300'
                : health?.status === 'ok'
                  ? 'bg-green-500/15 text-green-300'
                  : health?.status === 'degraded'
                    ? 'bg-yellow-500/15 text-yellow-300'
                    : 'bg-[#352344] text-[#D1ACFF]'
            }`}>
              {healthError
                ? 'Connection unavailable'
                : health?.status === 'ok'
                  ? 'All systems operational'
                  : health?.status === 'degraded'
                    ? 'Service degraded'
                    : 'Checking connection...'}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'API', value: healthError ? 'Unavailable' : health?.status ?? 'Checking' },
              { label: 'PostgreSQL', value: healthError ? 'Unavailable' : health?.database ?? 'Checking' },
              { label: 'Redis', value: healthError ? 'Unavailable' : health?.redis ?? 'Checking' },
            ].map((service) => (
              <div
                key={service.label}
                className="rounded-xl border border-[#392747] bg-[#1C1425] p-3"
              >
                <p className="text-xs text-[#9886A9]">{service.label}</p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {service.value}
                </p>
              </div>
            ))}
          </div>
        </section>


        {/* Welcome banner */}
        <section className="hero-banner relative mb-8 overflow-hidden rounded-3xl border border-[#A66BE8]/30 p-7 shadow-2xl shadow-purple-950/30 md:p-9">
          <div className="hero-orb pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full blur-3xl" />
          <div className="hero-orb-two pointer-events-none absolute bottom-[-100px] right-[28%] h-52 w-52 rounded-full blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E0C4FF]/25 bg-[#FFFFFF]/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.17em] text-[#E7D5FF]">
              <HugeiconsIcon icon={SparklesIcon} size={14} />
              YOUR AI MEETING ASSISTANT
            </div>

            <h3 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
              Never lose an important conversation.
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#E5D5F4]">
              Understand your meetings, remember decisions and keep every
              important action moving forward.
            </p>

            <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E5D1FF] px-5 py-3 text-sm font-bold text-[#281239] shadow-lg shadow-purple-950/30 transition hover:-translate-y-0.5 hover:bg-white">
              <HugeiconsIcon icon={Upload04Icon} size={19} />
              Upload a meeting
            </button>
          </div>

          <div className="pointer-events-none absolute bottom-5 right-8 hidden opacity-20 lg:block">
            <HugeiconsIcon icon={NetworkIcon} size={150} color="#FFFFFF" strokeWidth={0.8} />
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card rounded-2xl border p-5 transition duration-200 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium text-[#BBAACB]">{stat.label}</p>
                <div className={`stat-icon stat-${stat.accent} flex h-10 w-10 items-center justify-center rounded-xl`}>
                  <HugeiconsIcon icon={stat.icon} size={21} />
                </div>
              </div>
              <p className="mt-5 text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#8F7D9F]">Your workspace overview</p>
            </div>
          ))}
        </section>

        {/* Dashboard panels */}
        <section className="grid gap-6 xl:grid-cols-3">

          {/* Recent meetings */}
          <div className="dashboard-panel rounded-2xl border p-5 md:p-6 xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white">Recent Meetings</h3>
                <p className="mt-1 text-xs text-[#9886A9]">Your latest meeting activity</p>
              </div>
              <button
                onClick={() => setActivePage('Meeting History')}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-[#D1ACFF] transition hover:bg-[#352344] hover:text-white"
              >
                View all →
              </button>
            </div>

            <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#755096]/30 bg-[#30203E] text-[#D0ACF5]">
                <HugeiconsIcon icon={Calendar03Icon} size={31} strokeWidth={1.5} />
              </div>
              <p className="font-semibold text-white">No meetings yet</p>
              <p className="mt-2 max-w-xs text-xs leading-6 text-[#A18EAF]">
                Upload your first meeting to start building your intelligent workspace.
              </p>
            </div>
          </div>

          {/* Meeting intelligence */}
          <div className="dashboard-panel rounded-2xl border p-5 md:p-6">
            <div className="mb-6">
              <h3 className="font-bold text-white">Meeting Intelligence</h3>
              <p className="mt-1 text-xs text-[#9886A9]">Your AI-powered features</p>
            </div>

            <div className="space-y-3">
              {intelligence.map((feature) => (
                <div
                  key={feature.title}
                  className={`feature-card feature-${feature.color} rounded-xl border p-4 transition duration-200 hover:-translate-y-0.5`}
                >
                  <div className="flex items-center gap-3">
                    <div className="feature-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                      <HugeiconsIcon icon={feature.icon} size={20} />
                    </div>
                    <p className="text-xs font-bold leading-5 text-white">
                      {feature.title}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-[#B9A9C7]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="mt-9 border-t border-[#30203F] pt-5 text-center text-xs text-[#8F7D9F]">
          MeetMind AI <span className="mx-1 text-[#604B75]">·</span>
          Your meetings. Your memory. Your next move.
        </footer>
      </main>
    </div>
  )
}

export default App
