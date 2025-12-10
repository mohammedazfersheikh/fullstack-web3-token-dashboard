
import express from "express";
import dotenv from "dotenv";
import { JsonRpcProvider, Contract, formatUnits } from "ethers";

dotenv.config();

const RPC_URL = process.env.RPC_URL;
if (!RPC_URL) {
  console.warn("RPC_URL is not set. Please configure it in .env");
}

const provider = new JsonRpcProvider(RPC_URL);

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)"
];

const router = express.Router();

router.get("/metadata", async (req, res) => {
  try {
    const { address } = req.query;
    if (!address) {
      return res.status(400).json({ error: "Missing token address" });
    }

    const contract = new Contract(address, ERC20_ABI, provider);
    const [name, symbol, decimals, totalSupplyRaw] = await Promise.all([
      contract.name(),
      contract.symbol(),
      contract.decimals(),
      contract.totalSupply()
    ]);

    const totalSupply = formatUnits(totalSupplyRaw, decimals);
    res.json({ address, name, symbol, decimals, totalSupply });
  } catch (err) {
    console.error("metadata error:", err);
    res.status(500).json({ error: "Failed to fetch token metadata" });
  }
});

router.get("/balance", async (req, res) => {
  try {
    const { token, wallet } = req.query;
    if (!token || !wallet) {
      return res.status(400).json({ error: "Missing token or wallet parameter" });
    }

    const contract = new Contract(token, ERC20_ABI, provider);
    const [decimals, balanceRaw] = await Promise.all([
      contract.decimals(),
      contract.balanceOf(wallet)
    ]);

    const balance = formatUnits(balanceRaw, decimals);
    res.json({ token, wallet, balance, decimals });
  } catch (err) {
    console.error("balance error:", err);
    res.status(500).json({ error: "Failed to fetch balance" });
  }
});

export default router;
