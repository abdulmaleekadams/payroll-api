// auth/jwt-payload.interface.ts
export interface JwtPayload {
  sub: string;
  email: string;
  companyId: number;
  roleId: number;
  id: number;
}
