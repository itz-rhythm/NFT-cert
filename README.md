python -m uvicorn main:app --reload# CertChain — Blockchain Certificate System

A full-stack dApp for issuing and verifying **soulbound** blockchain-powered digital certificates on Polygon Amoy.

---

## Project Structure

```
CertChain/
├── backend/                   # Node.js + Express server
│   ├── contracts/             # Solidity smart contracts
│   ├── server.ts              # Express server entry point
│   ├── contract_abi.json      # Smart contract ABI
│   └── .env.example           # Template for environment variables
├── frontend/                  # React + Vite UI
│   ├── src/                   # React components & logic
│   ├── index.html             # Entry point
│   └── vite.config.ts         # Vite configuration
└── package.json               # Root scripts for dev & build
```

---

## Features

- **Soulbound NFT Certificates** — Non-transferable ERC-721 tokens on Polygon.
- **Wallet Integration** — MetaMask & Brave Wallet support with auto-detection.
- **Network Validation** — Checks for Polygon Amoy chain and offers to switch.
- **Issue Certificates** — Form submits a blockchain transaction via the backend.
- **Verify Certificates** — Look up any wallet's certificates from on-chain events.
- **Robust Querying** — Handles RPC block range limits with automatic retries.

---

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn
- A wallet with Polygon Amoy test MATIC

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
3. Fill in your `PRIVATE_KEY` and `CONTRACT_ADDRESS` in `.env`.

### 3. Installation & Running
From the **root directory**:
```bash
# Install dependencies
npm install

# Run the full-stack app (Vite + Express)
npm run dev
```

The app will be available at → **http://localhost:3000**

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/health` | Health check — connection & contract status |
| POST | `/api/issue-certificate` | Issue a new certificate NFT on-chain |
| GET | `/api/certificates/:wallet` | Fetch all certificates for a wallet address |

---

## Smart Contract

| Property | Value |
|----------|-------|
| Name | CertChain Certificate |
| Symbol | CERT |
| Standard | ERC-721 (Soulbound — non-transferable) |
| Network | Polygon Amoy Testnet |
| Solidity | ^0.8.20 |

---

## Security Note
**Never commit your `.env` file to GitHub.** The project includes a `.gitignore` to prevent this, but always double-check before pushing.
