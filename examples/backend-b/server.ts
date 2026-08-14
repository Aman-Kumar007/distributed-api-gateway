import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({
        success: true,
        server: "Backend B"
    });
});

app.all("*", (req, res) => {
    res.json({
        backend: "Backend B",
        method: req.method,
        path: req.originalUrl,
        timestamp: new Date().toISOString()
    });
});

const PORT = 5002;

app.listen(PORT, () => {
    console.log(`🚀 Backend B running on port ${PORT}`);
});