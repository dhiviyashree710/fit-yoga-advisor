import { Heart, Target, Users, Sparkles, Leaf, TrendingUp } from 'lucide-react';
import Card from '../components/Card';

export default function About() {
  const sdgGoals = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Good Health & Well-being',
      description: 'Promoting physical and mental wellness through personalized fitness guidance',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Nutrition Awareness',
      description: 'Educating users about balanced diets and sustainable eating habits',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Preventive Healthcare',
      description: 'Reducing chronic disease risks through early intervention and lifestyle changes',
      color: 'from-blue-400 to-cyan-500',
    },
  ];

  const features = [
    'Condition-specific yoga recommendations',
    'Personalized exercise routines',
    'Smart nutrition planning',
    'Real-time BMI calculations',
    'Progress tracking & analytics',
    'AI-powered health assistant',
    'Gamification & achievements',
    'Daily health tips',
  ];

  const team = [
    { name: 'Health Advisor', role: 'AI System', icon: '🤖' },
    { name: 'Yoga Instructor', role: 'Content Curator', icon: '🧘' },
    { name: 'Nutritionist', role: 'Diet Planner', icon: '🥗' },
    { name: 'Fitness Coach', role: 'Exercise Guide', icon: '💪' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-green-700 dark:text-green-400 font-medium">About FitYoga</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Your Personal Health Companion
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            FitYoga is an intelligent health and wellness platform that combines ancient yoga
            wisdom with modern nutrition science to provide personalized fitness guidance.
          </p>
        </div>

        <Card className="p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Our Mission
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
            To make personalized health and fitness guidance accessible to everyone, regardless of
            their current health condition or fitness level. We believe that everyone deserves a
            customized approach to wellness that respects their unique circumstances and goals.
          </p>
        </Card>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Sustainability Goals
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {sdgGoals.map((goal, idx) => (
              <Card key={idx} hover className="p-6 text-center">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${goal.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-4`}
                >
                  {goal.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {goal.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{goal.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <Card className="p-8">
            <div className="flex items-center space-x-3 mb-6">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Key Features</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Target className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">How It Works</h2>
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Complete Assessment
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Share your health details, fitness level, and goals
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Get Recommendations
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Receive personalized yoga, exercise, and nutrition plans
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Track Progress
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Monitor your journey with detailed analytics and insights
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Our Virtual Team
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <Card key={idx} hover className="p-6 text-center">
                <div className="text-6xl mb-4">{member.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-12 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 border-none text-center">
          <Users className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Join Our Community
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Become part of thousands of users who have transformed their health journey with
            FitYoga. Start your personalized wellness journey today!
          </p>
          <a
            href="/assess"
            className="inline-block bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all"
          >
            Get Started Now
          </a>
        </Card>
      </div>
    </div>
  );
}
