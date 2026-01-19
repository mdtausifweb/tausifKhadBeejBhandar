import { UserRole } from '@/types/user';

/**
 * Get role display name
 */
export function getRoleDisplayName(role: UserRole): string {
  const roleNames: Record<UserRole, string> = {
    [UserRole.ADMIN]: 'Administrator',
    [UserRole.VENDOR]: 'Vendor',
    [UserRole.CUSTOMER]: 'Customer',
  };
  return roleNames[role];
}

/**
 * Get role badge color
 */
export function getRoleBadgeColor(role: UserRole): string {
  const colors: Record<UserRole, string> = {
    [UserRole.ADMIN]: 'bg-red-500',
    [UserRole.VENDOR]: 'bg-purple-500',
    [UserRole.CUSTOMER]: 'bg-blue-500',
  };
  return colors[role];
}

/**
 * Get role icon
 */
export function getRoleIcon(role: UserRole): string {
  const icons: Record<UserRole, string> = {
    [UserRole.ADMIN]: '👑',
    [UserRole.VENDOR]: '🏪',
    [UserRole.CUSTOMER]: '👤',
  };
  return icons[role];
}

/**
 * Check if user can manage products
 */
export function canManageProducts(role: UserRole): boolean {
  return role === UserRole.ADMIN || role === UserRole.VENDOR;
}

/**
 * Check if user can manage orders
 */
export function canManageOrders(role: UserRole): boolean {
  return role === UserRole.ADMIN || role === UserRole.VENDOR;
}

/**
 * Check if user can manage users
 */
export function canManageUsers(role: UserRole): boolean {
  return role === UserRole.ADMIN;
}

/**
 * Check if user can view analytics
 */
export function canViewAnalytics(role: UserRole): boolean {
  return role === UserRole.ADMIN || role === UserRole.VENDOR;
}

/**
 * Check if user can access admin dashboard
 */
export function canAccessAdminDashboard(role: UserRole): boolean {
  return role === UserRole.ADMIN;
}

/**
 * Check if user can access vendor dashboard
 */
export function canAccessVendorDashboard(role: UserRole): boolean {
  return role === UserRole.VENDOR;
}

/**
 * Check if user can purchase products
 */
export function canPurchaseProducts(role: UserRole): boolean {
  return role === UserRole.CUSTOMER;
}

/**
 * Get accessible routes for a user role
 */
export function getAccessibleRoutes(role: UserRole): string[] {
  const baseRoutes = ['/'];

  const roleRoutes: Record<UserRole, string[]> = {
    [UserRole.ADMIN]: [
      '/admin',
      '/admin/dashboard',
      '/admin/products',
      '/admin/orders',
      '/admin/users',
      '/admin/analytics',
      '/admin/content/blog',
      '/admin/content/faq',
    ],
    [UserRole.VENDOR]: [
      '/vendor',
      '/vendor/dashboard',
      '/vendor/products',
      '/vendor/orders',
      '/vendor/analytics',
    ],
    [UserRole.CUSTOMER]: [
      '/user/dashboard',
      '/user/profile',
      '/user/orders',
      '/user/recommendations',
      '/cart',
      '/products',
      '/categories',
      '/blog',
    ],
  };

  return [...baseRoutes, ...roleRoutes[role]];
}

/**
 * Check if a user can access a specific route
 */
export function canAccessRoute(role: UserRole, route: string): boolean {
  const accessibleRoutes = getAccessibleRoutes(role);
  
  // Check for exact match or prefix match (for parameterized routes)
  return accessibleRoutes.some(
    accessibleRoute => 
      route === accessibleRoute || 
      route.startsWith(accessibleRoute + '/')
  );
}

/**
 * Get the default landing page for a user role
 */
export function getDefaultLandingPage(role: UserRole): string {
  const landingPages: Record<UserRole, string> = {
    [UserRole.ADMIN]: '/admin/dashboard',
    [UserRole.VENDOR]: '/vendor/dashboard',
    [UserRole.CUSTOMER]: '/user/dashboard',
  };
  return landingPages[role];
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
