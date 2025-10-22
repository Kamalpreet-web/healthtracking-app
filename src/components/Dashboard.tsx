import { useState, useEffect } from 'react';
import { LogOut, User, Activity, TrendingUp, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { DailyTracker } from './DailyTracker';
import { BMICalculator } from './BMICalculator';
import { WorkoutPlanner } from './WorkoutPlanner';

interface Profile {
  full_name: string;
  height_cm: number;
  date_of_birth: string;
  gender: string;
}

interface Stats {
  totalLogs: number;
  avgSteps: number;
  avgSleep: number;
  currentStreak: number;
}

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'today' | 'bmi' | 'workouts'>('today');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<Stats>({ totalLogs: 0, avgSteps: 0, avgSleep: 0, currentStreak: 0 });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState<Profile>({
    full_name: '',
    height_cm: 170,
    date_of_birth: '',
    gender: 'prefer_not_to_say',
  });

  useEffect(() => {
    if (user) {
      loadProfile();
      loadStats();
    }
  }, [user]);

  const loadProfile = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setProfile(data);
        setProfileForm(data);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const loadStats = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('daily_health_logs')
        .select('steps, sleep_hours, log_date')
        .eq('user_id', user.id)
        .order('log_date', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        const totalLogs = data.length;
        const avgSteps = Math.round(data.reduce((sum, log) => sum + (log.steps || 0), 0) / totalLogs);
        const avgSleep = (data.reduce((sum, log) => sum + (log.sleep_hours || 0), 0) / totalLogs).toFixed(1);

        let streak = 0;
        const today = new Date();
        for (let i = 0; i < data.length; i++) {
          const logDate = new Date(data[i].log_date);
          const daysDiff = Math.floor((today.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));
          if (daysDiff === i) {
            streak++;
          } else {
            break;
          }
        }

        setStats({ totalLogs, avgSteps, avgSleep: parseFloat(avgSleep), currentStreak: streak });
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const saveProfile = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...profileForm,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (error) throw error;
      setProfile(profileForm);
      setEditingProfile(false);
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const calculateAge = (dob: string) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getBMI = () => {
    if (!profile?.height_cm) return undefined;
    return undefined;
  };

  const userAge = profile?.date_of_birth ? calculateAge(profile.date_of_birth) : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">HealthTrack</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-gray-800">
                  {profile?.full_name || 'User'}
                </div>
                <div className="text-xs text-gray-500">{user?.email}</div>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-gray-600">Total Logs</span>
            </div>
            <div className="text-3xl font-bold text-gray-800">{stats.totalLogs}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Avg Steps</span>
            </div>
            <div className="text-3xl font-bold text-gray-800">{stats.avgSteps.toLocaleString()}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600">Avg Sleep</span>
            </div>
            <div className="text-3xl font-bold text-gray-800">{stats.avgSleep}h</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <User className="w-5 h-5 text-orange-600" />
              <span className="text-sm text-gray-600">Current Streak</span>
            </div>
            <div className="text-3xl font-bold text-gray-800">{stats.currentStreak} days</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Profile</h2>
              {!editingProfile && (
                <button
                  onClick={() => setEditingProfile(true)}
                  className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Edit
                </button>
              )}
            </div>

            {editingProfile ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={profileForm.full_name}
                  onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                  placeholder="Full Name"
                />
                <input
                  type="number"
                  value={profileForm.height_cm}
                  onChange={(e) => setProfileForm({ ...profileForm, height_cm: parseFloat(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                  placeholder="Height (cm)"
                />
                <input
                  type="date"
                  value={profileForm.date_of_birth}
                  onChange={(e) => setProfileForm({ ...profileForm, date_of_birth: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  value={profileForm.gender}
                  onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={saveProfile}
                    className="flex-1 bg-emerald-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-emerald-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingProfile(false);
                      setProfileForm(profile || profileForm);
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium text-gray-800">{profile?.full_name || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Height:</span>
                  <span className="font-medium text-gray-800">{profile?.height_cm} cm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Age:</span>
                  <span className="font-medium text-gray-800">
                    {userAge ? `${userAge} years` : 'Not set'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender:</span>
                  <span className="font-medium text-gray-800">
                    {profile?.gender.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex gap-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('today')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'today'
                  ? 'text-emerald-600 border-b-2 border-emerald-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Today's Activity
            </button>
            <button
              onClick={() => setActiveTab('bmi')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'bmi'
                  ? 'text-emerald-600 border-b-2 border-emerald-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              BMI Calculator
            </button>
            <button
              onClick={() => setActiveTab('workouts')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'workouts'
                  ? 'text-emerald-600 border-b-2 border-emerald-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Workout Plans
            </button>
          </div>
        </div>

        {activeTab === 'today' && <DailyTracker />}
        {activeTab === 'bmi' && <BMICalculator height={profile?.height_cm} />}
        {activeTab === 'workouts' && <WorkoutPlanner userBMI={getBMI()} userAge={userAge} />}
      </div>
    </div>
  );
}
