import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">MadarX 1.0</h1>
        <p className="text-xl mb-8 text-gray-400">AI Operating System</p>
        <div className="space-x-4">
          <Link
            href="/login"
            className="px-6 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-6 py-3 border border-white text-white font-semibold rounded hover:bg-white hover:text-black transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}
