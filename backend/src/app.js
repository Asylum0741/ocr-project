import express from "express";
import cors from "cors";
import sessionRoutes from "./routes/sessionRoutes.js";
import ocrRoutes from "./routes/ocrRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/session", sessionRoutes);
app.use("/api/ocr", ocrRoutes);

export default app;
