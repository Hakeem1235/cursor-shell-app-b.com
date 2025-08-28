import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Target,
  TrendingUp,
  BarChart3,
  Calendar,
  Play,
  Pause,
  RotateCcw,
  Download,
  Share2,
  Bookmark,
  Star,
  Timer,
  Award,
  Lightbulb,
  Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
}

interface Exam {
  id: string
  title: string
  subject: string
  duration: number
  questions: number
  difficulty: string
  completed: boolean
  score?: number
  timeSpent?: number
}

const ExamPrepPage: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({})
  const [isExamActive, setIsExamActive] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [examResults, setExamResults] = useState({
    correct: 0,
    total: 0,
    score: 0,
    timeSpent: 0
  })

  const exams: Exam[] = [
    {
      id: '1',
      title: 'Financial Accounting Final',
      subject: 'Accounting',
      duration: 120,
      questions: 50,
      difficulty: 'Advanced',
      completed: false
    },
    {
      id: '2',
      title: 'Managerial Accounting Quiz',
      subject: 'Accounting',
      duration: 60,
      questions: 25,
      difficulty: 'Intermediate',
      completed: true,
      score: 85,
      timeSpent: 45
    },
    {
      id: '3',
      title: 'Business Law Practice Test',
      subject: 'Business Law',
      duration: 90,
      questions: 40,
      difficulty: 'Intermediate',
      completed: false
    },
    {
      id: '4',
      title: 'Economics Midterm',
      subject: 'Economics',
      duration: 75,
      questions: 30,
      difficulty: 'Beginner',
      completed: true,
      score: 92,
      timeSpent: 60
    }
  ]

  const sampleQuestions: Question[] = [
    {
      id: '1',
      question: 'What is the fundamental accounting equation?',
      options: [
        'Assets = Liabilities + Owner\'s Equity',
        'Assets = Liabilities - Owner\'s Equity',
        'Assets + Liabilities = Owner\'s Equity',
        'Assets - Liabilities = Owner\'s Equity'
      ],
      correctAnswer: 0,
      explanation: 'The fundamental accounting equation is Assets = Liabilities + Owner\'s Equity. This equation must always be in balance.',
      category: 'Accounting',
      difficulty: 'easy'
    },
    {
      id: '2',
      question: 'Which of the following is NOT a type of cost in managerial accounting?',
      options: [
        'Fixed Cost',
        'Variable Cost',
        'Opportunity Cost',
        'Historical Cost'
      ],
      correctAnswer: 3,
      explanation: 'Historical cost is a concept in financial accounting, not managerial accounting. Managerial accounting focuses on future-oriented costs.',
      category: 'Accounting',
      difficulty: 'medium'
    },
    {
      id: '3',
      question: 'What is the break-even point?',
      options: [
        'The point where total revenue equals total costs',
        'The point where profit is maximized',
        'The point where variable costs are minimized',
        'The point where fixed costs are eliminated'
      ],
      correctAnswer: 0,
      explanation: 'The break-even point is where total revenue equals total costs, resulting in zero profit or loss.',
      category: 'Accounting',
      difficulty: 'medium'
    }
  ]

  const handleStartExam = (examId: string) => {
    setSelectedExam(examId)
    setIsExamActive(true)
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResults(false)
    setTimeRemaining(exams.find(e => e.id === examId)?.duration || 0)
  }

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleFinishExam = () => {
    const correct = sampleQuestions.filter(q => 
      selectedAnswers[q.id] === q.correctAnswer
    ).length
    const total = sampleQuestions.length
    const score = Math.round((correct / total) * 100)
    
    setExamResults({
      correct,
      total,
      score,
      timeSpent: 120 - timeRemaining
    })
    setShowResults(true)
    setIsExamActive(false)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const formatTime = (minutes: number) => {
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`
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
                Exam Preparation
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Practice exams and quizzes to prepare for your B.Com assessments
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download Study Guide
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share Progress
              </Button>
            </div>
          </div>
        </motion.div>

        {!isExamActive && !showResults ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Available Exams */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      Available Exams
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {exams.map((exam) => (
                        <div
                          key={exam.id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {exam.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {exam.subject}
                              </p>
                            </div>
                            <Badge 
                              variant="secondary" 
                              className={getDifficultyColor(exam.difficulty)}
                            >
                              {exam.difficulty}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {formatTime(exam.duration)}
                            </span>
                            <span className="flex items-center">
                              <BookOpen className="w-4 h-4 mr-1" />
                              {exam.questions} questions
                            </span>
                          </div>

                          {exam.completed ? (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>Score:</span>
                                <span className="font-semibold text-green-600 dark:text-green-400">
                                  {exam.score}%
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span>Time:</span>
                                <span className="text-gray-600 dark:text-gray-400">
                                  {formatTime(exam.timeSpent || 0)}
                                </span>
                              </div>
                              <Button variant="outline" className="w-full" size="sm">
                                Review Results
                              </Button>
                            </div>
                          ) : (
                            <Button 
                              onClick={() => handleStartExam(exam.id)}
                              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                            >
                              Start Exam
                            </Button>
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
              {/* Study Progress */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                      Study Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">75%</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">12</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Exams Taken</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">87%</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Average Score</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Study Tips */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                      Study Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Lightbulb className="w-5 h-5 text-yellow-500 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            Review key concepts before taking practice exams
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Timer className="w-5 h-5 text-blue-500 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            Practice time management during exams
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Target className="w-5 h-5 text-green-500 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            Focus on weak areas identified in previous tests
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        ) : isExamActive ? (
          /* Active Exam */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      {exams.find(e => e.id === selectedExam)?.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      Question {currentQuestion + 1} of {sampleQuestions.length}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Time Left</div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Pause className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Question */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      {sampleQuestions[currentQuestion].question}
                    </h3>
                    <div className="space-y-3">
                      {sampleQuestions[currentQuestion].options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(sampleQuestions[currentQuestion].id, index)}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            selectedAnswers[sampleQuestions[currentQuestion].id] === index
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <span className="text-gray-900 dark:text-white">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button
                      variant="outline"
                      onClick={handlePreviousQuestion}
                      disabled={currentQuestion === 0}
                    >
                      Previous
                    </Button>
                    <div className="flex items-center space-x-2">
                      {sampleQuestions.map((_, index) => (
                        <div
                          key={index}
                          className={`w-3 h-3 rounded-full ${
                            index === currentQuestion
                              ? 'bg-blue-500'
                              : selectedAnswers[sampleQuestions[index]?.id] !== undefined
                              ? 'bg-green-500'
                              : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    {currentQuestion === sampleQuestions.length - 1 ? (
                      <Button
                        onClick={handleFinishExam}
                        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                      >
                        Finish Exam
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNextQuestion}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                      >
                        Next
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          /* Results */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  Exam Completed!
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Here are your results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {examResults.score}%
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Score</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {examResults.correct}/{examResults.total}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Correct</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Time Spent:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {formatTime(examResults.timeSpent)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Accuracy:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {Math.round((examResults.correct / examResults.total) * 100)}%
                      </span>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      onClick={() => {
                        setShowResults(false)
                        setSelectedExam(null)
                      }}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                    >
                      Back to Exams
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Review Answers
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ExamPrepPage
