import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calculator, 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  LineChart, 
  DollarSign,
  Target,
  Settings,
  RotateCcw,
  Download,
  Share2,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const SimulatorPage: React.FC = () => {
  const [selectedSimulator, setSelectedSimulator] = useState('accounting')
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [simulationData, setSimulationData] = useState({
    revenue: 50000,
    expenses: 30000,
    profit: 20000,
    growth: 15,
    marketShare: 25
  })

  const simulators = [
    {
      id: 'accounting',
      name: 'Financial Statement Simulator',
      description: 'Practice creating and analyzing financial statements',
      icon: Calculator,
      difficulty: 'Beginner',
      duration: '30 min',
      features: ['Balance Sheet', 'Income Statement', 'Cash Flow', 'Ratio Analysis']
    },
    {
      id: 'budgeting',
      name: 'Budget Planning Simulator',
      description: 'Learn budgeting and financial planning techniques',
      icon: TrendingUp,
      difficulty: 'Intermediate',
      duration: '45 min',
      features: ['Revenue Forecasting', 'Expense Planning', 'Cash Flow Management', 'Scenario Analysis']
    },
    {
      id: 'investment',
      name: 'Investment Portfolio Simulator',
      description: 'Practice investment strategies and portfolio management',
      icon: BarChart3,
      difficulty: 'Advanced',
      duration: '60 min',
      features: ['Asset Allocation', 'Risk Assessment', 'Return Analysis', 'Portfolio Optimization']
    },
    {
      id: 'business',
      name: 'Business Decision Simulator',
      description: 'Make strategic business decisions in realistic scenarios',
      icon: Target,
      difficulty: 'Intermediate',
      duration: '40 min',
      features: ['Market Analysis', 'Cost-Benefit Analysis', 'Strategic Planning', 'Performance Metrics']
    }
  ]

  const currentSimulator = simulators.find(s => s.id === selectedSimulator)

  const handleStartSimulation = () => {
    setIsRunning(true)
    setCurrentStep(0)
  }

  const handlePauseSimulation = () => {
    setIsRunning(false)
  }

  const handleResetSimulation = () => {
    setIsRunning(false)
    setCurrentStep(0)
    setSimulationData({
      revenue: 50000,
      expenses: 30000,
      profit: 20000,
      growth: 15,
      marketShare: 25
    })
  }

  const handleNextStep = () => {
    if (currentStep < 10) {
      setCurrentStep(currentStep + 1)
      // Simulate data changes
      setSimulationData(prev => ({
        ...prev,
        revenue: prev.revenue + Math.floor(Math.random() * 5000),
        expenses: prev.expenses + Math.floor(Math.random() * 3000),
        profit: prev.revenue + Math.floor(Math.random() * 5000) - (prev.expenses + Math.floor(Math.random() * 3000)),
        growth: prev.growth + (Math.random() > 0.5 ? 1 : -1),
        marketShare: prev.marketShare + (Math.random() > 0.5 ? 0.5 : -0.5)
      }))
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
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
                Interactive Simulators
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Practice real-world scenarios with our interactive business simulators
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Results
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Simulator Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Simulator Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    Choose Your Simulator
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {simulators.map((simulator) => (
                      <button
                        key={simulator.id}
                        onClick={() => setSelectedSimulator(simulator.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedSimulator === simulator.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <simulator.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {simulator.name}
                            </h3>
                            <Badge variant="secondary" className="text-xs">
                              {simulator.difficulty}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {simulator.description}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                          <span>Duration: {simulator.duration}</span>
                          <span>{simulator.features.length} features</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Active Simulator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                        {currentSimulator && <currentSimulator.icon className="w-6 h-6 text-white" />}
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                          {currentSimulator?.name}
                        </CardTitle>
                        <CardDescription className="text-gray-600 dark:text-gray-400">
                          {currentSimulator?.description}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Active
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Simulation Controls */}
                  <div className="flex items-center justify-center space-x-4 mb-6">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePreviousStep}
                      disabled={currentStep === 0}
                    >
                      <SkipBack className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={isRunning ? handlePauseSimulation : handleStartSimulation}
                    >
                      {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleNextStep}
                      disabled={currentStep >= 10}
                    >
                      <SkipForward className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleResetSimulation}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Progress */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Simulation Progress
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Step {currentStep} of 10
                      </span>
                    </div>
                    <Progress value={(currentStep / 10) * 100} className="h-2" />
                  </div>

                  {/* Simulation Display */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Current Simulation State
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                            ${simulationData.revenue.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Revenue</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                            ${simulationData.expenses.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Expenses</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            ${simulationData.profit.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Profit</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            {simulationData.growth}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Growth</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                            {simulationData.marketShare}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Market Share</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Simulation Instructions */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                      Current Task
                    </h4>
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      {currentStep === 0 && "Welcome! Start the simulation to begin practicing financial analysis."}
                      {currentStep === 1 && "Analyze the current revenue trends and identify growth opportunities."}
                      {currentStep === 2 && "Review expense patterns and identify cost optimization strategies."}
                      {currentStep === 3 && "Calculate key financial ratios and assess business performance."}
                      {currentStep === 4 && "Create a cash flow projection for the next quarter."}
                      {currentStep === 5 && "Evaluate investment opportunities and their potential returns."}
                      {currentStep === 6 && "Develop a budget plan for the upcoming fiscal year."}
                      {currentStep === 7 && "Conduct a risk assessment and develop mitigation strategies."}
                      {currentStep === 8 && "Prepare financial statements and analyze key metrics."}
                      {currentStep === 9 && "Present findings and recommendations to stakeholders."}
                      {currentStep === 10 && "Simulation completed! Review your performance and results."}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Simulator Features */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Simulator Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentSimulator?.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Simulation Settings */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Simulation Settings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="speed" className="text-sm">Simulation Speed</Label>
                      <Select defaultValue="normal">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="slow">Slow</SelectItem>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="fast">Fast</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-play" className="text-sm">Auto Play</Label>
                      <Switch id="auto-play" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="sound" className="text-sm">Sound Effects</Label>
                      <Switch id="sound" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="hints" className="text-sm">Show Hints</Label>
                      <Switch id="hints" defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Performance Metrics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Accuracy</span>
                      <span className="font-semibold text-gray-900 dark:text-white">87%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Speed</span>
                      <span className="font-semibold text-gray-900 dark:text-white">92%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Efficiency</span>
                      <span className="font-semibold text-gray-900 dark:text-white">78%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Score</span>
                      <span className="font-semibold text-gray-900 dark:text-white">A-</span>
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
                      <Settings className="w-4 h-4 mr-2" />
                      Customize Scenario
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="w-4 h-4 mr-2" />
                      Save Progress
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Results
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

export default SimulatorPage
