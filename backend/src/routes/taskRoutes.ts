import { Router } from "express";
import { taskController } from "../controllers/taskController.js";

const router = Router();

router.get("/", (req, res) => taskController.getAll(req, res));
router.post("/", (req, res) => taskController.create(req, res));
router.patch("/:id", (req, res) => taskController.update(req, res));
router.delete("/:id", (req, res) => taskController.delete(req, res));

export default router;
