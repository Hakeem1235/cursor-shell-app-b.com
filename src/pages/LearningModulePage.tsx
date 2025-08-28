import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Play, 
  Pause, 
  CheckCircle, 
  Clock, 
  Star, 
  Download, 
  Share2, 
  Bookmark,
  ChevronRight,
  ChevronDown,
  Users,
  Target,
  Award,
  Lightbulb,
  BarChart3
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

const LearningModulePage: React.FC = () => {
  const [currentModule, setCurrentModule] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [totalTime, setTotalTime] = useState(1800) // 30 minutes in seconds
  const [expandedSections, setExpandedSections] = useState<number[]>([0])

  const modules = [
    {
      id: 1,
      title: 'Financial Accounting Fundamentals',
      description: 'Master the basics of financial accounting, including double-entry bookkeeping, financial statements, and accounting principles.',
      duration: '2 hours',
      lessons: 12,
      difficulty: 'Beginner',
      rating: 4.8,
      students: 1247,
      progress: 65,
      sections: [
        {
          title: 'Introduction to Accounting',
          lessons: [
            { title: 'What is Accounting?', duration: '15 min', completed: true },
            { title: 'The Accounting Equation', duration: '20 min', completed: true },
            { title: 'Double-Entry Bookkeeping', duration: '25 min', completed: false }
          ]
        },
        {
          title: 'Financial Statements',
          lessons: [
            { title: 'Balance Sheet Basics', duration: '30 min', completed: false },
            { title: 'Income Statement', duration: '25 min', completed: false },
            { title: 'Cash Flow Statement', duration: '35 min', completed: false }
          ]
        },
        {
          title: 'Accounting Principles',
          lessons: [
            { title: 'GAAP Principles', duration: '20 min', completed: false },
            { title: 'Accrual vs Cash Basis', duration: '15 min', completed: false },
            { title: 'Revenue Recognition', duration: '25 min', completed: false }
          ]
        }
      ]
    },
    {
      id: 2,
      title: 'Managerial Accounting',
      description: 'Learn cost accounting, budgeting, and decision-making tools for business management.',
      duration: '3 hours',
      lessons: 15,
      difficulty: 'Intermediate',
      rating: 4.6,
      students: 892,
      progress: 0,
      sections: [
        {
          title: 'Cost Concepts',
          lessons: [
            { title: 'Fixed vs Variable Costs', duration: '20 min', completed: false },
            { title: 'Direct vs Indirect Costs', duration: '25 min', completed: false },
            { title: 'Cost Behavior Analysis', duration: '30 min', completed: false }
          ]
        }
      ]
    }
  ]

  const currentModuleData = modules[currentModule]

  const toggleSection = (sectionIndex: number) => {
    setExpandedSections(prev => 
      prev.includes(sectionIndex) 
        ? prev.filter(i => i !== sectionIndex)
        : [...prev, sectionIndex]
    )
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleLessonClick = (sectionIndex: number, lessonIndex: number) => {
    // Handle lesson selection
    console.log(`Selected lesson: ${sectionIndex}-${lessonIndex}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Learning Modules
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Master B.Com concepts with our comprehensive learning modules
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Module */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                        {currentModuleData.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-400 mt-2">
                        {currentModuleData.description}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        {currentModuleData.difficulty}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Video Player Placeholder */}
                  <div className="relative bg-gray-900 rounded-lg aspect-video mb-6">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium">Video Player</p>
                        <p className="text-sm opacity-75">Interactive learning content will appear here</p>
                      </div>
                    </div>
                    {/* Video Controls */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3">
                        <div className="flex items-center space-x-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handlePlayPause}
                            className="text-white hover:bg-white/20"
                          >
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </Button>
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-xs text-white mb-1">
                              <span>{formatTime(currentTime)}</span>
                              <span>{formatTime(totalTime)}</span>
                            </div>
                            <Progress value={(currentTime / totalTime) * 100} className="h-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Module Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {currentModuleData.lessons}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Lessons</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {currentModuleData.duration}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Duration</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {currentModuleData.rating}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {currentModuleData.students}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Students</div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Progress
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {currentModuleData.progress}% Complete
                      </span>
                    </div>
                    <Progress value={currentModuleData.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Course Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    Course Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentModuleData.sections.map((section, sectionIndex) => (
                      <div key={sectionIndex} className="border border-gray-200 dark:border-gray-700 rounded-lg">
                        <button
                          onClick={() => toggleSection(sectionIndex)}
                          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            {expandedSections.includes(sectionIndex) ? (
                              <ChevronDown className="w-5 h-5 text-gray-500" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-gray-500" />
                            )}
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {section.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {section.lessons.length} lessons
                              </p>
                            </div>
                          </div>
                        </button>
                        
                        {expandedSections.includes(sectionIndex) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="border-t border-gray-200 dark:border-gray-700"
                          >
                            <div className="p-4 space-y-2">
                              {section.lessons.map((lesson, lessonIndex) => (
                                <button
                                  key={lessonIndex}
                                  onClick={() => handleLessonClick(sectionIndex, lessonIndex)}
                                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                  <div className="flex items-center space-x-3">
                                    {lesson.completed ? (
                                      <CheckCircle className="w-5 h-5 text-green-500" />
                                    ) : (
                                      <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-full" />
                                    )}
                                    <span className="text-gray-900 dark:text-white">
                                      {lesson.title}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Clock className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                      {lesson.duration}
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Module Navigation */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    All Modules
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {modules.map((module, index) => (
                      <button
                        key={module.id}
                        onClick={() => setCurrentModule(index)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          currentModule === index
                            ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {module.title}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {module.difficulty}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {module.duration}
                          </span>
                          <span className="flex items-center">
                            <BookOpen className="w-3 h-3 mr-1" />
                            {module.lessons} lessons
                          </span>
                        </div>
                        <div className="mt-2">
                          <Progress value={module.progress} className="h-1" />
                          <span className="text-xs text-gray-500 mt-1 block">
                            {module.progress}% complete
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Learning Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Modules Completed</span>
                      <span className="font-semibold text-gray-900 dark:text-white">3/8</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Total Study Time</span>
                      <span className="font-semibold text-gray-900 dark:text-white">12h 30m</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Current Streak</span>
                      <span className="font-semibold text-gray-900 dark:text-white">7 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Average Score</span>
                      <span className="font-semibold text-gray-900 dark:text-white">87%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Target className="w-4 h-4 mr-2" />
                      Take Quiz
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Lightbulb className="w-4 h-4 mr-2" />
                      Practice Exercises
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Analytics
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Award className="w-4 h-4 mr-2" />
                      Earn Certificates
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningModulePage
