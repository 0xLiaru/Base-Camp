import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { BrowserProvider, formatEther } from 'ethers'

/* ===== Base Network Config ===== */
const BASE_MAINNET = {
  chainId: '0x2105', // 8453
  chainName: 'Base',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: ['https://mainnet.base.org'],
  blockExplorerUrls: ['https://basescan.org'],
}

const BASE_SEPOLIA = {
  chainId: '0x14a34', // 84532
  chainName: 'Base Sepolia',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: ['https://sepolia.base.org'],
  blockExplorerUrls: ['https://sepolia.basescan.org'],
}

// Use Sepolia for development, switch to BASE_MAINNET for production
const TARGET_CHAIN = BASE_SEPOLIA

/* ===== Context ===== */
const Web3Context = createContext(null)

export function useWeb3() {
  const ctx = useContext(Web3Context)
  if (!ctx) throw new Error('useWeb3 must be used within Web3Provider')
  return ctx
}

/* ===== Helper: Detect wallets via legacy window.ethereum ===== */
function getLegacyWallets() {
  if (typeof window === 'undefined' || !window.ethereum) return []

  const wallets = []
  const seen = new Set()

  // providers array (some wallets populate this)
  const providerList = window.ethereum.providers || []

  for (const p of providerList) {
    if (p.isMetaMask && !p.isRabby && !seen.has('metamask')) {
      wallets.push({ provider: p, name: 'MetaMask', id: 'metamask' })
      seen.add('metamask')
    }
    if (p.isRabby && !seen.has('rabby')) {
      wallets.push({ provider: p, name: 'Rabby Wallet', id: 'rabby' })
      seen.add('rabby')
    }
    if (p.isCoinbaseWallet && !seen.has('coinbase')) {
      wallets.push({ provider: p, name: 'Coinbase Wallet', id: 'coinbase' })
      seen.add('coinbase')
    }
    // Generic MetaMask-compatible that isn't Rabby
    if (p.isMetaMask && p.isRabby && !seen.has('rabby')) {
      wallets.push({ provider: p, name: 'Rabby Wallet', id: 'rabby' })
      seen.add('rabby')
    }
  }

  // Check root ethereum object
  const eth = window.ethereum
  if (eth.isRabby && !seen.has('rabby')) {
    wallets.push({ provider: eth, name: 'Rabby Wallet', id: 'rabby' })
    seen.add('rabby')
  }
  if (eth.isMetaMask && !eth.isRabby && !seen.has('metamask')) {
    wallets.push({ provider: eth, name: 'MetaMask', id: 'metamask' })
    seen.add('metamask')
  }
  if (eth.isCoinbaseWallet && !seen.has('coinbase')) {
    wallets.push({ provider: eth, name: 'Coinbase Wallet', id: 'coinbase' })
    seen.add('coinbase')
  }

  if (wallets.length === 0) {
    wallets.push({ provider: eth, name: 'Browser Wallet', id: 'generic' })
  }

  return wallets
}

