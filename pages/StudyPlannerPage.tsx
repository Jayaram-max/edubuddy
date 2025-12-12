import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import { StudyTask } from '../types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { v4 as uuidv4 } from 'uuid'; // For unique IDs
import { Modal } from '../components/Modal';

export const StudyPlannerPage: React.FC = () => {
  const [tasks, setTasks] = useState<StudyTask[]>([
    { id: uuidv4(), name: 'Review Chapter 1 (Biology)', date: '2024-07-20', completed: false },
    { id: uuidv4(), name: 'Math Homework Due', date: '2024-07-21', completed: false },
    { id: uuidv4(), name: 'Read Article on AI', date: '2024-07-20', completed: true },
    { id: uuidv4(), name: 'Prepare Presentation', date: '2024-07-22', completed: false },
  ]);
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

  // Helper to format date as YYYY-MM-DD
  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();

  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentYear, currentMonth]);

  const firstDayOfMonth = useMemo(() => {
    return new Date(currentYear, currentMonth, 1).getDay(); // 0 for Sunday, 1 for Monday
  }, [currentYear, currentMonth]);

  const daysArray = useMemo(() => {
    const arr = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      arr.push(null); // Placeholder for empty days at the start
    }
    for (let i = 1; i <= daysInMonth; i++) {
      arr.push(i);
    }
    return arr;
  }, [firstDayOfMonth, daysInMonth]);

  const tasksByDate = useMemo(() => {
    const map = new Map<string, StudyTask[]>();
    tasks.forEach(task => {
      const dateKey = task.date;
      if (!map.has(dateKey)) {
        map.set(dateKey, []);
      }
      map.get(dateKey)?.push(task);
    });
    return map;
  }, [tasks]);

  const handlePrevMonth = () => {
    setSelectedDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setSelectedDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleAddTask = () => {
    if (newTaskName.trim() && newTaskDate) {
      const task: StudyTask = {
        id: uuidv4(),
        name: newTaskName.trim(),
        date: newTaskDate,
        completed: false,
      };
      setTasks(prev => [...prev, task]);
      setNewTaskName('');
      setNewTaskDate('');
      setIsAddTaskModalOpen(false);
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleToggleComplete = (id: string) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const selectedDateTasks = tasksByDate.get(formatDate(selectedDate)) || [];

  const taskItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
  };

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-[calc(100vh-64px-88px)]">
      <motion.h1
        className="text-4xl font-bold text-center text-primary mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        📅 Study Planner
      </motion.h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Section */}
        <motion.div
          className="lg:col-span-2 bg-surface p-6 rounded-xl shadow-lg backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-6">
            <Button variant="ghost" onClick={handlePrevMonth}>&lt; Prev</Button>
            <h2 className="text-2xl font-semibold text-textPrimary">
              {selectedDate.toLocaleString('default', { month: 'long' })} {currentYear}
            </h2>
            <Button variant="ghost" onClick={handleNextMonth}>Next &gt;</Button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-textSecondary mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {daysArray.map((day, index) => {
              const dateString = day ? formatDate(new Date(currentYear, currentMonth, day)) : '';
              const hasTasks = day && tasksByDate.has(dateString);
              const isToday = day && formatDate(new Date()) === dateString;
              const isSelected = day && formatDate(selectedDate) === dateString;

              return (
                <div
                  key={index}
                  className={`relative h-16 flex items-center justify-center p-1 rounded-lg transition-colors duration-200
                    ${day ? 'cursor-pointer hover:bg-primary/10' : ''}
                    ${isSelected ? 'bg-primary text-white scale-105' : ''}
                    ${isToday && !isSelected ? 'bg-blue-100 text-blue-700 font-semibold' : ''}
                  `}
                  onClick={() => day && setSelectedDate(new Date(currentYear, currentMonth, day))}
                >
                  {day && (
                    <>
                      <span className={`${isSelected ? 'text-white' : 'text-textPrimary'} z-10 font-medium text-lg`}>{day}</span>
                      {hasTasks && (
                        <span className={`absolute bottom-1 right-1 w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-accent'}`}></span>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Task List / Add Task Section */}
        <motion.div
          className="lg:col-span-1 bg-surface p-6 rounded-xl shadow-lg backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100 flex flex-col"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-semibold text-textPrimary mb-4">
            Tasks for {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </h2>

          <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 mb-4">
            <AnimatePresence>
              {selectedDateTasks.length > 0 ? (
                selectedDateTasks.map((task) => (
                  <motion.div
                    key={task.id}
                    className="flex items-center justify-between p-3 mb-2 rounded-lg bg-gray-50 border border-gray-200"
                    variants={taskItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <div className="flex items-center">
                      <Button
                        variant="ghost"
                        onClick={() => handleToggleComplete(task.id)}
                        className="mr-2 p-1 text-primary hover:bg-transparent"
                      >
                        {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                      </Button>
                      <span className={`text-textPrimary ${task.completed ? 'line-through text-textSecondary' : ''}`}>
                        {task.name}
                      </span>
                    </div>
                    <Button variant="ghost" onClick={() => handleDeleteTask(task.id)} className="p-1 text-red-500 hover:bg-red-50">
                      <Trash2 size={20} />
                    </Button>
                  </motion.div>
                ))
              ) : (
                <motion.p
                  className="text-textSecondary text-center mt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  No tasks for this day.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <Button onClick={() => setIsAddTaskModalOpen(true)} className="w-full py-3 flex items-center justify-center gap-2">
            <Plus size={20} /> Add New Task
          </Button>
        </motion.div>
      </div>

      <Modal isOpen={isAddTaskModalOpen} onClose={() => setIsAddTaskModalOpen(false)} title="Add New Study Task">
        <div className="space-y-4">
          <Input
            label="Task Name"
            type="text"
            placeholder="e.g., Study History Chapter 3"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
          />
          <Input
            label="Due Date"
            type="date"
            value={newTaskDate || formatDate(new Date())} // Default to today
            onChange={(e) => setNewTaskDate(e.target.value)}
          />
          <Button onClick={handleAddTask} className="w-full">
            Add Task
          </Button>
        </div>
      </Modal>
    </div>
  );
};