import React, { useState } from "react";
import { connectWallet } from "./wallet";
import { runAgent, requestLoan } from "./api";

function App() {
  const [wallet, setWallet] = useState(null);
  const [logs, setLogs] = useState([]);

  const handleConnect = async () => {
    const w = await connectWallet();
    setWallet(w);
  };

  const handleLoan = async () => {
    const res = await requestLoan({
      wallet,
      amount: 10
    });

    setLogs((l) => [...l, "Loan sent: " + res.data.tx]);
  };

  const handleAgent = async () => {
    const res = await runAgent({
      wallet,
      balance: Math.random() * 10
    });

    setLogs((l) => [
      ...l,
      "AI: " + res.data.explanation
    ]);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Credit Agent</h1>

      {!wallet ? (
        <button onClick={handleConnect}>
          Connect Wallet
        </button>
      ) : (
        <>
          <p>{wallet}</p>

          <button onClick={handleLoan}>
            Request Loan
          </button>

          <button onClick={handleAgent}>
            Run AI Agent
          </button>

          <h3>Logs</h3>
          {logs.map((log, i) => (
            <p key={i}>{log}</p>
          ))}
        </>
      )}
    </div>
  );
}

export default App;