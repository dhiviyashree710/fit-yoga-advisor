def get_recommendation(condition, calories):

    condition = condition.lower()

    # 🔥 CALORIE SPLIT
    breakfast_cal = int(calories * 0.3)
    lunch_cal = int(calories * 0.4)
    dinner_cal = int(calories * 0.3)

    # ---------------- BACK PAIN ----------------
    if condition in ["back pain", "back-pain"]:
        return {
            "yoga": [
                {"name": "Bhujangasana", "duration": "10 min", "benefit": "Strengthens spine"},
                {"name": "Shalabhasana", "duration": "10 min", "benefit": "Improves posture"},
            ],
            "exercise": [
                {"activity": "Stretching", "duration": "15 min", "intensity": "Low"},
                {"activity": "Core Strength", "duration": "20 min", "intensity": "Moderate"},
            ],
            "nutrition": [
                {
                    "meal": "Breakfast",
                    "name": "Ragi Porridge + Milk",
                    "calories": breakfast_cal,
                    "protein": "18g",
                    "carbs": "55g",
                    "fats": "12g"
                },
                {
                    "meal": "Lunch",
                    "name": "Rice + Dal + Vegetables",
                    "calories": lunch_cal,
                    "protein": "25g",
                    "carbs": "70g",
                    "fats": "15g"
                },
                {
                    "meal": "Dinner",
                    "name": "Chapati + Paneer Curry",
                    "calories": dinner_cal,
                    "protein": "22g",
                    "carbs": "50g",
                    "fats": "12g"
                }
            ]
        }

    # ---------------- OBESITY ----------------
    elif condition == "obesity":
        return {
            "yoga": [
                {"name": "Surya Namaskar", "duration": "20 min", "benefit": "Burns calories"},
                {"name": "Trikonasana", "duration": "10 min", "benefit": "Fat reduction"},
            ],
            "exercise": [
                {"activity": "Walking", "duration": "30 min", "intensity": "Low"},
                {"activity": "Skipping", "duration": "15 min", "intensity": "High"},
            ],
            "nutrition": [
                {
                    "meal": "Breakfast",
                    "name": "Oats Upma + Green Tea",
                    "calories": breakfast_cal,
                    "protein": "15g",
                    "carbs": "45g",
                    "fats": "8g"
                },
                {
                    "meal": "Lunch",
                    "name": "2 Chapati + Dal + Salad",
                    "calories": lunch_cal,
                    "protein": "25g",
                    "carbs": "60g",
                    "fats": "10g"
                },
                {
                    "meal": "Dinner",
                    "name": "Vegetable Soup + 1 Chapati",
                    "calories": dinner_cal,
                    "protein": "15g",
                    "carbs": "35g",
                    "fats": "8g"
                }
            ]
        }

    # ---------------- ANXIETY ----------------
    elif condition == "anxiety":
        return {
            "yoga": [
                {"name": "Anulom Vilom", "duration": "15 min", "benefit": "Calms mind"},
                {"name": "Shavasana", "duration": "10 min", "benefit": "Relaxation"},
            ],
            "exercise": [
                {"activity": "Walking", "duration": "20 min", "intensity": "Low"},
            ],
            "nutrition": [
                {
                    "meal": "Breakfast",
                    "name": "Banana + Milk + Almonds",
                    "calories": breakfast_cal,
                    "protein": "12g",
                    "carbs": "50g",
                    "fats": "10g"
                },
                {
                    "meal": "Lunch",
                    "name": "Curd Rice + Vegetables",
                    "calories": lunch_cal,
                    "protein": "20g",
                    "carbs": "65g",
                    "fats": "12g"
                },
                {
                    "meal": "Dinner",
                    "name": "Khichdi + Ghee",
                    "calories": dinner_cal,
                    "protein": "18g",
                    "carbs": "55g",
                    "fats": "10g"
                }
            ]
        }

    # ---------------- DEFAULT ----------------
    else:
        return {
            "yoga": [
                {"name": "Surya Namaskar", "duration": "15 min", "benefit": "Overall fitness"}
            ],
            "exercise": [
                {"activity": "Walking", "duration": "20 min", "intensity": "Low"}
            ],
            "nutrition": [
                {
                    "meal": "Breakfast",
                    "name": "Idli + Sambar",
                    "calories": breakfast_cal,
                    "protein": "15g",
                    "carbs": "50g",
                    "fats": "8g"
                },
                {
                    "meal": "Lunch",
                    "name": "Rice + Dal + Vegetable + Curd",
                    "calories": lunch_cal,
                    "protein": "25g",
                    "carbs": "70g",
                    "fats": "15g"
                },
                {
                    "meal": "Dinner",
                    "name": "Chapati + Sabzi",
                    "calories": dinner_cal,
                    "protein": "20g",
                    "carbs": "50g",
                    "fats": "10g"
                }
            ]
        }