import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            username: username,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        toast.success('Check your email for the confirmation link!');
        navigate('/login');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] p-4">
      <div className="flex w-full max-w-[350px] flex-col gap-3">
        <div className="flex flex-col items-center border border-gray-300 bg-white p-10 pb-6">
          <h1 className="mb-4 font-serif text-5xl italic tracking-tighter text-gray-800">
            InstaClone
          </h1>
          <p className="mb-6 text-center text-sm font-semibold text-gray-500">
            Sign up to see photos and videos from your friends.
          </p>

          <button className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#0095f6] py-[5px] text-sm font-semibold text-white">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="h-4 w-4 brightness-200" />
            Log in with Google
          </button>

          <div className="my-4 flex w-full items-center gap-4">
            <div className="h-[1px] flex-1 bg-gray-300"></div>
            <span className="text-xs font-semibold text-gray-500">OR</span>
            <div className="h-[1px] flex-1 bg-gray-300"></div>
          </div>

          <form onSubmit={handleSignup} className="flex w-full flex-col gap-2">
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-sm border border-gray-300 bg-[#fafafa] px-2 py-2 text-xs outline-none focus:border-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-sm border border-gray-300 bg-[#fafafa] px-2 py-2 text-xs outline-none focus:border-gray-400"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Username"
              className="w-full rounded-sm border border-gray-300 bg-[#fafafa] px-2 py-2 text-xs outline-none focus:border-gray-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
            <p className="my-3 text-center text-[12px] text-gray-500">
              People who use our service may have uploaded your contact information to InstaClone.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[4px] bg-[#0095f6] py-[5px] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Signing up...' : 'Sign Up'}
            </button>
          </form>
        </div>

        <div className="border border-gray-300 bg-white py-6 text-center text-sm">
          <span>Have an account? </span>
          <Link to="/login" className="font-semibold text-[#0095f6]">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
