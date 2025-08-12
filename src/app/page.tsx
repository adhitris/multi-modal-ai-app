'use client';

import { useState } from 'react';
import ImageUpload from '../components/ImageUpload';
import AIResponse from '../components/AIResponse';
import QuestionSuggestions from '../components/QuestionSuggestions';
import ModelSelector from '../components/ModelSelector';
import AIParameters from '../components/AIParameters';
import AccuracyTips from '../components/AccuracyTips';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [question, setQuestion] = useState('');
  const [selectedModel, setSelectedModel] = useState('openai/gpt-4o-mini');
  const [aiParameters, setAiParameters] = useState({
    temperature: 0.1,
    maxTokens: 1500,
    detailLevel: 'high'
  });
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedImage || !question.trim()) {
      setError('Please upload an image and enter a question');
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('question', question);
      formData.append('model', selectedModel);
      formData.append('temperature', aiParameters.temperature.toString());
      formData.append('maxTokens', aiParameters.maxTokens.toString());
      formData.append('detailLevel', aiParameters.detailLevel);

      const res = await fetch('/api/ask', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Terjadi kesalahan');
      }

      setResponse(data.answer);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setQuestion('');
    setResponse(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🎯 Image & Ask
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Upload an image and ask questions. AI will analyze the image and provide accurate answers.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Tips Section */}
          <AccuracyTips />

          {/* Upload Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
              1. Upload Image
            </h2>
            <ImageUpload 
              onImageSelect={setSelectedImage} 
              selectedImage={selectedImage}
            />
          </div>

          {/* Question Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
              2. Select Model & Ask Question
            </h2>
            <ModelSelector 
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
            />
            <AIParameters onParametersChange={setAiParameters} />
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <QuestionSuggestions onQuestionSelect={setQuestion} />
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="What would you like to know about this image? Example: 'What's in this image?', 'Describe the details visible', 'What's the dominant color?'"
                  className="w-full h-32 p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  rows={4}
                />
              </div>
              
              <div className="flex gap-4 justify-center">
                <button
                  type="submit"
                  disabled={!selectedImage || !question.trim() || loading}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span>Send Question</span>
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-8 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Response Section */}
          {(response || loading || error) && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
                3. AI Answer
              </h2>
              <AIResponse 
                response={response} 
                loading={loading} 
                error={error}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">Powered by OpenRouter & Next.js</p>
          <p className="text-sm">Supports GPT-4o Mini, Claude 3 Haiku, and other AI models</p>
        </footer>
      </div>
    </div>
  );
}
