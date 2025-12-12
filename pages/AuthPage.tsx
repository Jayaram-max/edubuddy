import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseService';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        navigate('/notes'); // Redirect to a protected route after login
      } else {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) throw signUpError;
        alert('Signup successful! Please check your email to verify your account.');
        setIsLogin(true); // Switch to login after successful signup
      }
    } catch (err: any) {
      console.error('Authentication error:', err);
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-surface p-8 rounded-xl shadow-xl w-full max-w-md backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100">
        <div className="flex justify-center mb-8">
          <Button
            variant={isLogin ? 'primary' : 'ghost'}
            onClick={() => setIsLogin(true)}
            className="rounded-r-none px-6 py-2"
          >
            Login
          </Button>
          <Button
            variant={!isLogin ? 'primary' : 'ghost'}
            onClick={() => setIsLogin(false)}
            className="rounded-l-none px-6 py-2"
          >
            Sign Up
          </Button>
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={isLogin ? 'login' : 'signup'}
            onSubmit={handleAuth}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={formVariants}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-center text-textPrimary mb-6">
              {isLogin ? 'Welcome Back!' : 'Join Edu Buddy AI'}
            </h2>

            {error && <p className="text-red-500 text-center">{error}</p>}

            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {!isLogin && (
              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              isLoading={loading}
              disabled={loading}
            >
              {isLogin ? 'Login' : 'Sign Up'}
            </Button>
          </motion.form>
        </AnimatePresence>
      </div>
    </div>
  );
};