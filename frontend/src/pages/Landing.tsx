import { Link } from 'react-router-dom';
import {
  Heart,
  Activity,
  Apple,
  TrendingUp,
  Shield,
  Sparkles,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import Card from '../components/Card';

export default function Landing() {
  const features = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Personalized Yoga',
      description: 'Custom yoga poses based on your health conditions and fitness level',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Exercise Plans',
      description: 'Tailored workout routines designed for your goals and abilities',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: <Apple className="w-8 h-8" />,
      title: 'Smart Nutrition',
      description: 'Meal plans with calorie tracking and macro balance for optimal health',
      color: 'from-amber-400 to-orange-500',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Progress Tracking',
      description: 'Monitor your journey with detailed analytics and insights',
      color: 'from-purple-400 to-pink-500',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Share Your Details',
      description: 'Tell us about your health, fitness level, and goals',
    },
    {
      number: '2',
      title: 'Get Your Plan',
      description: 'Receive personalized yoga, exercise, and nutrition recommendations',
    },
    {
      number: '3',
      title: 'Track Progress',
      description: 'Monitor your journey and achieve your health goals',
    },
  ];

  const benefits = [
    'Scientifically backed recommendations',
    'Suitable for all fitness levels',
    'Safe and condition-specific guidance',
    'Holistic health approach',
    'Daily tips and reminders',
    'AI-powered assistance',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-green-700 dark:text-green-400 font-medium">
              Your Personal Health Companion
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Right Yoga. Right Food.
            <br />
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Right Health
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Get personalized yoga poses, exercise routines, and nutrition plans tailored to your
            health condition and fitness goals
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/assess"
              className="group bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500 hover:shadow-xl transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, idx) => (
            <Card key={idx} hover className="p-6 group cursor-pointer">
              <div
                className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Three simple steps to transform your health
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <Card className="p-8 text-center h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
                </Card>
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-green-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Card className="p-12 mb-20 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 border-none">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Shield className="w-16 h-16 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Why Choose FitYoga?
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="text-center bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Health?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users on their journey to better health
          </p>
          <Link
            to="/assess"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all"
          >
            Start Your Journey Today
          </Link>
        </div>
      </div>
    </div>
  );
}
