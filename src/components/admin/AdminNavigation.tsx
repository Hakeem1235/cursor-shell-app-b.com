import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Users, 
  Gamepad2, 
  Video, 
  FileText, 
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAdminAuth } from '@/contexts/AdminAuthContext';

interface AdminNavigationProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

const AdminNavigation: React.FC<AdminNavigationProps> = ({ 
  isSidebarOpen, 
  setIsSidebarOpen 
}) => {
  const location = useLocation();
  const { logout } = useAuth();
  const { adminUser, hasPermission } = useAdminAuth();

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: <LayoutDashboard className="w-5 h-5" />
    },
    {
      name: 'Learning Modules',
      href: '/admin/learning-modules',
      icon: <FileText className="w-5 h-5" />,
      permission: 'manage_content'
    },
    {
      name: 'Tutors',
      href: '/admin/tutors',
      icon: <Users className="w-5 h-5" />,
      permission: 'manage_tutors'
    },
    {
      name: 'Simulators',
      href: '/admin/simulators',
      icon: <Gamepad2 className="w-5 h-5" />,
      permission: 'manage_simulators'
    },
    {
      name: 'Media',
      href: '/admin/media',
      icon: <Video className="w-5 h-5" />,
      permission: 'manage_media'
    },
    {
      name: 'Content',
      href: '/admin/content',
      icon: <FileText className="w-5 h-5" />,
      permission: 'manage_content'
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: <Settings className="w-5 h-5" />,
      permission: 'manage_settings'
    }
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="bg-white shadow-sm border-gray-200"
        >
          {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 shadow-sm transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 border-b border-gray-200 bg-white">
            <h1 className="text-xl font-bold text-gray-900">
              B.Com Buddy Admin
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href || 
                              (item.href !== '/admin' && location.pathname.startsWith(item.href));
              
              // Check permission if required
              if (item.permission && !hasPermission(item.permission)) {
                return null;
              }
              
              return (
                <Link key={item.href} to={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start ${
                      isActive 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item.icon}
                    <span className="ml-3">{item.name}</span>
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* User Info */}
          {adminUser && (
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="mb-3">
                <div className="text-sm font-medium text-gray-900">
                  {adminUser.name}
                </div>
                <div className="text-xs text-gray-500">
                  {adminUser.role} • {adminUser.email}
                </div>
              </div>
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-5 h-5" />
                <span className="ml-3">Logout</span>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default AdminNavigation;
