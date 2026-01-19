import { User, UserRole, VendorProfile } from '@/types/user';

/**
 * Demo user database - In a real app, this would be a backend database
 */

// Admin user
export const ADMIN_USER: User = {
  id: 'admin-001',
  email: 'admin@khad.com',
  name: 'Admin User',
  phone: '+923001234567',
  role: UserRole.ADMIN,
  createdAt: new Date(2023, 0, 1).toISOString(),
};

// Vendor users
export const VENDOR_USERS: VendorProfile[] = [
  {
    id: 'vendor-001',
    email: 'vendor1@khad.com',
    name: 'Ahmed Khan',
    phone: '+923001111111',
    role: UserRole.VENDOR,
    createdAt: new Date(2023, 1, 15).toISOString(),
    shopName: 'Khan Agricultural Supplies',
    shopDescription: 'Premium organic fertilizers and farming tools',
    totalProducts: 45,
    totalSales: 12500,
    averageRating: 4.8,
  },
  {
    id: 'vendor-002',
    email: 'vendor2@khad.com',
    name: 'Fatima Malik',
    phone: '+923002222222',
    role: UserRole.VENDOR,
    createdAt: new Date(2023, 2, 20).toISOString(),
    shopName: 'Green Earth Supplies',
    shopDescription: 'Eco-friendly pesticides and organic solutions',
    totalProducts: 32,
    totalSales: 8900,
    averageRating: 4.6,
  },
  {
    id: 'vendor-003',
    email: 'vendor3@khad.com',
    name: 'Muhammad Hassan',
    phone: '+923003333333',
    role: UserRole.VENDOR,
    createdAt: new Date(2023, 3, 10).toISOString(),
    shopName: 'Pro Tools Hub',
    shopDescription: 'Industrial farming tools and equipment',
    totalProducts: 28,
    totalSales: 6700,
    averageRating: 4.5,
  },
];

// Customer users
export const CUSTOMER_USERS: User[] = [
  {
    id: 'customer-001',
    email: 'customer1@example.com',
    name: 'Ali Ahmed',
    phone: '+923004444444',
    role: UserRole.CUSTOMER,
    createdAt: new Date(2023, 4, 5).toISOString(),
  },
  {
    id: 'customer-002',
    email: 'customer2@example.com',
    name: 'Zainab Khan',
    phone: '+923005555555',
    role: UserRole.CUSTOMER,
    createdAt: new Date(2023, 5, 12).toISOString(),
  },
  {
    id: 'customer-003',
    email: 'customer3@example.com',
    name: 'Hassan Malik',
    phone: '+923006666666',
    role: UserRole.CUSTOMER,
    createdAt: new Date(2023, 6, 18).toISOString(),
  },
  {
    id: 'customer-004',
    email: 'customer4@example.com',
    name: 'Aisha Khan',
    phone: '+923007777777',
    role: UserRole.CUSTOMER,
    createdAt: new Date(2023, 7, 22).toISOString(),
  },
  {
    id: 'customer-005',
    email: 'customer5@example.com',
    name: 'Bilal Ahmed',
    phone: '+923008888888',
    role: UserRole.CUSTOMER,
    createdAt: new Date(2023, 8, 30).toISOString(),
  },
];

/**
 * All users in the system
 */
export const ALL_USERS: User[] = [
  ADMIN_USER,
  ...VENDOR_USERS,
  ...CUSTOMER_USERS,
];

/**
 * Demo password for all test users (in production, passwords would be hashed)
 */
export const DEMO_PASSWORD = 'password123';

/**
 * Find a user by email
 */
export function findUserByEmail(email: string): User | undefined {
  return ALL_USERS.find(user => user.email.toLowerCase() === email.toLowerCase());
}

/**
 * Find a user by id
 */
export function findUserById(id: string): User | undefined {
  return ALL_USERS.find(user => user.id === id);
}

/**
 * Get users by role
 */
export function getUsersByRole(role: UserRole): User[] {
  return ALL_USERS.filter(user => user.role === role);
}

/**
 * Verify user credentials
 * In production, this would use bcrypt or similar
 */
export function verifyCredentials(email: string, password: string): User | null {
  const user = findUserByEmail(email);
  
  // Demo verification - in production use proper password hashing
  if (user && password === DEMO_PASSWORD) {
    return user;
  }
  
  return null;
}

/**
 * Generate a mock JWT token
 * In production, use a proper JWT library
 */
export function generateMockToken(userId: string): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    userId,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 hours
  }));
  const signature = btoa('mock-signature-' + userId);
  
  return `${header}.${payload}.${signature}`;
}
