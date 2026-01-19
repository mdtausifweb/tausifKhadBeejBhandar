# Three-Tier User System Documentation

## Overview

This project implements a comprehensive three-tier user authentication system with role-based access control:

1. **Admin Users** - Full system access with management capabilities
2. **Vendor Users** - Limited access to manage their products and orders
3. **Customer Users** - Standard customer access to browse and purchase

## Demo Credentials

### Test Accounts

Use the following credentials to test different roles:

**Admin Account:**
- Email: `admin@khad.com`
- Password: `password123`
- Access: Full admin dashboard and management features

**Vendor Accounts:**
1. `vendor1@khad.com` - Khan Agricultural Supplies
2. `vendor2@khad.com` - Green Earth Supplies
3. `vendor3@khad.com` - Pro Tools Hub
- Password: `password123` (all vendors)

**Customer Accounts:**
1. `customer1@example.com` - Ali Ahmed
2. `customer2@example.com` - Zainab Khan
3. `customer3@example.com` - Hassan Malik
4. `customer4@example.com` - Aisha Khan
5. `customer5@example.com` - Bilal Ahmed
- Password: `password123` (all customers)

## Architecture

### Type System (`src/types/user.ts`)

```typescript
enum UserRole {
  ADMIN = 'admin',
  VENDOR = 'vendor',
  CUSTOMER = 'customer',
}

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}
```

### Demo Data System (`src/app/lib/demoData.ts`)

The demo data system provides:
- Pre-configured test users with different roles
- Credential verification without a backend
- Mock JWT token generation
- User lookup utilities

**Key Functions:**
- `findUserByEmail(email)` - Find user by email
- `findUserById(id)` - Find user by ID
- `getUsersByRole(role)` - Get all users with a specific role
- `verifyCredentials(email, password)` - Verify login credentials
- `generateMockToken(userId)` - Generate a mock JWT token

### Authentication Context (`src/app/context/AuthContext.tsx`)

Enhanced with role support:

```typescript
const { 
  user,              // Current user object
  isAuthenticated,   // Boolean indicating if logged in
  userRole,          // Current user's role
  isLoading,         // Loading state
  login,             // Login function
  register,          // Register function
  logout,            // Logout function
  hasRole,           // Check if user has a role
  isAdmin,           // Check if user is admin
  isVendor,          // Check if user is vendor
  isCustomer,        // Check if user is customer
} = useAuth();
```

### Route Protection (`src/app/lib/protectedRoute.tsx`)

**ProtectedRoute Component:**
```tsx
<ProtectedRoute requiredRole={UserRole.ADMIN}>
  <AdminDashboard />
</ProtectedRoute>
```

**Protection Hooks:**
- `usePermission(role)` - Check permission
- `useAdminAccess()` - Check admin access
- `useVendorAccess()` - Check vendor access
- `useCustomerAccess()` - Check customer access

### Authorization Utilities (`src/app/lib/authUtils.ts`)

Helper functions for authorization:
- `canManageProducts(role)` - Check if user can manage products
- `canManageOrders(role)` - Check if user can manage orders
- `canManageUsers(role)` - Check if user can manage users
- `canViewAnalytics(role)` - Check if user can view analytics
- `getAccessibleRoutes(role)` - Get accessible routes for a role
- `canAccessRoute(role, route)` - Check if user can access a route
- `getDefaultLandingPage(role)` - Get default page for role
- `getRoleDisplayName(role)` - Get display name for role
- `getRoleBadgeColor(role)` - Get badge color for role
- `getRoleIcon(role)` - Get icon for role

## User Permissions by Role

### Admin Users
- ✅ Manage all products (create, edit, delete)
- ✅ View and manage all orders
- ✅ Manage user accounts
- ✅ Access analytics dashboard
- ✅ Manage blog content and FAQ
- ✅ Access admin panel

### Vendor Users
- ✅ Manage their own products
- ✅ View their sales and orders
- ✅ Access vendor dashboard
- ✅ View their analytics
- ❌ Manage other vendors' products
- ❌ Manage users

