import React from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400 mb-2">
          Built with ❤️ by Laxmipriya Rout
        </p>
        <p className="text-gray-400">
          © {currentYear} All rights reserved
        </p>
      </div>
    </footer>
  )
}