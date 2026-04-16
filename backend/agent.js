import axios from "axios";

export const runAgent = async (req, res) => {
    try {
        const { wallet, balance } = req.body;

        let decision;

        if (balance < 5) {
            decision = "loan";

            await axios.post("http://localhost:5000/loan/request", {
                wallet,
                amount: 10
            });

        } else {
            decision = "repay";

            await axios.post("http://localhost:5000/loan/repay", {
                wallet,
                amount: 5
            });
        }

        res.json({
            decision,
            explanation:
                decision === "loan"
                    ? "Balance low → requesting loan"
                    : "Balance sufficient → repaying loan"
        });

    } catch (err) {
        res.status(500).json({ error: "agent failed" });
    }
};