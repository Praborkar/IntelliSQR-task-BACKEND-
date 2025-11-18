import express from "express";
import {
  createTodo,
  getTodos,
  toggleTodo,
  softDeleteTodo,
  restoreTodo,
  getCompletedTodos,
  getPendingTodos,
  getDeletedTodos,
  getTodosHistory,
  hardDeleteTodo,
} from "../controllers/todo.controller";

import auth from "../middlewares/auth";

const router = express.Router();

// protect all routes with auth
router.use(auth);

router.get("/", getTodos);
router.get("/completed", getCompletedTodos);
router.get("/pending", getPendingTodos);
router.get("/deleted", getDeletedTodos);
router.get("/history", getTodosHistory);

router.post("/", createTodo);

router.patch("/:id/toggle", toggleTodo);
router.patch("/:id/delete", softDeleteTodo);
router.patch("/:id/restore", restoreTodo);

router.delete("/:id/permanent", hardDeleteTodo);

export default router;
