import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './AuthContext';

interface AdminUser {
  uid: string;
  email: string;
  role: 'admin' | 'super_admin' | 'content_manager';
  permissions: string[];
  name: string;
  isActive: boolean;
}

interface AdminAuthContextType {
  adminUser: AdminUser | null;
  isAdmin: boolean;
  hasPermission: (permission: string) => boolean;
  loading: boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!user) {
        setAdminUser(null);
        setLoading(false);
        return;
      }

      try {
        // Check if user is an admin
        const adminDoc = await getDoc(doc(db, 'admins', user.id));
        
        if (adminDoc.exists()) {
          const adminData = adminDoc.data();
          if (adminData.isActive) {
            setAdminUser({
              uid: user.id,
              email: user.email,
              role: adminData.role,
              permissions: adminData.permissions || [],
              name: adminData.name || user.name,
              isActive: adminData.isActive
            });
          } else {
            setAdminUser(null);
          }
        } else {
          setAdminUser(null);
        }
      } catch (error) {
        console.error('Error checking admin status:', error);
        setAdminUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAdminStatus();
  }, [user]);

  const hasPermission = (permission: string): boolean => {
    if (!adminUser) return false;
    
    // Super admin has all permissions
    if (adminUser.role === 'super_admin') return true;
    
    // Check specific permission
    return adminUser.permissions.includes(permission);
  };

  const isAdmin = !!adminUser;

  return (
    <AdminAuthContext.Provider value={{
      adminUser,
      isAdmin,
      hasPermission,
      loading
    }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
