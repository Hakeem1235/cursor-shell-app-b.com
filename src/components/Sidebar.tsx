import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Bot, Calculator, BookOpen, Target, Brain, Code, Book } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '../contexts/ThemeContext';

interface SidebarItem {
  title: string;
  icon: React.ReactNode;
  items: {
    name: string;
    path: string;
  }[];
}

const sidebarItems: SidebarItem[] = [
  {
    title: 'Learning Modules',
    icon: <BookOpen size={20} />,
    items: [
      { name: 'Intro to AI & GenAI', path: '/learning/intro-ai' },
      { name: 'Prompt Engineering', path: '/learning/prompt-engineering' },
      { name: 'Context Engineering', path: '/learning/context-engineering' },
      { name: 'AI Tools for B.Com', path: '/learning/ai-tools' },
      { name: 'LLM-Powered AI Tools', path: '/learning/llm-tools' },
      { name: 'AI Agents', path: '/learning/ai-agents' },
      { name: 'Vibe Coding', path: '/learning/vibe-coding' },
      { name: 'AI Dictionary', path: '/learning/ai-dictionary' },
    ]
  },
  {
    title: 'AI Tutors',
    icon: <Bot size={20} />,
    items: [
      { name: 'Financial Accounting', path: '/tutor/financial-accounting' },
      { name: 'Business Law', path: '/tutor/business-law' },
      { name: 'Business Economics', path: '/tutor/business-economics' },
      { name: 'Banking & Financial Services', path: '/tutor/banking' },
    ]
  },
  {
    title: 'Simulators',
    icon: <Calculator size={20} />,
    items: [
      { name: 'Tally Simulator', path: '/simulator/tally' },
      { name: 'Banking Simulator', path: '/simulator/banking' },
      { name: 'Business Law Case Simulator', path: '/simulator/business-law' },
      { name: 'Economics Graph Simulator', path: '/simulator/economics' },
    ]
  },
  {
    title: 'Exam Prep',
    icon: <Target size={20} />,
    items: [
      { name: 'Topic-wise MCQs', path: '/exam-prep?type=mcq' },
      { name: 'Mock Papers', path: '/exam-prep?type=mock' },
      { name: 'Previous Year Papers', path: '/exam-prep?type=previous' },
      { name: 'AI-Generated Practice Sets', path: '/exam-prep?type=ai-practice' },
    ]
  }
];

export default function Sidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['Learning Modules']);
  const location = useLocation();
  const { isDarkMode } = useTheme();

  const toggleSection = (title: string) => {
    setExpandedSections(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  return (
    <div className={`w-64 ${
      isDarkMode 
        ? 'bg-[#181A24]/50 border-r border-[#00FFD6]/20' 
        : 'bg-white/50 border-r border-blue-200'
    } backdrop-blur-sm h-[calc(100vh-4rem)] overflow-y-auto`}>
      <div className="p-4 space-y-2">
        {sidebarItems.map((section) => (
          <div key={section.title} className="space-y-1">
            <button
              onClick={() => toggleSection(section.title)}
              className={`w-full flex items-center justify-between p-3 ${
                isDarkMode 
                  ? 'text-[#CFCFCF] hover:text-[#00FFD6] hover:bg-[#2E2F36]/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              } rounded-lg transition-all duration-200`}
            >
              <div className="flex items-center space-x-3">
                {section.icon}
                <span className="font-medium">{section.title}</span>
              </div>
              {expandedSections.includes(section.title) ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            
            {expandedSections.includes(section.title) && (
              <div className="ml-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {section.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      `block p-2 text-sm rounded-md transition-all duration-200`,
                      isDarkMode 
                        ? "text-[#CFCFCF] hover:text-[#A8FF00] hover:bg-[#2E2F36]/30" 
                        : "text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                      location.pathname === item.path && (
                        isDarkMode 
                          ? "text-[#00FFD6] bg-[#00FFD6]/10" 
                          : "text-blue-600 bg-blue-100"
                      )
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
