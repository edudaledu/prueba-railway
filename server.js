const express = require("express");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;
const startedAt = new Date();

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/info", (_req, res) => {
  res.json({
    message: "El servidor responde",
    entorno: process.env.RAILWAY_ENVIRONMENT_NAME || "local",
    servicio: process.env.RAILWAY_SERVICE_NAME || "esta maquina",
    iniciado: startedAt.toISOString(),
    segundosActivo: Math.round(process.uptime()),
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Servidor en http://localhost:${port}`);
});
