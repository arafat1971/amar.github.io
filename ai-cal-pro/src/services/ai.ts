type GoalInput = {
  goal: 'lose' | 'maintain' | 'gain';
  gender: string;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
};

export async function identifyFoodItemsFromImage(_uri: string) {
  return {
    totalCalories: 560,
    protein: 25,
    carbs: 60,
    fats: 22,
    items: [
      { name: 'Chicken breast', calories: 280, protein: 30, carbs: 0, fats: 8 },
      { name: 'Rice', calories: 220, protein: 5, carbs: 45, fats: 2 },
      { name: 'Broccoli', calories: 60, protein: 4, carbs: 12, fats: 0 },
    ],
    healthScore: 74,
  };
}

export async function lookupBarcode(_code: string) {
  return { name: 'Product', calories: 190, protein: 4, carbs: 30, fats: 6 };
}

export async function handleQrCode(_data: string) {
  return { type: 'link', value: _data };
}

export async function estimateMealFromText(text: string) {
  return {
    query: text,
    totalCalories: 420,
    protein: 16,
    carbs: 55,
    fats: 14,
    items: [
      { name: 'Oatmeal', calories: 300, protein: 10, carbs: 48, fats: 6 },
      { name: 'Coffee', calories: 5, protein: 0, carbs: 0, fats: 0 },
      { name: 'Milk', calories: 115, protein: 6, carbs: 7, fats: 8 },
    ],
  };
}

export async function generateGoals(input: GoalInput) {
  const bmr = input.gender === 'male'
    ? 88.362 + 13.397 * input.weightKg + 4.799 * input.heightCm - 5.677 * input.age
    : 447.593 + 9.247 * input.weightKg + 3.098 * input.heightCm - 4.330 * input.age;
  const activityFactor = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  }[input.activity];
  let calories = bmr * activityFactor;
  if (input.goal === 'lose') calories -= 400;
  if (input.goal === 'gain') calories += 300;
  const protein = Math.round(input.weightKg * 1.8);
  const fats = Math.round((0.25 * calories) / 9);
  const carbs = Math.round((calories - (protein * 4 + fats * 9)) / 4);
  return {
    calories: Math.round(calories),
    protein,
    carbs,
    fats,
  };
}

