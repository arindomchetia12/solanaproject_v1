// wallet.js - Phantom Wallet Integration

const DEVNET_RPC = "https://api.devnet.solana.com";

export function getConnection() {
    return new window.solanaWeb3.Connection(DEVNET_RPC, "confirmed");
}

export async function connectWallet() {
    if (!window.solana || !window.solana.isPhantom) {
        throw new Error("Phantom wallet not found! Please install the Phantom browser extension.");
    }

    const response = await window.solana.connect();
    return response.publicKey.toString();
}

export async function disconnectWallet() {
    if (window.solana) {
        await window.solana.disconnect();
    }
}

export async function getSOLBalance(walletAddress) {
    const connection = getConnection();
    const publicKey = new window.solanaWeb3.PublicKey(walletAddress);
    const lamports = await connection.getBalance(publicKey);

    return (lamports / window.solanaWeb3.LAMPORTS_PER_SOL).toFixed(4);
}

export function onWalletChange(callback) {
    if (window.solana) {
        window.solana.on("accountChanged", callback);
        window.solana.on("disconnect", callback);
    }
}
