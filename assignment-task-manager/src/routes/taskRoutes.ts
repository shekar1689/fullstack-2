import { Router } from "express";
import TaskController from "../controllers/TaskController";

const router = Router();

router.post("/", TaskController.createTask);
router.get("/", TaskController.getTasks);
router.get("/:id", TaskController.getTaskById);
router.put("/:id", TaskController.updateTask);
router.delete("/:id", TaskController.deleteTask);
router.get("/count/category", TaskController.countByCategory);

export default router;
