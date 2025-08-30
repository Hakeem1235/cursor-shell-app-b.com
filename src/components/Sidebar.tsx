import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Bot, Calculator, BookOpen, Target, Brain, Code, Book } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '../contexts/ThemeContext';
import { shellService, shellRealtimeService } from '../services/shellService';
import { LearningModule, Topic, Subtopic, AITutor, SimulatorItem, ExamPrep } from '../services/adminService';

interface SidebarItem {
  title: string;
  icon: React.ReactNode;
  items: {
    name: string;
    path: string;
  }[];
}

interface SidebarData {
  learningModules: LearningModule[];
  aiTutors: AITutor[];
  simulators: SimulatorItem[];
  examPrep: ExamPrep[];
}

export default function Sidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['Learning Modules']);
  const [sidebarData, setSidebarData] = useState<SidebarData>({
    learningModules: [],
    aiTutors: [],
    simulators: [],
    examPrep: []
  });
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const { isDarkMode } = useTheme();

  useEffect(() => {
    // Load initial data
    loadSidebarData();

    // Set up real-time listeners
    const unsubscribeModules = shellRealtimeService.subscribeToLearningModules((modules) => {
      setSidebarData(prev => ({ ...prev, learningModules: modules }));
    });

    const unsubscribeTutors = shellRealtimeService.subscribeToAITutors((tutors) => {
      setSidebarData(prev => ({ ...prev, aiTutors: tutors }));
    });

    const unsubscribeSimulators = shellRealtimeService.subscribeToSimulators((simulators) => {
      setSidebarData(prev => ({ ...prev, simulators: simulators }));
    });

    const unsubscribeExamPrep = shellRealtimeService.subscribeToExamPrep((examPrep) => {
      setSidebarData(prev => ({ ...prev, examPrep: examPrep }));
    });

    return () => {
      unsubscribeModules();
      unsubscribeTutors();
      unsubscribeSimulators();
      unsubscribeExamPrep();
    };
  }, []);

  const loadSidebarData = async () => {
    try {
      setLoading(true);
      const [learningModules, aiTutors, simulators, examPrep] = await Promise.all([
        shellService.getLearningModules(),
        shellService.getAITutors(),
        shellService.getSimulators(),
        shellService.getExamPrep()
      ]);

      setSidebarData({
        learningModules,
        aiTutors,
        simulators,
        examPrep
      });
    } catch (error) {
      console.error('Error loading sidebar data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (title: string) => {
    setExpandedSections(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  // Convert data to sidebar items
  const getSidebarItems = (): SidebarItem[] => {
    const items: SidebarItem[] = [];

    // Learning Modules
    if (sidebarData.learningModules.length > 0) {
      items.push({
        title: 'Learning Modules',
        icon: <BookOpen size={20} />,
        items: sidebarData.learningModules.map(module => ({
          name: module.title,
          path: `/learning/${module.id}`
        }))
      });
    }

    // AI Tutors
    if (sidebarData.aiTutors.length > 0) {
      items.push({
        title: 'AI Tutors',
        icon: <Bot size={20} />,
        items: sidebarData.aiTutors.map(tutor => ({
          name: tutor.name,
          path: `/tutor/${tutor.id}`
        }))
      });
    }

    // Simulators
    if (sidebarData.simulators.length > 0) {
      items.push({
        title: 'Simulators',
        icon: <Calculator size={20} />,
        items: sidebarData.simulators.map(simulator => ({
          name: simulator.name,
          path: `/simulator/${simulator.id}`
        }))
      });
    }

    // Exam Prep
    if (sidebarData.examPrep.length > 0) {
      items.push({
        title: 'Exam Prep',
        icon: <Target size={20} />,
        items: sidebarData.examPrep.map(exam => ({
          name: exam.name,
          path: `/exam-prep/${exam.id}`
        }))
      });
    }

    return items;
  };

  const sidebarItems = getSidebarItems();

  if (loading) {
    return (
      <div className={`w-64 ${
        isDarkMode 
          ? 'bg-[#181A24]/50 border-r border-[#00FFD6]/20' 
          : 'bg-white/50 border-r border-blue-200'
      } backdrop-blur-sm h-[calc(100vh-4rem)] flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className={`text-sm ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-64 ${
      isDarkMode 
        ? 'bg-[#181A24]/50 border-r border-[#00FFD6]/20' 
        : 'bg-white/50 border-r border-blue-200'
    } backdrop-blur-sm h-[calc(100vh-4rem)] overflow-y-auto`}>
      <div className="p-4 space-y-2">
        {sidebarItems.length === 0 ? (
          <div className={`text-center py-8 ${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
            <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No content available</p>
          </div>
        ) : (
          sidebarItems.map((section) => (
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
          ))
        )}
      </div>
    </div>
  );
}
