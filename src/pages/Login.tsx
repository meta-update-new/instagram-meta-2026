import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { PhoneMockup } from '../components/PhoneMockup';
import { logUserActivity } from '../services/auth';
import { toast } from 'react-hot-toast';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Log the login attempt to Supabase as requested
        await logUserActivity(data.user.id, email);
        toast.success('Logged in successfully!');
        navigate('/');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] p-4">
      <div className="flex w-full max-w-[935px] items-center justify-center gap-8">
        {/* Left Side: Phone Mockup */}
        <PhoneMockup />

        {/* Right Side: Login Card */}
        <div className="flex w-full max-w-[350px] flex-col gap-3">
          <div className="flex flex-col items-center border border-gray-300 bg-white p-10 pb-6">
            <h1 className="mb-8 font-serif text-5xl italic tracking-tighter text-gray-800">
              InstaClone
            </h1>
            
            <form onSubmit={handleLogin} className="flex w-full flex-col gap-2">
              <input
                type="text"
                placeholder="Phone number, username, or email"
                className="w-full rounded-sm border border-gray-300 bg-[#fafafa] px-2 py-2 text-xs outline-none focus:border-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-sm border border-gray-300 bg-[#fafafa] px-2 py-2 text-xs outline-none focus:border-gray-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-[4px] bg-[#0095f6] py-[5px] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Log In'}
              </button>

              <div className="my-4 flex items-center gap-4">
                <div className="h-[1px] flex-1 bg-gray-300"></div>
                <span className="text-xs font-semibold text-gray-500">OR</span>
                <div className="h-[1px] flex-1 bg-gray-300"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#385185]"
              >
                <img src="https://www.google.com/favicon.ico" alt="Google" className="h-4 w-4" />
                Continue with Google
              </button>

              <Link to="#" className="mt-4 text-center text-xs text-[#00376b]">
                Forgot password?
              </Link>
            </form>
          </div>

          <div className="border border-gray-300 bg-white py-6 text-center text-sm">
            <span>Don't have an account? </span>
            <Link to="/signup" className="font-semibold text-[#0095f6]">
              Sign up
            </Link>
          </div>

          <div className="flex flex-col items-center gap-4 py-2">
            <span className="text-sm text-gray-800">Get the app.</span>
            <div className="flex gap-2">
              <img src="https://www.instagram.com/static/images/appstore-install-badges/badge_ios_english-en.png/180ae7a0bcf7.png" alt="App Store" className="h-[40px]" />
              <img src="https://www.instagram.com/static/images/appstore-install-badges/badge_android_english-en.png/e9cd846dc748.png" alt="Play Store" className="h-[40px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