/* ===== Provider Component ===== */
export default function Web3Provider({ children }) {
  const [account, setAccount] = useState(null)
  const [balance, setBalance] = useState(null)
  const [walletName, setWalletName] = useState(null)
  const [chainId, setChainId] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState(null)
  const [showWalletPicker, setShowWalletPicker] = useState(false)
  const [discoveredWallets, setDiscoveredWallets] = useState([])
  const [xp, setXP] = useState(150) // Starting with some mock XP for existing tasks
  const activeProviderRef = useRef(null)

  const addXP = useCallback((amount) => {
    setXP(prev => prev + amount)
  }, [])

  /* -- Rank Logic -- */
  const getRank = (xpValue) => {
    if (xpValue >= 2000) return { name: 'Diamond', color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: '💎' }
    if (xpValue >= 1000) return { name: 'Platinum', color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', icon: '🛡️' }
    if (xpValue >= 500) return { name: 'Gold', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: '👑' }
    if (xpValue >= 200) return { name: 'Silver', color: 'text-slate-300', bg: 'bg-slate-500/10', border: 'border-slate-500/20', icon: '🥈' }
    return { name: 'Bronze', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', icon: '🥉' }
  }

  const rank = getRank(xp)

  /* -- EIP-6963: Modern wallet discovery -- */
  useEffect(() => {
    const discovered = new Map()

    const handleAnnounce = (event) => {
      const { info, provider } = event.detail
      if (!discovered.has(info.rdns)) {
        discovered.set(info.rdns, {
          provider,
          name: info.name,
          id: info.rdns,
          icon: info.icon,  // data URI from the extension
        })
        setDiscoveredWallets(Array.from(discovered.values()))
      }
    }

    window.addEventListener('eip6963:announceProvider', handleAnnounce)
    // Request providers to announce themselves
    window.dispatchEvent(new Event('eip6963:requestProvider'))

    // Fallback: after 500ms if EIP-6963 found nothing, use legacy detection
    const fallbackTimer = setTimeout(() => {
      if (discovered.size === 0) {
        const legacy = getLegacyWallets()
        if (legacy.length > 0) {
          setDiscoveredWallets(legacy)
        }
      }
    }, 500)

    return () => {
      window.removeEventListener('eip6963:announceProvider', handleAnnounce)
      clearTimeout(fallbackTimer)
    }
  }, [])

  /* -- Fetch balance -- */
  const fetchBalance = useCallback(async (address, providerInstance) => {
    try {
      const p = providerInstance || activeProviderRef.current
      if (!p) return
      const ethersProvider = new BrowserProvider(p)
      const bal = await ethersProvider.getBalance(address)
      setBalance(formatEther(bal))
    } catch (err) {
      console.warn('Balance fetch error:', err)
      setBalance(null)
    }
  }, [])

  /* -- Switch to Base network -- */
  const switchToBase = useCallback(async (provider) => {
    try {
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: TARGET_CHAIN.chainId }],
      })
    } catch (switchError) {
      // Chain not added yet — add it
      if (switchError.code === 4902) {
        await provider.request({
          method: 'wallet_addEthereumChain',
          params: [TARGET_CHAIN],
        })
      } else {
        throw switchError
      }
    }
  }, [])

  /* -- Connect to a specific wallet -- */
  const connectWallet = useCallback(async (walletInfo) => {
    setError(null)
    setIsConnecting(true)
    setShowWalletPicker(false)

    try {
      const { provider, name } = walletInfo

      // Request accounts
      const accounts = await provider.request({ method: 'eth_requestAccounts' })

      if (!accounts || accounts.length === 0) {
        setError('Hesap bulunamadı.')
        setIsConnecting(false)
        return
      }

      // Switch to Base network
      await switchToBase(provider)

      const currentChain = await provider.request({ method: 'eth_chainId' })

      activeProviderRef.current = provider
      setAccount(accounts[0])
      setWalletName(name)
      setChainId(currentChain)

      // Fetch balance on Base
      await fetchBalance(accounts[0], provider)
    } catch (err) {
      if (err.code === 4001) {
        setError('Bağlantı reddedildi.')
      } else {
        setError('Bağlantı hatası: ' + (err.message || 'Bilinmeyen hata'))
      }
      console.error('Connect error:', err)
    } finally {
      setIsConnecting(false)
    }
  }, [switchToBase, fetchBalance])

  /* -- Always open wallet picker -- */
  const connect = useCallback(() => {
    setShowWalletPicker(true)
  }, [])

  /* -- Disconnect -- */
  const disconnect = useCallback(() => {
    activeProviderRef.current = null
    setAccount(null)
    setBalance(null)
    setWalletName(null)
    setChainId(null)
    setError(null)
  }, [])

  /* -- Listen for account/chain changes -- */
  useEffect(() => {
    const provider = activeProviderRef.current
    if (!provider) return

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnect()
      } else {
        setAccount(accounts[0])
        fetchBalance(accounts[0], provider)
      }
    }

    const handleChainChanged = (newChainId) => {
      setChainId(newChainId)
      if (account) fetchBalance(account, provider)
    }

    provider.on('accountsChanged', handleAccountsChanged)
    provider.on('chainChanged', handleChainChanged)

    return () => {
      provider.removeListener('accountsChanged', handleAccountsChanged)
      provider.removeListener('chainChanged', handleChainChanged)
    }
  }, [account, disconnect, fetchBalance])

  /* -- Auto-reconnect on page load -- */
  useEffect(() => {
    const wallets = getLegacyWallets()
    for (const w of wallets) {
      w.provider
        .request({ method: 'eth_accounts' })
        .then(async (accounts) => {
          if (accounts.length > 0 && !account) {
            const currentChain = await w.provider.request({ method: 'eth_chainId' })
            activeProviderRef.current = w.provider
            setAccount(accounts[0])
            setWalletName(w.name)
            setChainId(currentChain)
            fetchBalance(accounts[0], w.provider)
          }
        })
        .catch(() => {})
    }
  }, [fetchBalance]) // eslint-disable-line react-hooks/exhaustive-deps

  /* -- Send Transaction (Backend simulation) -- */
  const sendStakeTransaction = useCallback(async (amountEth) => {
    const provider = activeProviderRef.current
    if (!provider || !account) throw new Error('Cüzdan bağlı değil.')

    try {
      const ethersProvider = new BrowserProvider(provider)
      const signer = await ethersProvider.getSigner()
      
      // Mock treasury address (User's own address for testing safety, or a random one)
      const treasuryAddress = '0x0000000000000000000000000000000000000000' // Burning or specific treasury
      
      const tx = await signer.sendTransaction({
        to: treasuryAddress,
        value: amountEth // amount in wei
      })
      
      return tx
    } catch (err) {
      console.error('Transaction error:', err)
      throw err
    }
  }, [account])

  /* -- Format address for display -- */
  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : null

  /* -- Check if on correct chain -- */
  const isCorrectChain = chainId === TARGET_CHAIN.chainId

  const value = {
    account,
    shortAddress,
    balance,
    walletName,
    chainId,
    isConnecting,
    isCorrectChain,
    error,
    showWalletPicker,
    discoveredWallets,
    xp,
    rank,
    addXP,
    connect,
    connectWallet,
    disconnect,
    sendStakeTransaction,
    closeWalletPicker: () => setShowWalletPicker(false),
    switchToBase: () => {
      const p = activeProviderRef.current
      if (p) return switchToBase(p)
    },
  }

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  )
}

