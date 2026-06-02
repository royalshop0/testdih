'use client'

import { useEffect, useState } from 'react'

export default function SettingsPage() {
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
      <h1 className="text-4xl font-bold mb-8">Settings</h1>
      
      {user && (
        <div className="space-y-6">
          <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block mb-2 text-sm text-gray-400">Name</label>
                <input
                  type="text"
                  defaultValue={user.name || ''}
                  className="w-full p-3 bg-black border border-gray-700 rounded text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm text-gray-400">Email</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full p-3 bg-black border border-gray-700 rounded text-white focus:outline-none focus:border-white"
                  disabled
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Security</h2>
            <div className="space-y-4">
              <button className="px-4 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition">
                Change Password
              </button>
            </div>
          </div>

          <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Danger Zone</h2>
            <button className="px-4 py-3 border border-red-500 text-red-500 font-semibold rounded hover:bg-red-500 hover:text-white transition">
              Delete Account
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
