const BaseLogo = () => (
  <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="16" fill="#0052FF"/>
    <path d="M16 27.2C22.19 27.2 27.2 22.19 27.2 16C27.2 9.81 22.19 4.8 16 4.8C10.05 4.8 5.18 9.44 4.82 15.3H20.48V16.7H4.82C5.18 22.56 10.05 27.2 16 27.2Z" fill="white"/>
  </svg>
)

const features = [
  { icon: '🔗', title: 'On-Chain Doğrulama', desc: 'Tüm katılım verileri Base ağında doğrulanır ve kalıcı olarak saklanır.' },
  { icon: '💰', title: 'Stake Mekanizması', desc: 'Etkinliklere stake yaparak katılırsın. Gelirsen iade, gelmezsen havuza aktarılır.' },
  { icon: '🏆', title: 'İtibar Sistemi', desc: 'Katılım oranına göre onchain itibar skoru kazanırsın. Yüksek skor = daha fazla fırsat.' },
  { icon: '📜', title: 'Dijital Sertifika', desc: 'Tamamlanan etkinlikler için NFT tabanlı sertifikalar verilir.' },
]

export default function AboutSection() {
  return (
    <section className="relative py-[10rem] px-6 lg:px-8" id="hakkında">
      <div className="orb orb-blue w-[400px] h-[400px] top-20 left-1/3 opacity-10" />

      <div className="relative z-10 max-w-[1480px] mx-auto">
        {/* Header */}
        <div className="text-center mb-[6rem]">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-base-blue/10 border border-base-blue/20 text-sm font-semibold text-base-blue-light uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-base-blue" />
            Hakkında
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-5">
            Base-Camp Nedir?
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Base-Camp, Base Batches Student Track programı kapsamında öğrencilerin Web3 etkinliklerine katılmasını,
            görevleri tamamlamasını ve onchain ödüller kazanmasını sağlayan merkeziyetsiz bir platformdur.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {features.map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-8 flex gap-5">
              <div className="w-14 h-14 rounded-2xl bg-base-blue/10 flex items-center justify-center text-2xl flex-shrink-0">
                {f.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{f.title}</h3>
                <p className="text-base text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="glass-card rounded-2xl p-10 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <BaseLogo />
            <div className="text-left">
              <h3 className="text-2xl font-extrabold text-text-primary">Built on Base</h3>
              <p className="text-base text-text-secondary">Coinbase'in L2 çözümü üzerinde inşa edildi</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['React', 'Vite', 'Tailwind CSS', 'Ethers.js', 'Solidity', 'Base Sepolia'].map((t) => (
              <span key={t} className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-dark-700/60 border border-border text-text-secondary">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border text-center">
          <p className="text-sm text-text-muted">
            © 2026 Base-Camp · Base Batches Student Track · Powered by Coinbase
          </p>
        </div>
      </div>
    </section>
  )
}
