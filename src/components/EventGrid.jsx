const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2v4" /><path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </svg>
)

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const CoinsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="6" />
    <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
    <path d="M7 6h1v4" />
    <path d="m16.71 13.88.7.71-2.82 2.82" />
  </svg>
)

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
)

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

export const MOCK_EVENTS = [
  {
    id: 1,
    title: 'Çomuchain Web3 Meetup',
    description: 'Base ekosisteminde DApp geliştirme atölyesi. Solidity ve smart contract temelleri.',
    stake: '2 USDC',
    participants: { current: 14, max: 50 },
    date: '2026-05-10',
    time: '14:00',
    status: 'active',
    tag: 'Meetup',
    tagColor: 'blue',
  },
  {
    id: 2,
    title: 'NFT Art Sprint Hackathon',
    description: 'Base üzerinde NFT koleksiyonu oluşturma yarışması. En yaratıcı proje ödül kazanır.',
    stake: '5 USDC',
    participants: { current: 38, max: 40 },
    date: '2026-05-15',
    time: '10:00',
    status: 'filling',
    tag: 'Hackathon',
    tagColor: 'purple',
  },
  {
    id: 3,
    title: 'Monad Çanakkale Hackathon',
    description: 'Monad ekosisteminde yüksek performanslı DApp geliştirme yarışması. Çanakkale\'nin tarihi atmosferinde Web3 geleceğini inşa et.',
    stake: '0.001 ETH',
    stakeAmount: '1000000000000000', // 0.001 ETH in wei
    participants: { current: 22, max: 100 },
    date: '2026-05-16',
    time: '10:00',
    status: 'active',
    tag: 'Hackathon',
    tagColor: 'purple',
  },
  {
    id: 4,
    title: 'DAO Governance Challenge',
    description: 'DAO yapılarını keşfet, oylama mekanizmalarını öğren ve kendi DAO teklifini oluştur.',
    stake: '3 USDC',
    participants: { current: 0, max: 30 },
    date: '2026-06-01',
    time: '11:00',
    status: 'upcoming',
    tag: 'Challenge',
    tagColor: 'orange',
  },
]

const TAG_STYLES = {
  blue: 'bg-base-blue/15 text-base-blue-light border-base-blue/25',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
  green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  orange: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
}

function getStatusInfo(status, participants) {
  const pct = (participants.current / participants.max) * 100
  if (status === 'upcoming') return { label: 'Yakında', color: 'text-amber-400', barColor: 'bg-amber-500' }
  if (pct >= 90) return { label: 'Dolmak Üzere', color: 'text-rose-400', barColor: 'bg-rose-500' }
  return { label: 'Kayıt Açık', color: 'text-emerald-400', barColor: 'bg-emerald-500' }
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function EventCard({ event, index, onEventClick }) {
  const statusInfo = getStatusInfo(event.status, event.participants)
  const fillPct = (event.participants.current / event.participants.max) * 100

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden flex flex-col group cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
      onClick={() => onEventClick(event)}
      id={`event-card-${event.id}`}
    >
      {/* Top accent line */}
      <div className={`h-[2px] w-full bg-gradient-to-r ${
        event.tagColor === 'blue' ? 'from-base-blue/60 via-base-blue to-base-blue/60' :
        event.tagColor === 'purple' ? 'from-purple-500/60 via-purple-500 to-purple-500/60' :
        event.tagColor === 'green' ? 'from-emerald-500/60 via-emerald-500 to-emerald-500/60' :
        'from-amber-500/60 via-amber-500 to-amber-500/60'
      }`} />

      <div className="p-7 flex flex-col flex-1">
        {/* Tag & Status Row */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border ${TAG_STYLES[event.tagColor]}`}>
            {event.tag}
          </span>
          <span className={`flex items-center gap-2 text-sm font-medium ${statusInfo.color}`}>
            <span className="relative flex h-1.5 w-1.5">
              {event.status !== 'upcoming' && (
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${statusInfo.barColor} opacity-75`} />
              )}
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${statusInfo.barColor}`} />
            </span>
            {statusInfo.label}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-base-blue-light transition-colors duration-300 leading-snug">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-[15px] text-text-secondary leading-relaxed mb-6 line-clamp-3 flex-1">
          {event.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Stake */}
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-dark-700/60 border border-border">
            <div className="text-base-blue"><CoinsIcon /></div>
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">Stake</span>
              <span className="text-base font-bold text-text-primary">{event.stake}</span>
            </div>
          </div>

          {/* Participants */}
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-dark-700/60 border border-border">
            <div className="text-base-blue"><UsersIcon /></div>
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">Katılımcı</span>
              <span className="text-base font-bold text-text-primary">
                {event.participants.current}<span className="text-text-muted font-normal">/{event.participants.max}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Participant Progress Bar */}
        <div className="mb-4">
          <div className="h-1.5 w-full rounded-full bg-dark-600 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${statusInfo.barColor}`}
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-5 mb-6 text-text-secondary">
          <div className="flex items-center gap-2 text-sm">
            <CalendarIcon />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ClockIcon />
            <span>{event.time}</span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          className="w-full py-4 rounded-xl text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2
            bg-base-blue/10 text-base-blue-light border border-base-blue/20
            hover:bg-base-blue hover:text-white hover:border-base-blue hover:shadow-[0_4px_24px_rgba(0,82,255,0.3)]
            active:scale-[0.98]"
          onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
          id={`event-details-btn-${event.id}`}
        >
          Detayları Gör
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRightIcon />
          </span>
        </button>
      </div>
    </div>
  )
}

export default function EventGrid({ onEventClick }) {
  return (
    <section className="relative py-[10rem] px-6 lg:px-8" id="events-section">
      {/* Background orb */}
      <div className="orb orb-blue w-[400px] h-[400px] top-0 right-0 opacity-20" />

      <div className="relative z-10 max-w-[1480px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-[6rem] fade-in-up">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-base-blue/10 border border-base-blue/20 text-sm font-semibold text-base-blue-light uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-base-blue" />
            Aktif Etkinlikler
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-5" id="events-heading">
            Yaklaşan Etkinlikler
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Base ekosistemindeki en güncel etkinliklere göz at, stake yap ve topluluğa katıl.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10" id="events-grid">
          {MOCK_EVENTS.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} onEventClick={onEventClick} />
          ))}
        </div>
      </div>
    </section>
  )
}
