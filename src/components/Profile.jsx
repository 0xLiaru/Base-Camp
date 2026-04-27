import { useWeb3 } from '../context/Web3Context'

/* ===== Icons ===== */
const TrophyIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
)
const CalendarCheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/>
    <path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>
  </svg>
)
const ShieldCheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
)
const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
  </svg>
)
const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
  </svg>
)
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)
const CheckCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>
  </svg>
)
const XCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>
  </svg>
)
const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)

/* ===== Mock Data ===== */
const MOCK_PROFILE = {
  totalEvents: 8,
  attendedEvents: 7,
  missedEvents: 1,
  totalStaked: '18 USDC',
  rewardsEarned: '2.45 USDC',
  reputationScore: 87,
  rank: 12,
  totalParticipants: 250,
  joinDate: '2026-03-15',
  achievements: [
    { id: 1, title: 'İlk Adım', desc: 'İlk etkinliğe katıldın', icon: '🚀', earned: true },
    { id: 2, title: '5x Katılımcı', desc: '5 etkinliğe katıldın', icon: '⭐', earned: true },
    { id: 3, title: 'Tam Devam', desc: 'Hiç etkinlik kaçırma', icon: '🏆', earned: false },
    { id: 4, title: 'Hackathon Galibi', desc: 'Bir hackathon kazan', icon: '💎', earned: false },
    { id: 5, title: 'Stake Master', desc: 'Toplam 50 USDC stake et', icon: '🔥', earned: false },
    { id: 6, title: 'Topluluk Lideri', desc: 'Top 10 sıralamasına gir', icon: '👑', earned: false },
  ],
  history: [
    { id: 1, title: 'Çomuchain Web3 Meetup', date: '2026-04-10', stake: '2 USDC', status: 'attended', reward: '0.35 USDC' },
    { id: 2, title: 'Smart Contract 101', date: '2026-04-05', stake: '1 USDC', status: 'attended', reward: '0.20 USDC' },
    { id: 3, title: 'NFT Art Sprint Hackathon', date: '2026-03-28', stake: '5 USDC', status: 'attended', reward: '1.10 USDC' },
    { id: 4, title: 'DeFi Protocols Workshop', date: '2026-03-22', stake: '1 USDC', status: 'missed', reward: '-1 USDC' },
    { id: 5, title: 'Base Network Deep Dive', date: '2026-03-18', stake: '2 USDC', status: 'attended', reward: '0.40 USDC' },
    { id: 6, title: 'DAO Governance Intro', date: '2026-03-15', stake: '3 USDC', status: 'attended', reward: '0.25 USDC' },
    { id: 7, title: 'Wallet Security Workshop', date: '2026-03-10', stake: '2 USDC', status: 'attended', reward: '0.15 USDC' },
    { id: 8, title: 'Tokenomics Masterclass', date: '2026-03-05', stake: '2 USDC', status: 'attended', reward: '0' },
  ],
}

function getReputationTier(score) {
  if (score >= 90) return { label: 'Elmas', color: '#60A5FA', tier: 'diamond' }
  if (score >= 75) return { label: 'Altın', color: '#FBBF24', tier: 'gold' }
  if (score >= 50) return { label: 'Gümüş', color: '#94A3B8', tier: 'silver' }
  return { label: 'Bronz', color: '#D97706', tier: 'bronze' }
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })
}

