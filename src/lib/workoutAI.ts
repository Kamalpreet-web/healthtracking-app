export interface WorkoutExercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  description: string;
}

export interface WorkoutPlan {
  planName: string;
  exercises: WorkoutExercise[];
}

const exerciseDatabase = {
  beginner: {
    weight_loss: [
      { name: 'Walking', sets: 1, reps: '30 min', rest: '0s', description: 'Brisk walking to get heart rate up' },
      { name: 'Bodyweight Squats', sets: 3, reps: '10-12', rest: '60s', description: 'Basic squat form, no weights' },
      { name: 'Wall Push-ups', sets: 3, reps: '8-10', rest: '60s', description: 'Push-ups against a wall' },
      { name: 'Standing Knee Raises', sets: 3, reps: '12-15', rest: '45s', description: 'Alternating knee raises' },
      { name: 'Plank Hold', sets: 3, reps: '20-30s', rest: '60s', description: 'Basic plank position' },
    ],
    muscle_gain: [
      { name: 'Bodyweight Squats', sets: 3, reps: '12-15', rest: '60s', description: 'Focus on form and depth' },
      { name: 'Knee Push-ups', sets: 3, reps: '10-12', rest: '60s', description: 'Modified push-ups on knees' },
      { name: 'Glute Bridges', sets: 3, reps: '15', rest: '45s', description: 'Hip thrusts from floor' },
      { name: 'Wall Sits', sets: 3, reps: '30s', rest: '60s', description: 'Static hold against wall' },
      { name: 'Standing Calf Raises', sets: 3, reps: '15-20', rest: '45s', description: 'Rise up on toes' },
    ],
    endurance: [
      { name: 'Jogging', sets: 1, reps: '20 min', rest: '0s', description: 'Light jog at comfortable pace' },
      { name: 'Jumping Jacks', sets: 3, reps: '30s', rest: '30s', description: 'Full body cardio' },
      { name: 'High Knees', sets: 3, reps: '30s', rest: '30s', description: 'Running in place with high knees' },
      { name: 'Butt Kicks', sets: 3, reps: '30s', rest: '30s', description: 'Kick heels to glutes' },
      { name: 'Mountain Climbers', sets: 3, reps: '20s', rest: '40s', description: 'Plank position knee drives' },
    ],
    general_fitness: [
      { name: 'Brisk Walking', sets: 1, reps: '25 min', rest: '0s', description: 'Moderate pace walk' },
      { name: 'Bodyweight Squats', sets: 3, reps: '12', rest: '60s', description: 'Basic strength exercise' },
      { name: 'Wall Push-ups', sets: 3, reps: '10', rest: '60s', description: 'Upper body strength' },
      { name: 'Standing Side Leg Raises', sets: 3, reps: '12', rest: '45s', description: 'Lateral leg lifts' },
      { name: 'Arm Circles', sets: 3, reps: '30s', rest: '30s', description: 'Forward and backward circles' },
    ],
  },
  intermediate: {
    weight_loss: [
      { name: 'Running', sets: 1, reps: '30 min', rest: '0s', description: 'Moderate intensity running' },
      { name: 'Burpees', sets: 4, reps: '10-12', rest: '60s', description: 'Full body explosive movement' },
      { name: 'Jump Squats', sets: 4, reps: '12-15', rest: '60s', description: 'Explosive squat jumps' },
      { name: 'Push-ups', sets: 4, reps: '12-15', rest: '60s', description: 'Standard push-ups' },
      { name: 'Mountain Climbers', sets: 4, reps: '45s', rest: '45s', description: 'High intensity core work' },
      { name: 'Plank to Push-up', sets: 3, reps: '10', rest: '60s', description: 'Transition between plank positions' },
    ],
    muscle_gain: [
      { name: 'Bulgarian Split Squats', sets: 4, reps: '10-12', rest: '75s', description: 'Single leg strength' },
      { name: 'Push-ups', sets: 4, reps: '15-20', rest: '60s', description: 'Chest and triceps' },
      { name: 'Dips', sets: 4, reps: '10-12', rest: '75s', description: 'Tricep dips on chair or bench' },
      { name: 'Lunges', sets: 4, reps: '12', rest: '60s', description: 'Alternating forward lunges' },
      { name: 'Pike Push-ups', sets: 3, reps: '10-12', rest: '60s', description: 'Shoulder focused push-ups' },
      { name: 'Plank Hold', sets: 3, reps: '60s', rest: '60s', description: 'Core stability' },
    ],
    endurance: [
      { name: 'Running Intervals', sets: 6, reps: '3 min', rest: '90s', description: 'High-low intensity intervals' },
      { name: 'Burpees', sets: 5, reps: '15', rest: '45s', description: 'Full body conditioning' },
      { name: 'Jump Rope', sets: 5, reps: '60s', rest: '45s', description: 'Cardio and coordination' },
      { name: 'Box Jumps', sets: 4, reps: '12', rest: '60s', description: 'Explosive leg power' },
      { name: 'Battle Rope Waves', sets: 4, reps: '45s', rest: '45s', description: 'Upper body endurance' },
    ],
    general_fitness: [
      { name: 'Jogging', sets: 1, reps: '25 min', rest: '0s', description: 'Steady state cardio' },
      { name: 'Squats', sets: 4, reps: '15', rest: '60s', description: 'Lower body strength' },
      { name: 'Push-ups', sets: 4, reps: '15', rest: '60s', description: 'Upper body push' },
      { name: 'Lunges', sets: 3, reps: '12', rest: '60s', description: 'Leg strength and balance' },
      { name: 'Plank', sets: 3, reps: '45s', rest: '60s', description: 'Core stability' },
      { name: 'Superman Hold', sets: 3, reps: '30s', rest: '45s', description: 'Lower back strength' },
    ],
  },
  advanced: {
    weight_loss: [
      { name: 'HIIT Running', sets: 8, reps: '2 min', rest: '60s', description: 'Sprint intervals' },
      { name: 'Burpee Box Jumps', sets: 5, reps: '12', rest: '60s', description: 'Combined explosive movements' },
      { name: 'Pistol Squats', sets: 4, reps: '8-10', rest: '90s', description: 'Single leg squats' },
      { name: 'Clap Push-ups', sets: 4, reps: '10-12', rest: '75s', description: 'Explosive push-ups' },
      { name: 'Tuck Jumps', sets: 4, reps: '15', rest: '60s', description: 'Maximum vertical jump' },
      { name: 'Plank Jacks', sets: 4, reps: '45s', rest: '45s', description: 'Dynamic plank variation' },
    ],
    muscle_gain: [
      { name: 'Pistol Squats', sets: 5, reps: '8-10', rest: '90s', description: 'Advanced single leg strength' },
      { name: 'Handstand Push-ups', sets: 4, reps: '8-12', rest: '90s', description: 'Inverted shoulder press' },
      { name: 'One-Arm Push-ups', sets: 4, reps: '6-8', rest: '90s', description: 'Unilateral chest and core' },
      { name: 'Nordic Curls', sets: 4, reps: '8-10', rest: '90s', description: 'Advanced hamstring work' },
      { name: 'L-Sit Hold', sets: 4, reps: '30-45s', rest: '75s', description: 'Core and hip flexor strength' },
      { name: 'Archer Push-ups', sets: 4, reps: '10', rest: '75s', description: 'One-arm push-up progression' },
    ],
    endurance: [
      { name: 'Long Distance Run', sets: 1, reps: '60 min', rest: '0s', description: 'Steady endurance pace' },
      { name: 'Burpee Box Jump', sets: 6, reps: '15', rest: '45s', description: 'High intensity complex' },
      { name: 'Jump Rope Double-Unders', sets: 6, reps: '60s', rest: '45s', description: 'Advanced jump rope' },
      { name: 'Sprint Intervals', sets: 10, reps: '30s', rest: '30s', description: 'Maximum effort sprints' },
      { name: 'Plyo Push-ups', sets: 5, reps: '12', rest: '60s', description: 'Explosive upper body' },
    ],
    general_fitness: [
      { name: 'Running', sets: 1, reps: '40 min', rest: '0s', description: 'Moderate pace endurance' },
      { name: 'Pistol Squats', sets: 4, reps: '10', rest: '90s', description: 'Advanced leg strength' },
      { name: 'Handstand Hold', sets: 4, reps: '30-45s', rest: '90s', description: 'Balance and shoulder strength' },
      { name: 'Muscle-ups', sets: 4, reps: '6-8', rest: '120s', description: 'Advanced pull and push combo' },
      { name: 'Dragon Flags', sets: 4, reps: '8-10', rest: '90s', description: 'Advanced core strength' },
      { name: 'Burpees', sets: 4, reps: '20', rest: '60s', description: 'Full body conditioning' },
    ],
  },
};

