
import React, { useState } from "react";
import { BrowserProvider } from "ethers";

export default function WalletConnect({ walletAddress, onConnected }) {
  const [error, setError] = useState("");

  const handleConnect = async () => {
    try {
      setError("");
      if (!window.ethereum) {
        setError("MetaMask not detected. Please install it first.");
        return;
      }
      const provider = new BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      onConnected(address);
    } catch (e) {
      console.error(e);
      setError("Failed to connect wallet");
    }
  };

  return (
    <div className="card" style={{ marginBottom: "1.5rem" }}>
      <h2>Wallet</h2>
      {walletAddress ? (
        <p className="meta">
          Connected: <span className="badge">{walletAddress}</span>
        </p>
      ) : (
        <p className="meta">No wallet connected.</p>
      )}
      <button className="primary" onClick={handleConnect}>
        {walletAddress ? "Reconnect Wallet" : "Connect Wallet"}
      </button>
      {error && <div className="error">{error}</div>}
    </div>
  );
}
