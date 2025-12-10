
# Full-Stack Web3 Token Dashboard

This repository contains a **professional full-stack Web3 project** designed as a portfolio-ready example.

It demonstrates:

- **Backend:** Node.js, Express, Ethers v6 – on-chain reads via JSON-RPC
- **Frontend:** React, Vite, Ethers v6 – wallet connection and direct contract interaction
- **Architecture:** API-first design, clean separation between off-chain services and on-chain logic

## Features

- Connect wallet via MetaMask (browser)
- Inspect any ERC-20 token by address:
  - Name, symbol, decimals, total supply
  - Your balance for that token (if wallet connected)
- Transfer ERC-20 tokens from your wallet to another address
- Backend endpoints to fetch token metadata and balances in a normalized format

## Structure

- `backend/` – Express API:
  - `GET /api/token/metadata?address=0x...`
  - `GET /api/token/balance?token=0x...&wallet=0x...`
- `frontend/` – React + Vite single-page app:
  - MetaMask wallet connection
  - Token inspector panel
  - Transfer form using Ethers on the client

## Getting Started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set a valid RPC_URL (Infura/Alchemy or your own node)
npm run dev
```

By default the API runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` and proxies `/api` calls to the backend.

Open the URL in a browser with MetaMask installed.

## Notes

- This project is for **demo and portfolio purposes**. Do not use it as-is in production.
- Always test with a **testnet** (Sepolia, etc.) before using real funds.
- You can easily extend the backend to:
  - Track transactions
  - Cache metadata
  - Add token whitelists/blacklists

## Possible Extensions

- Add NFT (ERC-721) inspection
- Integrate price oracles (Coingecko, Chainlink)
- Add authentication and user profiles
- Persist favorite tokens per user

This project is intended to showcase **end-to-end Web3 engineering skills**: from smart contract interaction and RPC usage to frontend UX and backend API design.
