import React, { useState, useCallback, useMemo } from 'react';
import { generateQuiz } from '../services/geminiService';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { QuizOption } from '../components/QuizOption';
import { QuizQuestion } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, RefreshCcw } from 'lucide-react';
import { Modal } from '../components/Modal';

export const QuizGeneratorPage: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalQuestions = questions.length;
  const score = useMemo(() => {
    return questions.filter(q => q.selectedAnswer === q.correctAnswer).length;
  }, [questions]);

  const handleGenerateQuiz = useCallback(async () => {
    if (!topic.trim()) {
      setError('Please enter a topic to generate a quiz.');
      return;
    }
    setLoading(true);
    setError('');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setShowResults(false);

    try {
      const quizJsonString = await generateQuiz(topic);
      const parsedQuestions: QuizQuestion[] = JSON.parse(quizJsonString);
      setQuestions(parsedQuestions.map(q => ({ ...q, selectedAnswer: undefined })));
    } catch (err: any) {
      console.error("Error in handleGenerateQuiz:", err);
      setError(err.message || 'Failed to generate quiz. Make sure the topic is clear and try again.');
    } finally {
      setLoading(false);
    }
  }, [topic]);

  const handleOptionSelect = (selectedOption: string) => {
    setQuestions(prev =>
      prev.map((q, i) =>
        i === currentQuestionIndex ? { ...q, selectedAnswer: selectedOption } : q
      )
    );
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResults(true);
      setIsModalOpen(true);
    }
  };

  const handleRestartQuiz = () => {
    setTopic('');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setError('');
    setIsModalOpen(false);
  };

  const currentQuestion = questions[currentQuestionIndex];

  const questionVariants = {
    enter: { opacity: 0, x: 100 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-[calc(100vh-64px-88px)]">
      <motion.h1
        className="text-4xl font-bold text-center text-primary mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        📚 Quiz Generator
      </motion.h1>

      <div className="max-w-4xl mx-auto bg-surface p-6 rounded-xl shadow-lg backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100">
        {!questions.length && !loading ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <label htmlFor="topicInput" className="block text-lg font-medium text-textPrimary mb-2">
              Enter a topic for your quiz:
            </label>
            <Input
              id="topicInput"
              type="text"
              placeholder="e.g., World War II, Photosynthesis, Python Programming"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mb-4 bg-gray-50"
            />
            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            <Button
              onClick={handleGenerateQuiz}
              isLoading={loading}
              disabled={loading}
              className="w-full py-3 text-lg"
            >
              Generate Quiz
            </Button>
          </motion.div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-10">
            <LoadingSpinner size="lg" />
            <p className="mt-4 text-primary text-lg">Generating your quiz...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              variants={questionVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "tween", duration: 0.3 }}
              className="flex flex-col space-y-6"
            >
              <div className="text-center mb-4">
                <p className="text-sm text-textSecondary">
                  Question {currentQuestionIndex + 1} of {totalQuestions}
                </p>
                <h3 className="text-2xl font-semibold text-textPrimary leading-relaxed mt-2">
                  {currentQuestion?.question}
                </h3>
              </div>

              <motion.ul
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: { staggerChildren: 0.07, delayChildren: 0.2 }
                  }
                }}
              >
                {currentQuestion?.options.map((option, index) => (
                  <QuizOption
                    key={option}
                    option={option}
                    index={index}
                    isSelected={currentQuestion.selectedAnswer === option}
                    isCorrect={showResults && option === currentQuestion.correctAnswer ? true : (showResults && currentQuestion.selectedAnswer === option ? false : undefined)}
                    onSelect={() => handleOptionSelect(option)}
                    disabled={!!currentQuestion.selectedAnswer && !showResults} // Disable after selection, but re-enable for review if showResults
                  />
                ))}
              </motion.ul>

              <div className="flex justify-end gap-4 mt-6">
                {!showResults && (
                  <Button
                    onClick={handleNextQuestion}
                    disabled={!currentQuestion?.selectedAnswer}
                    className="py-2 px-6"
                  >
                    {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
                  </Button>
                )}
                {showResults && (
                  <Button onClick={handleRestartQuiz} variant="secondary" className="py-2 px-6 flex items-center gap-2">
                    <RefreshCcw size={20} /> Restart Quiz
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Quiz Results">
        <div className="flex flex-col items-center justify-center text-center py-4">
          <Award size={64} className="text-accent mb-4" />
          <p className="text-xl text-textPrimary mb-2">You scored:</p>
          <p className="text-5xl font-extrabold text-primary mb-4">{score} / {totalQuestions}</p>
          <p className="text-lg text-textSecondary mb-6">Great job!</p>
          <Button onClick={() => { setIsModalOpen(false); handleRestartQuiz(); }} className="w-full">
            Try Another Quiz
          </Button>
        </div >
      </Modal>
    </div >
  );
};