import { db } from "./db";
import { specialists, type Specialist, type InsertSpecialist } from "@shared/schema";
import { eq, ilike, and } from "drizzle-orm";

export interface IStorage {
  getSpecialists(filters?: {
    search?: string;
    industry?: string;
    city?: string;
    isRemote?: boolean;
  }): Promise<Specialist[]>;
  getSpecialist(id: number): Promise<Specialist | undefined>;
  createSpecialist(specialist: InsertSpecialist): Promise<Specialist>;
}

export class DatabaseStorage implements IStorage {
  async getSpecialists(filters?: {
    search?: string;
    industry?: string;
    city?: string;
    isRemote?: boolean;
  }): Promise<Specialist[]> {
    let conditions = [];
    
    if (filters?.search) {
      // Simple search across name and bio
      conditions.push(ilike(specialists.name, `%${filters.search}%`));
    }
    
    if (filters?.industry) {
      conditions.push(ilike(specialists.industry, `%${filters.industry}%`));
    }
    
    if (filters?.city) {
      conditions.push(ilike(specialists.city, `%${filters.city}%`));
    }
    
    if (filters?.isRemote) {
      conditions.push(eq(specialists.isRemote, true));
    }

    if (conditions.length === 0) {
      return await db.select().from(specialists);
    }
    
    return await db.select().from(specialists).where(and(...conditions));
  }

  async getSpecialist(id: number): Promise<Specialist | undefined> {
    const [specialist] = await db.select().from(specialists).where(eq(specialists.id, id));
    return specialist;
  }

  async createSpecialist(insertSpecialist: InsertSpecialist): Promise<Specialist> {
    const [specialist] = await db.insert(specialists).values(insertSpecialist).returning();
    return specialist;
  }
}

export const storage = new DatabaseStorage();
