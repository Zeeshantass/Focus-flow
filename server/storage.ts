import { db } from "./db";
import { tasks, type Task, type InsertTask } from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getTasks(): Promise<Task[]>;
  createTasks(newTasks: InsertTask[]): Promise<Task[]>;
  updateTask(id: number, isCompleted: boolean): Promise<Task | undefined>;
  clearTasks(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getTasks(): Promise<Task[]> {
    return await db.select().from(tasks).orderBy(asc(tasks.rank));
  }

  async createTasks(newTasks: InsertTask[]): Promise<Task[]> {
    if (newTasks.length === 0) return [];
    return await db.insert(tasks).values(newTasks).returning();
  }

  async updateTask(id: number, isCompleted: boolean): Promise<Task | undefined> {
    const [updated] = await db
      .update(tasks)
      .set({ isCompleted })
      .where(eq(tasks.id, id))
      .returning();
    return updated;
  }

  async clearTasks(): Promise<void> {
    await db.delete(tasks);
  }
}

export const storage = new DatabaseStorage();
