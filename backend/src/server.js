import express from "express";
import cookieParser from "cookie-parser";
import { ENV } from "./lib/env.js";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";

import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./lib/db.js";

const app = express();

// for deployment
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = ENV.PORT || 3000;

// hosting platforms put a proxy in front of the app, so req.ip is the proxy's
// address unless we trust it. Without this every visitor looks like one IP and
// Arcjet's rate limit becomes a shared budget for all users.
app.set("trust proxy", 1);

// no cors middleware on purpose: the Vite proxy (dev) and express.static (prod)
// keep the frontend and API on the same origin, so CORS never applies
// images are sent as base64 data URIs inside the JSON body, and base64 inflates
// a file by ~33%. The default limit is 100kb, which rejects almost any photo
// before the controller's own 5MB check can run - so allow room for it.
app.use(express.json({ limit: "8mb" })); // req.body
app.use(cookieParser());

// body-parser rejections are HTML by default; the client expects JSON
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Image is too large. Max size is 5MB." });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body." });
  }
  next(err);
});

// Health check for the host. Deliberately not "/" - pointing a health check at
// the SPA couples uptime to whether the frontend built, and a missing dist/
// then reads as a dead service with nothing useful in the logs.
app.get("/api/health", (_, res) => res.status(200).json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// make ready for deployment
if (ENV.NODE_ENV === "production") {
  const distPath = path.join(__dirname, "../../frontend/dist");

  app.use(express.static(distPath));

  app.get("/*splat", (_, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log("Server listening on Port " + PORT);
  connectDB();
});
