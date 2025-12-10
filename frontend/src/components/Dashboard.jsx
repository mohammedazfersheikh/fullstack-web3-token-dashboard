
import React, { useState } from "react";
import { fetchTokenMetadata, fetchTokenBalance } from "../api";
import { BrowserProvider, Contract, parseUnits } from "ethers";

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)"
];

export default function Dashboard({ walletAddress }) {
  const [tokenAddress, setTokenAddress] = useState("");
  const [metadata, setMetadata] = useState(null);
  const [balance, setBalance] = useState("");
  const [txStatus, setTxStatus] = useState("");
  const [error, setError] = useState("");
  const [transferTo, setTransferTo] = useState("");
  const [transferAmount, setTransferAmount] = useState("");

  const handleLoadToken = async () => {
    try {
      setError("");
      setTxStatus("");
      setMetadata(null);
      setBalance("");
      if (!tokenAddress) return;
      const meta = await fetchTokenMetadata(tokenAddress);
      setMetadata(meta);
      if (walletAddress) {
        const bal = await fetchTokenBalance(tokenAddress, walletAddress);
        setBalance(bal.balance);
      }
    } catch (e) {
      console.error(e);
      setError("Failed to fetch token data. Check address and RPC settings.");
    }
  };

  const handleTransfer = async () => {
    try {
      setError("");
      setTxStatus("");
      if (!walletAddress) {
        setError("Connect your wallet first.");
        return;
      }
      if (!tokenAddress || !transferTo || !transferAmount) {
        setError("Token, recipient, and amount are required.");
        return;
      }
      if (!window.ethereum) {
        setError("MetaMask is required for transfers.");
        return;
      }

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(tokenAddress, ERC20_ABI, signer);

      const decimals =
        metadata?.decimals ??
        (await contract.decimals().catch(() => {
          throw new Error("Unable to read token decimals");
        }));

      const amountInWei = parseUnits(transferAmount, decimals);
      setTxStatus("Submitting transaction...");
      const tx = await contract.transfer(transferTo, amountInWei);
      setTxStatus("Waiting for confirmation...");
      await tx.wait();
      setTxStatus("Transfer confirmed ✅");

      if (walletAddress) {
        const bal = await fetchTokenBalance(tokenAddress, walletAddress);
        setBalance(bal.balance);
      }
    } catch (e) {
      console.error(e);
      setError(e.message || "Transfer failed");
      setTxStatus("");
    }
  };

  return (
    <div className="card">
      <h2>Token Inspector</h2>
      <div className="field">
        <label>ERC-20 Token Address</label>
        <input
          value={tokenAddress}
          onChange={(e) => setTokenAddress(e.target.value)}
          placeholder="0x..."
        />
      </div>
      <button className="primary" onClick={handleLoadToken}>
        Load Token Info
      </button>

      {metadata && (
        <>
          <div className="token-info">
            <div className="token-info-item">
              <div className="meta">Name</div>
              <div>{metadata.name}</div>
            </div>
            <div className="token-info-item">
              <div className="meta">Symbol</div>
              <div>{metadata.symbol}</div>
            </div>
            <div className="token-info-item">
              <div className="meta">Decimals</div>
              <div>{metadata.decimals}</div>
            </div>
            <div className="token-info-item">
              <div className="meta">Total Supply</div>
              <div>{metadata.totalSupply}</div>
            </div>
          </div>

          {walletAddress && (
            <p className="meta" style={{ marginTop: "0.75rem" }}>
              Your balance: <strong>{balance || "0"}</strong> {metadata.symbol}
            </p>
          )}

          <hr style={{ borderColor: "#1f2937", margin: "1rem 0" }} />

          <h3>Transfer Tokens</h3>
          <div className="field">
            <label>Recipient Address</label>
            <input
              value={transferTo}
              onChange={(e) => setTransferTo(e.target.value)}
              placeholder="0x recipient"
            />
          </div>
          <div className="field">
            <label>Amount</label>
            <input
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              placeholder="0.0"
            />
          </div>
          <button className="secondary" onClick={handleTransfer}>
            Send Tokens
          </button>
          {txStatus && <p className="meta" style={{ marginTop: "0.5rem" }}>{txStatus}</p>}
        </>
      )}

      {!metadata && (
        <p className="meta" style={{ marginTop: "0.75rem" }}>
          Enter a token address and click <strong>Load Token Info</strong> to begin.
        </p>
      )}

      {error && <div className="error">{error}</div>}
    </div>
  );
}
