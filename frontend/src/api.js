
import axios from "axios";

export async function fetchTokenMetadata(address) {
  const res = await axios.get("/api/token/metadata", { params: { address } });
  return res.data;
}

export async function fetchTokenBalance(token, wallet) {
  const res = await axios.get("/api/token/balance", { params: { token, wallet } });
  return res.data;
}
