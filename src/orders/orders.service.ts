import { Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import type { Order } from "./order.entity";

export interface CreateOrderInput { customer: string; totalCents: number; }

// In memory only, so the demo runs without a database. In a real setup
// this tenant filter is backed up by RLS in Postgres (db/rls.sql). Two layers.
@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  listByTenant(tenantId: string): Order[] {
    return this.orders.filter((o) => o.tenantId === tenantId);
  }

  create(tenantId: string, input: CreateOrderInput): Order {
    if (input.totalCents < 0) throw new Error("totalCents cannot be negative");
    const order: Order = { id: randomUUID(), tenantId, customer: input.customer, totalCents: input.totalCents, createdAt: new Date().toISOString() };
    this.orders.push(order);
    return order;
  }
}
