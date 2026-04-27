const LEADERBOARD = [
  { rank: 1, name: 'cryptoStudent.eth', address: '0x1a2B...9f4E', score: 2450, events: 12, badge: '💎' },
  { rank: 2, name: 'baseBuilder.eth', address: '0x3c4D...7a2B', score: 2180, events: 11, badge: '💎' },
  { rank: 3, name: 'web3Explorer', address: '0x5e6F...3c8D', score: 1920, events: 10, badge: '⭐' },
  { rank: 4, name: 'defiMaster42', address: '0x7a8B...1d6E', score: 1750, events: 9, badge: '⭐' },
  { rank: 5, name: 'nftArtisan', address: '0x9c0D...5f2A', score: 1580, events: 8, badge: '⭐' },
  { rank: 6, name: 'chainDev', address: '0xBe2F...8a4C', score: 1340, events: 7, badge: '🥈' },
  { rank: 7, name: 'solidityCoder', address: '0xDa4E...2b6F', score: 1120, events: 6, badge: '🥈' },
  { rank: 8, name: 'daoVoter', address: '0xFc6A...4d8E', score: 980, events: 5, badge: '🥈' },
  { rank: 9, name: 'tokenHolder', address: '0x1b8C...6e0A', score: 820, events: 4, badge: '🥉' },
  { rank: 10, name: 'baseNewbie', address: '0x3d0E...8f2C', score: 650, events: 3, badge: '🥉' },
]

function RankBadge({ rank }) {
  if (rank === 1) return <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center text-2xl">🥇</div>
  if (rank === 2) return <div className="w-12 h-12 rounded-xl bg-gray-400/15 flex items-center justify-center text-2xl">🥈</div>
  if (rank === 3) return <div className="w-12 h-12 rounded-xl bg-amber-700/15 flex items-center justify-center text-2xl">🥉</div>
  return <div className="w-12 h-12 rounded-xl bg-dark-600 flex items-center justify-center text-lg font-black text-text-muted">#{rank}</div>
}

export default function LeaderboardSection() {
  return (
    <section className="relative py-[10rem] px-6 lg:px-8" id="liderlik-tablosu">
      <div className="orb orb-blue w-[500px] h-[500px] bottom-0 right-0 opacity-15" />

      <div className="relative z-10 max-w-[1480px] mx-auto">
        {/* Header */}
        <div className="text-center mb-[6rem]">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-sm font-semibold text-amber-400 uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Sıralama
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-5">
            Liderlik Tablosu
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            En aktif öğrenciler burada. Etkinliklere katıl, görevleri tamamla ve sıralamada yüksel.
          </p>
        </div>

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[60px_1fr_120px_100px_80px] gap-4 px-7 py-5 border-b border-border bg-dark-700/30">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Sıra</span>
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Öğrenci</span>
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider text-center">İtibar Skoru</span>
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider text-center">Etkinlik</span>
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider text-center">Rozet</span>
          </div>

          {/* Rows */}
          {LEADERBOARD.map((user, i) => (
            <div
              key={user.rank}
              className={`grid grid-cols-[60px_1fr_120px_100px_80px] gap-4 px-7 py-5 items-center border-b border-border/40 transition-colors duration-200 hover:bg-white/[0.02] ${
                i < 3 ? 'bg-amber-500/[0.02]' : ''
              }`}
            >
              <RankBadge rank={user.rank} />

              <div>
                <p className="text-base font-bold text-text-primary">{user.name}</p>
                <p className="text-sm text-text-muted font-mono">{user.address}</p>
              </div>

              <div className="text-center">
                <span className="text-lg font-extrabold text-base-blue-light">{user.score.toLocaleString()}</span>
              </div>

              <div className="text-center">
                <span className="text-base font-semibold text-text-secondary">{user.events}</span>
              </div>

              <div className="text-center text-xl">{user.badge}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