/* ===== Reputation Ring ===== */
function ReputationRing({ score }) {
  const tier = getReputationTier(score)
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="8" />
        <circle
          cx="60" cy="60" r="54" fill="none"
          stroke={tier.color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
          style={{ filter: `drop-shadow(0 0 8px ${tier.color}60)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black text-text-primary">{score}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: tier.color }}>{tier.label}</span>
      </div>
    </div>
  )
}

/* ===== Main Component ===== */
export default function Profile({ onBack }) {
  const { account, shortAddress, balance } = useWeb3()
  const data = MOCK_PROFILE
  const tier = getReputationTier(data.reputationScore)
  const attendanceRate = Math.round((data.attendedEvents / data.totalEvents) * 100)

  return (
    <section className="relative min-h-screen pt-[72px] pb-20 px-6 lg:px-8" id="profile-section">
      {/* Background */}
      <div className="orb orb-blue w-[500px] h-[500px] -top-20 left-1/4 opacity-20" />
      <div className="orb orb-purple w-[300px] h-[300px] bottom-20 right-10 opacity-15" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8 mt-6"
          id="profile-back-btn"
        >
          <ArrowLeftIcon />
          Ana Sayfa
        </button>

        {/* ===== Profile Header Card ===== */}
        <div className="glass-card rounded-3xl p-8 mb-6 relative overflow-hidden" id="profile-header-card">
          {/* Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-base-blue via-purple-500 to-base-blue" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-base-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />

          <div className="relative flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-base-blue via-purple-500 to-indigo-600 p-[2px]">
                <div className="w-full h-full rounded-2xl bg-dark-800 flex items-center justify-center">
                  <span className="text-2xl font-black text-text-primary">
                    {shortAddress ? shortAddress.slice(0, 2) : '0x'}
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs" style={{ background: tier.color }}>
                {tier.tier === 'diamond' ? '💎' : tier.tier === 'gold' ? '⭐' : '🥈'}
              </div>
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-extrabold text-text-primary mb-1">Öğrenci Profili</h1>
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                <span className="text-sm font-mono text-text-secondary">{shortAddress || '0x0000...0000'}</span>
                {account && (
                  <a
                    href={`https://sepolia.basescan.org/address/${account}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base-blue-light hover:text-base-blue transition-colors"
                  >
                    <ExternalLinkIcon />
                  </a>
                )}
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-xs text-text-muted">
                <span>Katılım: {formatDate(data.joinDate)}</span>
                <span>•</span>
                <span>Sıralama: #{data.rank}/{data.totalParticipants}</span>
              </div>
            </div>

            {/* Balance */}
            <div className="px-5 py-3 rounded-2xl bg-dark-700/50 border border-border text-center">
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Base ETH Bakiye</p>
              <p className="text-xl font-bold text-base-blue-light">
                {balance ? parseFloat(balance).toFixed(4) : '0.0000'}
              </p>
            </div>
          </div>
        </div>

        {/* ===== Stats Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6" id="profile-stats">
          {/* Total Events */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-base-blue/15 flex items-center justify-center text-base-blue-light">
                <CalendarCheckIcon />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">Katılınan Etkinlik</p>
                <p className="text-2xl font-black text-text-primary">{data.attendedEvents}<span className="text-base text-text-muted font-normal">/{data.totalEvents}</span></p>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-dark-600 overflow-hidden">
              <div className="h-full rounded-full bg-base-blue transition-all duration-700" style={{ width: `${attendanceRate}%` }} />
            </div>
            <p className="text-[11px] text-text-muted mt-2">%{attendanceRate} katılım oranı</p>
          </div>

          {/* Rewards */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                <TrophyIcon />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">Kazanılan Ödüller</p>
                <p className="text-2xl font-black text-emerald-400">{data.rewardsEarned}</p>
              </div>
            </div>
            <p className="text-[11px] text-text-muted leading-relaxed">
              Katılmayanlardan dağıtılan stake havuzundan kazanılan toplam ödül miktarı.
            </p>
          </div>

          {/* Reputation Score */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${tier.color}20` }}>
                <div style={{ color: tier.color }}><ShieldCheckIcon /></div>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">Onchain İtibar</p>
                <p className="text-2xl font-black text-text-primary">{data.reputationScore}<span className="text-base font-normal text-text-muted">/100</span></p>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-dark-600 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${data.reputationScore}%`, background: tier.color }} />
            </div>
            <p className="text-[11px] mt-2" style={{ color: tier.color }}>{tier.label} Seviye</p>
          </div>
        </div>

        {/* ===== Reputation Detail + Achievements ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          {/* Reputation Ring */}
          <div className="glass-card rounded-2xl p-6" id="reputation-detail">
            <h3 className="text-base font-bold text-text-primary mb-6 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-base-blue" />
              Onchain İtibar Skoru
            </h3>
            <ReputationRing score={data.reputationScore} />
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Katılım Oranı</span>
                <span className="font-semibold text-text-primary">%{attendanceRate}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Zamanında Katılım</span>
                <span className="font-semibold text-text-primary">%94</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Topluluk Katkısı</span>
                <span className="font-semibold text-text-primary">%72</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Streak (Ardışık)</span>
                <span className="font-semibold text-amber-400">🔥 4 etkinlik</span>
              </div>
            </div>
            <div className="mt-5 p-3 rounded-xl bg-base-blue/[0.06] border border-base-blue/15 text-xs text-text-secondary leading-relaxed">
              İtibar skoru, katılım oranına, zamanında gelme alışkanlığına ve topluluk katkılarına göre on-chain olarak hesaplanır. Yüksek skor, daha fazla ödül hakkı sağlar.
            </div>
          </div>

          {/* Achievements */}
          <div className="glass-card rounded-2xl p-6" id="achievements-section">
            <h3 className="text-base font-bold text-text-primary mb-5 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-base-blue" />
              Rozetler
              <span className="ml-auto text-xs font-medium text-text-muted">
                {data.achievements.filter(a => a.earned).length}/{data.achievements.length}
              </span>
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {data.achievements.map((a) => (
                <div
                  key={a.id}
                  className={`p-3.5 rounded-xl border transition-all duration-200 ${
                    a.earned
                      ? 'bg-dark-700/50 border-base-blue/20 hover:border-base-blue/40'
                      : 'bg-dark-700/20 border-border opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="text-lg">{a.icon}</span>
                    <span className={`text-xs font-bold ${a.earned ? 'text-text-primary' : 'text-text-muted'}`}>{a.title}</span>
                  </div>
                  <p className="text-[10px] text-text-muted leading-relaxed">{a.desc}</p>
                  {a.earned && (
                    <div className="flex items-center gap-1 mt-2 text-emerald-400">
                      <StarIcon />
                      <span className="text-[10px] font-semibold">Kazanıldı</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== Event History ===== */}
        <div className="glass-card rounded-2xl p-6" id="event-history">
          <h3 className="text-base font-bold text-text-primary mb-5 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full bg-base-blue" />
            Etkinlik Geçmişi
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-sm" id="history-table">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-3 text-[11px] font-semibold text-text-muted uppercase tracking-wider">Etkinlik</th>
                  <th className="text-left py-3 px-3 text-[11px] font-semibold text-text-muted uppercase tracking-wider">Tarih</th>
                  <th className="text-left py-3 px-3 text-[11px] font-semibold text-text-muted uppercase tracking-wider">Stake</th>
                  <th className="text-left py-3 px-3 text-[11px] font-semibold text-text-muted uppercase tracking-wider">Durum</th>
                  <th className="text-right py-3 px-3 text-[11px] font-semibold text-text-muted uppercase tracking-wider">Ödül</th>
                </tr>
              </thead>
              <tbody>
                {data.history.map((item) => (
                  <tr key={item.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-3 font-medium text-text-primary">{item.title}</td>
                    <td className="py-3.5 px-3 text-text-secondary">{formatDate(item.date)}</td>
                    <td className="py-3.5 px-3 text-text-secondary">{item.stake}</td>
                    <td className="py-3.5 px-3">
                      {item.status === 'attended' ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
                          <CheckCircleIcon /> Katıldı
                        </span>
                      ) : item.status === 'missed' ? (
                        <span className="inline-flex items-center gap-1.5 text-rose-400 text-xs font-medium">
                          <XCircleIcon /> Katılmadı
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-medium">
                          <ClockIcon /> Bekliyor
                        </span>
                      )}
                    </td>
                    <td className={`py-3.5 px-3 text-right font-semibold ${
                      item.status === 'missed' ? 'text-rose-400' : parseFloat(item.reward) > 0 ? 'text-emerald-400' : 'text-text-muted'
                    }`}>
                      {item.status === 'missed' ? item.reward : item.reward === '0' ? '—' : `+${item.reward}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
