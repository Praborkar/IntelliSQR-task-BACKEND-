import { Schema, model } from "mongoose";

const logSchema = new Schema({
  message: String,
  stack: String,
  route: String,
  meta: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

export default model("Log", logSchema);
