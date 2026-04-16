import {
    Connection,
    PublicKey
} from "@solana/web3.js";

import {
    getOrCreateAssociatedTokenAccount,
    transfer
} from "@solana/spl-token";

import { lender, USDC_MINT } from "./config.js";

const connection = new Connection("https://api.devnet.solana.com");

// Request Loan
export const requestLoan = async (req, res) => {
    try {
        const { wallet, amount } = req.body;

        const borrower = new PublicKey(wallet);

        const lenderToken = await getOrCreateAssociatedTokenAccount(
            connection,
            lender,
            USDC_MINT,
            lender.publicKey
        );

        const borrowerToken = await getOrCreateAssociatedTokenAccount(
            connection,
            lender,
            USDC_MINT,
            borrower
        );

        const sig = await transfer(
            connection,
            lender,
            lenderToken.address,
            borrowerToken.address,
            lender.publicKey,
            amount * 1e6
        );

        res.json({ status: "loan_sent", tx: sig });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "loan failed" });
    }
};

// Repay Loan (user signs tx in frontend)
export const repayLoan = async (req, res) => {
    const { wallet, amount } = req.body;

    console.log("Repayment requested:", wallet, amount);

    res.json({ status: "awaiting_signature" });
};