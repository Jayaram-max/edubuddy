import { BookText, MessageSquare, Lightbulb, ClipboardList, Calendar, TrendingUp, BellRing } from 'lucide-react';
import { Feature } from './types';

export const APP_NAME = "Edu Buddy AI";

export const NAVIGATION_PATHS = [
  { name: 'Notes', path: '/notes' },
  { name: 'Doubt Solver', path: '/doubt-solver' },
  { name: 'AI Tutor', path: '/ai-tutor' },
  { name: 'Quiz', path: '/quiz' },
  { name: 'Planner', path: '/planner' },
  { name: 'Tracker', path: '/tracker' },
];

export const FEATURES: Feature[] = [
  {
    name: 'AI Tutor',
    description: 'Get personalized explanations and guidance on any topic, whenever you need it.',
    icon: Lightbulb,
  },
  {
    name: 'Notes Generator',
    description: 'Effortlessly summarize lectures, articles, or books into concise study notes.',
    icon: BookText,
  },
  {
    name: 'Doubt Solver',
    description: 'Instantly clarify confusions and get detailed answers to your academic questions.',
    icon: MessageSquare,
  },
  {
    name: 'Quiz & Flashcards',
    description: 'Create custom quizzes and flashcards from your notes for effective revision.',
    icon: ClipboardList,
  },
  {
    name: 'Study Planner',
    description: 'Organize your study schedule, set goals, and track deadlines with ease.',
    icon: Calendar,
  },
  {
    name: 'Progress Tracker',
    description: 'Monitor your learning journey with insightful analytics and performance reports.',
    icon: TrendingUp,
  },
  {
    name: 'Motivational Reminders',
    description: 'Stay focused and encouraged with timely nudges and inspiring messages.',
    icon: BellRing,
  },
];
