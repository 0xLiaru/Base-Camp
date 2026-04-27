# 🏕️ Base-Camp: Web3 Student Track

![Base-Camp Banner](https://raw.githubusercontent.com/0xLiaru/Base-Camp/master/public/base-logo.png) <!-- Update this link if you have a real banner -->

Base-Camp is a gamified, interactive Web3 onboarding platform designed specifically for students entering the Base ecosystem. It transforms the learning curve of blockchain technology into an engaging quest system.

## ✨ Features

- **🎮 Gamified Progression (XP & Ranks):** Users earn XP by completing on-chain tasks, leveling up through 5 ranks: Bronze 🥉 -> Silver 🥈 -> Gold 👑 -> Platinum 🛡️ -> Diamond 💎.
- **👛 Universal Wallet Support (EIP-6963):** Seamlessly detects and connects with multiple modern Web3 wallets concurrently (MetaMask, Rabby, Coinbase Wallet, etc.) without conflicts.
- **🔗 On-Chain Staking (Base Sepolia):** Users can register for real-world events (like the Monad Hackathon) by interacting with smart contracts and staking testnet ETH.
- **✅ Systematic Quest Board:** A structured learning path. Tasks are locked until previous ones are completed. Includes practical missions like minting NFTs on Zora or swapping on Uniswap.
- **🎨 Premium UI/UX:** Built with a "wide-screen" 1480px layout, glassmorphism elements, dynamic gradients, and smooth CSS animations for a truly modern Web3 feel.

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 + Vite
- **Styling:** Tailwind CSS v4 + Vanilla CSS (Custom Animations & Glassmorphism)
- **Web3 Library:** Ethers.js v6
- **Wallet Connection:** EIP-6963 (Multi-Injected Provider Discovery)
- **Network:** Base Sepolia (Chain ID: 84532)

## 🚀 Getting Started (Local Development)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/0xLiaru/Base-Camp.git
   cd Base-Camp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173`. Make sure your Web3 wallet is switched to the **Base Sepolia** test network.

## 🎯 Current Missions

1. **NFT Minting:** Mint the official Base-Camp Entry NFT on Zora.
2. **DeFi Swap:** Swap Sepolia ETH for test tokens on Uniswap.
3. **Smart Contract Deployment:** Deploy your first ERC-20 contract using Thirdweb.
4. **DAO Governance:** Vote on active community proposals via Snapshot.

## 🌍 Deployment

This project is fully optimized for zero-config deployment on Vercel. 

---
*Built for the Base ecosystem. Empowering the next generation of Web3 builders.*
