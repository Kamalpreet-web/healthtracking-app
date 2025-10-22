/*
  # Health Tracker Database Schema

  ## Overview
  Complete database schema for health tracking application with user profiles,
  daily health metrics, BMI calculations, and workout plans.

  ## New Tables
  
  ### `profiles`
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text, unique) - User email
  - `full_name` (text) - User's full name
  - `height_cm` (numeric) - Height in centimeters for BMI calculation
  - `date_of_birth` (date) - For age calculation
  - `gender` (text) - Male/Female/Other
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last profile update
  
  ### `daily_health_logs`
  - `id` (uuid, primary key) - Unique log identifier
  - `user_id` (uuid, foreign key) - References profiles
  - `log_date` (date) - Date of the health log
  - `calories_consumed` (integer) - Daily calorie intake
  - `calories_burned` (integer) - Calories burned through activity
  - `steps` (integer) - Daily step count
  - `sleep_hours` (numeric) - Hours of sleep
  - `weight_kg` (numeric) - Daily weight for BMI tracking
  - `notes` (text) - Optional daily notes
  - `created_at` (timestamptz) - Log creation timestamp
  - `updated_at` (timestamptz) - Last log update
  
  ### `workout_plans`
  - `id` (uuid, primary key) - Unique plan identifier
  - `user_id` (uuid, foreign key) - References profiles
  - `plan_name` (text) - Name of workout plan
  - `fitness_level` (text) - Beginner/Intermediate/Advanced
  - `goal` (text) - Weight loss/Muscle gain/Endurance/General fitness
  - `duration_weeks` (integer) - Plan duration
  - `exercises` (jsonb) - Array of exercises with details
  - `is_active` (boolean) - Whether plan is currently active
  - `created_at` (timestamptz) - Plan creation timestamp
  
  ## Security
  
  ### Row Level Security (RLS)
  All tables have RLS enabled with the following policies:
  
  1. **profiles table**:
     - Users can view their own profile
     - Users can insert their own profile
     - Users can update their own profile
  
  2. **daily_health_logs table**:
     - Users can view their own logs
     - Users can insert their own logs
     - Users can update their own logs
     - Users can delete their own logs
  
  3. **workout_plans table**:
     - Users can view their own plans
     - Users can insert their own plans
     - Users can update their own plans
     - Users can delete their own plans
  
  ## Important Notes
  
  1. All tables use UUID primary keys with automatic generation
  2. Foreign keys enforce referential integrity
  3. Timestamps track creation and modification times
  4. Default values prevent null issues
  5. Unique constraints on date+user combinations prevent duplicate logs
  6. JSONB format for flexible workout exercise storage
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text DEFAULT '',
  height_cm numeric DEFAULT 170,
  date_of_birth date,
  gender text DEFAULT 'prefer_not_to_say',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create daily health logs table
CREATE TABLE IF NOT EXISTS daily_health_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  log_date date NOT NULL DEFAULT CURRENT_DATE,
  calories_consumed integer DEFAULT 0,
  calories_burned integer DEFAULT 0,
  steps integer DEFAULT 0,
  sleep_hours numeric DEFAULT 0,
  weight_kg numeric,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, log_date)
);

ALTER TABLE daily_health_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own health logs"
  ON daily_health_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own health logs"
  ON daily_health_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own health logs"
  ON daily_health_logs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own health logs"
  ON daily_health_logs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create workout plans table
CREATE TABLE IF NOT EXISTS workout_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  plan_name text NOT NULL,
  fitness_level text DEFAULT 'beginner',
  goal text DEFAULT 'general_fitness',
  duration_weeks integer DEFAULT 4,
  exercises jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE workout_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own workout plans"
  ON workout_plans FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workout plans"
  ON workout_plans FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workout plans"
  ON workout_plans FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own workout plans"
  ON workout_plans FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_daily_health_logs_user_date ON daily_health_logs(user_id, log_date DESC);
CREATE INDEX IF NOT EXISTS idx_workout_plans_user_active ON workout_plans(user_id, is_active);