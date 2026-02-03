import { pgTable, text, serial, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  description: text("description").notNull(),
  rank: integer("rank").notNull(), // 1 = Most time consuming, 2 = Medium, 3 = Least
  isCompleted: boolean("is_completed").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({ 
  id: true, 
  createdAt: true,
  isCompleted: true 
});

export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;

// Request types
export type CreateTaskRequest = InsertTask;
export type UpdateTaskRequest = Partial<InsertTask> & { isCompleted?: boolean };

// API Response types
export type TaskResponse = Task;
export type TaskListResponse = Task[];
