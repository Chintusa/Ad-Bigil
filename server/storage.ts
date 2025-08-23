import { reports, type Report, type InsertReport, type UpdateReport } from "@shared/schema";
import { db } from "./db";
import { eq, desc, ilike, or } from "drizzle-orm";

export interface IStorage {
  // Report methods
  getAllReports(): Promise<Report[]>;
  getReportById(id: string): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  updateReport(id: string, report: UpdateReport): Promise<Report | undefined>;
  deleteReport(id: string): Promise<boolean>;
  searchReports(query: string): Promise<Report[]>;
  getReportsByStatus(status: string): Promise<Report[]>;
  getReportsStats(): Promise<{
    total: number;
    pending: number;
    inReview: number;
    resolved: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getAllReports(): Promise<Report[]> {
    return await db.select().from(reports).orderBy(desc(reports.createdAt));
  }

  async getReportById(id: string): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report || undefined;
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const [report] = await db
      .insert(reports)
      .values({
        ...insertReport,
        updatedAt: new Date(),
      })
      .returning();
    return report;
  }

  async updateReport(id: string, updateReport: UpdateReport): Promise<Report | undefined> {
    const [report] = await db
      .update(reports)
      .set({
        ...updateReport,
        updatedAt: new Date(),
      })
      .where(eq(reports.id, id))
      .returning();
    return report || undefined;
  }

  async deleteReport(id: string): Promise<boolean> {
    const result = await db.delete(reports).where(eq(reports.id, id)).returning();
    return result.length > 0;
  }

  async searchReports(query: string): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .where(ilike(reports.description, `%${query}%`))
      .orderBy(desc(reports.createdAt));
  }

  async getReportsByStatus(status: string): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .where(eq(reports.status, status as any))
      .orderBy(desc(reports.createdAt));
  }

  async getReportsStats(): Promise<{
    total: number;
    pending: number;
    inReview: number;
    resolved: number;
  }> {
    const allReports = await db.select().from(reports);
    
    return {
      total: allReports.length,
      pending: allReports.filter(r => r.status === 'pending').length,
      inReview: allReports.filter(r => r.status === 'in_review').length,
      resolved: allReports.filter(r => r.status === 'resolved').length,
    };
  }
}

export const storage = new DatabaseStorage();
