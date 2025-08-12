'use client';

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

const models = [
  { 
    id: 'openai/gpt-4o-mini', 
    name: 'GPT-4o Mini', 
    description: 'Fast and accurate for image analysis',
    category: 'Recommended'
  },
  { 
    id: 'anthropic/claude-3-haiku:beta', 
    name: 'Claude 3 Haiku', 
    description: 'Fast and efficient',
    category: 'Anthropic'
  },
  { 
    id: 'meta-llama/llama-3.2-11b-vision-instruct:free', 
    name: 'Llama 3.2 Vision', 
    description: 'Open-source free model',
    category: 'Free'
  }
];

export default function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
        🤖 Select AI Model:
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {models.map((model) => (
          <div
            key={model.id}
            className={`relative cursor-pointer rounded-lg border p-4 transition-all hover:shadow-md ${
              selectedModel === model.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-500'
                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500'
            }`}
            onClick={() => onModelChange(model.id)}
          >
            <input
              type="radio"
              name="model"
              value={model.id}
              checked={selectedModel === model.id}
              onChange={() => onModelChange(model.id)}
              className="sr-only"
            />
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {model.name}
                </h3>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  model.category === 'Recommended'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                    : model.category === 'Premium'
                    ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                    : model.category === 'Free'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
                }`}>
                  {model.category}
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {model.description}
              </p>
            </div>
            {selectedModel === model.id && (
              <div className="absolute top-2 right-2">
                <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
