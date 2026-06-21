export interface Business {
  id: string;
  name: string;
  category: string;
  phone: string;
  city: string;
  slug: string;
  is_active: boolean;
  created_at: string;
}

export interface CEOProfile {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  pin_code: string;
  role: "ceo";
  is_active: boolean;
  is_verified: boolean;
}

export interface Branch {
  id: string;
  name: string;
  city: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface OnboardingState {
  current_step: number;
  business: Business | null;
  ceo: CEOProfile | null;
  branches: Branch[];
  departments: Department[];
  blueprint: string | null;
  theme: string | null;
  catalog_items: {
    name: string;
    description: string;
    price: number;
    category: string;
    image_url?: string;
    current_stock: number;
  }[];
  is_activated: boolean;
}

export interface AuditLog {
  id: string;
  event_type: string;
  actor: string;
  resource_type: string;
  payload: string;
  created_at: string;
}

export type CARSSRole = "superadmin" | "ceo" | "manager" | "staff";

export interface RoleDefinition {
  role: CARSSRole;
  level: number;
  label: string;
  description: string;
}

export interface AppRoute {
  path: string;
  label: string;
  territory: string;
  requiredRole: CARSSRole;
  constitutionalDependency: string;
  futureDataDependency: string;
}

export interface SidebarItem {
  path: string;
  label: string;
  icon: string;
  requiredRole: CARSSRole;
}

export interface NavigationGroup {
  id: string;
  groupTitle: string;
  items: SidebarItem[];
}
