import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Session } from '@supabase/supabase-js';
import { supabase } from './services/supabaseService';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { NotesGeneratorPage } from './pages/NotesGeneratorPage';
import { DoubtSolverPage } from './pages/DoubtSolverPage';
import { AITutorPage } from './pages/AITutorPage';
import { QuizGeneratorPage } from './pages/QuizGeneratorPage';
import { StudyPlannerPage } from './pages/StudyPlannerPage';
import { ProgressTrackerPage } from './pages/ProgressTrackerPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoadingSpinner } from './components/LoadingSpinner';

interface AuthContextType {
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
      if (_event === 'SIGNED_OUT') {
        navigate('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const signOut = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setSession(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ session, loading, signOut }}>
      {loading ? (
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner />
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

const App: React.FC = () => {
  // Placeholder for AI Studio API Key Selection for premium models if used
  // If the app were to use models like Veo or gemini-3-pro-image-preview,
  // this check would be critical.
  useEffect(() => {
    const checkApiKey = async () => {
      if (typeof window.aistudio !== 'undefined' && !await window.aistudio.hasSelectedApiKey()) {
        console.warn('AI Studio API Key not selected. Opening key selection dialog.');
        // await window.aistudio.openSelectKey(); // Uncomment if premium models are used
      }
    };
    checkApiKey();
  }, []);

  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-background">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/notes" element={<ProtectedRoute><NotesGeneratorPage /></ProtectedRoute>} />
              <Route path="/doubt-solver" element={<ProtectedRoute><DoubtSolverPage /></ProtectedRoute>} />
              <Route path="/ai-tutor" element={<ProtectedRoute><AITutorPage /></ProtectedRoute>} />
              <Route path="/quiz" element={<ProtectedRoute><QuizGeneratorPage /></ProtectedRoute>} />
              <Route path="/planner" element={<ProtectedRoute><StudyPlannerPage /></ProtectedRoute>} />
              <Route path="/tracker" element={<ProtectedRoute><ProgressTrackerPage /></ProtectedRoute>} />
              <Route path="*" element={<h1 className="text-center text-3xl mt-20">404 - Page Not Found</h1>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;