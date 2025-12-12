import React from 'react';
import { motion } from 'framer-motion';
// `IconNode` from lucide-react is the type for the SVG data, not the React component itself.
// The `Feature` interface in `types.ts` has been updated to use `React.ElementType` for the icon.

interface FeatureCardProps {
  // `icon` is now directly a React component type
  icon: React.ElementType; 
  title: string;
  description: string;
  index: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        // Fix: Changed cubic-bezier array representation to string format for framer-motion
        ease: "cubic-bezier(0, 0, 0.2, 1)"
      },
    }),
  };

  return (
    <motion.div
      className="bg-surface p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105
                 backdrop-filter backdrop-blur-lg bg-opacity-80 border border-gray-100 flex flex-col items-center text-center"
      variants={cardVariants}
      custom={index}
      whileHover={{ scale: 1.05 }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="p-4 bg-primary/10 rounded-full mb-4">
        {/* Fix: Render the Icon component directly */}
        <Icon size={36} className="text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-textPrimary mb-2">{title}</h3>
      <p className="text-textSecondary text-sm">{description}</p>
    </motion.div>
  );
};