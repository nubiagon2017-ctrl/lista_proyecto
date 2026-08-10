import express from "express";
import cors from "cors";
import fichaRoutes from "./routes/fichaRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/fichas", fichaRoutes);

export default app;
