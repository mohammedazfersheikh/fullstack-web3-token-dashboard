
import React, { useState } from "react";
import Dashboard from "./components/Dashboard.jsx";
import WalletConnect from "./components/WalletConnect.jsx";

export default function App() {
  const [walletAddress, setWalletAddress] = useState("");

  return (
    <div className="app">
      <header className="app-header">
        <h1>Web3 Token Dashboard</h1>
        <p>Inspect ERC-20 tokens, view balances, and interact with the blockchain.</p>
      </header>
      <WalletConnect onConnected={setWalletAddress} walletAddress={walletAddress} />
      <main className="layout">
        <Dashboard walletAddress={walletAddress} />
      </main>
    </div>
  );
}
