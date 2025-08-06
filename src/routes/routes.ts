import { Router } from "express";
import RouteController from "../controllers/routeController";

const router = Router();

router.post("/points", RouteController.createPointSet);
router.get("/points/:id", RouteController.getPointSet);
router.patch("/points/:id", RouteController.updatePointSet);
router.get("/route/:id", RouteController.calculateRoute);
router.delete("/route/:id", RouteController.deleteRoute);
router.get("/routes/history", RouteController.getHistory);

export default router;