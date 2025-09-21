import Link from 'next/link'
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-indigo-100 to-pink-100">
      <nav className="bg-yellow-200 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 drop-shadow-lg tracking-tight">Portfolio Builder</h1>
            <div className="flex items-center space-x-4">
              <SignedOut>
                <Link href="/sign-in" className="text-gray-600 hover:text-blue-700 font-semibold transition-colors">
                  Sign In
                </Link>
                <Link href="/sign-up" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg shadow-md hover:from-purple-700 hover:to-pink-600 transition-all font-semibold">
                  Sign Up
                </Link>
              </SignedOut>
              <SignedIn>
                <Link href="/dashboard" className="text-gray-600 hover:text-blue-700 font-semibold transition-colors">
                  Dashboard
                </Link>
                <UserButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 drop-shadow-lg mb-8">
            Build Your Professional Portfolio
          </h1>
          <p className="text-2xl text-red-700 mb-10 max-w-3xl mx-auto">
            Create a stunning portfolio website in minutes. Add your details, projects, and experience to showcase your professional journey.
          </p>
          <SignedOut>
            <Link href="/sign-up" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl px-10 py-4 rounded-2xl shadow-xl hover:from-purple-700 hover:to-pink-600 transition-all font-bold">
              Get Started Free
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl px-10 py-4 rounded-2xl shadow-xl hover:from-purple-700 hover:to-pink-600 transition-all font-bold">
              Go to Dashboard
            </Link>
          </SignedIn>
        </div>
      </main>
    </div>
  )
}
