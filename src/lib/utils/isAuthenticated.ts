import { protectedRoutes } from "@/lib/routes/proctectedRoutes";

export const isAuthenticated = (route: string): boolean => {
  // Todo:
  // - JWT Token Validation before allowing user to visit protected route
  // - Validate routes per roles e.g User, Admin, Super Admin etc
  return protectedRoutes.includes(route);
};