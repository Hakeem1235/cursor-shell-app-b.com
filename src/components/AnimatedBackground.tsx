import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function AnimatedBackground() {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className={`absolute inset-0 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-[#0F0F1F] via-[#181A24] to-[#2E2F36]' 
          : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'
      }`} />
      
      {/* Animated particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 ${
              isDarkMode ? 'bg-[#00FFD6]' : 'bg-blue-400'
            } rounded-full opacity-20 animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      {/* Gradient orbs */}
      <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-[#00FFD6]/10 to-[#A8FF00]/10' 
          : 'bg-gradient-to-r from-blue-200/30 to-indigo-200/30'
      } rounded-full blur-3xl animate-pulse`} />
      <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-[#A8FF00]/10 to-[#FF9800]/10' 
          : 'bg-gradient-to-r from-indigo-200/30 to-purple-200/30'
      } rounded-full blur-3xl animate-pulse`} style={{ animationDelay: '1s' }} />
    </div>
  );
}
