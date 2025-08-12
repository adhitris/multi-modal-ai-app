'use client';

import { useState } from 'react';

interface AIParametersProps {
  onParametersChange: (params: {
    temperature: number;
    maxTokens: number;
    detailLevel: string;
  }) => void;
}

export default function AIParameters({ onParametersChange }: AIParametersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [temperature, setTemperature] = useState(0.1);
  const [maxTokens, setMaxTokens] = useState(1500);
  const [detailLevel, setDetailLevel] = useState('high');

  const handleChange = (newParams: any) => {
    onParametersChange({
      temperature: newParams.temperature ?? temperature,
      maxTokens: newParams.maxTokens ?? maxTokens,
      detailLevel: newParams.detailLevel ?? detailLevel,
    });
  };

  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
      >
        <span>⚙️ Advanced Settings</span>
        <svg
          className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showAdvanced && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-4">
          {/* Temperature */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Creativity (Temperature): {temperature}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={temperature}
              onChange={(e) => {
                const newTemp = parseFloat(e.target.value);
                setTemperature(newTemp);
                handleChange({ temperature: newTemp });
              }}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>Consistent (0.0)</span>
              <span>Creative (1.0)</span>
            </div>
          </div>

          {/* Max Tokens */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Maximum Answer Length: {maxTokens} tokens
            </label>
            <input
              type="range"
              min="500"
              max="3000"
              step="100"
              value={maxTokens}
              onChange={(e) => {
                const newTokens = parseInt(e.target.value);
                setMaxTokens(newTokens);
                handleChange({ maxTokens: newTokens });
              }}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>Short (500)</span>
              <span>Long (3000)</span>
            </div>
          </div>

          {/* Detail Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Analysis Detail Level:
            </label>
            <select
              value={detailLevel}
              onChange={(e) => {
                setDetailLevel(e.target.value);
                handleChange({ detailLevel: e.target.value });
              }}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="low">Low - Quick analysis</option>
              <option value="high">High - Detailed analysis (Recommended)</option>
            </select>
          </div>

          <div className="text-xs text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
            💡 <strong>Tips:</strong>
            <ul className="mt-1 ml-4 list-disc">
              <li>Low temperature (0.1-0.3) for consistent answers</li>
              <li>High temperature (0.7-1.0) for creative answers</li>
              <li>High detail level for more accurate analysis</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
