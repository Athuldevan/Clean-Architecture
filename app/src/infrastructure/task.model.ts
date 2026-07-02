import mongoose, { Schema, Document } from "mongoose";

interface TaskDocument extends Document {
  title: string;
  completed: boolean;
}

const taskSchema = new Schema<TaskDocument>({
  title: { type: String, required: true },
  completed: { type: Boolean, required: true, default: false },
});

export const TaskModel = mongoose.model<TaskDocument>("Task", taskSchema);