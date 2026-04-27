import { useState, useEffect } from 'react'
import { useWeb3 } from '../context/Web3Context'
import { parseEther } from 'ethers'

/* ===== Icons ===== */
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>
)

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2v4" /><path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </svg>
)

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const CoinsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="6" />
    <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
    <path d="M7 6h1v4" />
    <path d="m16.71 13.88.7.71-2.82 2.82" />
  </svg>
)

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  </svg>
)

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" /><path d="M12 8h.01" />
  </svg>
)

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
  </svg>
)

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="m9 11 3 3L22 4" />
  </svg>
)

const ZapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  </svg>
)

/* ===== Location Data (extended mock) ===== */
const EVENT_LOCATIONS = {
  1: { venue: 'Çomuchain Hub', city: 'İstanbul, Kadıköy', address: 'Moda Cad. No:42, Blockchain Center' },
  2: { venue: 'Base HQ Virtual', city: 'Online — Zoom', address: 'Link etkinlik günü paylaşılacak' },
  3: { venue: 'Çanakkale Teknopark', city: 'Çanakkale, Merkez', address: 'Sarıcaeli Köyü, Çanakkale Teknoloji Geliştirme Bölgesi' },
  4: { venue: 'Ankara Web3 Space', city: 'Ankara, Çankaya', address: 'Kızılay Meydanı, Kripto Merkez Kat:3' },
}

