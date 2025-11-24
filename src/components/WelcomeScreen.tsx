import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Brain, Sparkles, Target, Zap } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-2xl mb-6">
            <Brain className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="mb-4 text-indigo-900">
            Behavioral Intelligence Builder
          </h1>
          
          <p className="text-gray-600 max-w-2xl mx-auto mb-2">
            Transform your intuitive knowledge about your audience into structured, 
            actionable behavioral intelligence.
          </p>
          
          <p className="text-gray-600 max-w-2xl mx-auto">
            This isn't a form — it's an experience that thinks with you.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="mb-2 text-gray-900">Guided Discovery</h3>
            <p className="text-gray-600">
              We'll help you surface the invisible patterns in your audience's behavior through 
              playful, intelligent prompts.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="mb-2 text-gray-900">Instant Intelligence</h3>
            <p className="text-gray-600">
              Every input is automatically mapped to psychographic signals, behavioral patterns, 
              and audience models.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="mb-2 text-gray-900">Immediate Action</h3>
            <p className="text-gray-600">
              Generate targetable personas, audience segments, and activation playbooks in minutes, 
              not weeks.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Button
            onClick={onStart}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700 px-8"
          >
            Start Building Intelligence
          </Button>
          
          <p className="text-gray-500 mt-4">
            Takes 10-15 minutes · Works for any audience
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