export function generateWorkoutPlan(
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced',
  goal: 'weight_loss' | 'muscle_gain' | 'endurance' | 'general_fitness'
): WorkoutPlan {
  const exercises = exerciseDatabase[fitnessLevel][goal];

  const planNames = {
    beginner: {
      weight_loss: 'Beginner Fat Burn Program',
      muscle_gain: 'Beginner Strength Builder',
      endurance: 'Beginner Cardio Boost',
      general_fitness: 'Beginner Total Body',
    },
    intermediate: {
      weight_loss: 'Intermediate Shred Program',
      muscle_gain: 'Intermediate Muscle Builder',
      endurance: 'Intermediate Endurance Challenge',
      general_fitness: 'Intermediate Complete Fitness',
    },
    advanced: {
      weight_loss: 'Advanced Fat Destroyer',
      muscle_gain: 'Advanced Mass Builder',
      endurance: 'Advanced Endurance Elite',
      general_fitness: 'Advanced Total Athlete',
    },
  };

  return {
    planName: planNames[fitnessLevel][goal],
    exercises,
  };
}

export function getWorkoutRecommendation(bmi: number, age: number): {
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goal: 'weight_loss' | 'muscle_gain' | 'endurance' | 'general_fitness';
  reasoning: string;
} {
  let fitnessLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  let goal: 'weight_loss' | 'muscle_gain' | 'endurance' | 'general_fitness' = 'general_fitness';
  let reasoning = '';

  if (bmi < 18.5) {
    goal = 'muscle_gain';
    reasoning = 'Based on your BMI, focusing on strength training and muscle building is recommended.';
  } else if (bmi >= 25 && bmi < 30) {
    goal = 'weight_loss';
    reasoning = 'Based on your BMI, a combination of cardio and strength training for weight management is suggested.';
  } else if (bmi >= 30) {
    goal = 'weight_loss';
    fitnessLevel = 'beginner';
    reasoning = 'Starting with low-impact exercises and gradually building intensity is recommended.';
  } else {
    goal = 'general_fitness';
    reasoning = 'Your BMI is in a healthy range. A balanced fitness program is ideal for maintaining overall health.';
  }

  if (age > 50) {
    fitnessLevel = 'beginner';
    reasoning += ' Age-appropriate exercises focusing on mobility and joint health are included.';
  } else if (age > 35 && fitnessLevel === 'beginner') {
    fitnessLevel = 'intermediate';
  }

  return { fitnessLevel, goal, reasoning };
}
