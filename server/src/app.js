import express from "express";
import cors from "cors";
import fichaRoutes from "./routes/fichaRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/fichas", fichaRoutes);
app.use("/api/auth", authRoutes);

export default app;