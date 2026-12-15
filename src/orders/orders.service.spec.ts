import { OrdersService } from "./orders.service";

describe("OrdersService (multi-tenant isolation)", () => {
  it("does not leak orders between tenants", () => {
    const service = new OrdersService();
    service.create("tenant-a", { customer: "Customer A", totalCents: 1000 });
    service.create("tenant-b", { customer: "Customer B", totalCents: 2000 });
    expect(service.listByTenant("tenant-a")).toHaveLength(1);
    expect(service.listByTenant("tenant-a")[0].customer).toBe("Customer A");
    expect(service.listByTenant("tenant-b")).toHaveLength(1);
  });
});
