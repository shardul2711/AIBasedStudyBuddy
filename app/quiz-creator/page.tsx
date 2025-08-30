"use client"

import React, { useState } from 'react'

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

interface GenerationResult {
  quiz: QuizQuestion[];
  title: string;
}

interface UserAnswers {
  [key: number]: string;
}

export default function QuizCreator() {
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [quizType, setQuizType] = useState('mcq');
  const [questionCount, setQuestionCount] = useState(5);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setError('');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
      setError('');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const generateQuiz = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setLoading(true);
    setError('');
    setUserAnswers({});
    setSubmitted(false);
    
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('quizType', quizType);
      formData.append('questionCount', questionCount.toString());

      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate quiz');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error generating quiz. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionIndex: number, option: string) => {
    if (!submitted) {
      setUserAnswers(prev => ({
        ...prev,
        [questionIndex]: option
      }));
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const calculateScore = () => {
    if (!result) return 0;
    
    let correctCount = 0;
    result.quiz.forEach((question, index) => {
      if (userAnswers[index] === question.correctAnswer) {
        correctCount++;
      }
    });
    
    return correctCount;
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">MCQ Quiz Creator</h1>
          <p className="text-lg text-gray-700">
            Generates multiple-choice questions based on notes or documents. 
            Perfect for self-study and practice tests.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Upload Your Study Material</h2>
          
          <div 
            className="border-2 border-dashed border-indigo-300 rounded-lg p-8 text-center mb-6 cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="flex flex-col items-center justify-center">
              <svg className="w-16 h-16 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-gray-600 mb-2">
                {selectedFile ? selectedFile.name : 'Drag & drop your PDF or text file here, or click to browse'}
              </p>
              <p className="text-sm text-gray-500">Supports PDF and text files</p>
            </div>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.txt"
              className="hidden"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 mb-2">Quiz Type:</label>
              <select 
                value={quizType} 
                onChange={(e) => setQuizType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="mcq">Multiple Choice</option>
                <option value="truefalse">True/False</option>
                <option value="mixed">Mixed Questions</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Number of Questions:</label>
              <select 
                value={questionCount} 
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="3">3 Questions</option>
                <option value="5">5 Questions</option>
                <option value="10">10 Questions</option>
                <option value="15">15 Questions</option>
              </select>
            </div>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}
          
          <button
            onClick={generateQuiz}
            disabled={!selectedFile || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 极速 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 极速 7.938l3-2.647z"></path>
                </svg>
                Generating Quiz...
              </>
            ) : 'Generate Quiz'}
          </button>
        </div>

        {result && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">{result.title}</h2>
            <p className="text-gray-600 mb-6">Based on your uploaded content</p>
            
            <div className="space-y-6">
              {result.quiz.map((question, index) => {
                const userAnswer = userAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-800 mb-3">{index + 1}. {question.question}</h3>
                    
                    <div className="space-y-2 mb-4">
                      {question.options.map((option, optIndex) => {
                        const isSelected = userAnswer === option;
                        let optionClass = "flex items-center p-3 rounded-lg cursor-pointer ";
                        
                        if (submitted) {
                          if (option === question.correctAnswer) {
                            optionClass += "bg-green-100 border border-green-500";
                          } else if (isSelected && !isCorrect) {
                            optionClass += "bg-red-100 border border-red-500";
                          } else {
                            optionClass += "bg-gray-100";
                          }
                        } else {
                          optionClass += isSelected 
                            ? "bg-blue-100 border border-blue-500" 
                            : "bg-gray-100 hover:bg-gray-200";
                        }
                        
                        return (
                          <div
                            key={optIndex}
                            className={optionClass}
                            onClick={() => handleAnswerSelect(index, option)}
                          >
                            <div className={`w-5 h-5 rounded-full border mr-3 flex items-center justify-center ${
                              isSelected ? "border-blue-500" : "border-gray-400"
                            }`}>
                              {isSelected && (
                                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                              )}
                            </div>
                            <span>{option}</span>
                          </div>
                        );
                      })}
                    </div>
                    
                    {submitted && question.explanation && (
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <span className="font-medium">Explanation:</span> {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!submitted ? (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(userAnswers).length !== result.quiz.length}
                className="w-full mt-6 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Submit Answers
              </button>
            ) : (
              <div className="mt-6">
                <div className="p-4 bg-blue-50 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-2">
                    Your Score: {calculateScore()} out of {result.quiz.length}
                  </h3>
                  <p className="text-blue-700">
                    {calculateScore() === result.quiz.length 
                      ? "Perfect score! Great job!" 
                      : "Keep practicing to improve your knowledge."}
                  </p>
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      // Create a printable version of the quiz
                      window.print();
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-lg font-medium transition-colors"
                  >
                    Print Quiz
                  </button>
                  
                  <button
                    onClick={resetQuiz}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium transition-colors"
                  >
                    Try Again
                  </button>
                  
                  <button
                    onClick={() => setResult(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-6 rounded-lg font-medium transition-colors"
                  >
                    Create New Quiz
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}