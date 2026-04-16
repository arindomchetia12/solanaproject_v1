# Solana Project v1

A Solana-based web application with an AI agent, loan management, and wallet integration.

## Project Structure

```
solanaproject_v1/
├── backend/        # Express.js API server (runs on port 5000)
│   ├── server.js   # Main server entry point
│   ├── agent.js    # AI agent logic
│   ├── loan.js     # Loan request/repay logic
│   └── config.js   # Configuration (RPC, keys, etc.)
└── frontend/       # Vite-based frontend (runs on port 5173)
    ├── index.html
    ├── vite.config.js  # Proxies API calls to backend
    └── src/
        ├── app.js      # Main application logic
        ├── api.js      # Backend API client
        ├── wallet.js   # Solana wallet integration
        └── style.css   # Styles
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A Solana wallet (e.g., Phantom browser extension)

## Setup & Running

You need **two terminals** open at the same time — one for the backend, one for the frontend.

---

### Terminal 1 — Start the Backend

```bash
cd backend
npm install
node server.js
```

You should see:
```
Backend running on http://localhost:5000
```

---

### Terminal 2 — Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

You should see something like:
```
  VITE v5.x.x  ready in XXX ms
  ➜  Local:   http://localhost:5173/
```

---

## Accessing the App

Open your browser and go to:

**http://localhost:5173**

The frontend automatically proxies all API requests (`/loan`, `/agent`, `/health`) to the backend on port 5000, so you only need to keep track of one URL.

---

## Common Errors & Fixes

### `npm run dev` fails with `ENOENT: no such file or directory, open package.json`
You are running the command from the wrong folder. Make sure you `cd frontend` before running `npm run dev`.

### "Agent failed to fetch" error in the browser
Your backend server is not running. Open a new terminal, `cd backend`, and run `node server.js`.

### `SyntaxError: does not provide an export named 'getOrCreateAssociatedTokenAccount'`
The `@solana/spl-token` package was downgraded by `npm audit fix --force`. Fix it by running:
```bash
cd backend
npm install @solana/spl-token@latest
node server.js
```

> **Warning:** Never run `npm audit fix --force` — it will forcibly downgrade packages and break your code.

### `bigint: Failed to load bindings, pure JS will be used`
This is a harmless warning from a Solana crypto library. You can safely ignore it.
