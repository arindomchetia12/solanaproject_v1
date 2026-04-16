import { Keypair, PublicKey } from "@solana/web3.js";

// ⚠️ REPLACE THIS WITH YOUR REAL SECRET KEY
export const lender = Keypair.generate();

// Devnet USDC (works for demo, or replace with your own mint)
export const USDC_MINT = new PublicKey(
    "Es9vMFrzaCERu7y3NofM8JrjVNewc19hXtF87mpy4VbN"
);