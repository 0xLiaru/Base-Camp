import { useState } from 'react'
import { useWeb3 } from '../context/Web3Context'

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>
  </svg>
)

const LockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
  </svg>
)

const TASKS = [
  { 
    id: 1, 
    title: 'Base Cüzdan Kurulumu', 
    desc: 'MetaMask veya Coinbase Wallet ile Base ağına bağlan.', 
    xp: 50, 
    status: 'completed',
    url: 'https://www.base.org/ecosystem'
  },
  { 
    id: 2, 
    title: 'İlk Etkinliğe Katıl', 
    desc: 'Herhangi bir etkinliğe stake yaparak kaydol.', 
    xp: 100, 
    status: 'completed',
    url: '#events-section'
  },
  { 
    id: 3, 
    title: 'NFT Mint Et', 
    desc: 'Base ağında (Zora) ilk NFT koleksiyonunu mint et.', 
    xp: 150, 
    status: 'active',
    url: 'https://zora.co/collect/base'
  },
  { 
    id: 4, 
    title: 'DeFi Swap Yap', 
    desc: 'Uniswap üzerinde ilk token swap işlemini gerçekleştir.', 
    xp: 120, 
    status: 'active',
    url: 'https://app.uniswap.org/#/swap?chain=base'
  },
  { 
    id: 5, 
    title: 'Smart Contract Deploy', 
    desc: 'Thirdweb kullanarak Base Sepolia üzerinde bir kontrat yayınla.', 
    xp: 250, 
    status: 'locked',
    url: 'https://thirdweb.com/dashboard/contracts/deploy'
  },
  { 
    id: 6, 
    title: 'DAO Oylama', 
    desc: 'Snapshot üzerinde bir DAO teklifinde oy kullan.', 
    xp: 200, 
    status: 'locked',
    url: 'https://snapshot.org/#/'
  },
]

export default function TasksSection() {
  const [taskStates, setTaskStates] = useState(
    TASKS.reduce((acc, task) => ({ ...acc, [task.id]: task.status }), {})
  )
  const [loadingTaskId, setLoadingTaskId] = useState(null)
  const { addXP } = useWeb3()

  const handleStartTask = (task) => {
    if (task.url.startsWith('#')) {
      document.querySelector(task.url)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.open(task.url, '_blank')
      if (taskStates[task.id] === 'active') {
        setTaskStates(prev => ({ ...prev, [task.id]: 'verifying' }))
      }
    }
  }

  const handleVerify = (task) => {
    setLoadingTaskId(task.id)
    // Simulate on-chain verification
    setTimeout(() => {
      setTaskStates(prev => ({ 
        ...prev, 
        [task.id]: 'completed',
        // Unlock next task if it was locked
        [task.id + 1]: prev[task.id + 1] === 'locked' ? 'active' : prev[task.id + 1]
      }))
      addXP(task.xp) // ADD XP HERE
      setLoadingTaskId(null)
    }, 2000)
  }

  return (
    <section className="relative py-[10rem] px-6 lg:px-8" id="görevler">
      <div className="orb orb-purple w-[400px] h-[400px] -top-20 -left-20 opacity-15" />

      <div className="relative z-10 max-w-[1480px] mx-auto">
        {/* Header */}
        <div className="text-center mb-[6rem]">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-sm font-semibold text-purple-400 uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            Görev Sistemi
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-5">
            Sistematik Görevler
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Aşağıdaki görevleri sırasıyla tamamlayarak onchain itibarını artır. Aktif olanlardan başla ve kilitleri aç.
          </p>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TASKS.map((task) => {
            const status = taskStates[task.id]
            const isLocked = status === 'locked'
            const isVerifying = status === 'verifying'
            const isCompleted = status === 'completed'

            return (
              <div
                key={task.id}
                className={`glass-card rounded-[2rem] p-8 flex flex-col transition-all duration-300 ${
                  isLocked ? 'opacity-40 grayscale pointer-events-none' : 'hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]'
                }`}
              >
                {/* Status Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isCompleted ? 'bg-emerald-500/15 text-emerald-400' :
                    status === 'active' || isVerifying ? 'bg-base-blue/15 text-base-blue-light' :
                    'bg-dark-600 text-text-muted'
                  }`}>
                    {isCompleted ? <CheckIcon /> : isLocked ? <LockIcon /> : (
                      <span className="text-xl font-black">{task.id}</span>
                    )}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider mb-1 ${
                      isCompleted ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      status === 'active' || isVerifying ? 'bg-base-blue/10 text-base-blue-light border border-base-blue/20' :
                      'bg-dark-600 text-text-muted border border-border'
                    }`}>
                      {isCompleted ? 'Tamamlandı' : isVerifying ? 'Doğrulanıyor' : status === 'active' ? 'Aktif' : 'Kilitli'}
                    </span>
                    <span className="text-[11px] font-bold text-amber-400">+{task.xp} XP</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-text-primary mb-2 leading-tight">{task.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-6">{task.desc}</p>

                {/* Action Button */}
                {status === 'active' ? (
                  <button 
                    onClick={() => handleStartTask(task)}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-purple-600 text-white hover:bg-purple-500 shadow-[0_4px_20px_rgba(139,92,246,0.3)] transition-all duration-300"
                  >
                    Başla
                    <ExternalIcon />
                  </button>
                ) : isVerifying ? (
                  <button 
                    onClick={() => handleVerify(task)}
                    disabled={loadingTaskId === task.id}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_4px_20px_rgba(16,185,129,0.3)] transition-all duration-300"
                  >
                    {loadingTaskId === task.id ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Kontrol Ediliyor...
                      </>
                    ) : (
                      <>
                        Görevi Doğrula
                        <CheckIcon />
                      </>
                    )}
                  </button>
                ) : isCompleted ? (
                  <div className="w-full py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400/60 text-xs font-semibold text-center">
                    Görevi Başarıyla Bitirdin
                  </div>
                ) : (
                  <div className="w-full py-3 rounded-xl bg-dark-700/50 border border-border text-text-muted text-xs font-semibold text-center flex items-center justify-center gap-2">
                    <LockIcon />
                    Önceki Görevleri Tamamla
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