const EVENT_DETAILS = {
  1: {
    fullDescription: 'Çomuchain topluluğu tarafından düzenlenen bu Web3 buluşmasında, Base ekosisteminde DApp geliştirmenin temellerini öğreneceksin. Solidity ile akıllı sözleşme yazımı, test süreçleri ve Base mainnet\'e deploy etme adımları uygulamalı olarak gösterilecek. Katılımcılar kendi mini-projelerini oluşturma fırsatı bulacak.',
    agenda: ['Smart Contract Temelleri', 'Base Network Entegrasyonu', 'Hands-on Workshop', 'Networking & Soru-Cevap'],
    rewards: ['Katılım NFT\'si', 'Stake iadesi', 'Başarı sertifikası'],
  },
  2: {
    fullDescription: 'NFT sanat dünyasına adım at! Bu hackathon\'da, Base ağı üzerinde kendi NFT koleksiyonunu tasarlayıp mint edeceksin. Jüri tarafından en yaratıcı ve teknik açıdan güçlü projeler ödüllendirilecek. Bireysel veya 3 kişilik takımlarla katılım mümkün.',
    agenda: ['Proje Briefing', 'Geliştirme Süreci (6 saat)', 'Demo & Sunum', 'Jüri Değerlendirmesi'],
    rewards: ['1. — 3 ETH', '2. — 1.5 ETH', '3. — 0.5 ETH', 'Tüm katılımcılara NFT'],
  },
  3: {
    fullDescription: 'Monad ekosistemi Çanakkale\'ye geliyor! Yüksek performanslı paralel execution dünyasını keşfet. Bu hackathon\'da katılımcılar Monad üzerinde ölçeklenebilir DApp\'ler geliştirerek büyük ödül havuzundan pay alma şansı yakalayacak. Çanakkale\'nin ilham verici atmosferinde mentorlar eşliğinde 48 saatlik kesintisiz geliştirme maratonu seni bekliyor.',
    agenda: ['Açılış & Monad Sunumu', 'Geliştirme Süreci (48 Saat)', 'Proje Sunumları', 'Ödül Töreni'],
    rewards: ['10.000$ Ödül Havuzu', 'Monad Alpha Erişimi', 'Özel Monad Swag Pack'],
  },
  4: {
    fullDescription: 'DAO (Decentralized Autonomous Organization) yapılarını öğren ve kendi yönetişim teklifini oluştur. Bu challenge\'da, DAO karar alma mekanizmalarını, oylama süreçlerini ve treasury yönetimini pratik olarak deneyimleyeceksin.',
    agenda: ['DAO Yapıları & Modeller', 'Governance Token Mekaniği', 'Proposal Yazma Atölyesi', 'Mock Oylama Simülasyonu'],
    rewards: ['DAO üyelik NFT\'si', 'Governance token airdrop', 'Stake iadesi'],
  },
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

const TAG_COLORS = {
  blue: { bg: 'bg-base-blue/15', text: 'text-base-blue-light', border: 'border-base-blue/25', accent: '#0052FF' },
  purple: { bg: 'bg-purple-500/15', text: 'text-purple-400', border: 'border-purple-500/25', accent: '#8B5CF6' },
  green: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/25', accent: '#10B981' },
  orange: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/25', accent: '#F59E0B' },
}

export default function EventDetail({ event, onClose }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isStaking, setIsStaking] = useState(false)
  const [stakeSuccess, setStakeSuccess] = useState(false)
  const [txHash, setTxHash] = useState(null)
  
  const { sendStakeTransaction, account } = useWeb3()

  const location = EVENT_LOCATIONS[event.id]
  const details = EVENT_DETAILS[event.id]
  const tagStyle = TAG_COLORS[event.tagColor]
  const fillPct = (event.participants.current / event.participants.max) * 100

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true))
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(onClose, 300)
  }

  const handleStake = async () => {
    if (!account) {
      alert('Lütfen önce cüzdanınızı bağlayın.')
      return
    }

    setIsStaking(true)
    try {
      // Use the numeric stakeAmount from event object (default to 0.001 ETH if missing)
      const amount = event.stakeAmount || parseEther('0.001').toString()
      const tx = await sendStakeTransaction(amount)
      setTxHash(tx.hash)
      
      // Wait for confirmation
      await tx.wait()
      
      setIsStaking(false)
      setStakeSuccess(true)
    } catch (err) {
      console.error('Stake error:', err)
      setIsStaking(false)
      alert('İşlem başarısız oldu veya reddedildi: ' + (err.message || 'Bilinmeyen hata'))
    }
  }

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-start justify-center transition-all duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      id="event-detail-overlay"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-2xl mx-4 mt-8 mb-8 max-h-[calc(100vh-4rem)] overflow-y-auto rounded-3xl transition-all duration-500 ease-out ${
          isVisible ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'
        }`}
        style={{
          background: 'linear-gradient(180deg, #151821 0%, #0F1117 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: `0 0 80px ${tagStyle.accent}15, 0 25px 50px rgba(0,0,0,0.5)`,
        }}
        id="event-detail-modal"
      >
        {/* Top accent bar */}
        <div
          className="h-1 w-full rounded-t-3xl"
          style={{ background: `linear-gradient(90deg, transparent, ${tagStyle.accent}, transparent)` }}
        />

        {/* Header */}
        <div className="px-8 pt-6 pb-4 flex items-start justify-between">
          <button
            onClick={handleClose}
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
            id="detail-back-btn"
          >
            <ArrowLeftIcon />
            <span>Geri Dön</span>
          </button>
          <button
            onClick={handleClose}
            className="p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-white/[0.05] transition-all duration-200"
            id="detail-close-btn"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div className="px-8 pb-8">
          {/* Tag & Title */}
          <div className="mb-6">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider border mb-4 ${tagStyle.bg} ${tagStyle.text} ${tagStyle.border}`}>
              {event.tag}
            </span>
            <h2 className="text-3xl font-extrabold text-text-primary leading-tight mb-2" id="detail-title">
              {event.title}
            </h2>
          </div>

          {/* Info Cards Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {/* Date */}
            <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-dark-700/50 border border-border">
              <div className="flex items-center gap-1.5 text-text-muted">
                <CalendarIcon />
                <span className="text-[10px] font-semibold uppercase tracking-wider">Tarih</span>
              </div>
              <span className="text-sm font-semibold text-text-primary">{formatDate(event.date)}</span>
            </div>

            {/* Time */}
            <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-dark-700/50 border border-border">
              <div className="flex items-center gap-1.5 text-text-muted">
                <ClockIcon />
                <span className="text-[10px] font-semibold uppercase tracking-wider">Saat</span>
              </div>
              <span className="text-sm font-semibold text-text-primary">{event.time}</span>
            </div>

            {/* Stake */}
            <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-dark-700/50 border border-border">
              <div className="flex items-center gap-1.5 text-text-muted">
                <CoinsIcon />
                <span className="text-[10px] font-semibold uppercase tracking-wider">Stake</span>
              </div>
              <span className="text-sm font-bold text-base-blue-light">{event.stake}</span>
            </div>

            {/* Participants */}
            <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-dark-700/50 border border-border">
              <div className="flex items-center gap-1.5 text-text-muted">
                <UsersIcon />
                <span className="text-[10px] font-semibold uppercase tracking-wider">Katılımcı</span>
              </div>
              <span className="text-sm font-semibold text-text-primary">
                {event.participants.current}<span className="text-text-muted">/{event.participants.max}</span>
              </span>
            </div>
          </div>

          {/* Participant Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-text-muted">Doluluk Oranı</span>
              <span className="text-xs font-semibold text-text-secondary">{Math.round(fillPct)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-dark-600 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${fillPct}%`,
                  background: `linear-gradient(90deg, ${tagStyle.accent}, ${tagStyle.accent}CC)`,
                }}
              />
            </div>
          </div>

          {/* Location */}
          <div className="glass-card rounded-2xl p-5 mb-6" id="detail-location">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-base-blue/10">
                <MapPinIcon />
              </div>
              <div>
                <h4 className="text-sm font-bold text-text-primary">{location.venue}</h4>
                <p className="text-xs text-text-secondary">{location.city}</p>
              </div>
            </div>
            <p className="text-sm text-text-muted pl-11">{location.address}</p>
          </div>

          {/* Description */}
          <div className="mb-6" id="detail-description">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-base-blue" />
              Etkinlik Hakkında
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {details.fullDescription}
            </p>
          </div>

          {/* Agenda */}
          <div className="mb-6">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-base-blue" />
              Program
            </h3>
            <div className="space-y-2">
              {details.agenda.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-dark-700/30 border border-border">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-base-blue/10 text-base-blue-light text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-sm text-text-secondary">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rewards */}
          <div className="mb-8">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-base-blue" />
              Ödüller
            </h3>
            <div className="flex flex-wrap gap-2">
              {details.rewards.map((reward, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                >
                  <CheckCircleIcon />
                  {reward}
                </span>
              ))}
            </div>
          </div>

          {/* ===== Stake & Register CTA ===== */}
          <div className="relative" id="detail-stake-section">
            {/* Glow behind button */}
            <div className="absolute -inset-2 rounded-3xl bg-base-blue/10 blur-2xl pointer-events-none" />

            <div className="relative glass-card rounded-2xl p-6 border-base-blue/15">
              {/* Stake summary */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-base-blue/15">
                    <ShieldIcon />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">Stake Miktarı</p>
                    <p className="text-xs text-text-muted">Katılım garantisi olarak</p>
                  </div>
                </div>
                <span className="text-2xl font-black text-base-blue-light">{event.stake}</span>
              </div>

              {/* CTA Button — Antigravity Style */}
              {!stakeSuccess ? (
                <button
                  onClick={handleStake}
                  disabled={isStaking}
                  className="antigravity-btn w-full group"
                  id="stake-register-btn"
                >
                  <span className="antigravity-btn-bg" />
                  <span className="antigravity-btn-glow" />
                  <span className="antigravity-btn-content">
                    {isStaking ? (
                      <>
                        <span className="antigravity-spinner" />
                        İşlem Onaylanıyor...
                      </>
                    ) : (
                      <>
                        <ZapIcon />
                        Stake Et ve Kayıt Ol
                      </>
                    )}
                  </span>
                </button>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="w-full py-4 px-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center gap-3 text-emerald-400 font-semibold">
                    <CheckCircleIcon />
                    Başarıyla Kayıt Oldun!
                  </div>
                  {txHash && (
                    <a 
                      href={`https://sepolia.basescan.org/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center text-[10px] text-text-muted hover:text-base-blue-light underline transition-colors"
                    >
                      İşlemi Görüntüle (Basescan) ↗
                    </a>
                  )}
                </div>
              )}

              {/* Warning Notice */}
              <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/[0.06] border border-amber-500/15" id="stake-warning">
                <div className="flex-shrink-0 mt-0.5 text-amber-400">
                  <InfoIcon />
                </div>
                <p className="text-xs leading-relaxed text-amber-200/80">
                  <span className="font-semibold text-amber-400">Önemli: </span>
                  Etkinliğe katılım sağladığında stake ettiğin miktar iade edilir, katılmazsan havuza devredilir.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom safe area */}
        <div className="h-2" />
      </div>
    </div>
  )
}
