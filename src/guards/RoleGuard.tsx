import React from "react";
import { CARSSRole } from "../types";
import { hasClearance } from "../navigation/NavigationConfig";

interface RoleGuardProps {
  currentRole: CARSSRole | null;
  requiredRole: CARSSRole;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function RoleGuard({ currentRole, requiredRole, fallback = null, children }: RoleGuardProps) {
  if (!currentRole) return <>{fallback}</>;
  
  const authorized = hasClearance(currentRole, requiredRole);
  
  if (!authorized) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
