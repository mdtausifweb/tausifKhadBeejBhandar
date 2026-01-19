'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';
import { UserRole } from '@/types/user';

/**
 * Component that protects routes based on user role
 */
export const ProtectedRoute: React.FC<{
  children: React.ReactNode;
  requiredRole?: UserRole | UserRole[];
  fallback?: React.ReactNode;
}> = ({ children, requiredRole, fallback }) => {
  const router = useRouter();
  const { user, isLoading, hasRole } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  // Not authenticated
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">Please log in to access this page.</p>
          <button
            onClick={() => router.push('/login')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Check role if required
  if (requiredRole && !hasRole(requiredRole)) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
            <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Go Home
            </button>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
};

/**
 * Hook to check if user has permission
 */
export function usePermission(requiredRole?: UserRole | UserRole[]) {
  const { user, hasRole } = useAuth();

  if (!user) return false;
  if (!requiredRole) return true;

  return hasRole(requiredRole);
}

/**
 * Hook to check if user has admin role
 */
export function useAdminAccess() {
  const { isAdmin, isLoading, user } = useAuth();
  return { isAdmin: isAdmin(), isLoading, user };
}

/**
 * Hook to check if user has vendor role
 */
export function useVendorAccess() {
  const { isVendor, isLoading, user } = useAuth();
  return { isVendor: isVendor(), isLoading, user };
}

/**
 * Hook to check if user has customer role
 */
export function useCustomerAccess() {
  const { isCustomer, isLoading, user } = useAuth();
  return { isCustomer: isCustomer(), isLoading, user };
}
