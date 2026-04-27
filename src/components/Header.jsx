import { useState, useRef, useEffect } from 'react'
import { useWeb3 } from '../context/Web3Context'

const WalletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4Z" />
  </svg>
)

const BaseLogo = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#0052FF"/>
    <path d="M16.0002 27.2002C22.1858 27.2002 27.2002 22.1858 27.2002 16.0002C27.2002 9.81459 22.1858 4.80019 16.0002 4.80019C10.0539 4.80019 5.18457 9.4421 4.82422 15.2994H20.4786V16.7009H4.82422C5.18457 22.5583 10.0539 27.2002 16.0002 27.2002Z" fill="white"/>
  </svg>
)

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

const LogOutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const SpinnerSmall = () => (
  <div className="w-4 h-4 border-2 border-white/25 border-t-white rounded-full animate-spin" />
)

function formatBalance(bal) {
  if (!bal) return '0.00'
  const num = parseFloat(bal)
  if (num < 0.0001 && num > 0) return '<0.0001'
  return num.toFixed(4)
}

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
)

export default function Header({ currentView, onNavigate }) {
  const {
    account,
    shortAddress,
    balance,
    walletName,
    isConnecting,
    isCorrectChain,
    error,
    connect,
    disconnect,
    switchToBase,
    xp,
    rank
  } = useWeb3()

  const [showDropdown, setShowDropdown] = useState(false)
  const [copied, setCopied] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleCopyAddress = async () => {
    if (!account) return
    await navigator.clipboard.writeText(account)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Calculate progress to next rank
  const getNextXP = (currentXP) => {
    if (currentXP < 200) return 200
    if (currentXP < 500) return 500
    if (currentXP < 1000) return 1000
    if (currentXP < 2000) return 2000
    return currentXP
  }

  const nextXP = getNextXP(xp)
  const xpProgress = xp >= 2000 ? 100 : (xp / nextXP) * 100

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass" id="main-header">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo & Brand */}
          <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group" id="header-logo">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-base-blue/20 blur-lg group-hover:bg-base-blue/40 transition-all duration-500" />
              <div className="relative pulse-glow rounded-full">
                <BaseLogo />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-text-primary group-hover:text-base-blue transition-colors duration-300">
                Base-Camp
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-muted">
                Student Track
              </span>
            </div>
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1.5" id="main-nav">
            {[
              { label: 'Etkinlikler', href: '#events-section' },
              { label: 'Görevler', href: '#görevler' },
              { label: 'Liderlik', href: '#liderlik-tablosu' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  if (currentView !== 'home') onNavigate('home')
                  setTimeout(() => {
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
                  }, currentView !== 'home' ? 100 : 0)
                }}
                className="px-4 py-2 text-[14px] font-medium text-text-secondary hover:text-text-primary rounded-xl hover:bg-white/[0.05] transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* XP & Rank (Central) */}
          {account && (
            <div className="hidden lg:flex flex-col items-center gap-1 min-w-[180px] px-6 border-l border-r border-border">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${rank.bg} ${rank.color} ${rank.border}`}>
                  {rank.icon} {rank.name}
                </span>
                <span className="text-[11px] font-bold text-text-primary">{xp} <span className="text-text-muted">/ {nextXP} XP</span></span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-dark-700 overflow-hidden border border-white/5 shadow-inner">
                <div 
                  className="h-full rounded-full transition-all duration-1000 ease-out relative"
                  style={{ 
                    width: `${xpProgress}%`,
                    background: `linear-gradient(90deg, #0052FF, #8B5CF6)`,
                    boxShadow: '0 0 10px rgba(0, 82, 255, 0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>
            </div>
          )}

          {/* Wallet Section */}
          <div className="relative" ref={dropdownRef}>
            {!account ? (
              /* ---- Not Connected ---- */
              <button
                className="btn-connect"
                id="connect-wallet-btn"
                onClick={connect}
                disabled={isConnecting}
              >
                <span>
                  {isConnecting ? <SpinnerSmall /> : <WalletIcon />}
                  {isConnecting ? 'Bağlanıyor...' : 'Connect Wallet'}
                </span>
              </button>
            ) : (
              /* ---- Connected ---- */
              <button
                className="flex items-center gap-3 px-4 py-2 rounded-xl border border-border hover:border-border-hover bg-surface hover:bg-surface-hover transition-all duration-200"
                onClick={() => setShowDropdown(!showDropdown)}
                id="wallet-info-btn"
              >
                {/* Balance */}
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-base-blue/10">
                  <div className="w-2 h-2 rounded-full bg-base-blue" />
                  <span className="text-xs font-bold text-base-blue-light">
                    {formatBalance(balance)} ETH
                  </span>
                </div>

                {/* Address */}
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-base-blue to-purple-500 flex-shrink-0" />
                  <span className="text-sm font-semibold text-text-primary">
                    {shortAddress}
                  </span>
                </div>

                <ChevronDownIcon />
              </button>
            )}

            {/* ---- Dropdown Menu ---- */}
            {showDropdown && account && (
              <div
                className="absolute right-0 top-full mt-2 w-72 rounded-2xl overflow-hidden border border-border shadow-2xl"
                style={{
                  background: 'linear-gradient(180deg, #1A1D28 0%, #12141C 100%)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(0,82,255,0.08)',
                }}
                id="wallet-dropdown"
              >
                {/* Wallet Info Header */}
                <div className="p-4 border-b border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-base-blue to-purple-500" />
                    <div>
                      <p className="text-sm font-bold text-text-primary">{shortAddress}</p>
                      <p className="text-[11px] text-text-muted">{walletName}</p>
                    </div>
                  </div>

                  {/* Balance Display */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-dark-700/60 border border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-base-blue/15 flex items-center justify-center">
                        <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
                          <circle cx="16" cy="16" r="16" fill="#0052FF"/>
                          <path d="M16 27.2C22.19 27.2 27.2 22.19 27.2 16C27.2 9.81 22.19 4.8 16 4.8C10.05 4.8 5.18 9.44 4.82 15.3H20.48V16.7H4.82C5.18 22.56 10.05 27.2 16 27.2Z" fill="white"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">Base ETH</p>
                        <p className="text-sm font-bold text-text-primary">{formatBalance(balance)}</p>
                      </div>
                    </div>
                    {!isCorrectChain && (
                      <button
                        onClick={switchToBase}
                        className="text-[10px] font-semibold text-amber-400 hover:text-amber-300 px-2 py-1 rounded-lg bg-amber-400/10 hover:bg-amber-400/15 transition-colors"
                      >
                        Ağ Değiştir
                      </button>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-2">
                  <button
                    onClick={handleCopyAddress}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.04] transition-all duration-200"
                    id="copy-address-btn"
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    {copied ? 'Kopyalandı!' : 'Adresi Kopyala'}
                  </button>
                  <button
                    onClick={() => {
                      disconnect()
                      setShowDropdown(false)
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/[0.06] transition-all duration-200"
                    id="disconnect-btn"
                  >
                    <LogOutIcon />
                    Bağlantıyı Kes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Error Toast */}
      {error && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/25 text-sm text-rose-400 backdrop-blur-md animate-fadeInUp whitespace-nowrap">
          {error}
        </div>
      )}

      {/* Bottom border gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-base-blue/30 to-transparent" />
    </header>
  )
}

