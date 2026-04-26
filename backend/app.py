from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.tree import DecisionTreeClassifier

# ✅ CREATE APP
app = Flask(__name__)
CORS(app)

# ✅ HOME ROUTE
@app.route('/')
def home():
    return "Backend Running 🚀"


# ---------------- ML MODEL ----------------
X = [
    [18, 2],
    [22, 2],
    [27, 1],
    [31, 1],
    [35, 0]
]

y = ["Low", "Low", "Medium", "High", "High"]

model = DecisionTreeClassifier()
model.fit(X, y)

def predict_risk(bmi, activity):
    activity_map = {
        "sedentary": 0,
        "moderate": 1,
        "active": 2
    }
    act = activity_map.get(activity, 1)
    return model.predict([[bmi, act]])[0]


# ---------------- HEALTH LOGIC ----------------
def calculate_water(weight):
    return round(weight * 0.033, 1)


def get_recommendation(condition, calories, intensity):

    condition = condition.lower()

    # 🔥 CALORIE SPLIT
    breakfast_cal = int(calories * 0.3)
    lunch_cal = int(calories * 0.4)
    dinner_cal = int(calories * 0.3)

    # ---------------- YOGA ----------------
    yoga = [
        {"name": "Surya Namaskar", "benefit": "Overall wellness", "duration": "15 min"},
        {"name": "Vrikshasana", "benefit": "Balance & focus", "duration": "10 min"},
        {"name": "Anulom Vilom", "benefit": "Breathing health", "duration": "10 min"},
        {"name": "Shavasana", "benefit": "Relaxation", "duration": "10 min"},
    ]

    # ---------------- EXERCISE ----------------
    exercise = [
        {"activity": "Warm-up", "intensity": "Low", "duration": "5-10 min"},
        {"activity": "Main Workout", "intensity": intensity, "duration": "20-30 min"},
        {"activity": "Strength Training", "intensity": "Moderate", "duration": "15-20 min"},
        {"activity": "Cool Down", "intensity": "Low", "duration": "5-10 min"},
    ]

    # ---------------- INDIAN NUTRITION ----------------
    if condition == "obesity":
        breakfast = "Oats Upma + Green Tea"
        lunch = "2 Chapati + Dal + Salad"
        dinner = "Vegetable Soup + 1 Chapati"

    elif condition == "diabetes":
        breakfast = "Ragi Dosa + Coconut Chutney"
        lunch = "Brown Rice + Sambar + Vegetables"
        dinner = "Chapati + Paneer Curry"

    elif condition == "pcos":
        breakfast = "Boiled Eggs / Paneer + Fruits"
        lunch = "Millet Rice + Dal + Vegetables"
        dinner = "Grilled Paneer + Salad"

    elif condition == "anxiety":
        breakfast = "Banana + Milk + Nuts"
        lunch = "Curd Rice + Vegetables"
        dinner = "Khichdi + Ghee"

    elif condition in ["back pain", "back-pain"]:
        breakfast = "Ragi Porridge + Milk"
        lunch = "Rice + Dal + Vegetables"
        dinner = "Chapati + Paneer Curry"

    else:
        breakfast = "Idli + Sambar"
        lunch = "Rice + Dal + Vegetable + Curd"
        dinner = "Chapati + Sabzi"

    nutrition = [
        {
            "meal": "Breakfast",
            "name": breakfast,
            "calories": breakfast_cal,
            "protein": "15-20g",
            "carbs": "50-60g",
            "fats": "10-15g"
        },
        {
            "meal": "Lunch",
            "name": lunch,
            "calories": lunch_cal,
            "protein": "25-35g",
            "carbs": "60-80g",
            "fats": "15-20g"
        },
        {
            "meal": "Dinner",
            "name": dinner,
            "calories": dinner_cal,
            "protein": "20-30g",
            "carbs": "40-60g",
            "fats": "10-15g"
        }
    ]

    return {
        "yoga": yoga,
        "exercise": exercise,
        "nutrition": nutrition
    }


# ---------------- API ----------------
@app.route('/generate-plan', methods=['POST'])
def generate_plan():
    data = request.json

    weight = data.get('weight')
    height = data.get('height')
    condition = data.get('condition')
    activity = data.get('activityLevel')
    calories = data.get('calories')

    bmi = weight / ((height / 100) ** 2)

    # 🔥 ML
    risk = predict_risk(bmi, activity)

    # 🔥 INTENSITY
    if risk == "High":
        intensity = "Low"
    elif risk == "Medium":
        intensity = "Moderate"
    else:
        intensity = "High"

    plan = get_recommendation(condition, calories, intensity)
    water = calculate_water(weight)

    return jsonify({
        "bmi": round(bmi, 2),
        "risk": risk,
        "water": water,
        "plan": plan
    })


# ---------------- RUN ----------------
if __name__ == "__main__":
    app.run(debug=True)