### Customer Users
- ✅ Browse products
- ✅ Purchase products
- ✅ View order history
- ✅ Access user profile
- ✅ Access recommendations
- ❌ Manage products
- ❌ Access admin features

## Session Management

### localStorage Keys

The authentication system uses localStorage to maintain sessions:

```javascript
// Store user data
localStorage.setItem('user', JSON.stringify(user))

// Store authentication token
localStorage.setItem('authToken', token)
```

### Session Features

- **Automatic login on refresh** - User session persists across page reloads
- **Secure logout** - Clear all stored credentials on logout
- **Token expiration** - Tokens expire after 24 hours
- **Cookie support** - Optional httpOnly cookies for additional security

## API Routes

### Authentication Routes

**POST `/api/auth/login`**
```javascript
// Request
{ email: string, password: string }

// Response
{
  success: boolean,
  token: string,
  user: User,
  expiresIn: number
}
```

**POST `/api/auth/register`**
```javascript
// Request
{
  email: string,
  password: string,
  name: string,
  phone?: string,
  role?: UserRole
}

// Response
{
  success: boolean,
  user: User
}
```

**POST `/api/auth/logout`**
```javascript
// Response
{ success: boolean }
```

## Usage Examples

### Using Authentication in Components

```tsx
'use client';

import { useAuth } from '@/app/context/AuthContext';
import { UserRole } from '@/types/user';

export function MyComponent() {
  const { user, isAdmin, hasRole, logout } = useAuth();

  if (!user) return <div>Please log in</div>;

  return (
    <div>
      <p>Welcome, {user.name}!</p>
      {isAdmin() && <button>Admin Panel</button>}
      {hasRole(UserRole.VENDOR) && <button>Vendor Panel</button>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Protecting Routes

```tsx
import { ProtectedRoute } from '@/app/lib/protectedRoute';
import { UserRole } from '@/types/user';

export function AdminPage() {
  return (
    <ProtectedRoute requiredRole={UserRole.ADMIN}>
      <AdminContent />
    </ProtectedRoute>
  );
}
```

### Using Permission Utilities

```tsx
import { canManageProducts, getDefaultLandingPage } from '@/app/lib/authUtils';
import { useAuth } from '@/app/context/AuthContext';

export function UserDashboard() {
  const { user } = useAuth();

  if (!user) return null;

  const canManage = canManageProducts(user.role);
  const landingPage = getDefaultLandingPage(user.role);

  return (
    <div>
      {canManage && <ProductManagement />}
      <a href={landingPage}>Dashboard</a>
    </div>
  );
}
```

## File Structure

```
src/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── login/
│   │       │   └── route.ts
│   │       ├── register/
│   │       │   └── route.ts
│   │       └── logout/
│   │           └── route.ts
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── lib/
│   │   ├── demoData.ts          # Demo user data
│   │   ├── authUtils.ts         # Auth utilities
│   │   └── protectedRoute.tsx   # Route protection
│   └── (public)/
│       ├── login/
│       ├── register/
│       └── ...
├── types/
│   └── user.ts                  # User types
└── ...
```

## Security Notes

⚠️ **This is a demo authentication system. For production:**

1. **Use a proper backend** - Implement real database and authentication
2. **Hash passwords** - Use bcrypt or similar for password hashing
3. **Real JWT tokens** - Use proper JWT library (jsonwebtoken)
4. **HTTPS only** - Always use HTTPS in production
5. **Secure cookies** - Set httpOnly, secure, and sameSite flags
6. **Rate limiting** - Implement rate limiting on auth endpoints
7. **Session management** - Use secure session management
8. **CSRF protection** - Implement CSRF tokens

## Next Steps

To integrate this with a real backend:

1. Replace `demoData.ts` with actual database queries
2. Implement proper password hashing
3. Use a real JWT library
4. Add API authentication middleware
5. Implement refresh token rotation
6. Add audit logging

## Testing

Test the system with the provided demo credentials:

```bash
# Test admin login
Email: admin@khad.com
Password: password123

# Test vendor login
Email: vendor1@khad.com
Password: password123

# Test customer login
Email: customer1@example.com
Password: password123
```
