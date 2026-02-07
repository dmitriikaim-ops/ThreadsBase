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
      return res.status(404).json({ message: 'Специалист не найден' });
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
      name: "Анна Петрова",
      threadsUsername: "anna.pr",
      industry: "PR и коммуникации",
      city: "Москва",
      isRemote: true,
      bio: "Старший PR-менеджер с 5-летним опытом в Tech. Помогаю стартапам попадать в Tier-1 СМИ.",
      photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      portfolioUrl: "https://behance.net/annapr",
    });
    await storage.createSpecialist({
      name: "Алексей Иванов",
      threadsUsername: "alex_marketing",
      industry: "Цифровой маркетинг",
      city: "Санкт-Петербург",
      isRemote: true,
      bio: "Growth Hacker и эксперт по перформанс-маркетингу. Специалист по платным каналам и PPC.",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      portfolioUrl: "https://alex-mktg.com",
    });
    await storage.createSpecialist({
      name: "Мария Сидорова",
      threadsUsername: "design_maria",
      industry: "Продуктовый дизайн",
      city: "Ереван",
      isRemote: true,
      bio: "UX/UI дизайнер, влюбленный в минималистичные интерфейсы и доступный веб-дизайн.",
      photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      portfolioUrl: "https://dribbble.com/design_maria",
    });
  }
}
