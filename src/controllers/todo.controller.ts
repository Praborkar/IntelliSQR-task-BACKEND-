import { Request, Response } from "express";
import Todo from "../models/Todo";

// ---------------------------------------------------------
// GET ALL ACTIVE TODOS
// ---------------------------------------------------------
export const getTodos = async (req: Request, res: Response) => {
  const todos = await Todo.find({ deleted: false }).sort({ createdAt: -1 });
  return res.json(todos);
};

// ---------------------------------------------------------
// COMPLETED TODOS
// ---------------------------------------------------------
export const getCompletedTodos = async (req: Request, res: Response) => {
  const todos = await Todo.find({ deleted: false, completed: true }).sort({ updatedAt: -1 });
  return res.json(todos);
};

// ---------------------------------------------------------
// PENDING TODOS
// ---------------------------------------------------------
export const getPendingTodos = async (req: Request, res: Response) => {
  const todos = await Todo.find({ deleted: false, completed: false }).sort({ createdAt: -1 });
  return res.json(todos);
};

// ---------------------------------------------------------
// DELETED TODOS (TRASH BIN)
// ---------------------------------------------------------
export const getDeletedTodos = async (req: Request, res: Response) => {
  const todos = await Todo.find({ deleted: true }).sort({ deletedAt: -1 });
  return res.json(todos);
};

// ---------------------------------------------------------
// HISTORY PAGE (All todos with logs)
// ---------------------------------------------------------
export const getTodosHistory = async (req: Request, res: Response) => {
  const todos = await Todo.find({ "history.0": { $exists: true } }).sort({ updatedAt: -1 });
  return res.json(todos);
};

// ---------------------------------------------------------
// CREATE TODO
// ---------------------------------------------------------
export const createTodo = async (req: Request, res: Response) => {
  const { title, description } = req.body;

  const todo = await Todo.create({
    title,
    description,
    history: [{ action: "created", at: new Date() }],
  });

  return res.status(201).json(todo);
};

// ---------------------------------------------------------
// TOGGLE TODO
// ---------------------------------------------------------
export const toggleTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  todo.completed = !todo.completed;

  todo.history.push({
    action: todo.completed ? "completed" : "marked_pending",
    at: new Date(),
  });

  await todo.save();
  return res.json(todo);
};

// ---------------------------------------------------------
// SOFT DELETE TODO  (MOVE TO TRASH)
// ---------------------------------------------------------
export const softDeleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  todo.deleted = true;
  todo.deletedAt = new Date();
  todo.history.push({ action: "deleted", at: new Date() });

  await todo.save();
  return res.json({ message: "Moved to trash", todo });
};

// ---------------------------------------------------------
// RESTORE TODO (FROM TRASH)
// ---------------------------------------------------------
export const restoreTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  todo.deleted = false;
  todo.deletedAt = null;
  todo.history.push({ action: "restored", at: new Date() });

  await todo.save();
  return res.json({ message: "Restored", todo });
};

// ---------------------------------------------------------
// HARD DELETE (OPTIONAL)
// ---------------------------------------------------------
export const hardDeleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  await Todo.findByIdAndDelete(id);
  return res.json({ message: "Permanently removed" });
};
