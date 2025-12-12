import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '../components/Button';
import { FeatureCard } from '../components/FeatureCard';
import { DashboardCard } from '../components/DashboardCard';
import { APP_NAME, FEATURES } from '../constants';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/auth'); // Redirect to auth page for signup/login
  };

  // Animation variants
  const heroTextVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, 
      // Fix: Changed cubic-bezier array representation to string format for framer-motion
      ease: "cubic-bezier(0, 0, 0.2, 1)" } },
  };

  const heroButtonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, 
      // Fix: Changed cubic-bezier array representation to string format for framer-motion
      ease: "cubic-bezier(0, 0, 0.2, 1)", delay: 0.4 } },
  };

  const featureSectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        // Fix: Changed cubic-bezier array representation to string format for framer-motion
        ease: "cubic-bezier(0, 0, 0.2, 1)",
        staggerChildren: 0.1
      }
    },
  };

  const dashboardSectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        // Fix: Changed cubic-bezier array representation to string format for framer-motion
        ease: "cubic-bezier(0, 0, 0.2, 1)",
        staggerChildren: 0.2
      }
    },
  };

  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [dashboardRef, dashboardInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-[calc(100vh-64px)] overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white px-4 py-16 overflow-hidden">
        {/* Background Shapes */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          className="absolute w-64 h-64 rounded-full bg-white/10 top-1/4 left-1/4 filter blur-3xl"
        ></motion.div>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.15 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="absolute w-96 h-96 rounded-full bg-white/10 bottom-1/4 right-1/4 filter blur-3xl"
        ></motion.div>

        <div ref={heroRef} className="text-center z-10 max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight"
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            variants={heroTextVariants}
          >
            Unlock Your Full Potential with <span className="text-accent">{APP_NAME}</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-white/90 mb-8"
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            variants={heroTextVariants}
            transition={{ delay: 0.2, ...heroTextVariants.visible.transition }}
          >
            Your 24/7 Personal AI Study Assistant, designed to make learning engaging and effective.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            variants={heroButtonVariants}
          >
            <Button size="lg" variant="primary" onClick={handleGetStarted} className="bg-white text-primary hover:bg-gray-100 border-none">
              Get Started
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/auth')} className="border-white text-white hover:bg-white/20">
              Login
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-16 md:py-24 bg-background px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-textPrimary mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Powerful Features for Every Student
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
            variants={featureSectionVariants}
          >
            {FEATURES.map((feature, index) => (
              // Fix: Pass 'name' as 'title' to match FeatureCardProps interface
              <FeatureCard key={feature.name} title={feature.name} description={feature.description} icon={feature.icon} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section ref={dashboardRef} className="py-16 md:py-24 bg-gradient-to-tr from-blue-50 to-indigo-100 px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-textPrimary mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={dashboardInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Your Personalized Study Hub
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto"
            initial="hidden"
            animate={dashboardInView ? "visible" : "hidden"}
            variants={dashboardSectionVariants}
          >
            <DashboardCard className="lg:col-span-2 p-6 flex flex-col justify-between">
              <h3 className="text-xl font-semibold mb-4 text-left">Study Progress Overview</h3>
              <div className="flex-grow">
                <img src="https://picsum.photos/800/450?random=1" alt="Chart Preview" className="rounded-lg shadow-md w-full h-auto object-cover" />
              </div>
              <p className="text-sm text-textSecondary mt-4 text-left">Visualize your study streaks and time spent.</p>
            </DashboardCard>
            <DashboardCard className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-left">Upcoming Tasks</h3>
              <ul className="space-y-3 text-left">
                {[
                  "Read Chapter 5 (Physics)",
                  "Complete Math Homework",
                  "Review History Notes",
                  "Quiz on Chemistry",
                ].map((task, i) => (
                  <motion.li
                    key={task}
                    className="flex items-center text-textPrimary"
                    initial={{ opacity: 0, x: -10 }}
                    animate={dashboardInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 * i, duration: 0.3 }}
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    {task}
                  </motion.li>
                ))}
              </ul>
            </DashboardCard>
            <DashboardCard className="lg:col-span-1 p-6">
              <h3 className="text-xl font-semibold mb-4 text-left">Recent Notes Snippet</h3>
              <div className="bg-gray-50 p-4 rounded-md h-40 overflow-hidden text-sm text-gray-700 text-left">
                <p className="line-clamp-5">
                  The mitochondria is known as the powerhouse of the cell. It generates most of the chemical energy needed to power the cell's biochemical reactions.
                  This chemical energy is stored in a small molecule called adenosine triphosphate (ATP).
                  Mitochondria are double membrane-bound organelles.
                </p>
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full text-left justify-start">Read More &rarr;</Button>
            </DashboardCard>
            <DashboardCard className="lg:col-span-2 p-6">
              <h3 className="text-xl font-semibold mb-4 text-left">Doubt Solver Activity</h3>
              <div className="flex flex-col space-y-2 h-40 overflow-y-auto">
                <div className="bg-primary/10 p-2 rounded-lg self-start text-sm">What is photosynthesis?</div>
                <div className="bg-blue-100 p-2 rounded-lg self-end text-sm">Photosynthesis is the process...</div>
                <div className="bg-primary/10 p-2 rounded-lg self-start text-sm">Explain Newton's first law.</div>
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full text-left justify-start">View All &rarr;</Button>
            </DashboardCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
};