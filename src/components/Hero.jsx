const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const RocketIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
)

const TrophyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
)

export default function Hero() {
  const stats = [
    { icon: <StarIcon />, value: '250+', label: 'Aktif Öğrenci' },
    { icon: <RocketIcon />, value: '42', label: 'Etkinlik' },
    { icon: <TrophyIcon />, value: '18 ETH', label: 'Toplam Ödül' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-[80px] overflow-hidden bg-grid" id="hero-section">
      {/* Background Orbs */}
      <div className="orb orb-blue w-[500px] h-[500px] -top-20 -left-40 animate-float" />
      <div className="orb orb-purple w-[400px] h-[400px] top-1/3 -right-32" style={{ animationDelay: '1.5s', animationDuration: '5s' }} />
      <div className="orb orb-blue w-[300px] h-[300px] bottom-10 left-1/4" style={{ animationDelay: '3s', animationDuration: '6s' }} />

      <div className="relative z-10 max-w-[1480px] mx-auto px-8 lg:px-12 text-center">
        {/* Badge */}
        <div className="fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-base-blue/10 border border-base-blue/20 mb-10" id="hero-badge">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-base-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-base-blue"></span>
          </span>
          <span className="text-sm font-medium text-base-blue-light">Base Batches Student Track — Sezon 1 Aktif</span>
        </div>

        {/* Main Heading */}
        <h1 className="fade-in-up-delay-1 text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.2] tracking-tight mb-8" id="hero-title">
          <span className="text-text-primary">Öğrenci Etkinlikleri:</span>
          <br />
          <span className="shimmer-text">Katıl ve Kazan</span>
        </h1>

        {/* Subtitle */}
        <p className="fade-in-up-delay-2 max-w-2xl mx-auto text-lg sm:text-xl text-text-secondary leading-[2] mb-[5rem]" id="hero-subtitle">
          Base ekosisteminde <span className="text-base-blue-light font-semibold">Web3</span> etkinliklerine katıl, 
          görevleri tamamla ve <span className="text-base-blue-light font-semibold">on-chain</span> ödüller kazan.
          Blockchain geleceğini birlikte inşa edelim.
        </p>

        {/* CTA Buttons */}
        <div className="fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-6 mb-[6rem]" id="hero-cta">
          <button
            className="btn-connect text-base px-8 py-3.5 glow-blue-strong"
            id="hero-explore-btn"
            onClick={() => document.getElementById('events-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>
              <RocketIcon />
              Etkinlikleri Keşfet
            </span>
          </button>
          <button
            className="px-8 py-3.5 rounded-xl text-base font-semibold text-text-secondary border border-border hover:border-border-hover hover:text-text-primary hover:bg-white/[0.03] transition-all duration-300"
            id="hero-learn-btn"
            onClick={() => document.getElementById('hakkında')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Nasıl Çalışır?
          </button>
        </div>

        {/* Stats */}
        <div className="fade-in-up-delay-3 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto pb-[5rem]" id="hero-stats">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-8 flex flex-col items-center gap-4"
              style={{ animationDelay: `${0.5 + i * 0.1}s` }}
            >
              <div className="text-base-blue">{stat.icon}</div>
              <span className="text-3xl font-extrabold text-text-primary">{stat.value}</span>
              <span className="text-sm font-semibold text-text-muted uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  )
}
