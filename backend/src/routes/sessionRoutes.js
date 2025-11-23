import express from "express";
import { createSession } from "../controllers/sessionController.js";

const router = express.Router();

router.get("/", createSession);

export default router;
