// api.js - Backend API Client
const BASE_URL = "";

async function post(path, body) {
    const res = await fetch(`${BASE_URL}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Unknown error" }));
        throw new Error(err.error || `HTTP ${res.status}`);
    }

    return res.json();
}

export async function requestLoan(wallet, amount = 10) {
    return post("/loan/request", { wallet, amount });
}

export async function repayLoan(wallet, amount = 5) {
    return post("/loan/repay", { wallet, amount });
}

export async function runAgent(wallet, balance) {
    return post("/agent/run", { wallet, balance: parseFloat(balance) });
}

export async function checkBackendHealth() {
    try {
        const res = await fetch(`${BASE_URL}/health`, { method: "GET" });
        return res.ok;
    } catch {
        return false;
    }
}
