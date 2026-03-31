'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';

function LoginForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams?.get('redirect') || '/select-role';

  const handleLogin = (e) => {
    e.preventDefault();
    // Set auth token (in real app, this would come from API response)
    localStorage.setItem('authToken', 'authenticated');
    sessionStorage.setItem('authToken', 'authenticated');
    // Redirect to the intended page or dashboard
    window.location.href = redirect;
  };
  return (
    <main className="min-h-screen bg-midnight-950 flex items-center justify-center px-6 py-12 overflow-hidden dark">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="glow-orb w-96 h-96 bg-midnight-600 top-0 -left-48" />
        <div className="glow-orb w-[500px] h-[500px] bg-ember-500/20 bottom-0 -right-64" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8 group">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center shadow-lg shadow-ember-500/30 group-hover:shadow-ember-500/50 transition-shadow">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-display font-bold text-2xl text-white">Remedy<span className="text-ember-400">Flow</span></span>
        </Link>

        {/* Login Card */}
        <div className="backdrop-blur-xl rounded-2xl transition-colors duration-300 bg-white/5 border border-white/10 shadow-none p-8 animate-slide-up">
          <div className="text-center mb-8">
            <h1 className="font-display font-bold text-3xl text-white mb-2">Welcome back</h1>
            <p className="text-midnight-300">Sign in to continue to your dashboard</p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Email */}
            <div>
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl transition-all duration-300 bg-midnight-800 border border-midnight-700 text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-midnight-200 mb-0">
                  Password
                </label>
                <Link href="/forgot-password" className="text-sm text-ember-400 hover:text-ember-300 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl transition-all duration-300 bg-midnight-800 border border-midnight-700 text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                placeholder="••••••••"
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                className="w-4 h-4 rounded bg-midnight-800 border-midnight-600 text-ember-500 focus:ring-ember-500/20 focus:ring-offset-0"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-midnight-300">
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full btn-primary py-4 text-lg"
            >
              Sign in
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-midnight-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-midnight-900/50 text-midnight-400">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-midnight-800/50 border border-midnight-700 text-midnight-200 hover:bg-midnight-700/50 hover:text-white transition-all">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-midnight-800/50 border border-midnight-700 text-midnight-200 hover:bg-midnight-700/50 hover:text-white transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </button>
          </div>

          {/* Sign up link */}
          <p className="mt-8 text-center text-midnight-300">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-ember-400 hover:text-ember-300 font-medium transition-colors">
              Sign up for free
            </Link>
          </p>
        </div>

        {/* Back to home */}
        <p className="mt-8 text-center">
          <Link href="/" className="text-midnight-400 hover:text-white text-sm transition-colors inline-flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-midnight-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
          <p className="text-midnight-300">Loading...</p>
        </div>
      </main>
    }>
      <LoginForm />
    </Suspense>
  );
}

