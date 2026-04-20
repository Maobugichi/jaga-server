import { Router } from "express";
import { ProductionController } from "../controllers/production.controller";

const router = Router();

router.post("/produce", ProductionController.produceBatch);

export default router;