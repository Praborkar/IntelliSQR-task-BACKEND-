import mongoose, { Document, Schema } from "mongoose";

export interface ITodo extends Document {
  title: string;
  description?: string;
  completed: boolean;
  deleted: boolean;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  history: Array<{ action: string; at: Date }>;
}

const TodoSchema = new Schema<ITodo>(
  {
    title: { type: String, required: true },
    description: { type: String },

    completed: { type: Boolean, default: false },

    // soft delete support
    deleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },

    history: [
      {
        action: { type: String },
        at: { type: Date, default: () => new Date() },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model<ITodo>("Todo", TodoSchema);
