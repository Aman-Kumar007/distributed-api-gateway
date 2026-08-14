import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({
        success: true,
        server: "Backend C"
    });
});

app.all("*", (req, res) => {
    res.json({
        backend: "Backend C",
        method: req.method,
        path: req.originalUrl,
        timestamp: new Date().toISOString()
    });
});

const PORT = 5003;

app.listen(PORT, () => {
    console.log(`🚀 Backend C running on port ${PORT}`);
});