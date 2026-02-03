import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // List specialists
  app.get(api.specialists.list.path, async (req, res) => {
    const filters = {
      search: req.query.search as string | undefined,
      industry: req.query.industry as string | undefined,
      city: req.query.city as string | undefined,
      isRemote: req.query.isRemote === 'true' ? true : undefined,
    };
    
    const result = await storage.getSpecialists(filters);
    res.json(result);
  });

  // Get single specialist
  app.get(api.specialists.get.path, async (req, res) => {
    const specialist = await storage.getSpecialist(Number(req.params.id));
    if (!specialist) {
      return res.status(404).json({ message: 'Specialist not found' });
    }
    res.json(specialist);
  });

  // Create specialist
  app.post(api.specialists.create.path, async (req, res) => {
    try {
      const input = api.specialists.create.input.parse(req.body);
      const specialist = await storage.createSpecialist(input);
      res.status(201).json(specialist);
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

  // Seed data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getSpecialists();
  if (existing.length === 0) {
    console.log("Seeding database with initial specialists...");
    await storage.createSpecialist({
      name: "Anna Petrova",
      threadsUsername: "anna.pr",
      industry: "PR & Communications",
      city: "Moscow",
      isRemote: true,
      bio: "Senior PR Manager with 5 years of experience in Tech. Helping startups get featured in Tier-1 media.",
    });
    await storage.createSpecialist({
      name: "Alexey Ivanov",
      threadsUsername: "alex_marketing",
      industry: "Digital Marketing",
      city: "Saint Petersburg",
      isRemote: true,
      bio: "Growth Hacker and Performance Marketer. Expert in paid social and PPC.",
    });
    await storage.createSpecialist({
      name: "Maria Sidorova",
      threadsUsername: "design_maria",
      industry: "Product Design",
      city: "Yerevan",
      isRemote: true,
      bio: "UX/UI Designer passionate about minimalistic interfaces and accessible web design.",
    });
    await storage.createSpecialist({
      name: "Dmitry Volkov",
      threadsUsername: "code_dmitry",
      industry: "Software Engineering",
      city: "Tbilisi",
      isRemote: true,
      bio: "Fullstack Developer (React/Node.js). Building scalable web applications.",
    });
  }
}
