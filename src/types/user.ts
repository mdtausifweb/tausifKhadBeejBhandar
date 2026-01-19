/**
 * User roles in the system
 */
export enum UserRole {
  ADMIN = 'admin',
  VENDOR = 'vendor',
  CUSTOMER = 'customer',
}

/**
 * User interface with role information
 */
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}

/**
 * Authentication response
 */
export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}

/**
 * Vendor specific information
 */
export interface VendorProfile extends User {
  shopName: string;
  shopDescription?: string;
  totalProducts?: number;
  totalSales?: number;
  averageRating?: number;
}

/**
 * Admin specific information
 */
export interface AdminProfile extends User {
  permissions?: string[];
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Registration data
 */
export interface RegisterData extends LoginCredentials {
  name: string;
  phone?: string;
  role?: UserRole;
}
