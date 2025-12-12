import React, { useState, useRef, useEffect, useCallback } from 'react';
import { streamDoubtSolution } from '../services/geminiService';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ChatBubble } from '../components/ChatBubble';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ChatMessage } from '../types';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

export const DoubtSolverPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const currentAiMessageRef = useRef(''); // To build up AI's streamed response

  const sendMessage = useCallback(async () => {
    if (!inputMessage.trim() || loading) return;

    setError('');
    const newUserMessage: ChatMessage = {
      id: Date.now().toString() + 'user',
      sender: 'user',
      text: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setInputMessage('');
    setLoading(true);

    // Add a placeholder for AI response immediately
    const newAiMessageId = Date.now().toString() + 'ai';
    setMessages((prevMessages) => [
      ...prevMessages,
      { id: newAiMessageId, sender: 'ai', text: '...', timestamp: new Date() },
    ]);
    currentAiMessageRef.current = ''; // Reset for new AI message

    try {
      await streamDoubtSolution(
        [...messages, newUserMessage], // Pass current context including new user message
        (chunk) => {
          // Append chunk to the current AI message
          currentAiMessageRef.current += chunk;
          setMessages((prevMessages) =>
            prevMessages.map((msg) =>
              msg.id === newAiMessageId ? { ...msg, text: currentAiMessageRef.current } : msg
            )
          );
        },
        () => {
          setLoading(false);
        },
        (err) => {
          setError(err);
          setLoading(false);
          // Remove the placeholder or show error in its place
          setMessages((prevMessages) =>
            prevMessages.map((msg) =>
              msg.id === newAiMessageId ? { ...msg, text: `Error: ${err}` } : msg
            )
          );
        }
      );
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during streaming.');
      setLoading(false);
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === newAiMessageId ? { ...msg, text: `Error: ${err.message || 'Unknown error'}` } : msg
        )
      );
    }
  }, [inputMessage, loading, messages]); // Include messages in dependency array

  useEffect(() => {
    // Scroll to bottom whenever messages update
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-[calc(100vh-64px-88px)] flex flex-col">
      <motion.h1
        className="text-4xl font-bold text-center text-primary mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        💬 Doubt Solver
      </motion.h1>

      <div className="flex flex-col flex-grow max-w-4xl mx-auto w-full bg-surface rounded-xl shadow-lg backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100 p-6">
        <div className="flex-grow flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
          {messages.length === 0 && (
            <motion.div
              className="text-center text-textSecondary mt-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Start by asking your first doubt!
            </motion.div>
          )}
          {messages.map((msg) => (
            <ChatBubble key={msg.id} sender={msg.sender} message={msg.text} />
          ))}
          <div ref={chatEndRef} />
        </div>

        {error && (
          <motion.p
            className="text-red-500 text-center mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </motion.p>
        )}

        <div className="flex gap-2 mt-4">
          <Input
            className="flex-grow bg-gray-50"
            placeholder="Ask your question..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <Button onClick={sendMessage} isLoading={loading} disabled={loading} className="px-4">
            <Send size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};
