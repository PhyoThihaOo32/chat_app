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
app.use(express.json()); // req.body
app.use(cookieParser());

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
