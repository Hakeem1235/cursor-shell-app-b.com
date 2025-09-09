import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Calculator, Video, BookOpen, Star, Check, Sun, Moon, Users, Target, Globe, Award, Zap, Brain, TrendingUp, Shield, Lightbulb, Code, GraduationCap, Building, Briefcase, Heart, Book } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AnimatedBackground from '../components/AnimatedBackground';
import { useTheme } from '../contexts/ThemeContext';

export default function LandingPage() {
  const { isDarkMode, toggleTheme } = useTheme();
  
  const features = [
    {
      icon: <Bot className={`w-8 h-8 ${isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'}`} />,
      title: 'AI Tutors',
      description: 'Get personalized help from AI tutors specialized in B.Com subjects',
      gradient: isDarkMode ? 'from-[#00FFD6] to-[#A8FF00]' : 'from-blue-500 to-indigo-500'
    },
    {
      icon: <Calculator className={`w-8 h-8 ${isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'}`} />,
      title: 'Simulators',
      description: 'Practice with Tally, Banking, and Economics simulators',
      gradient: isDarkMode ? 'from-[#A8FF00] to-[#FF9800]' : 'from-green-500 to-emerald-500'
    },
    {
      icon: <Video className={`w-8 h-8 ${isDarkMode ? 'text-[#FF9800]' : 'text-orange-600'}`} />,
      title: 'Learning Modules',
      description: 'Interactive videos, podcasts, and hands-on learning materials',
      gradient: isDarkMode ? 'from-[#FF9800] to-[#00FFD6]' : 'from-orange-500 to-red-500'
    },
    {
      icon: <BookOpen className={`w-8 h-8 ${isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'}`} />,
      title: 'Exam Prep',
      description: 'MCQs, mock tests, and AI-generated practice sets',
      gradient: isDarkMode ? 'from-[#00FFD6] to-[#A8FF00]' : 'from-blue-500 to-purple-500'
    }
  ];

  const ecosystemLayers = [
    {
      title: 'Learning Layer',
      description: 'Build future-ready AI + commerce skills',
      icon: <Brain className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600',
      bgColor: isDarkMode ? 'bg-[#00FFD6]/10' : 'bg-blue-50'
    },
    {
      title: 'Experience Layer',
      description: 'Practical exposure through projects & bootcamps',
      icon: <Target className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#A8FF00]' : 'text-green-600',
      bgColor: isDarkMode ? 'bg-[#A8FF00]/10' : 'bg-green-50'
    },
    {
      title: 'Networking Layer',
      description: 'Connect with peers, mentors & industry experts',
      icon: <Users className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#FF9800]' : 'text-orange-600',
      bgColor: isDarkMode ? 'bg-[#FF9800]/10' : 'bg-orange-50'
    },
    {
      title: 'Earning Layer',
      description: 'Freelancing, internships & startup opportunities',
      icon: <TrendingUp className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#00FFD6]' : 'text-purple-600',
      bgColor: isDarkMode ? 'bg-[#00FFD6]/10' : 'bg-purple-50'
    }
  ];

  const kitContents = [
    {
      category: 'Guides',
      items: [
        'Prompt Engineering Guide For B.Com Students',
        'LLM-Powered AI Tools Guide For B.Com Students',
        'LLM-Powered AI-Agents Guide For B.Com Students'
      ],
      icon: <BookOpen className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'
    },
    {
      category: 'Dictionaries',
      items: [
        'Artificial Intelligence Dictionary',
        'AI Dictionary for B.Com Students',
        'Commerce Terms Simplified'
      ],
      icon: <Book className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'
    },
    {
      category: 'Tools',
      items: [
        'Prompt Engineering Flashcards',
        'Prompt Engineering Cheat Sheet',
        'Interactive AI Simulators'
      ],
      icon: <Zap className="w-6 h-6" />,
      color: isDarkMode ? 'text-[#FF9800]' : 'text-orange-600'
    }
  ];

  const masterclassTopics = [
    'AI & Data Fundamentals for B.Com Students',
    'Data Analytics for Beginners with Excel & AI',
    'Building Interactive Dashboards with Power BI',
    'Cybersecurity Basics for Digital Commerce',
    'From Prompt Engineering to Context Engineering',
    'Building Software without Traditional Coding'
  ];

  const partners = [
    {
      name: 'ARIS AI Analytics',
      description: 'Your pathway to mastering AI & Analytics',
      type: 'Analytics Partner'
    },
    {
      name: 'AI-Era Soft-Skills Academy',
      description: 'Empowering communication & leadership excellence',
      type: 'Skills Partner'
    },
    {
      name: 'DigiVibe Academy',
      description: 'Transforming ideas into digital growth',
      type: 'Marketing Partner'
    }
  ];

  const studyDestinations = [
    { country: 'United States', flag: '🇺🇸', opportunities: 'Top Universities & Tech Hubs' },
    { country: 'United Kingdom', flag: '🇬🇧', opportunities: 'Historic Universities & Finance Centers' },
    { country: 'Australia', flag: '🇦🇺', opportunities: 'Innovation & Quality Education' }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      year: '3rd Year B.Com',
      text: 'B.Com Buddy helped me ace my Financial Accounting exam with its AI tutor!',
      rating: 5,
      image: 'PS'
    },
    {
      name: 'Rahul Patel',
      year: '2nd Year B.Com',
      text: 'The Tally simulator is amazing. I learned more in a week than in months of theory.',
      rating: 5,
      image: 'RP'
    },
    {
      name: 'Sneha Gupta',
      year: '1st Year B.Com',
      text: 'Perfect for beginners. The AI explanations are so clear and easy to understand.',
      rating: 5,
      image: 'SG'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className={`w-10 h-10 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
              : 'bg-gradient-to-r from-blue-500 to-indigo-500'
          } rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <span className={`${isDarkMode ? 'text-black' : 'text-white'} font-bold`}>BC</span>
          </div>
          <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-2xl`}>B.Com Buddy</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleTheme}
            className={`${isDarkMode ? 'text-[#CFCFCF] hover:text-[#00FFD6]' : 'text-gray-600 hover:text-blue-600'} hover:scale-110 transition-all duration-300`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
          <Link to="/pricing" className={`${
            isDarkMode ? 'text-[#CFCFCF] hover:text-[#00FFD6]' : 'text-gray-600 hover:text-blue-600'
          } transition-colors hover:scale-105 duration-300`}>
            Pricing
          </Link>
          <Link to="/login">
            <Button variant="outline" className={`${
              isDarkMode 
                ? 'border-[#00FFD6] text-[#00FFD6] hover:bg-[#00FFD6] hover:text-black' 
                : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
            } hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}>
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button className={`${
              isDarkMode 
                ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] text-black hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
            } transition-all duration-300 hover:scale-105 shadow-xl`}>
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 text-center py-20 px-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <Badge className={`${
            isDarkMode ? 'bg-[#00FFD6]/20 text-[#00FFD6] border-[#00FFD6]/30' : 'bg-blue-100 text-blue-800 border-blue-200'
          } mb-4 px-4 py-2 text-sm font-medium hover:scale-105 transition-all duration-300`}>
            From B.Com-Buddy • Powered by Yuva Intelli AI Solutions Pvt Ltd.
          </Badge>
        </div>
        
        <h1 className={`text-5xl md:text-7xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6 leading-tight`}>
          Empowering B.Com Students with
          <br />
          <span className={`${
            isDarkMode 
              ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600'
          } bg-clip-text text-transparent animate-pulse`}>
            Data, AI & Future-Ready Skills
          </span>
        </h1>
        
        <div className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-8 max-w-4xl mx-auto space-y-4`}>
          <p className="font-semibold">B.Com-Buddy is not just a platform — It is an Ecosystem.</p>
          <p className="italic">
            "A need of the hour, in this AI-Age where AI is creating a huge job displacement, but at the same time opening doors to new opportunities — from emerging job roles to freelancing, entrepreneurship, and startup ventures."
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link to="/signup">
            <Button 
              size="lg" 
              className={`${
                isDarkMode 
                  ? 'bg-[#00FFD6] text-black hover:bg-[#00FFD6]/90 hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25'
              } transition-all duration-300 text-lg px-8 py-6 hover:scale-105 shadow-2xl`}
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
            } transition-all duration-300 text-lg px-8 py-6 hover:scale-105 shadow-xl hover:shadow-2xl`}
          >
            Explore Demo
          </Button>
        </div>

        {/* Stakeholders */}
        <div className={`${
          isDarkMode ? 'bg-[#2E2F36]/30' : 'bg-white/30'
        } backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105`}>
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Stakeholders
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <GraduationCap className="w-5 h-5" />, text: 'Students & Professionals' },
              { icon: <Building className="w-5 h-5" />, text: 'Colleges & Universities' },
              { icon: <Briefcase className="w-5 h-5" />, text: 'Startups & Companies' },
              { icon: <Heart className="w-5 h-5" />, text: 'Investors & NGOs' }
            ].map((item, index) => (
              <div key={index} className={`flex items-center space-x-2 p-3 rounded-lg ${
                isDarkMode ? 'bg-[#181A24]/50 hover:bg-[#181A24]/70' : 'bg-white/50 hover:bg-white/70'
              } transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg`}>
                <div className={`${isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'}`}>
                  {item.icon}
                </div>
                <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
          <p className={`text-sm ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mt-4 italic`}>
            An ecosystem is a circle where every stakeholder adds value and receives value.
          </p>
        </div>
      </section>

      {/* Ecosystem Layers */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} text-center mb-4`}>
          Multiple Value Streams – Layers of Opportunities
        </h2>
        <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-center mb-16`}>
          Be more than a commerce graduate - Be an AI-First professional
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ecosystemLayers.map((layer, index) => (
            <Card 
              key={index} 
              className={`${
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400'
              } transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1 cursor-pointer group shadow-xl hover:shadow-2xl`}
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${layer.bgColor} rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <div className={layer.color}>
                    {layer.icon}
                  </div>
                </div>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300`}>
                  {layer.title}
                </h3>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} group-hover:scale-105 transition-all duration-300`}>
                  {layer.description}
                </p>
              </CardContent>
            </Card>
          ))}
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
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400'
              } transition-all duration-500 hover:transform hover:scale-105 hover:-rotate-1 cursor-pointer group shadow-xl hover:shadow-2xl`}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:${feature.gradient} group-hover:bg-clip-text transition-all duration-300`}>
                  {feature.title}
                </h3>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} group-hover:scale-105 transition-all duration-300`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* AI-Udaan Kit Section */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            What's Inside the AI–Udaan Kit?
          </h2>
          <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} max-w-4xl mx-auto`}>
            The AI–Udaan Kit is a complete learning package created for B.Com students to thrive in the age of Artificial Intelligence. 
            It combines guides, dictionaries, simulators, AI tutors and exclusive learning programs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {kitContents.map((category, index) => (
            <Card 
              key={index}
              className={`${
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400'
              } transition-all duration-500 hover:transform hover:scale-105 cursor-pointer group shadow-xl hover:shadow-2xl`}
            >
              <CardHeader>
                <CardTitle className={`flex items-center space-x-3 ${isDarkMode ? 'text-white' : 'text-gray-900'} group-hover:scale-105 transition-all duration-300`}>
                  <div className={`p-2 rounded-lg ${
                    isDarkMode ? 'bg-[#181A24]' : 'bg-blue-50'
                  } group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md`}>
                    <div className={category.color}>
                      {category.icon}
                    </div>
                  </div>
                  <span>{category.category}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className={`flex items-start space-x-2 p-2 rounded-lg ${
                      isDarkMode ? 'hover:bg-[#181A24]/30' : 'hover:bg-blue-50/50'
                    } transition-all duration-300 hover:scale-105`}>
                      <Check className={`w-4 h-4 mt-0.5 ${
                        isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'
                      } flex-shrink-0`} />
                      <span className={`text-sm ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quote */}
        <div className={`${
          isDarkMode ? 'bg-gradient-to-r from-[#2E2F36]/50 to-[#181A24]/50' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
        } rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105`}>
          <p className={`text-2xl font-bold ${
            isDarkMode 
              ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] bg-clip-text text-transparent' 
              : 'text-gray-900'
          } mb-4`}>
            "AI doesn't replace your thinking - It sharpens it."
          </p>
          <p className={`text-lg ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} italic`}>
            Learn to communicate with AI to master Commerce, Accounts, Economics, and beyond for smarter learning and problem-solving.
          </p>
        </div>
      </section>

      {/* App Features */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} text-center mb-16`}>
          B.Com-Buddy App – Self-Learning Platform
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Learning App Access',
              description: 'Access guides, video lessons, and study resources anytime, anywhere to make learning smarter and easier.',
              icon: <BookOpen className="w-8 h-8" />,
              features: ['Interactive Guides', 'Video Lessons', 'Study Resources', 'Offline Access']
            },
            {
              title: 'Simulators – Learn by Doing',
              description: 'Practice finance, marketing, and economics through interactive AI simulators that connect theory with real-world use.',
              icon: <Calculator className="w-8 h-8" />,
              features: ['Finance Simulators', 'Marketing Tools', 'Economics Models', 'Real-world Practice']
            },
            {
              title: 'Interactive Learning Tools',
              description: 'Revise quickly, test your knowledge, and practice skills with engaging tools that make learning fun and effective.',
              icon: <Zap className="w-8 h-8" />,
              features: ['Flashcards', 'Quizzes', 'Exercises', 'Progress Tracking']
            }
          ].map((feature, index) => (
            <Card 
              key={index}
              className={`${
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400'
              } transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1 cursor-pointer group shadow-xl hover:shadow-2xl`}
            >
              <CardHeader>
                <div className={`w-16 h-16 ${
                  isDarkMode ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                } rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                  <div className={isDarkMode ? 'text-black' : 'text-white'}>
                    {feature.icon}
                  </div>
                </div>
                <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} group-hover:scale-105 transition-all duration-300`}>
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-4`}>
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.features.map((item, itemIndex) => (
                    <li key={itemIndex} className={`flex items-center space-x-2 text-sm ${
                      isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'
                    } hover:scale-105 transition-all duration-300`}>
                      <Check className={`w-4 h-4 ${isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Masterclasses & Bootcamp */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Masterclasses */}
          <Card className={`${
            isDarkMode 
              ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
              : 'bg-white/70 border-blue-200 hover:border-blue-400'
          } transition-all duration-500 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl`}>
            <CardHeader>
              <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-3`}>
                <div className={`p-3 rounded-lg ${
                  isDarkMode ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                } shadow-lg`}>
                  <Video className={`w-6 h-6 ${isDarkMode ? 'text-black' : 'text-white'}`} />
                </div>
                <span>4 Online Masterclasses</span>
              </CardTitle>
              <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                2 Hours Each – Every Saturday
              </p>
            </CardHeader>
            <CardContent>
              <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-6`}>
                Engage in live sessions led by industry professionals who simplify how AI is transforming commerce, business, and the future of work.
              </p>
              <div className="space-y-3">
                {masterclassTopics.map((topic, index) => (
                  <div key={index} className={`p-3 rounded-lg ${
                    isDarkMode ? 'bg-[#181A24]/50 hover:bg-[#181A24]/70' : 'bg-blue-50 hover:bg-blue-100'
                  } transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg`}>
                    <p className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'} font-medium`}>
                      {topic}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bootcamp & Hackathon */}
          <div className="space-y-8">
            <Card className={`${
              isDarkMode 
                ? 'bg-[#2E2F36]/50 border-[#A8FF00]/20 hover:border-[#A8FF00]/50' 
                : 'bg-white/70 border-green-200 hover:border-green-400'
            } transition-all duration-500 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl`}>
              <CardHeader>
                <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-3`}>
                  <div className={`p-3 rounded-lg ${
                    isDarkMode ? 'bg-gradient-to-r from-[#A8FF00] to-[#FF9800]' : 'bg-gradient-to-r from-green-500 to-emerald-500'
                  } shadow-lg`}>
                    <Code className={`w-6 h-6 ${isDarkMode ? 'text-black' : 'text-white'}`} />
                  </div>
                  <span>Offline Bootcamp – VibeCoder</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-4`}>
                  Hands-on workshop where students learn practical AI applications in commerce.
                </p>
                <div className="space-y-2">
                  {['Practical AI Applications', 'Real-world Projects', 'Industry Mentorship', 'Certification'].map((item, index) => (
                    <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg ${
                      isDarkMode ? 'hover:bg-[#181A24]/30' : 'hover:bg-green-50'
                    } transition-all duration-300 hover:scale-105`}>
                      <Check className={`w-4 h-4 ${isDarkMode ? 'text-[#A8FF00]' : 'text-green-600'}`} />
                      <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className={`${
              isDarkMode 
                ? 'bg-[#2E2F36]/50 border-[#FF9800]/20 hover:border-[#FF9800]/50' 
                : 'bg-white/70 border-orange-200 hover:border-orange-400'
            } transition-all duration-500 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl`}>
              <CardHeader>
                <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-3`}>
                  <div className={`p-3 rounded-lg ${
                    isDarkMode ? 'bg-gradient-to-r from-[#FF9800] to-[#00FFD6]' : 'bg-gradient-to-r from-orange-500 to-red-500'
                  } shadow-lg`}>
                    <Award className={`w-6 h-6 ${isDarkMode ? 'text-black' : 'text-white'}`} />
                  </div>
                  <span>Hackathon – Vibeathon</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-4`}>
                  An exciting competition to apply your learning in real-world challenges.
                </p>
                <div className="space-y-2">
                  {['Apply Learning in Challenges', 'Pitch Creative Ideas', 'Showcase Skills', 'Win Recognition'].map((item, index) => (
                    <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg ${
                      isDarkMode ? 'hover:bg-[#181A24]/30' : 'hover:bg-orange-50'
                    } transition-all duration-300 hover:scale-105`}>
                      <Star className={`w-4 h-4 ${isDarkMode ? 'text-[#FF9800]' : 'text-orange-600'}`} />
                      <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} text-center mb-4`}>
          Exclusive Benefits for B.Com-Buddies
        </h2>
        <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-center mb-16`}>
          Avail great discounts and opportunities from our partners
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <Card 
              key={index}
              className={`${
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                  : 'bg-white/70 border-blue-200 hover:border-blue-400'
              } transition-all duration-500 hover:transform hover:scale-105 hover:-rotate-1 cursor-pointer group shadow-xl hover:shadow-2xl`}
            >
              <CardHeader>
                <Badge className={`${
                  isDarkMode ? 'bg-[#00FFD6]/20 text-[#00FFD6]' : 'bg-blue-100 text-blue-800'
                } mb-2 group-hover:scale-110 transition-all duration-300`}>
                  {partner.type}
                </Badge>
                <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} group-hover:scale-105 transition-all duration-300`}>
                  {partner.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} group-hover:scale-105 transition-all duration-300`}>
                  {partner.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Study Abroad Section */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <div className={`${
          isDarkMode ? 'bg-gradient-to-r from-[#2E2F36]/50 to-[#181A24]/50' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
        } rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}>
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              Free Abroad Study Consulting
            </h2>
            <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} italic mb-2`}>
              "Your career isn't limited to one place – we guide you to study abroad with ease."
            </p>
            <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
              Get free consulting support for higher studies in top destinations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {studyDestinations.map((destination, index) => (
              <Card 
                key={index}
                className={`${
                  isDarkMode 
                    ? 'bg-[#181A24]/50 border-[#00FFD6]/20 hover:border-[#00FFD6]/50' 
                    : 'bg-white/80 border-blue-200 hover:border-blue-400'
                } transition-all duration-500 hover:transform hover:scale-110 hover:rotate-2 cursor-pointer group shadow-lg hover:shadow-xl`}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                    {destination.flag}
                  </div>
                  <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2 group-hover:scale-105 transition-all duration-300`}>
                    {destination.country}
                  </h3>
                  <p className={`text-sm ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} group-hover:scale-105 transition-all duration-300`}>
                    {destination.opportunities}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-6`}>
              From choosing the right course to application guidance, we help you take your next big step with confidence.
            </p>
            <Button className={`${
              isDarkMode 
                ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] text-black hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
            } transition-all duration-300 hover:scale-105 shadow-xl`}>
              <Globe className="w-5 h-5 mr-2" />
              Start Your Global Journey
            </Button>
          </div>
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
              } transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1 cursor-pointer group shadow-xl hover:shadow-2xl`}
            >
              <CardContent className="p-6">
                <div className="flex mb-4 group-hover:scale-110 transition-all duration-300">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${
                      isDarkMode ? 'text-[#A8FF00]' : 'text-yellow-500'
                    } fill-current hover:scale-125 transition-all duration-300`} style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>
                <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-4 group-hover:scale-105 transition-all duration-300`}>
                  "{testimonial.text}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${
                    isDarkMode ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                  } rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                    {testimonial.image}
                  </div>
                  <div>
                    <p className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold group-hover:scale-105 transition-all duration-300`}>
                      {testimonial.name}
                    </p>
                    <p className={`${
                      isDarkMode ? 'text-[#00FFD6]' : 'text-blue-600'
                    } text-sm group-hover:scale-105 transition-all duration-300`}>
                      {testimonial.year}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative z-10 py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className={`${
            isDarkMode ? 'bg-gradient-to-r from-[#2E2F36]/50 to-[#181A24]/50' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
          } rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}>
            <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Why AI–Udaan Kit?
            </h2>
            <div className="space-y-4 mb-8">
              <p className={`text-2xl font-bold ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] bg-clip-text text-transparent' 
                  : 'text-gray-900'
              }`}>
                "The AI–Udaan Kit is not just a study package — it's your passport to smarter learning and a brighter future."
              </p>
              <p className={`text-xl ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} italic`}>
                "Learn smarter today, lead the future tomorrow"
              </p>
              <p className={`text-lg ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                The AI–Udaan Kit by B.Com Buddy is not just a kit but a gateway to the fast-growing AI-driven platform, 
                combining commerce knowledge with AI skills to give you the confidence and future-ready edge for success.
              </p>
            </div>
            
            <div className="space-y-4">
              <p className={`text-2xl font-bold ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-[#A8FF00] to-[#FF9800] bg-clip-text text-transparent' 
                  : 'text-gray-900'
              } mb-6`}>
                "Smart students, don't fear AI - They master it."
              </p>
              
              <Link to="/signup">
                <Button 
                  size="lg" 
                  className={`${
                    isDarkMode 
                      ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00] text-black hover:shadow-lg hover:shadow-[#00FFD6]/25' 
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
                  } transition-all duration-300 text-lg px-12 py-6 hover:scale-110 shadow-2xl hover:shadow-3xl`}
                >
                  Start Your AI Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`relative z-10 ${
        isDarkMode ? 'border-t border-[#00FFD6]/20' : 'border-t border-blue-200'
      } py-12 px-6`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="hover:scale-105 transition-all duration-300">
              <div className="flex items-center space-x-2 mb-4">
                <div className={`w-8 h-8 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-[#00FFD6] to-[#A8FF00]' 
                    : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                } rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110`}>
                  <span className={`${isDarkMode ? 'text-black' : 'text-white'} font-bold text-sm`}>BC</span>
                </div>
                <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-xl`}>B.Com Buddy</span>
              </div>
              <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} mb-4`}>
                Empowering B.Com students with AI-powered learning.
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} italic`}>
                Powered by Yuva Intelli AI Solutions Pvt Ltd.
              </p>
            </div>
            
            <div className="hover:scale-105 transition-all duration-300">
              <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-4`}>Product</h4>
              <ul className={`space-y-2 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Features</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Pricing</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Demo</a></li>
              </ul>
            </div>
            
            <div className="hover:scale-105 transition-all duration-300">
              <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-4`}>Support</h4>
              <ul className={`space-y-2 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Help Center</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Contact</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>FAQ</a></li>
              </ul>
            </div>
            
            <div className="hover:scale-105 transition-all duration-300">
              <h4 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold mb-4`}>Legal</h4>
              <ul className={`space-y-2 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Privacy</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>Terms</a></li>
                <li><a href="#" className={`${
                  isDarkMode ? 'hover:text-[#00FFD6]' : 'hover:text-blue-600'
                } transition-colors hover:scale-105 duration-300 inline-block`}>About</a></li>
              </ul>
            </div>
          </div>
          
          <div className={`${
            isDarkMode ? 'border-t border-[#00FFD6]/20' : 'border-t border-blue-200'
          } mt-8 pt-8 text-center ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
            <p>&copy; 2024 B.Com Buddy. All rights reserved. Powered by Yuva Intelli AI Solutions Pvt Ltd.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}