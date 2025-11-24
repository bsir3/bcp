import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, ArrowLeft, Sparkles, Plus, X } from 'lucide-react';
import { BehaviorData } from '../App';
import { useState } from 'react';
import { Badge } from './ui/badge';

interface AdaptiveQuestioningScreenProps {
  data: BehaviorData;
  onUpdate: (updates: Partial<BehaviorData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const PROMPTS = [
  {
    id: 'outcome',
    question: 'When this audience says yes (donates, buys, signs up), what are they mainly trying to get or protect?',
    secondaryText: '',
    placeholder: 'e.g., "They want to feel their impact is real and visible" or "They\'re trying to reduce financial stress" or "They\'re looking for status and recognition in their community"',
    suggestions: ['Impact / mission fit', 'Saving money / reducing risk', 'Convenience / time-saving', 'Status / recognition', 'Security / stability'],
    lenses: ['Purchase', 'Values', 'Emotional']
  },
  {
    id: 'context',
    question: 'Where and how does this audience usually interact with you before they decide?',
    secondaryText: '',
    placeholder: 'e.g., "They see us first on social, then open our emails on their phone at night" or "They mostly engage in-person at events and then follow up via text"',
    suggestions: ['Mostly mobile vs mostly desktop', 'In-person events vs digital touchpoints', 'Local, community-based touchpoints', 'Email / SMS / ads as the main channels'],
    lenses: ['Channel', 'Context', 'Identity']
  },
  {
    id: 'friction',
    question: 'What most often slows them down or stops them, even when they seem like a great fit?',
    secondaryText: '',
    placeholder: 'e.g., "They get excited but back off when they see a monthly commitment" or "They worry it\'s too complex or won\'t work for them" or "They\'re anxious about sharing personal or payment information online"',
    suggestions: ['Price / affordability concerns', 'Complexity / overwhelm', 'Commitment or subscription aversion', 'Trust / privacy / security concerns'],
    lenses: ['Purchase', 'Decision', 'Emotional']
  },
  {
    id: 'influence',
    question: 'Whose opinion or what signals matter most when they decide?',
    secondaryText: 'Think about friends, family, reviews, experts, institutions, or how they see themselves.',
    placeholder: 'e.g., "They move when someone they trust personally recommends us" or "They rely heavily on ratings, reviews, and expert endorsements" or "They see themselves as community caretakers and act when it aligns with that identity"',
    suggestions: ['Friends / family influence', 'Online reviews / social proof', 'Experts / professionals', 'Institutions / brands they trust', 'Their own identity or role (e.g. caregiver, leader)'],
    lenses: ['Messaging', 'Decision', 'Identity']
  }
];

export function AdaptiveQuestioningScreen({ data, onUpdate, onNext, onBack }: AdaptiveQuestioningScreenProps) {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [inputs, setInputs] = useState<string[]>(data.conversationalInputs.length > 0 ? data.conversationalInputs : ['', '', '', '']);
  const [detectedPatterns, setDetectedPatterns] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const currentPrompt = PROMPTS[currentPromptIndex];

  const handleInputChange = (value: string) => {
    const newInputs = [...inputs];
    newInputs[currentPromptIndex] = value;
    setInputs(newInputs);

    // Simulate pattern detection
    if (value.length > 10) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleAddPattern = (pattern: string) => {
    if (!detectedPatterns.includes(pattern)) {
      setDetectedPatterns([...detectedPatterns, pattern]);
    }
  };

  const handleRemovePattern = (pattern: string) => {
    setDetectedPatterns(detectedPatterns.filter(p => p !== pattern));
  };

  const handleNext = () => {
    if (currentPromptIndex < PROMPTS.length - 1) {
      setCurrentPromptIndex(currentPromptIndex + 1);
      setShowSuggestions(false);
    }
  };

  const handlePrev = () => {
    if (currentPromptIndex > 0) {
      setCurrentPromptIndex(currentPromptIndex - 1);
      setShowSuggestions(false);
    }
  };

  const handleContinue = () => {
    onUpdate({ conversationalInputs: inputs });
    onNext();
  };

  const hasContent = inputs.some(input => input.length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen px-24 py-12"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-purple-600">Adaptive Questioning</span>
          </div>
          <h2 className="mb-3 text-gray-900">Behavioral Foundations</h2>
          <p className="text-gray-600 mb-2">
            Capture the core story of this Behavior Profile. We'll map your answers to lenses and enrichments for modeling.
          </p>
          <p className="text-gray-500">
            Your answers will shape which enrichments and lenses Builder prioritizes.
          </p>
        </motion.div>

        <motion.div
          key={currentPromptIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm mb-6"
        >
          <div className="mb-2 text-indigo-600">
            Question {currentPromptIndex + 1} of {PROMPTS.length}
          </div>
          <h3 className="mb-1 text-gray-900">{currentPrompt.question}</h3>
          {currentPrompt.secondaryText && (
            <p className="text-gray-600 mb-4">{currentPrompt.secondaryText}</p>
          )}
          
          <textarea
            value={inputs[currentPromptIndex]}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={currentPrompt.placeholder}
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none transition-all resize-none mb-4"
          />

          {showSuggestions && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-indigo-50 rounded-lg p-4 border border-indigo-200"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-indigo-900">Detected behavioral signals:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentPrompt.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleAddPattern(suggestion)}
                    className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-indigo-700 hover:bg-indigo-100 transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    {suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <div className="flex gap-3 mt-6">
            <Button
              onClick={handlePrev}
              disabled={currentPromptIndex === 0}
              variant="outline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentPromptIndex === PROMPTS.length - 1}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              Next Question
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>

        {detectedPatterns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6"
          >
            <h4 className="mb-3 text-gray-900">Behavioral patterns identified:</h4>
            <div className="flex flex-wrap gap-2">
              {detectedPatterns.map((pattern) => (
                <Badge key={pattern} variant="secondary" className="px-3 py-1">
                  {pattern}
                  <button
                    onClick={() => handleRemovePattern(pattern)}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        {hasContent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h4 className="text-indigo-900">Model Intent Preview</h4>
            </div>
            <div className="space-y-2">
              {inputs[0] && (
                <div className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600">•</span>
                  <span>Optimize for: {inputs[0].substring(0, 60)}...</span>
                </div>
              )}
              {inputs[3] && (
                <div className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600">•</span>
                  <span>Key influences: {inputs[3].substring(0, 60)}...</span>
                </div>
              )}
              {inputs[2] && (
                <div className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600">•</span>
                  <span>Key frictions: {inputs[2].substring(0, 60)}...</span>
                </div>
              )}
            </div>
            <p className="text-indigo-600 mt-4">
              These will shape which enrichments and lenses Builder prioritizes.
            </p>
          </motion.div>
        )}

        <div className="flex justify-between">
          <Button
            onClick={onBack}
            variant="outline"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={!hasContent}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            Continue to Behavior Cards
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}