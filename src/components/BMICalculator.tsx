import { useState, useEffect } from 'react';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';

interface BMICalculatorProps {
  height?: number;
  weight?: number;
}

export function BMICalculator({ height: initialHeight, weight: initialWeight }: BMICalculatorProps) {
  const [height, setHeight] = useState(initialHeight?.toString() || '');
  const [weight, setWeight] = useState(initialWeight?.toString() || '');
  const [bmi, setBmi] = useState<number | null>(null);

  useEffect(() => {
    if (initialHeight) setHeight(initialHeight.toString());
    if (initialWeight) setWeight(initialWeight.toString());
  }, [initialHeight, initialWeight]);

  useEffect(() => {
    if (height && weight) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      if (h > 0 && w > 0) {
        const calculatedBmi = w / (h * h);
        setBmi(calculatedBmi);
      }
    }
  }, [height, weight]);

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: 'text-cyan-600', bg: 'bg-cyan-50' };
    if (bmi < 25) return { text: 'Normal weight', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (bmi < 30) return { text: 'Overweight', color: 'text-amber-600', bg: 'bg-amber-50' };
    return { text: 'Obese', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const category = bmi ? getBMICategory(bmi) : null;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg">
          <Calculator className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">BMI Calculator</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Height (cm)
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            placeholder="170"
            min="0"
            step="0.1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Weight (kg)
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            placeholder="70"
            min="0"
            step="0.1"
          />
        </div>

        {bmi && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                {bmi.toFixed(1)}
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${category.bg}`}>
                {bmi < 18.5 ? (
                  <TrendingDown className={`w-4 h-4 ${category.color}`} />
                ) : bmi >= 25 ? (
                  <TrendingUp className={`w-4 h-4 ${category.color}`} />
                ) : null}
                <span className={`font-semibold ${category.color}`}>
                  {category.text}
                </span>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span>Underweight:</span>
                <span className="font-medium">&lt; 18.5</span>
              </div>
              <div className="flex justify-between">
                <span>Normal:</span>
                <span className="font-medium">18.5 - 24.9</span>
              </div>
              <div className="flex justify-between">
                <span>Overweight:</span>
                <span className="font-medium">25 - 29.9</span>
              </div>
              <div className="flex justify-between">
                <span>Obese:</span>
                <span className="font-medium">&ge; 30</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
