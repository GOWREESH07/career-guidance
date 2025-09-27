import React from 'react';
import { motion } from 'framer-motion';

interface QuickActionsProps {
  onAction: (action: string) => void;
}

const quickActions = [
  {
    id: 'police-officer',
    title: 'Police Officer Path',
    description: 'Learn about becoming a police officer',
    icon: '👮‍♂️',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'software-engineer',
    title: 'Tech Career',
    description: 'Explore software engineering',
    icon: '💻',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'healthcare',
    title: 'Healthcare Careers',
    description: 'Medical and health professions',
    icon: '🏥',
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'career-change',
    title: 'Career Change',
    description: 'Planning a career transition',
    icon: '🔄',
    color: 'from-orange-500 to-orange-600'
  }
];

export default function QuickActions({ onAction }: QuickActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      <div className="text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          How can I help you today?
        </h3>
        <p className="text-sm text-gray-600">
          Choose a quick action to get started, or ask me anything!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            onClick={() => onAction(action.id)}
            className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 p-4 text-left hover:shadow-md transition-all duration-200 hover:scale-105"
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
            
            <div className="flex items-start space-x-3">
              <div className="text-2xl">{action.icon}</div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 group-hover:text-gray-800">
                  {action.title}
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  {action.description}
                </p>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
