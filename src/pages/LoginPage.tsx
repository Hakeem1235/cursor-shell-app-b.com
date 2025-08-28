import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import AnimatedBackground from '../components/AnimatedBackground';
import { useTheme } from '../contexts/ThemeContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await login(email, password);
      toast({
        title: "Welcome back!",
        description: "You've successfully logged in.",
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Please check your credentials and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      <AnimatedBackground />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className={`w-10 h-10 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
                : 'bg-gradient-to-r from-blue-500 to-indigo-500'
            } rounded-lg flex items-center justify-center`}>
              <span className={`${isDarkMode ? 'text-black' : 'text-white'} font-bold`}>BC</span>
            </div>
            <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-2xl`}>B.Com Buddy</span>
          </Link>
          
          <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Welcome Back</h1>
          <p className={isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}>Login to continue your learning journey</p>
        </div>

        <Card className={`${
          isDarkMode 
            ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
            : 'bg-white/70 border-blue-200'
        } backdrop-blur-sm`}>
          <CardHeader>
            <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-center`}>Login to Your Account</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={
                    isDarkMode 
                      ? 'bg-[#181A24] border-[#00FFD6]/30 text-white placeholder:text-[#CFCFCF] focus:border-[#00FFD6]' 
                      : 'bg-white border-blue-300 text-gray-900 placeholder:text-gray-500 focus:border-blue-500'
                  }
                />
              </div>
              
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={
                    isDarkMode 
                      ? 'bg-[#181A24] border-[#00FFD6]/30 text-white placeholder:text-[#CFCFCF] focus:border-[#00FFD6]' 
                      : 'bg-white border-blue-300 text-gray-900 placeholder:text-gray-500 focus:border-blue-500'
                  }
                />
              </div>
              
              <Button 
                type="submit" 
                className={`w-full ${
                  isDarkMode 
                    ? 'bg-[#00FFD6] text-black hover:bg-[#00FFD6]/90 hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25'
                } transition-all duration-300`}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login to Start Learning'}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className={isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}>
                Don't have an account?{' '}
                <Link to="/signup" className={`${
                  isDarkMode ? 'text-[#A8FF00] hover:text-[#A8FF00]/80' : 'text-green-600 hover:text-green-700'
                } transition-colors`}>
                  Sign up here
                </Link>
              </p>
            </div>
            
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className={`w-full border-t ${
                    isDarkMode ? 'border-[#00FFD6]/20' : 'border-blue-200'
                  }`} />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className={`px-2 ${
                    isDarkMode ? 'bg-[#2E2F36] text-[#CFCFCF]' : 'bg-white text-gray-600'
                  }`}>Or continue with</span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button variant="outline" className={
                  isDarkMode 
                    ? 'border-[#00FFD6]/30 text-[#CFCFCF] hover:bg-[#00FFD6]/10' 
                    : 'border-blue-300 text-gray-600 hover:bg-blue-50'
                }>
                  Google
                </Button>
                <Button variant="outline" className={
                  isDarkMode 
                    ? 'border-[#00FFD6]/30 text-[#CFCFCF] hover:bg-[#00FFD6]/10' 
                    : 'border-blue-300 text-gray-600 hover:bg-blue-50'
                }>
                  LinkedIn
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
