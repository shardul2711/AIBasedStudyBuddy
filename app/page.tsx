"use client"

import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">SL</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">StudyLab</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-blue-700 font-medium">Home</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Features</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Pricing</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">About</a>
          </nav>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Supercharge Your <span className="text-blue-600">Learning</span> Process
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              AI-powered tools designed to help students study smarter, not harder. 
              Get instant feedback, generate study notes, and create quizzes with just a few clicks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/essay-feedback">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors w-full sm:w-auto">
                  Try Essay Tool
                </button>
              </Link>
              <Link href="/notes-generator">
                <button className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 px-6 py-3 rounded-lg font-medium transition-colors w-full sm:w-auto">
                  Generate Notes
                </button>
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Study Tools</h3>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-xl">🎓</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-600">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-blue-600">📝</span>
                      </div>
                      <h4 className="font-medium text-gray-900">Essay Feedback Tool</h4>
                    </div>
                    <p className="text-gray-600 mt-2 text-sm">Get detailed AI-powered feedback on your writing with suggestions for improvement.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-all">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-indigo-600">📚</span>
                      </div>
                      <h4 className="font-medium text-gray-900">Study Notes Generator</h4>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-all">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-purple-600">✏️</span>
                      </div>
                      <h4 className="font-medium text-gray-900">MCQ Quiz Creator</h4>
                    </div>
                  </div>
                </div>
                <Link href="/quiz-creator">
                  <button className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white py-3 rounded-lg font-medium transition-colors">
                    Create Quiz Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our AI-powered tools help you study more effectively and efficiently</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Essay Feedback</h3>
              <p className="text-gray-600">Upload your essay and receive detailed feedback on structure, grammar, and content within minutes.</p>
            </div>
            <div className="bg-indigo-50 p-6 rounded-xl">
              <div className="w-14 h-14 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Study Notes</h3>
              <p className="text-gray-600">Transform your textbooks and materials into organized, concise study notes with key concepts highlighted.</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">✏️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quiz Creator</h3>
              <p className="text-gray-600">Generate custom multiple-choice quizzes from your notes to test your knowledge and prepare for exams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Study Habits?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8">Join thousands of students who are already using our AI-powered tools to study more effectively and achieve better grades.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/essay-feedback">
              <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium transition-colors">
                Get Started Free
              </button>
            </Link>
            <Link href="/notes-generator">
              <button className="bg-transparent border border-white hover:bg-blue-500 px-6 py-3 rounded-lg font-medium transition-colors">
                View All Tools
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
                  <span className="font-bold">SL</span>
                </div>
                <h3 className="text-xl font-bold">StudyLab</h3>
              </div>
              <p className="text-gray-400">AI-powered study tools for students.</p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Tools</h4>
              <ul className="space-y-2">
                <li><Link href="/essay-feedback" className="text-gray-400 hover:text-white">Essay Feedback</Link></li>
                <li><Link href="/notes-generator" className="text-gray-400 hover:text-white">Notes Generator</Link></li>
                <li><Link href="/quiz-creator" className="text-gray-400 hover:text-white">Quiz Creator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 StudyLab. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  )
}