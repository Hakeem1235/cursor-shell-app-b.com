import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Target, Search, Bell, User, LogOut, Sun, Moon, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../contexts/AuthContext';
import { useAdminAuth } from '../contexts/AdminAuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { isAdmin } = useAdminAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`sticky top-0 z-50 ${
      isDarkMode 
        ? 'bg-[#2E2F36]/95 border-b border-[#00FFD6]/20' 
        : 'bg-white/95 border-b border-blue-200'
    } backdrop-blur-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className={`w-8 h-8 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
                  : 'bg-gradient-to-r from-blue-500 to-indigo-500'
              } rounded-lg flex items-center justify-center`}>
                <span className={`${isDarkMode ? 'text-black' : 'text-white'} font-bold text-sm`}>BC</span>
              </div>
              <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-xl`}>B.Com Buddy</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/dashboard" className={`flex items-center space-x-2 ${
              isDarkMode 
                ? 'text-[#CFCFCF] hover:text-[#00FFD6]' 
                : 'text-gray-600 hover:text-blue-600'
            } transition-colors`}>
              <Home size={20} />
              <span>Dashboard</span>
            </Link>
            <Link to="/exam-prep" className={`flex items-center space-x-2 ${
              isDarkMode 
                ? 'text-[#CFCFCF] hover:text-[#00FFD6]' 
                : 'text-gray-600 hover:text-blue-600'
            } transition-colors`}>
              <BookOpen size={20} />
              <span>Exam Prep</span>
            </Link>
            <Link to="/progress" className={`flex items-center space-x-2 ${
              isDarkMode 
                ? 'text-[#CFCFCF] hover:text-[#00FFD6]' 
                : 'text-gray-600 hover:text-blue-600'
            } transition-colors`}>
              <Target size={20} />
              <span>Progress</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleTheme}
              className={isDarkMode ? 'text-[#CFCFCF] hover:text-[#00FFD6]' : 'text-gray-600 hover:text-blue-600'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            <Button variant="ghost" size="sm" className={isDarkMode ? 'text-[#CFCFCF] hover:text-[#00FFD6]' : 'text-gray-600 hover:text-blue-600'}>
              <Search size={20} />
            </Button>
            <Button variant="ghost" size="sm" className={isDarkMode ? 'text-[#CFCFCF] hover:text-[#00FFD6]' : 'text-gray-600 hover:text-blue-600'}>
              <Bell size={20} />
            </Button>
            <div className="flex items-center space-x-2">
              {user && isAdmin && (
                <Link to="/admin" className={`flex items-center space-x-2 ${
                  isDarkMode 
                    ? 'text-[#00FFD6] hover:text-[#A8FF00]' 
                    : 'text-blue-600 hover:text-indigo-600'
                } transition-colors`}>
                  <Shield size={20} />
                  <span className="hidden sm:block">Admin Panel</span>
                </Link>
              )}
              <Link to="/profile" className={`flex items-center space-x-2 ${
                isDarkMode 
                  ? 'text-[#CFCFCF] hover:text-[#00FFD6]' 
                  : 'text-gray-600 hover:text-blue-600'
              } transition-colors`}>
                <User size={20} />
                <span className="hidden sm:block">{user?.name}</span>
              </Link>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout} 
                className={isDarkMode ? 'text-[#CFCFCF] hover:text-red-400' : 'text-gray-600 hover:text-red-500'}
              >
                <LogOut size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
