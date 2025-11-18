import { Request, Response, NextFunction } from "express";
import Log from "../models/Log";

export const errorLogger = async (err: any, req: Request, res: Response, next: NextFunction) => {
  try {
    await Log.create({
      message: err?.message ?? "Unknown error",
      stack: err?.stack,
      route: req.originalUrl,
      meta: { body: req.body, params: req.params, query: req.query }
    });
  } catch (e) {
    console.error("Failed to write log:", e);
  }
  next(err);
};

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err?.status || 500;
  res.status(status).json({ message: err?.message || "Internal Server Error" });
};
