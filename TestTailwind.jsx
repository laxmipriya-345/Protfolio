import React from 'react'

export default function TestTailwind() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          Tailwind CSS Test
        </h1>
        
        <div className="space-y-4">
          <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all">
            Primary Button
          </button>
          
          <button className="w-full px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transform hover:-translate-y-1 transition-all">
            Secondary Button
          </button>
          
          <div className="flex justify-center gap-2 mt-4">
            <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">#tailwind</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">#css</span>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">#react</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-center mt-6">
          If you see styled buttons and tags, Tailwind is working! ✅
        </p>
      </div>
    </div>
  )
}