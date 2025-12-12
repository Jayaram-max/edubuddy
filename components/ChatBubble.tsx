import React from 'react';
import { motion } from 'framer-motion';

interface ChatBubbleProps {
  sender: 'user' | 'ai';
  message: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ sender, message }) => {
  const isUser = sender === 'user';
  const bubbleClasses = isUser
    ? 'bg-primary text-white self-end rounded-br-none'
    : 'bg-surface text-textPrimary self-start rounded-bl-none';

  const motionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      className={`max-w-[70%] p-3 rounded-xl shadow-md ${bubbleClasses}`}
      initial="hidden"
      animate="visible"
      variants={motionVariants}
    >
      <p className="text-sm md:text-base whitespace-pre-wrap">{message}</p>
    </motion.div>
  );
};