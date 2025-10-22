import { useState, useEffect } from 'react';
import { Flame, Footprints, Moon, Save, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface DailyLog {
  calories_consumed: number;
  calories_burned: number;
  steps: number;
  sleep_hours: number;
  weight_kg: number;
  notes: string;
}

export function DailyTracker() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [log, setLog] = useState<DailyLog>({
    calories_consumed: 0,
    calories_burned: 0,
    steps: 0,
    sleep_hours: 0,
    weight_kg: 0,
    notes: '',
  });

  useEffect(() => {
    loadTodayLog();
  }, [user]);

  const loadTodayLog = async () => {
    if (!user) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('daily_health_logs')
        .select('*')
        .eq('user_id', user.id)
        .eq('log_date', today)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setLog({
          calories_consumed: data.calories_consumed || 0,
          calories_burned: data.calories_burned || 0,
          steps: data.steps || 0,
          sleep_hours: data.sleep_hours || 0,
          weight_kg: data.weight_kg || 0,
          notes: data.notes || '',
        });
      }
    } catch (error) {
      console.error('Error loading log:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveLog = async () => {
    if (!user) return;

    setSaving(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const { error } = await supabase
        .from('daily_health_logs')
        .upsert({
          user_id: user.id,
          log_date: today,
          ...log,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
    } catch (error) {
      console.error('Error saving log:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  const netCalories = log.calories_consumed - log.calories_burned;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Today's Activity</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border border-orange-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600">Calories</div>
              <div className="text-2xl font-bold text-gray-800">
                {netCalories > 0 ? '+' : ''}{netCalories}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <label className="block text-xs text-gray-600 mb-1">Consumed</label>
              <input
                type="number"
                value={log.calories_consumed || ''}
                onChange={(e) => setLog({ ...log, calories_consumed: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Burned</label>
              <input
                type="number"
                value={log.calories_burned || ''}
                onChange={(e) => setLog({ ...log, calories_burned: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="0"
                min="0"
              />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Footprints className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600">Steps</div>
              <div className="text-2xl font-bold text-gray-800">
                {log.steps.toLocaleString()}
              </div>
            </div>
          </div>
          <input
            type="number"
            value={log.steps || ''}
            onChange={(e) => setLog({ ...log, steps: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
            min="0"
          />
          <div className="mt-2 text-xs text-gray-600">
            Goal: 10,000 steps
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-purple-500 p-2 rounded-lg">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600">Sleep</div>
              <div className="text-2xl font-bold text-gray-800">
                {log.sleep_hours}h
              </div>
            </div>
          </div>
          <input
            type="number"
            value={log.sleep_hours || ''}
            onChange={(e) => setLog({ ...log, sleep_hours: parseFloat(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="0"
            min="0"
            step="0.5"
            max="24"
          />
          <div className="mt-2 text-xs text-gray-600">
            Goal: 7-9 hours
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-lg p-4 border border-teal-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-sm text-gray-600">Weight (kg)</div>
          </div>
          <input
            type="number"
            value={log.weight_kg || ''}
            onChange={(e) => setLog({ ...log, weight_kg: parseFloat(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            placeholder="0"
            min="0"
            step="0.1"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Notes
        </label>
        <textarea
          value={log.notes}
          onChange={(e) => setLog({ ...log, notes: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
          placeholder="How are you feeling today?"
          rows={3}
        />
      </div>

      <button
        onClick={saveLog}
        disabled={saving}
        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-700 focus:ring-4 focus:ring-emerald-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {saving ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="w-5 h-5" />
            Save Today's Log
          </>
        )}
      </button>
    </div>
  );
}
