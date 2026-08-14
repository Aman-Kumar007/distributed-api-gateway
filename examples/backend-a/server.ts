import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({
        success: true,
        server: "Backend A"
    });
});

app.all("*", (req, res) => {
    res.json({
        backend: "Backend A",
        method: req.method,
        path: req.originalUrl,
        timestamp: new Date().toISOString()
    });
});

const PORT = 5001;

app.listen(PORT, () => {
    console.log(`🚀 Backend A running on port ${PORT}`);
});