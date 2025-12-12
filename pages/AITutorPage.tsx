import React, { useState, useCallback } from 'react';
import { getAITutorExplanation } from '../services/geminiService';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { motion } from 'framer-motion';

export const AITutorPage: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetExplanation = useCallback(async () => {
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }
    setLoading(true);
    setError('');
    setExplanation('');

    try {
      const result = await getAITutorExplanation(topic);
      setExplanation(result);
    } catch (err: any) {
      setError(err.message || 'Failed to get explanation. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [topic]);

  const typingAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.01 // Adjust for faster/slower typing
      }
    }
  };

  const charVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-[calc(100vh-64px-88px)]">
      <motion.h1
        className="text-4xl font-bold text-center text-primary mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        📘 AI Tutor
      </motion.h1>

      <div className="max-w-4xl mx-auto bg-surface p-6 rounded-xl shadow-lg backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100">
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <label htmlFor="topicInput" className="block text-lg font-medium text-textPrimary mb-2">
            Enter a topic:
          </label>
          <Input
            id="topicInput"
            type="text"
            placeholder="e.g., Photosynthesis, Newton's Laws, Economic Principles"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loading}
            className="bg-gray-50"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !loading) {
                handleGetExplanation();
              }
            }}
          />
        </motion.div>

        {error && (
          <motion.p
            className="text-red-500 text-center mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </motion.p>
        )}

        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            onClick={handleGetExplanation}
            isLoading={loading}
            disabled={loading}
            className="w-full py-3 text-lg"
          >
            Get Explanation
          </Button>
        </motion.div>

        {explanation && (
          <motion.div
            className="mt-8 bg-gray-50 p-6 rounded-lg shadow-inner border border-gray-200"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-textPrimary mb-4">Explanation:</h2>
            <motion.div
              className="prose max-w-none whitespace-pre-wrap text-textSecondary"
              variants={typingAnimation}
              initial="hidden"
              animate="visible"
            >
              {explanation.split('').map((char, i) => (
                <motion.span key={i} variants={charVariants}>
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};