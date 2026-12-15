import { BadRequestException, CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import type { Request } from "express";

export interface TenantRequest extends Request { tenantId?: string; }

// No tenant, no conversation: block it here before it reaches the service
@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<TenantRequest>();
    const tenantId = req.header("x-tenant-id");
    if (!tenantId) throw new BadRequestException("Header x-tenant-id is required");
    req.tenantId = tenantId;
    return true;
  }
}
