import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Award, 
  Calendar, 
  Clock,
  BookOpen,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  LineChart,
  PieChart,
  Download,
  Share2,
  Filter,
  CalendarDays,
  Trophy,
  Star,
  Users,
  Lightbulb,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

interface SubjectProgress {
  name: string
  progress: number
  completed: number
  total: number
  trend: 'up' | 'down' | 'stable'
  lastStudied: string
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: any
  unlocked: boolean
  progress: number
  maxProgress: number
  date?: string
}

interface StudySession {
  date: string
  duration: number
  subjects: string[]
  score?: number
}

const ProgressPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30')
  const [selectedSubject, setSelectedSubject] = useState('all')

  const subjects: SubjectProgress[] = [
    {
      name: 'Financial Accounting',
      progress: 85,
      completed: 17,
      total: 20,
      trend: 'up',
      lastStudied: '2 hours ago'
    },
    {
      name: 'Managerial Accounting',
      progress: 72,
      completed: 14,
      total: 18,
      trend: 'up',
      lastStudied: '1 day ago'
    },
    {
      name: 'Business Law',
      progress: 60,
      completed: 9,
      total: 15,
      trend: 'stable',
      lastStudied: '3 days ago'
    },
    {
      name: 'Economics',
      progress: 90,
      completed: 18,
      total: 20,
      trend: 'up',
      lastStudied: '5 hours ago'
    },
    {
      name: 'Marketing',
      progress: 45,
      completed: 6,
      total: 12,
      trend: 'down',
      lastStudied: '1 week ago'
    }
  ]

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first lesson',
      icon: Star,
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      date: '2024-01-15'
    },
    {
      id: '2',
      title: 'Study Streak',
      description: 'Study for 7 consecutive days',
      icon: Zap,
      unlocked: true,
      progress: 7,
      maxProgress: 7,
      date: '2024-01-20'
    },
    {
      id: '3',
      title: 'Perfect Score',
      description: 'Get 100% on any exam',
      icon: Trophy,
      unlocked: false,
      progress: 0,
      maxProgress: 1
    },
    {
      id: '4',
      title: 'Subject Master',
      description: 'Complete all lessons in a subject',
      icon: Award,
      unlocked: false,
      progress: 2,
      maxProgress: 5
    },
    {
      id: '5',
      title: 'Quick Learner',
      description: 'Complete 10 lessons in a day',
      icon: Lightbulb,
      unlocked: false,
      progress: 3,
      maxProgress: 10
    }
  ]

  const studySessions: StudySession[] = [
    {
      date: '2024-01-25',
      duration: 120,
      subjects: ['Financial Accounting', 'Economics'],
      score: 85
    },
    {
      date: '2024-01-24',
      duration: 90,
      subjects: ['Managerial Accounting'],
      score: 78
    },
    {
      date: '2024-01-23',
      duration: 150,
      subjects: ['Business Law', 'Marketing'],
      score: 92
    },
    {
      date: '2024-01-22',
      duration: 60,
      subjects: ['Economics'],
      score: 88
    },
    {
      date: '2024-01-21',
      duration: 180,
      subjects: ['Financial Accounting', 'Managerial Accounting'],
      score: 76
    }
  ]

  const overallStats = {
    totalStudyTime: 600, // minutes
    averageScore: 84,
    lessonsCompleted: 64,
    totalLessons: 85,
    currentStreak: 12,
    longestStreak: 15
  }

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      case 'stable':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
    }
  }

  const formatTime = (minutes: number) => {
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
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
                Progress Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Track your learning progress and achievements
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                  <SelectItem value="365">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Overall Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Study Time</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatTime(overallStats.totalStudyTime)}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Average Score</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {overallStats.averageScore}%
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                        <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Lessons Completed</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {overallStats.lessonsCompleted}/{overallStats.totalLessons}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {overallStats.currentStreak} days
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                        <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>

            {/* Subject Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    Subject Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subjects.map((subject, index) => (
                      <div key={subject.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {subject.name}
                            </h3>
                            {getTrendIcon(subject.trend)}
                          </div>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              {subject.completed}/{subject.total} lessons
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {subject.progress}%
                            </span>
                          </div>
                        </div>
                        <Progress value={subject.progress} className="h-2" />
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Last studied: {subject.lastStudied}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Study Sessions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    Recent Study Sessions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {studySessions.map((session, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {formatDate(session.date)}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {session.subjects.join(', ')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            {formatTime(session.duration)}
                          </span>
                          {session.score && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {session.score}%
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          achievement.unlocked
                            ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                            : 'border-gray-200 dark:border-gray-700 opacity-60'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            achievement.unlocked
                              ? 'bg-green-100 dark:bg-green-900/20'
                              : 'bg-gray-100 dark:bg-gray-700'
                          }`}>
                            <achievement.icon className={`w-4 h-4 ${
                              achievement.unlocked
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-gray-400'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold text-sm ${
                              achievement.unlocked
                                ? 'text-gray-900 dark:text-white'
                                : 'text-gray-500 dark:text-gray-400'
                            }`}>
                              {achievement.title}
                            </h4>
                            <p className={`text-xs ${
                              achievement.unlocked
                                ? 'text-gray-600 dark:text-gray-300'
                                : 'text-gray-400 dark:text-gray-500'
                            }`}>
                              {achievement.description}
                            </p>
                            {achievement.unlocked && achievement.date && (
                              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                                Unlocked {formatDate(achievement.date)}
                              </p>
                            )}
                          </div>
                        </div>
                        {!achievement.unlocked && (
                          <div className="mt-2">
                            <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-1" />
                            <p className="text-xs text-gray-500 mt-1">
                              {achievement.progress}/{achievement.maxProgress}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Study Insights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Study Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {overallStats.averageScore}%
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Average Score
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Best Subject</span>
                        <span className="font-semibold text-gray-900 dark:text-white">Economics</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Study Streak</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{overallStats.currentStreak} days</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Longest Streak</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{overallStats.longestStreak} days</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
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
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Detailed Analytics
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Target className="w-4 h-4 mr-2" />
                      Set Study Goals
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Study Time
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

export default ProgressPage
