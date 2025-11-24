import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowLeft, Target, Plus, X, Sparkles } from 'lucide-react';
import { BehaviorData, Pattern } from '../App';
import { useState } from 'react';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';

interface PatternsThemesScreenProps {
  data: BehaviorData;
  onUpdate: (updates: Partial<BehaviorData>) => void;
  onNext: () => void;
  onBack: () => void;
  onOpenBuilder?: () => void;
}

const AUDIENCE_TYPES = ['Customers', 'Donors', 'Users', 'Members', 'Voters', 'Employees', 'Buyers', 'Other'];

export function PatternsThemesScreen({ data, onUpdate, onBack, onOpenBuilder }: PatternsThemesScreenProps) {
  const [patterns, setPatterns] = useState<Pattern[]>(data.patterns || []);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addPattern = () => {
    const newPattern: Pattern = {
      id: `pattern-${Date.now()}`,
      name: '',
      audienceSegment: [data.audienceType || ''],
      behaviorIngredients: [],
      evidence: '',
      actionType: 'segment',
      priority: 'medium'
    };
    setPatterns([...patterns, newPattern]);
    onUpdate({ patterns: [...patterns, newPattern] });
  };

  const updatePattern = (id: string, updates: Partial<Pattern>) => {
    const updatedPatterns = patterns.map(p => 
      p.id === id ? { ...p, ...updates } : p
    );
    setPatterns(updatedPatterns);
    onUpdate({ patterns: updatedPatterns });
  };

  const removePattern = (id: string) => {
    const updatedPatterns = patterns.filter(p => p.id !== id);
    setPatterns(updatedPatterns);
    onUpdate({ patterns: updatedPatterns });
  };

  const toggleBehaviorIngredient = (patternId: string, behavior: string) => {
    const pattern = patterns.find(p => p.id === patternId);
    if (!pattern) return;

    const ingredients = pattern.behaviorIngredients.includes(behavior)
      ? pattern.behaviorIngredients.filter(b => b !== behavior)
      : [...pattern.behaviorIngredients, behavior];

    updatePattern(patternId, { behaviorIngredients: ingredients });
  };

  // Get readable labels for selected behaviors
  const getSelectedBehaviorLabels = () => {
    const behaviorMap: Record<string, string> = {
      'impact': 'Impact Driven',
      'community-first': 'Community-First',
      'fairness': 'Fairness & Justice',
      'hope': 'Hope-Oriented',
      'analytical': 'Analytical',
      'impulsive': 'Impulsive',
      'price': 'Price-Sensitive',
      'mobile-first': 'Mobile-First',
      // Add more mappings as needed
    };

    return data.selectedBehaviors.map(id => ({
      id,
      label: behaviorMap[id] || id
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen px-24 py-12"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <h2 className="mb-3 text-gray-900">Patterns you already see</h2>
          <p className="text-gray-600 mb-4">
            Capture the behavioral patterns and themes you recognize in this audience. We'll use them as blueprints when you create models in Builder.
          </p>
          
          {/* Optional AI Help */}
          <button
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Need inspiration? Ask Copilot to suggest patterns from your answers.
          </button>

          {showSuggestions && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-4 bg-indigo-50 rounded-lg border border-indigo-200"
            >
              <p className="text-indigo-900 mb-3">Based on your selections, you might consider:</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600">•</span>
                  <span>Mission-aligned donors who need to see tangible impact before giving again</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600">•</span>
                  <span>Community-first supporters who respond to peer influence and social proof</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600">•</span>
                  <span>Hope-driven activists who engage more during positive momentum periods</span>
                </li>
              </ul>
              <p className="text-indigo-600 mt-3">You can use these as starting points for your pattern cards below.</p>
            </motion.div>
          )}
        </motion.div>

        {/* Pattern Cards */}
        <div className="space-y-6 mb-8">
          {patterns.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center"
            >
              <h3 className="mb-2 text-gray-900">Start capturing patterns</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                Start by capturing 1–3 patterns you already see in this audience. Think of distinct groups, tensions, or repeated stories.
              </p>
              <Button onClick={addPattern} className="bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                Add your first pattern
              </Button>
            </motion.div>
          ) : (
            patterns.map((pattern, index) => (
              <motion.div
                key={pattern.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 mr-4">
                    <input
                      type="text"
                      value={pattern.name}
                      onChange={(e) => updatePattern(pattern.id, { name: e.target.value })}
                      placeholder="e.g., Impact-first local donors, Deal-driven cart abandoners, High-intent but risk-averse buyers"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none text-gray-900 placeholder:text-gray-400"
                    />
                  </div>
                  <button
                    onClick={() => removePattern(pattern.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                {/* Who does this show up for? */}
                <div className="mb-4">
                  <label className="block mb-2 text-gray-700">
                    Who does this show up for?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AUDIENCE_TYPES.map(type => {
                      const isSelected = pattern.audienceSegment.includes(type.toLowerCase());
                      return (
                        <button
                          key={type}
                          onClick={() => {
                            const segments = isSelected
                              ? pattern.audienceSegment.filter(s => s !== type.toLowerCase())
                              : [...pattern.audienceSegment, type.toLowerCase()];
                            updatePattern(pattern.id, { audienceSegment: segments });
                          }}
                          className={`
                            px-3 py-1.5 rounded-lg border-2 transition-all
                            ${isSelected
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                            }
                          `}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Behavioral ingredients */}
                <div className="mb-4">
                  <label className="block mb-2 text-gray-700">
                    Behavioral ingredients
                  </label>
                  <p className="text-gray-500 mb-2">
                    Select the behaviors and lenses this pattern is built from.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {getSelectedBehaviorLabels().map(({ id, label }) => {
                      const isSelected = pattern.behaviorIngredients.includes(id);
                      return (
                        <button
                          key={id}
                          onClick={() => toggleBehaviorIngredient(pattern.id, id)}
                          className={`
                            px-3 py-1.5 rounded-lg border-2 transition-all
                            ${isSelected
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                            }
                          `}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Evidence */}
                <div className="mb-4">
                  <label className="block mb-2 text-gray-700">
                    Evidence
                  </label>
                  <Textarea
                    value={pattern.evidence}
                    onChange={(e) => updatePattern(pattern.id, { evidence: e.target.value })}
                    placeholder="How do you know this pattern exists? (observations, data, anecdotes)"
                    rows={3}
                    className="w-full"
                  />
                </div>

                {/* Action type and Priority */}
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block mb-2 text-gray-700">
                      Implication / action type
                    </label>
                    <select
                      value={pattern.actionType}
                      onChange={(e) => updatePattern(pattern.id, { actionType: e.target.value as Pattern['actionType'] })}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none"
                    >
                      <option value="segment">Segment</option>
                      <option value="model">Score model</option>
                      <option value="flag">Flag / label</option>
                      <option value="experiment">Experiment idea</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-700">
                      Priority
                    </label>
                    <div className="flex gap-2">
                      {(['high', 'medium', 'low'] as const).map(priority => (
                        <button
                          key={priority}
                          onClick={() => updatePattern(pattern.id, { priority })}
                          className={`
                            px-4 py-2 rounded-lg border-2 transition-all capitalize
                            ${pattern.priority === priority
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                            }
                          `}
                        >
                          {priority}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer message */}
                <p className="text-gray-500 mt-4 pt-4 border-t border-gray-200">
                  We'll turn this pattern into a modeling blueprint when you Take this profile to Builder.
                </p>
              </motion.div>
            ))
          )}

          {/* Add Pattern Button (when patterns exist) */}
          {patterns.length > 0 && (
            <Button onClick={addPattern} variant="outline" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add another pattern
            </Button>
          )}
        </div>

        {/* Summary and Actions */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 mb-8">
          <p className="text-gray-700">
            These patterns will become blueprints in Builder when you use 'Take to Builder' in the header.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex gap-3">
            <Button onClick={onOpenBuilder} variant="ghost" className="border border-gray-300">
              <Target className="w-4 h-4 mr-2" />
              Take to Builder
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}