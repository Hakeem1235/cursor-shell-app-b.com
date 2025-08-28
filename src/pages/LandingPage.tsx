import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Calculator, Video, BookOpen, Star, Check, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AnimatedBackground from '../components/AnimatedBackground';
import { useTheme } from '../contexts/ThemeContext';

export default function LandingPage() {
  const { isDarkMode, toggleTheme } = useTheme();
  
  const features = [
    {
      icon: <Bot className={`w-8 h-8 ${isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'}`} />,
      title: 'AI Tutors',
      description: 'Get personalized help from AI tutors specialized in B.Com subjects'
    },
    {
      icon: <Calculator className={`w-8 h-8 ${isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'}`} />,
      title: 'Simulators',
      description: 'Practice with Tally, Banking, and Economics simulators'
    },
    {
      icon: <Video className={`w-8 h-8 ${isDarkMode ? 'text-[#FF9800]' : 'text-orange-600'}`} />,
      title: 'Learning Modules',
      description: 'Interactive videos, podcasts, and hands-on learning materials'
    },
    {
      icon: <BookOpen className={`w-8 h-8 ${isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'}`} />,
      title: 'Exam Prep',
      description: 'MCQs, mock tests, and AI-generated practice sets'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      year: '3rd Year B.Com',
      text: 'B.Com Buddy helped me ace my Financial Accounting exam with its AI tutor!',
      rating: 5
    },
    {
      name: 'Rahul Patel',
      year: '2nd Year B.Com',
      text: 'The Tally simulator is amazing. I learned more in a week than in months of theory.',
      rating: 5
    },
    {
      name: 'Sneha Gupta',
      year: '1st Year B.Com',
      text: 'Perfect for beginners. The AI explanations are so clear and easy to understand.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className={`w-10 h-10 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
              : 'bg-gradient-to-r from-blue-500 to-indigo-500'
          } rounded-lg flex items-center justify-center`}>
            <span className={`${isDarkMode ? 'text-black' : 'text-white'} font-bold`}>BC</span>
          </div>
          <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-2xl`}>B.Com Buddy</span>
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
          <Link to="/pricing" className={`${
            isDarkMode ? 'text-[#CFCFCF] hover:text-[#00FFD6]' : 'text-gray-600 hover:text-blue-600'
          } transition-colors`}>
            Pricing
          </Link>
          <Link to="/login">
            <Button variant="outline" className={
              isDarkMode 
                ? 'border-[#00FFD6] text-[#00FFD6] hover:bg-[#00FFD6] hover:text-black' 
                : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
            }>
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button className={`${
              isDarkMode 
                ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] text-black hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
            } transition-all duration-300`}>
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 text-center py-20 px-6 max-w-6xl mx-auto">
        <h1 className={`text-5xl md:text-7xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6 leading-tight`}>
          One Platform.
          <br />
          <span className={`${
            isDarkMode 
              ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600'
          } bg-clip-text text-transparent`}>
            Infinite AI + B.Com Skills.
          </span>
        </h1>
        
        <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-8 max-w-3xl mx-auto`}>
          From AI Tutors to Tally Simulators—everything in one student-friendly platform.
          Master B.Com with cutting-edge AI technology.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/signup">
            <Button 
              size="lg" 
              className={`${
                isDarkMode 
                  ? 'bg-[#00FFD6] text-black hover:bg-[#00FFD6]/90 hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25'
              } transition-all duration-300 text-lg px-8 py-6`}
            >
              Start Learning Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Button 
            size="lg" 
            variant="outline" 
            className={`${
              isDarkMode 
                ? 'border-[#A8FF00] text-[#A8FF00] hover:bg-[#A8FF00] hover:text-black' 
                : 'border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
            } transition-all duration-300 text-lg px-8 py-6`}
          >
            Explore Demo
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} text-center mb-16`}>
          Everything You Need to Excel in B.Com
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className={`${
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50 hover:shadow-lg hover:shadow-[#00FFD6]/10' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10'
              } transition-all duration-300 hover:transform hover:scale-105`}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-3`}>{feature.title}</h3>
                <p className={isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} text-center mb-16`}>
          What Students Say
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className={`${
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400'
              } transition-all duration-300`}
            >
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${
                      isDarkMode ? 'text-[#A8FF00]' : 'text-yellow-500'
                    } fill-current`} />
                  ))}
                </div>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-4`}>"{testimonial.text}"</p>
                <div>
                  <p className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold`}>{testimonial.name}</p>
                  <p className={`${
                    isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'
                  } text-sm`}>{testimonial.year}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
            Ready to Transform Your B.Com Journey?
          </h2>
          <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-8`}>
            Join thousands of students already learning with AI
          </p>
          <Link to="/signup">
            <Button 
              size="lg" 
              className={`${
                isDarkMode 
                  ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] text-black hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
              } transition-all duration-300 text-lg px-12 py-6`}
            >
              Start Your Free Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={`relative z-10 ${
        isDarkMode ? 'border-t border-[#00FFD6]/20' : 'border-t border-blue-200'
      } py-12 px-6`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className={`w-8 h-8 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
                    : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                } rounded-lg flex items-center justify-center`}>
                  <span className={`${isDarkMode ? 'text-black' : 'text-white'} font-bold text-sm`}>BC</span>
                </div>
                <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-xl`}>B.Com Buddy</span>
              </div>
              <p className={isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}>Empowering B.Com students with AI-powered learning.</p>
            </div>
            
            <div>
              <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-4`}>Product</h4>
              <ul className={`space-y-2 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Features</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Pricing</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Demo</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-4`}>Support</h4>
              <ul className={`space-y-2 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Help Center</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Contact</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-4`}>Legal</h4>
              <ul className={`space-y-2 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Privacy</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>Terms</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors`}>About</a></li>
              </ul>
            </div>
          </div>
          
          <div className={`${
            isDarkMode ? 'border-t border-[#00FFD6]/20' : 'border-t border-blue-200'
          } mt-8 pt-8 text-center ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
            <p>&copy; 2024 B.Com Buddy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
