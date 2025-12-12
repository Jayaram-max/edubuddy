import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

interface QuizOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  isCorrect?: boolean; // undefined = not answered, true/false = answered and correct/incorrect
  onSelect: (option: string) => void;
  disabled?: boolean;
}

export const QuizOption: React.FC<QuizOptionProps> = ({
  option,
  index,
  isSelected,
  isCorrect,
  onSelect,
  disabled,
}) => {
  const baseClasses = 'relative w-full p-3 rounded-lg flex items-center justify-between text-left cursor-pointer transition-all duration-200 border-2';
  let dynamicClasses = 'bg-surface border-gray-300 hover:bg-primary/10 hover:border-primary text-textPrimary';
  let icon = null;

  if (disabled) {
    dynamicClasses = 'opacity-70 cursor-not-allowed';
    if (isCorrect === true) {
      dynamicClasses = 'bg-green-100 border-green-500 text-green-700';
      icon = <Check size={20} className="text-green-500" />;
    } else if (isCorrect === false && isSelected) {
      dynamicClasses = 'bg-red-100 border-red-500 text-red-700';
      icon = <X size={20} className="text-red-500" />;
    }
  } else if (isSelected) {
    dynamicClasses = 'bg-primary/10 border-primary text-primary font-medium';
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        // Fix: Changed cubic-bezier array representation to string format for framer-motion
        ease: "cubic-bezier(0, 0, 0.2, 1)",
      },
    }),
  };

  return (
    <motion.li
      className="w-full"
      variants={itemVariants}
      custom={index}
    >
      <button
        type="button"
        className={`${baseClasses} ${dynamicClasses}`}
        onClick={() => onSelect(option)}
        disabled={disabled}
      >
        <span className="flex-grow">{option}</span>
        {icon && <div className="ml-2">{icon}</div>}
      </button>
    </motion.li>
  );
};