import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, Activity, Heart, CreditCard as Edit2, Save, TrendingUp } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';

interface UserData {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  activityLevel: string;
  healthCondition: string;
}

export default function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UserData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('userAssessment');
    if (!stored) {
      navigate('/assess');
      return;
    }
    const data = JSON.parse(stored);
    setUserData(data);
    setEditData(data);
  }, [navigate]);

  const handleSave = () => {
    if (editData) {
      localStorage.setItem('userAssessment', JSON.stringify(editData));
      setUserData(editData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  if (!userData || !editData) return null;

  const stats = [
    { label: 'Days Active', value: '23', icon: <Calendar className="w-5 h-5" />, color: 'text-blue-600' },
    { label: 'Workouts', value: '45', icon: <Activity className="w-5 h-5" />, color: 'text-green-600' },
    { label: 'Total Hours', value: '38', icon: <TrendingUp className="w-5 h-5" />, color: 'text-purple-600' },
    { label: 'Calories Burned', value: '12.5k', icon: <Heart className="w-5 h-5" />, color: 'text-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Profile</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your personal information</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center lg:col-span-1">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-5xl font-bold text-white">
                {userData.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {userData.name}
            </h2>
            <Badge variant="success">Active Member</Badge>
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <User className="w-4 h-4" />
                <span className="capitalize">{userData.gender}</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>{userData.age} years old</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Personal Information
              </h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:shadow-lg transition-all"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  />
                ) : (
                  <p className="text-gray-900 dark:text-white font-medium">{userData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Age
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.age}
                    onChange={(e) => setEditData({ ...editData, age: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  />
                ) : (
                  <p className="text-gray-900 dark:text-white font-medium">{userData.age} years</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Height
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.height}
                    onChange={(e) => setEditData({ ...editData, height: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  />
                ) : (
                  <p className="text-gray-900 dark:text-white font-medium">{userData.height} cm</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Weight
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.weight}
                    onChange={(e) => setEditData({ ...editData, weight: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  />
                ) : (
                  <p className="text-gray-900 dark:text-white font-medium">{userData.weight} kg</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Activity Level
                </label>
                {isEditing ? (
                  <select
                    value={editData.activityLevel}
                    onChange={(e) => setEditData({ ...editData, activityLevel: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  >
                    <option value="sedentary">Sedentary</option>
                    <option value="moderate">Moderate</option>
                    <option value="active">Active</option>
                  </select>
                ) : (
                  <p className="text-gray-900 dark:text-white font-medium capitalize">
                    {userData.activityLevel}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Health Condition
                </label>
                {isEditing ? (
                  <select
                    value={editData.healthCondition}
                    onChange={(e) => setEditData({ ...editData, healthCondition: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                  >
                    <option value="none">None</option>
                    <option value="back-pain">Back Pain</option>
                    <option value="obesity">Obesity</option>
                    <option value="anxiety">Anxiety</option>
                    <option value="pcos">PCOS</option>
                    <option value="diabetes">Diabetes</option>
                  </select>
                ) : (
                  <p className="text-gray-900 dark:text-white font-medium capitalize">
                    {userData.healthCondition === 'none' ? 'None' : userData.healthCondition.replace('-', ' ')}
                  </p>
                )}
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Activity Summary</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full mb-3 ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
