const crypto = require("crypto");
const path = require("path");
const express = require("express");
const session = require("express-session");

require("dotenv").config();

const loginUser = process.env.LOGIN_USER;
const loginPassword = process.env.LOGIN_PASSWORD;
const sessionSecret = process.env.SESSION_SECRET;

if (!loginUser || !loginPassword || !sessionSecret) {
  console.error("Faltan LOGIN_USER, LOGIN_PASSWORD o SESSION_SECRET.");
  process.exit(1);
}

const app = express();
const port = Number(process.env.PORT) || 3000;
const startedAt = new Date();
const publicDir = path.join(__dirname, "public");

function sameText(input, expected) {
  const left = crypto.createHash("sha256").update(String(input), "utf8").digest();
  const right = crypto.createHash("sha256").update(String(expected), "utf8").digest();
  return crypto.timingSafeEqual(left, right);
}

function requireLogin(req, res, next) {
  if (req.session && req.session.user) return next();
  if (req.path.startsWith("/api/")) {
    return res.status(401).json({ error: "Necesitas entrar" });
  }
  res.redirect("/login");
}

app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: Boolean(process.env.RAILWAY_ENVIRONMENT_NAME),
      maxAge: 1000 * 60 * 60 * 8,
    },
  })
);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/login", (req, res) => {
  if (req.session.user) return res.redirect("/");
  res.sendFile(path.join(publicDir, "login.html"));
});

app.post("/login", (req, res) => {
  const userOk = sameText(req.body.usuario, loginUser);
  const passwordOk = sameText(req.body.clave, loginPassword);
  if (!userOk || !passwordOk) return res.redirect("/login?error=1");

  req.session.user = loginUser;
  req.session.save(() => res.redirect("/"));
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

app.get("/", requireLogin, (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/index.html", requireLogin, (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/api/info", requireLogin, (req, res) => {
  res.json({
    message: "El servidor responde",
    usuario: req.session.user,
    entorno: process.env.RAILWAY_ENVIRONMENT_NAME || "local",
    servicio: process.env.RAILWAY_SERVICE_NAME || "esta maquina",
    iniciado: startedAt.toISOString(),
    segundosActivo: Math.round(process.uptime()),
  });
});

app.use(express.static(publicDir, { index: false }));

app.listen(port, "0.0.0.0", () => {
  console.log(`Servidor en http://localhost:${port}`);
});
