import { useState, useEffect } from 'react';
import { Dumbbell, Sparkles, Save, Trash2, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { generateWorkoutPlan, getWorkoutRecommendation, WorkoutExercise } from '../lib/workoutAI';

interface SavedPlan {
  id: string;
  plan_name: string;
  fitness_level: string;
  goal: string;
  exercises: WorkoutExercise[];
  is_active: boolean;
}

interface WorkoutPlannerProps {
  userBMI?: number;
  userAge?: number;
}

export function WorkoutPlanner({ userBMI, userAge }: WorkoutPlannerProps) {
  const { user } = useAuth();
  const [fitnessLevel, setFitnessLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [goal, setGoal] = useState<'weight_loss' | 'muscle_gain' | 'endurance' | 'general_fitness'>('general_fitness');
  const [generatedPlan, setGeneratedPlan] = useState<{ planName: string; exercises: WorkoutExercise[] } | null>(null);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSavedPlans();
  }, [user]);

  const loadSavedPlans = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('workout_plans')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSavedPlans(data || []);
    } catch (error) {
      console.error('Error loading plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePlan = () => {
    const plan = generateWorkoutPlan(fitnessLevel, goal);
    setGeneratedPlan(plan);
  };

  const handleAIRecommendation = () => {
    if (!userBMI || !userAge) {
      alert('Please complete your profile with height, weight, and age for AI recommendations');
      return;
    }

    const recommendation = getWorkoutRecommendation(userBMI, userAge);
    setFitnessLevel(recommendation.fitnessLevel);
    setGoal(recommendation.goal);

    const plan = generateWorkoutPlan(recommendation.fitnessLevel, recommendation.goal);
    setGeneratedPlan({ ...plan, planName: `${plan.planName} (AI Recommended)` });

    alert(recommendation.reasoning);
  };

  const savePlan = async () => {
    if (!user || !generatedPlan) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('workout_plans')
        .insert({
          user_id: user.id,
          plan_name: generatedPlan.planName,
          fitness_level: fitnessLevel,
          goal,
          duration_weeks: 4,
          exercises: generatedPlan.exercises,
          is_active: true,
        });

      if (error) throw error;
      await loadSavedPlans();
      setGeneratedPlan(null);
    } catch (error) {
      console.error('Error saving plan:', error);
    } finally {
      setSaving(false);
    }
  };

  const deletePlan = async (planId: string) => {
    try {
      const { error } = await supabase
        .from('workout_plans')
        .delete()
        .eq('id', planId);

      if (error) throw error;
      await loadSavedPlans();
    } catch (error) {
      console.error('Error deleting plan:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg">
            <Dumbbell className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Workout Planner</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fitness Level
            </label>
            <select
              value={fitnessLevel}
              onChange={(e) => setFitnessLevel(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fitness Goal
            </label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="weight_loss">Weight Loss</option>
              <option value="muscle_gain">Muscle Gain</option>
              <option value="endurance">Endurance</option>
              <option value="general_fitness">General Fitness</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleGeneratePlan}
            className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-700 focus:ring-4 focus:ring-emerald-300 transition-all flex items-center justify-center gap-2"
          >
            <Dumbbell className="w-5 h-5" />
            Generate Plan
          </button>
          <button
            onClick={handleAIRecommendation}
            className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-700 focus:ring-4 focus:ring-blue-300 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            AI Recommend
          </button>
        </div>
      </div>

      {generatedPlan && (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-sm p-6 border border-emerald-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">{generatedPlan.planName}</h3>
            <button
              onClick={savePlan}
              disabled={saving}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Plan
                </>
              )}
            </button>
          </div>

          <div className="space-y-3">
            {generatedPlan.exercises.map((exercise, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{exercise.name}</h4>
                  <div className="text-sm text-gray-600">
                    {exercise.sets} sets × {exercise.reps} | Rest: {exercise.rest}
                  </div>
                </div>
                <p className="text-sm text-gray-600">{exercise.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {savedPlans.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Your Saved Plans</h3>
          <div className="space-y-3">
            {savedPlans.map((plan) => (
              <div key={plan.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-800">{plan.plan_name}</h4>
                    <div className="text-sm text-gray-600 mt-1">
                      {plan.fitness_level.charAt(0).toUpperCase() + plan.fitness_level.slice(1)} • {' '}
                      {plan.goal.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    </div>
                  </div>
                  <button
                    onClick={() => deletePlan(plan.id)}
                    className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  {plan.exercises.length} exercises
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
