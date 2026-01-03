import { Router } from "express";
import { listVMs, startVM, stopVM } from "../controllers/vm.controller.js";

const router = Router();

router.get("/", listVMs);
router.post("/:id/start", startVM);
router.post("/:id/stop", stopVM);

export default router;
