'use client'

import { useEffect, useState } from 'react'

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string | null; email: string } | null>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user)
        }
      })
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      
      {user && (
        <div className="mb-8 p-6 bg-gray-900 border border-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Welcome back, {user.name || user.email}</h2>
          <p className="text-gray-400">{user.email}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Projects</h3>
          <p className="text-4xl font-bold">0</p>
        </div>
        <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Conversations</h3>
          <p className="text-4xl font-bold">0</p>
        </div>
        <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Messages</h3>
          <p className="text-4xl font-bold">0</p>
        </div>
      </div>

      <div className="mt-8 p-6 bg-gray-900 border border-gray-800 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <button className="w-full px-4 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition">
            Create New Project
          </button>
          <button className="w-full px-4 py-3 border border-white text-white font-semibold rounded hover:bg-white hover:text-black transition">
            Start New Conversation
          </button>
        </div>
      </div>
    </div>
  )
}
