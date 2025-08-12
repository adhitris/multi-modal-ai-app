'use client';

interface QuestionSuggestionsProps {
  onQuestionSelect: (question: string) => void;
}

const suggestedQuestions = [
  "What's in this image?",
  "Describe the details visible in the image",
  "What's the dominant color in the image?",
  "How many people are in the image?",
  "What activity is being performed?",
  "Where was this image taken?",
  "What's the main object in the image?",
  "What's the mood/atmosphere in this image?"
];

export default function QuestionSuggestions({ onQuestionSelect }: QuestionSuggestionsProps) {
  return (
    <div className="mb-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
        💡 Example questions (click to use):
      </p>
      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((question, index) => (
          <button
            key={index}
            onClick={() => onQuestionSelect(question)}
            className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
