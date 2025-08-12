'use client';

export default function AccuracyTips() {
  const tips = [
    {
      icon: "🎯",
      title: "Specific Questions",
      description: "Ask specific and clear questions. Example: 'How many people wearing red hats?' instead of 'What's in the image?'"
    },
    {
      icon: "📐",
      title: "Image Quality",
      description: "Use high-quality images with good lighting for more accurate analysis results"
    },
    {
      icon: "🔍",
      title: "High Detail Level",
      description: "Choose 'High Detail Level' for deeper analysis, especially for complex images"
    },
    {
      icon: "🌡️",
      title: "Low Temperature",
      description: "Use temperature 0.1-0.3 for consistent and factual answers"
    },
    {
      icon: "🤖",
      title: "Choose Right Model",
      description: "GPT-4o Mini for speed, Claude 3 Haiku for alternative, Llama 3.2 for free"
    },
    {
      icon: "💬",
      title: "Question Context",
      description: "Provide context in questions. Example: 'In this food image, what type of cuisine is being served?'"
    }
  ];

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 mb-8">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">
        💡 Tips to Improve Accuracy
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-start space-x-3">
              <span className="text-2xl">{tip.icon}</span>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">
                  {tip.title}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
