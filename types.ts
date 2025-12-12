import React from 'react'; // Import React for React.ElementType

export interface Feature {
  name: string;
  description: string;
  // Fix: Changed IconNode type to React.ElementType to correctly represent Lucide icons as React components.
  icon: React.ElementType;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  selectedAnswer?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface StudyTask {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}