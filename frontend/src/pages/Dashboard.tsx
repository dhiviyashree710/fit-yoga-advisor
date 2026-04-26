import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

export default function Dashboard() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState<any>(null);
  const [bmi, setBmi] = useState(0);
  const [calories, setCalories] = useState(0);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('userAssessment');

    if (!stored) {
      navigate('/assess');
      return;
    }

    const data = JSON.parse(stored);
    setUserData(data);

    // ✅ BMI
    const heightM = data.height / 100;
    const bmiVal = data.weight / (heightM * heightM);
    setBmi(bmiVal);

    // ✅ CALORIES
    let bmr =
      data.gender === 'male'
        ? 10 * data.weight + 6.25 * data.height - 5 * data.age + 5
        : 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;

    const mult =
      data.activityLevel === 'sedentary' ? 1.2 :
      data.activityLevel === 'moderate' ? 1.55 : 1.725;

    const cal = Math.round(bmr * mult);
    setCalories(cal);

    // ✅ CONDITION FIX
    const conditionMap: any = {
      "back-pain": "Back Pain",
      "obesity": "Obesity",
      "anxiety": "Anxiety",
      "pcos": "PCOS",
      "diabetes": "Diabetes",
      "none": "None"
    };

    const condition = conditionMap[data.healthCondition] || "None";

    // ✅ BACKEND CALL (FIXED)
    fetch("https://fit-yoga-advisor-1.onrender.com/generate-plan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        weight: data.weight,
        height: data.height,
        condition: condition,
        activityLevel: data.activityLevel,
        calories: cal   // ✅ FIXED HERE
      })
    })
      .then(res => res.json())
      .then(resData => {
        console.log("Backend:", resData);
        setResult(resData);
      })
      .catch(err => console.log(err));

  }, [navigate]);

  if (!userData) return null;

  // ✅ HEALTH SCORE BASED ON AI
  const healthScore =
    result?.risk === "Low" ? 90 :
    result?.risk === "Medium" ? 75 : 60;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">

      {/* NAVBAR */}
      <div className="flex justify-between px-8 py-4 bg-white shadow">
        <h1 className="font-bold text-green-600 text-xl">FitYoga</h1>
        <div className="space-x-6">
          <span>Home</span>
          <span>Get Started</span>
          <span className="font-bold text-green-600">Dashboard</span>
          <span>Progress</span>
          <span>Profile</span>
          <span>About</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        <h1 className="text-3xl font-bold">
          Welcome back, {userData.name}!
        </h1>

        <p className="text-gray-500 mb-4">
          Your personalized health dashboard
        </p>

        {/* 🔥 AI INFO */}
        {result && (
          <div className="mb-6">
            <p className="text-red-500 font-semibold">
              Risk Level: {result.risk}
            </p>
            <p className="text-blue-500">
              Water Intake: {result.water} Liters/day
            </p>
          </div>
        )}

        {/* TOP CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">

          <Card className="p-6">
            <p>BMI</p>
            <h2 className="text-2xl font-bold">{bmi.toFixed(1)}</h2>
            <span className="text-green-600">Normal</span>
          </Card>

          <Card className="p-6">
            <p>Daily Calories</p>
            <h2 className="text-2xl font-bold">{calories}</h2>
            <p className="text-sm text-gray-500">kcal/day</p>
          </Card>

          <Card className="p-6">
            <p>Health Score</p>
            <h2 className="text-2xl font-bold">{healthScore}</h2>
            <div className="bg-gray-200 h-2 mt-2 rounded">
              <div
                className="bg-green-500 h-2 rounded"
                style={{ width: `${healthScore}%` }}
              ></div>
            </div>
          </Card>

          <Card className="p-6">
            <p>Water Intake</p>
            <h2 className="text-2xl font-bold">
              {result ? `${Math.round(result.water * 4)}/8` : "6/8"}
            </h2>
            <p className="text-sm text-gray-500">glasses today</p>
          </Card>
        </div>

        {/* YOGA + EXERCISE */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Yoga Poses</h2>
            {result?.plan?.yoga?.map((y: any, i: number) => (
              <div key={i} className="mb-4">
                <h3 className="font-semibold">{y.name}</h3>
                <p className="text-gray-500 text-sm">{y.benefit}</p>
                <p className="text-green-600 text-sm">{y.duration}</p>
              </div>
            ))}
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Exercise Plan</h2>
            {result?.plan?.exercise?.map((e: any, i: number) => (
              <div key={i} className="mb-4">
                <h3 className="font-semibold">{e.activity}</h3>
                <p className="text-gray-500 text-sm">{e.intensity}</p>
                <p className="text-blue-600 text-sm">{e.duration}</p>
              </div>
            ))}
          </Card>

        </div>

        {/* NUTRITION */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-6">Nutrition Plan</h2>

          <div className="grid md:grid-cols-3 gap-6">

            {result?.plan?.nutrition?.map((n: any, i: number) => (
              <div key={i} className="bg-orange-50 p-4 rounded-xl">
                <h3 className="font-bold capitalize">{n.meal}</h3>
                <p className="text-sm mb-2">{n.name}</p>

                <p className="text-sm">Calories: {n.calories}</p>

                <div className="grid grid-cols-3 text-center mt-2 text-sm">
                  <div>
                    <p className="font-bold">{n.protein}</p>
                    <p>Protein</p>
                  </div>
                  <div>
                    <p className="font-bold">{n.carbs}</p>
                    <p>Carbs</p>
                  </div>
                  <div>
                    <p className="font-bold">{n.fats}</p>
                    <p>Fats</p>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </Card>

      </div>
    </div>
  );
}