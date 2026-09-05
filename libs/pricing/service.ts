import { db, pricingPlan } from '@libs/database';
import { eq, and, asc } from 'drizzle-orm';
import type { PlanWithMeta } from './types';
import { dbPlanToPlanWithMeta } from './types';

export class DynamicPlanService {
  async getActivePlans(): Promise<PlanWithMeta[]> {
    const rows = await db
      .select()
      .from(pricingPlan)
      .where(eq(pricingPlan.isActive, true))
      .orderBy(asc(pricingPlan.sortOrder), asc(pricingPlan.createdAt));

    return rows.map(dbPlanToPlanWithMeta);
  }

  async getPlanById(planId: string): Promise<PlanWithMeta | null> {
    const rows = await db
      .select()
      .from(pricingPlan)
      .where(eq(pricingPlan.id, planId))
      .limit(1);

    if (!rows.length) return null;
    return dbPlanToPlanWithMeta(rows[0]);
  }

  async getActivePlanById(planId: string): Promise<PlanWithMeta | null> {
    const rows = await db
      .select()
      .from(pricingPlan)
      .where(and(eq(pricingPlan.id, planId), eq(pricingPlan.isActive, true)))
      .limit(1);

    if (!rows.length) return null;
    return dbPlanToPlanWithMeta(rows[0]);
  }

  async getAllPlans(): Promise<PlanWithMeta[]> {
    const rows = await db
      .select()
      .from(pricingPlan)
      .orderBy(asc(pricingPlan.sortOrder), asc(pricingPlan.createdAt));

    return rows.map(dbPlanToPlanWithMeta);
  }
}

export const dynamicPlanService = new DynamicPlanService();
