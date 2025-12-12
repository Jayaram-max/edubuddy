import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChartDataPoint } from '../types';
import { Flame, Clock, Trophy } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

// Sample data - in a real app, this would come from Supabase or another backend
const generateSampleData = () => {
  const studyHours: ChartDataPoint[] = [];
  const subjects: ChartDataPoint[] = [
    { name: 'Math', value: Math.floor(Math.random() * 30) + 10 },
    { name: 'Science', value: Math.floor(Math.random() * 30) + 10 },
    { name: 'History', value: Math.floor(Math.random() * 30) + 10 },
    { name: 'English', value: Math.floor(Math.random() * 30) + 10 },
  ];

  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    studyHours.push({
      name: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.floor(Math.random() * 5) + 1, // 1-5 hours
    });
  }
  return { studyHours: studyHours.reverse(), subjects };
};

const COLORS = ['#6C63FF', '#A79CFE', '#FFD700', '#FF8C00', '#FF4500'];

// Custom Tooltip component for Recharts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md text-sm text-textPrimary">
        {label && <p className="font-semibold mb-1">{label}</p>} {/* Label for BarChart (e.g., date) */}
        {payload.map((entry: any, index: number) => (
          <p key={`item-${index}`} className="text-sm">
            <span className="font-medium" style={{ color: entry.color }}>
              {entry.name}:
            </span>{' '}
            {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const ProgressTrackerPage: React.FC = () => {
  const [data, setData] = useState<{ studyHours: ChartDataPoint[]; subjects: ChartDataPoint[] }>({
    studyHours: [],
    subjects: [],
  });
  const [streak, setStreak] = useState(0);
  const [totalStudyTime, setTotalStudyTime] = useState(0);

  useEffect(() => {
    // Simulate fetching data
    const { studyHours, subjects } = generateSampleData();
    setData({ studyHours, subjects });

    // Calculate sample streak and total time
    setStreak(Math.floor(Math.random() * 15) + 5); // 5-20 days streak
    setTotalStudyTime(studyHours.reduce((acc, curr) => acc + curr.value, 0));
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Variants for the chart container cards, providing a subtle fade-in.
  const chartContainerVariants = {
    hidden: { opacity: 0, y: 10 }, // Reduced initial y offset for more subtlety
    visible: { opacity: 1, y: 0, 
      // Fix: Changed cubic-bezier array representation to string format for framer-motion
      transition: { duration: 0.6, ease: "cubic-bezier(0, 0, 0.2, 1)" } },
  };

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-[calc(100vh-64px-88px)]">
      <motion.h1
        className="text-4xl font-bold text-center text-primary mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        📊 Progress Tracker
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
        <motion.div variants={cardVariants} initial="hidden" animate="visible">
          <DashboardCard className="flex flex-col items-center justify-center p-6 text-center">
            <Flame size={48} className="text-orange-500 mb-3" />
            <h3 className="text-xl font-semibold text-textPrimary">Current Streak</h3>
            <p className="text-4xl font-extrabold text-primary">{streak} Days</p>
          </DashboardCard>
        </motion.div>

        <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
          <DashboardCard className="flex flex-col items-center justify-center p-6 text-center">
            <Clock size={48} className="text-blue-500 mb-3" />
            <h3 className="text-xl font-semibold text-textPrimary">Total Study Time</h3>
            <p className="text-4xl font-extrabold text-primary">{totalStudyTime} Hrs</p>
          </DashboardCard>
        </motion.div>

        <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
          <DashboardCard className="flex flex-col items-center justify-center p-6 text-center">
            <Trophy size={48} className="text-yellow-500 mb-3" />
            <h3 className="text-xl font-semibold text-textPrimary">Achievements</h3>
            <p className="text-4xl font-extrabold text-primary">3 Unlocked</p>
          </DashboardCard>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        <motion.div variants={chartContainerVariants} initial="hidden" animate="visible" transition={{ delay: 0.3 }}>
          <DashboardCard className="p-6">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Weekly Study Hours</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.studyHours} margin={{ top: 20, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" tick={{ fill: '#666666' }} />
                <YAxis tick={{ fill: '#666666' }} />
                <Tooltip cursor={{ fill: 'rgba(108, 99, 255, 0.1)' }} content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="value" name="Hours" fill="#6C63FF" radius={[10, 10, 0, 0]} animationDuration={600} /> {/* Synchronized animation duration */}
              </BarChart>
            </ResponsiveContainer>
          </DashboardCard>
        </motion.div>

        <motion.div variants={chartContainerVariants} initial="hidden" animate="visible" transition={{ delay: 0.4 }}>
          <DashboardCard className="p-6">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Study Time by Subject</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Pie
                  data={data.subjects}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  animationDuration={600} // Synchronized animation duration
                >
                  {data.subjects.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </DashboardCard>
        </motion.div>
      </div>
    </div>
  );
};