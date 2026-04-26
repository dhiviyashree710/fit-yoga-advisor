import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Activity, Heart, Scale, Ruler, TrendingUp } from 'lucide-react';
import Card from '../components/Card';

export default function Assessment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    gender: 'female',
    height: 165,
    weight: 65,
    activityLevel: 'moderate',
    healthCondition: 'none',
  });

  const [bmi, setBmi] = useState(0);
  const [bmiCategory, setBmiCategory] = useState('');

  useEffect(() => {
    const heightInMeters = formData.height / 100;
    const calculatedBmi = formData.weight / (heightInMeters * heightInMeters);
    setBmi(calculatedBmi);

    if (calculatedBmi < 18.5) setBmiCategory('Underweight');
    else if (calculatedBmi < 25) setBmiCategory('Normal');
    else if (calculatedBmi < 30) setBmiCategory('Overweight');
    else setBmiCategory('Obese');
  }, [formData.height, formData.weight]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('userAssessment', JSON.stringify(formData));
    navigate('/dashboard');
  };

  const getBmiColor = () => {
    if (bmi < 18.5) return 'text-blue-600 dark:text-blue-400';
    if (bmi < 25) return 'text-green-600 dark:text-green-400';
    if (bmi < 30) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Health Assessment
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Tell us about yourself to get personalized recommendations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                    <User className="w-5 h-5 text-green-600" />
                    <span>Full Name</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                      <Activity className="w-5 h-5 text-blue-600" />
                      <span>Age: {formData.age} years</span>
                    </label>
                    <input
                      type="range"
                      min="15"
                      max="80"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                    />
                  </div>

                  <div>
                    <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                      <User className="w-5 h-5 text-purple-600" />
                      <span>Gender</span>
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                      <Ruler className="w-5 h-5 text-amber-600" />
                      <span>Height: {formData.height} cm</span>
                    </label>
                    <input
                      type="range"
                      min="140"
                      max="210"
                      value={formData.height}
                      onChange={(e) =>
                        setFormData({ ...formData, height: parseInt(e.target.value) })
                      }
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                    />
                  </div>

                  <div>
                    <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                      <Scale className="w-5 h-5 text-red-600" />
                      <span>Weight: {formData.weight} kg</span>
                    </label>
                    <input
                      type="range"
                      min="40"
                      max="150"
                      value={formData.weight}
                      onChange={(e) =>
                        setFormData({ ...formData, weight: parseInt(e.target.value) })
                      }
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span>Activity Level</span>
                  </label>
                  <select
                    value={formData.activityLevel}
                    onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  >
                    <option value="sedentary">Sedentary (Little or no exercise)</option>
                    <option value="moderate">Moderate (Exercise 3-4 days/week)</option>
                    <option value="active">Active (Exercise 5-7 days/week)</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                    <Heart className="w-5 h-5 text-red-600" />
                    <span>Health Condition</span>
                  </label>
                  <select
                    value={formData.healthCondition}
                    onChange={(e) => setFormData({ ...formData, healthCondition: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  >
                    <option value="none">None / General Wellness</option>
                    <option value="back-pain">Back Pain</option>
                    <option value="obesity">Obesity / Weight Management</option>
                    <option value="anxiety">Anxiety / Stress</option>
                    <option value="pcos">PCOS</option>
                    <option value="diabetes">Diabetes</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all"
                >
                  Generate My Personalized Plan
                </button>
              </form>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-20">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                BMI Preview
              </h3>
              <div className="text-center mb-4">
                <div className={`text-5xl font-bold mb-2 ${getBmiColor()}`}>
                  {bmi.toFixed(1)}
                </div>
                <div className={`text-lg font-semibold ${getBmiColor()}`}>{bmiCategory}</div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <span className="text-gray-700 dark:text-gray-300">Underweight</span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">&lt; 18.5</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <span className="text-gray-700 dark:text-gray-300">Normal</span>
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    18.5 - 24.9
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                  <span className="text-gray-700 dark:text-gray-300">Overweight</span>
                  <span className="text-amber-600 dark:text-amber-400 font-medium">
                    25 - 29.9
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
                  <span className="text-gray-700 dark:text-gray-300">Obese</span>
                  <span className="text-red-600 dark:text-red-400 font-medium">&ge; 30</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
