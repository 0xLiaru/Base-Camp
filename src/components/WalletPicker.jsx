import { useWeb3 } from '../context/Web3Context'

/* ===== Known wallet metadata (for install links & fallback icons) ===== */
const WALLET_META = {
  'io.metamask': { name: 'MetaMask', fallbackIcon: '🦊', installUrl: 'https://metamask.io/download/', desc: 'En popüler Web3 cüzdanı' },
  'io.rabby': { name: 'Rabby Wallet', fallbackIcon: '🐰', installUrl: 'https://rabby.io/', desc: 'Gelişmiş DeFi cüzdanı' },
  'com.coinbase.wallet': { name: 'Coinbase Wallet', fallbackIcon: '🔵', installUrl: 'https://www.coinbase.com/wallet', desc: 'Coinbase tarafından' },
  // Legacy IDs from our detection
  'metamask': { name: 'MetaMask', fallbackIcon: '🦊', installUrl: 'https://metamask.io/download/', desc: 'En popüler Web3 cüzdanı' },
  'rabby': { name: 'Rabby Wallet', fallbackIcon: '🐰', installUrl: 'https://rabby.io/', desc: 'Gelişmiş DeFi cüzdanı' },
  'coinbase': { name: 'Coinbase Wallet', fallbackIcon: '🔵', installUrl: 'https://www.coinbase.com/wallet', desc: 'Coinbase tarafından' },
  'generic': { name: 'Browser Wallet', fallbackIcon: '🌐', installUrl: '#', desc: 'Tarayıcı cüzdanı' },
}

/* ===== Static list of wallets to always display ===== */
const STATIC_WALLETS = [
  { rdns: 'io.metamask', name: 'MetaMask', icon: '🦊', desc: 'En popüler Web3 cüzdanı', installUrl: 'https://metamask.io/download/' },
  { rdns: 'io.rabby', name: 'Rabby Wallet', icon: '🐰', desc: 'Gelişmiş multi-chain DeFi cüzdanı', installUrl: 'https://rabby.io/' },
  { rdns: 'com.coinbase.wallet', name: 'Coinbase Wallet', icon: '🔵', desc: 'Coinbase tarafından desteklenen cüzdan', installUrl: 'https://www.coinbase.com/wallet' },
]

export default function WalletPicker() {
  const { showWalletPicker, closeWalletPicker, connectWallet, discoveredWallets, isConnecting } = useWeb3()

  if (!showWalletPicker) return null

  // Build a map of discovered wallets by rdns or id
  const discoveredMap = new Map()
  for (const w of discoveredWallets) {
    discoveredMap.set(w.id, w)
  }

  const handleSelect = (staticWallet) => {
    // Try to find the matching discovered provider
    // Check by rdns first, then legacy id mappings
    const match =
      discoveredMap.get(staticWallet.rdns) ||
      discoveredMap.get(staticWallet.rdns.split('.').pop()) || // e.g. "metamask" from "io.metamask"
      // Also search by name similarity
      discoveredWallets.find((w) => w.name.toLowerCase().includes(staticWallet.name.toLowerCase().split(' ')[0]))

    if (match) {
      connectWallet(match)
    } else {
      // Wallet not installed — open install page
      window.open(staticWallet.installUrl, '_blank')
    }
  }

  const isInstalled = (staticWallet) => {
    return (
      discoveredMap.has(staticWallet.rdns) ||
      discoveredMap.has(staticWallet.rdns.split('.').pop()) ||
      discoveredWallets.some((w) => w.name.toLowerCase().includes(staticWallet.name.toLowerCase().split(' ')[0]))
    )
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" id="wallet-picker-overlay">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={closeWalletPicker} />

      {/* Modal */}
      <div
        className="relative w-full max-w-md rounded-3xl overflow-hidden border border-border"
        style={{
          background: 'linear-gradient(180deg, #191C27 0%, #10121A 100%)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 80px rgba(0,82,255,0.08)',
        }}
        id="wallet-picker-modal"
      >
        {/* Top gradient accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-base-blue/40 via-base-blue to-base-blue/40" />

        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-extrabold text-text-primary">Cüzdan Bağla</h2>
            <button
              onClick={closeWalletPicker}
              className="p-2.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-white/[0.06] transition-all duration-200"
              id="picker-close-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" /><path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm text-text-secondary mb-7">Base ağına bağlanmak için cüzdanını seç</p>

          {/* Wallet List */}
          <div className="space-y-3">
            {STATIC_WALLETS.map((wallet) => {
              const installed = isInstalled(wallet)
              // Try to get real icon from EIP-6963 discovery
              const discovered = discoveredMap.get(wallet.rdns)
              const iconSrc = discovered?.icon // data:image URI from extension

              return (
                <button
                  key={wallet.rdns}
                  onClick={() => handleSelect(wallet)}
                  disabled={isConnecting}
                  className={`
                    w-full flex items-center gap-5 px-5 py-5 rounded-2xl border transition-all duration-200 group
                    disabled:opacity-50 disabled:cursor-wait
                    ${installed
                      ? 'border-border bg-dark-700/40 hover:bg-dark-700/70 hover:border-base-blue/30 hover:shadow-[0_0_30px_rgba(0,82,255,0.08)]'
                      : 'border-border/50 bg-dark-800/30 hover:bg-dark-700/30 hover:border-border'
                    }
                  `}
                  id={`wallet-option-${wallet.rdns}`}
                >
                  {/* Icon */}
                  <div className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105
                    ${installed ? 'bg-dark-600/80' : 'bg-dark-700/40'}
                  `}>
                    {iconSrc ? (
                      <img src={iconSrc} alt={wallet.name} className="w-9 h-9 rounded-lg" />
                    ) : (
                      <span className="text-3xl">{wallet.icon}</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="text-left flex-1 min-w-0">
                    <p className={`text-base font-bold transition-colors duration-200 ${
                      installed ? 'text-text-primary group-hover:text-base-blue-light' : 'text-text-muted'
                    }`}>
                      {wallet.name}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5 truncate">{wallet.desc}</p>
                  </div>

                  {/* Status Badge */}
                  {installed ? (
                    <div className="flex-shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      <span className="text-xs font-bold text-emerald-400">Algılandı</span>
                    </div>
                  ) : (
                    <div className="flex-shrink-0 px-3.5 py-2 rounded-xl bg-dark-600/50 border border-border">
                      <span className="text-xs font-semibold text-text-muted">Yükle ↗</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Discovered count */}
          {discoveredWallets.length > 0 && (
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-text-muted">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>
              </svg>
              <span>{discoveredWallets.length} cüzdan algılandı</span>
            </div>
          )}

          {/* Divider */}
          <div className="my-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Footer */}
          <div className="text-center">
            <p className="text-xs text-text-muted leading-relaxed">
              Bağlanarak <span className="text-base-blue-light font-medium">Base Sepolia</span> ağına otomatik geçiş yapılır.
            </p>
            <p className="text-[10px] text-text-muted/60 mt-1">
              EIP-6963 ile güvenli cüzdan algılama
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
