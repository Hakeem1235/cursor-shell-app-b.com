import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Bot, Calculator, Target, TrendingUp, Award, Clock, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();

  const quickActions = [
    {
      title: 'Resume Learning',
      description: 'Continue with AI Tools for B.Com',
      icon: <Play className="w-6 h-6" />,
      link: '/learning/ai-tools',
      color: isDarkMode ? 'from-[#00FFD6] to-[#A8FF00]' : 'from-blue-500 to-indigo-500'
    },
    {
      title: 'Ask AI Tutor',
      description: 'Get help with Financial Accounting',
      icon: <Bot className="w-6 h-6" />,
      link: '/tutor/financial-accounting',
      color: isDarkMode ? 'from-[#A8FF00] to-[#FF9800]' : 'from-green-500 to-yellow-500'
    },
    {
      title: 'Open Simulator',
      description: 'Practice with Tally Simulator',
      icon: <Calculator className="w-6 h-6" />,
      link: '/simulator/tally',
      color: isDarkMode ? 'from-[#FF9800] to-[#00FFD6]' : 'from-orange-500 to-blue-500'
    }
  ];

  const progressData = [
    { subject: 'Financial Accounting', progress: 75, color: isDarkMode ? '#00FFD6' : '#3B82F6' },
    { subject: 'Business Economics', progress: 60, color: isDarkMode ? '#A8FF00' : '#10B981' },
    { subject: 'Business Law', progress: 45, color: isDarkMode ? '#FF9800' : '#F59E0B' },
    { subject: 'Banking & Finance', progress: 30, color: isDarkMode ? '#00FFD6' : '#3B82F6' }
  ];

  const achievements = [
    { title: 'AI Explorer', description: 'Completed 5 AI modules', icon: '🤖' },
    { title: 'Streak Master', description: '7 days learning streak', icon: '🔥' },
    { title: 'Quiz Champion', description: 'Scored 90%+ in 3 quizzes', icon: '🏆' }
  ];

  return (
    <div className={`min-h-screen ${
      isDarkMode 
        ? 'bg-gradient-to-br from-[#0F0F1F] via-[#181A24] to-[#2E2F36]' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'
    }`}>
      <Navbar />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Welcome back, {user?.name} 👋
            </h1>
            <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-lg`}>
              Ready to continue your AI-powered B.Com journey?
            </p>
          </div>

          {/* Quick Actions */}
          <section>
            <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Quick Actions</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <Link key={index} to={action.link}>
                  <Card className={`${
                    isDarkMode 
                      ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                      : 'bg-white/70 border-blue-200 hover:border-blue-400'
                  } transition-all duration-300 hover:transform hover:scale-105 cursor-pointer group`}>
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg transition-all duration-300`}>
                        {action.icon}
                      </div>
                      <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>{action.title}</h3>
                      <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-sm`}>{action.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Progress Overview */}
          <section>
            <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Your Progress</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className={
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                  : 'bg-white/70 border-blue-200'
              }>
                <CardHeader>
                  <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-2`}>
                    <TrendingUp className={`w-5 h-5 ${isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'}`} />
                    <span>Subject Progress</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {progressData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className={isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}>{item.subject}</span>
                        <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-medium`}>{item.progress}%</span>
                      </div>
                      <Progress 
                        value={item.progress} 
                        className="h-2"
                        style={{ '--progress-foreground': item.color } as React.CSSProperties}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className={
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                  : 'bg-white/70 border-blue-200'
              }>
                <CardHeader>
                  <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-2`}>
                    <Award className={`w-5 h-5 ${isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'}`} />
                    <span>Recent Achievements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className={`flex items-center space-x-3 p-3 ${
                      isDarkMode ? 'bg-[#181A24]/50' : 'bg-blue-50'
                    } rounded-lg`}>
                      <span className="text-2xl">{achievement.icon}</span>
                      <div>
                        <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-medium`}>{achievement.title}</h4>
                        <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-sm`}>{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Study Stats */}
          <section>
            <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>This Week's Stats</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'Study Hours', value: '12.5', icon: <Clock className="w-5 h-5" />, color: isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600' },
                { label: 'Modules Completed', value: '8', icon: <BookOpen className="w-5 h-5" />, color: isDarkMode ? 'text-[#A8FF00]' : 'text-green-600' },
                { label: 'Quiz Score Avg', value: '87%', icon: <Target className="w-5 h-5" />, color: isDarkMode ? 'text-[#FF9800]' : 'text-orange-600' },
                { label: 'Streak Days', value: '7', icon: <Award className="w-5 h-5" />, color: isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600' }
              ].map((stat, index) => (
                <Card key={index} className={
                  isDarkMode 
                    ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                    : 'bg-white/70 border-blue-200'
                }>
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${
                      isDarkMode ? 'bg-[#181A24]' : 'bg-blue-50'
                    } mb-3 ${stat.color}`}>
                      {stat.icon}
                    </div>
                    <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1`}>{stat.value}</div>
                    <div className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-sm`}>{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Continue Learning */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Continue Learning</h2>
              <Link to="/learning/ai-tools">
                <Button variant="outline" className={
                  isDarkMode 
                    ? 'border-[#00FFD6] text-[#00FFD6] hover:bg-[#00FFD6] hover:text-black' 
                    : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                }>
                  View All Modules
                </Button>
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'AI Tools for B.Com', progress: 60, duration: '2h 30m left' },
                { title: 'Prompt Engineering', progress: 100, duration: 'Completed' },
                { title: 'Context Engineering', progress: 25, duration: '4h 15m left' }
              ].map((module, index) => (
                <Card key={index} className={`${
                  isDarkMode 
                    ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                    : 'bg-white/70 border-blue-200 hover:border-blue-400'
                } transition-all duration-300`}>
                  <CardContent className="p-6">
                    <h3 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-3`}>{module.title}</h3>
                    <Progress value={module.progress} className="mb-3" />
                    <div className="flex justify-between items-center">
                      <span className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-sm`}>{module.duration}</span>
                      <Button size="sm" className={
                        isDarkMode 
                          ? 'bg-[#00FFD6] text-black hover:bg-[#00FFD6]/90' 
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }>
                        {module.progress === 100 ? 'Review' : 'Continue'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
