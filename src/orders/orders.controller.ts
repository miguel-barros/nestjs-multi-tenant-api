import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { ApiHeader, ApiTags } from "@nestjs/swagger";
import { OrdersService, type CreateOrderInput } from "./orders.service";
import { TenantGuard, type TenantRequest } from "./tenant.guard";

@ApiTags("orders")
@ApiHeader({ name: "x-tenant-id", required: true })
@UseGuards(TenantGuard)
@Controller("orders")
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  list(@Req() req: TenantRequest) { return this.orders.listByTenant(req.tenantId!); }

  @Post()
  create(@Req() req: TenantRequest, @Body() body: CreateOrderInput) {
    return this.orders.create(req.tenantId!, body);
  }
}
