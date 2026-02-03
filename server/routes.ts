import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.tasks.list.path, async (req, res) => {
    const tasks = await storage.getTasks();
    res.json(tasks);
  });

  app.post(api.tasks.createBatch.path, async (req, res) => {
    try {
      const input = api.tasks.createBatch.input.parse(req.body);
      
      // Clear existing tasks first to keep it clean for the new session
      await storage.clearTasks();
      
      const tasks = await storage.createTasks(input.tasks);
      res.status(201).json(tasks);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.tasks.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.tasks.update.input.parse(req.body);
      
      if (input.isCompleted === undefined) {
         return res.status(400).json({ message: "isCompleted is required" });
      }

      const updated = await storage.updateTask(id, input.isCompleted);
      
      if (!updated) {
        return res.status(404).json({ message: "Task not found" });
      }
      
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.tasks.clear.path, async (req, res) => {
    await storage.clearTasks();
    res.status(204).send();
  });

  return httpServer;
}
