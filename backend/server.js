import express from "express";
import cors from "cors";
import { requestLoan, repayLoan } from "./loan.js";
import { runAgent } from "./agent.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/loan/request", requestLoan);
app.post("/loan/repay", repayLoan);
app.post("/agent/run", runAgent);

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});