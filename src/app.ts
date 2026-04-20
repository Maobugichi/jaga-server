import express from "express";
import productionRoutes from "./routes/production.routes";

const app = express();

app.use(express.json());
app.use("/api/production", productionRoutes);

export default app;