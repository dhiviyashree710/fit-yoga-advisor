import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Flame, Droplets, Award, Target, Calendar } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import ProgressRing from '../components/ProgressRing';

export default function Progress() {
  const [streak, setStreak] = useState(5);
  const [waterIntake, setWaterIntake] = useState(6);

  const weeklyData = [
    { day: 'Mon', calories: 320, workouts: 45 },
    { day: 'Tue', calories: 450, workouts: 60 },
    { day: 'Wed', calories: 280, workouts: 30 },
    { day: 'Thu', calories: 520, workouts: 75 },
    { day: 'Fri', calories: 380, workouts: 50 },
    { day: 'Sat', calories: 600, workouts: 90 },
    { day: 'Sun', calories: 420, workouts: 55 },
  ];

  const monthlyProgress = [
    { week: 'Week 1', weight: 68, bmi: 24.8 },
    { week: 'Week 2', weight: 67.5, bmi: 24.6 },
    { week: 'Week 3', weight: 67, bmi: 24.4 },
    { week: 'Week 4', weight: 66.5, bmi: 24.2 },
  ];

  const achievements = [
    { name: 'Beginner', icon: '🌱', description: 'Started your journey', unlocked: true },
    { name: '5 Day Streak', icon: '🔥', description: 'Workout 5 days in a row', unlocked: true },
    { name: 'Consistent', icon: '⭐', description: 'Complete 20 workouts', unlocked: true },
    { name: 'Hydration Hero', icon: '💧', description: 'Drink 8 glasses daily for a week', unlocked: false },
    { name: 'Yoga Master', icon: '🧘', description: 'Practice 30 yoga sessions', unlocked: false },
    { name: 'Fitness Pro', icon: '🏆', description: 'Reach your goal weight', unlocked: false },
  ];

  const goals = [
    { name: 'Daily Yoga', progress: 75, target: '15/20 days' },
    { name: 'Weight Goal', progress: 60, target: '3kg to go' },
    { name: 'Water Intake', progress: 85, target: '17/20 days' },
    { name: 'Active Minutes', progress: 90, target: '450/500 min' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Progress Tracking
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor your fitness journey</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full mb-4">
              <Flame className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {streak} Days
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
            <Badge variant="warning">Keep it up!</Badge>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">23</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Workouts This Month</p>
            <Badge variant="success">On Track</Badge>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2.5 kg</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Weight Lost</p>
            <Badge variant="info">Great!</Badge>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">3</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Badges Earned</p>
            <Badge variant="primary">Achiever</Badge>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Weekly Calories Burned
              </h2>
              <Flame className="w-6 h-6 text-orange-500" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="calories" fill="url(#colorCalories)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F97316" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Monthly Progress</h2>
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="week" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Goal Progress</h2>
              <Target className="w-6 h-6 text-blue-500" />
            </div>
            <div className="space-y-6">
              {goals.map((goal, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900 dark:text-white">{goal.name}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{goal.target}</span>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                    <span className="absolute right-0 -top-6 text-sm font-semibold text-green-600 dark:text-green-400">
                      {goal.progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Daily Tracking</h2>
              <Calendar className="w-6 h-6 text-purple-500" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <ProgressRing progress={75} size={140} color="#10B981" label="Workouts" />
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">15/20 sessions</p>
              </div>
              <div className="text-center">
                <ProgressRing progress={90} size={140} color="#3B82F6" label="Active Days" />
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">18/20 days</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-gray-900 dark:text-white">Water Intake</span>
                </div>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {waterIntake}/8 glasses
                </span>
              </div>
              <div className="flex gap-2">
                {[...Array(8)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setWaterIntake(idx + 1)}
                    className={`flex-1 h-12 rounded-lg transition-all ${
                      idx < waterIntake
                        ? 'bg-gradient-to-br from-blue-400 to-cyan-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                    } ${idx < waterIntake ? 'scale-105' : 'hover:scale-105'}`}
                  >
                    <Droplets
                      className={`w-5 h-5 mx-auto ${
                        idx < waterIntake ? 'text-white' : 'text-gray-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Achievements</h2>
            <Award className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl text-center transition-all ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 hover:scale-105'
                    : 'bg-gray-100 dark:bg-gray-800 opacity-50 grayscale'
                }`}
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                  {achievement.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
