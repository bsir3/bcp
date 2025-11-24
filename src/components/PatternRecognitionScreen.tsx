import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, ArrowLeft, Sparkles, TrendingUp, AlertCircle, Lightbulb, Check } from 'lucide-react';
import { BehaviorData } from '../App';
import { useState, useEffect } from 'react';

interface PatternRecognitionScreenProps {
  data: BehaviorData;
  onUpdate: (updates: Partial<BehaviorData>) => void;
  onNext: () => void;
  onBack: () => void;
  onOpenBuilder?: () => void;
}

export function PatternRecognitionScreen({ data, onUpdate, onNext, onBack, onOpenBuilder }: PatternRecognitionScreenProps) {
  const [showPatterns, setShowPatterns] = useState(false);
  const [acceptedRecommendations, setAcceptedRecommendations] = useState<string[]>([]);

  useEffect(() => {
    // Simulate pattern analysis
    setTimeout(() => setShowPatterns(true), 500);
  }, []);

  const patterns = [
    {
      id: 'correlation-1',
      type: 'correlation',
      title: 'Strong pattern detected',
      description: 'Audiences with "Impact Driven" + "Community Belonging" typically also exhibit high social influence and peer recommendation behaviors.',
      recommendation: 'Add: Social Influence as a key trigger',
      confidence: 94
    },
    {
      id: 'gap-1',
      type: 'gap',
      title: 'Potential gap identified',
      description: 'You\'ve selected several emotional drivers but no corresponding channel preferences. This helps us understand where to reach them.',
      recommendation: 'Consider adding channel preferences in the next step',
      confidence: 87
    },
    {
      id: 'archetype-1',
      type: 'archetype',
      title: 'Emerging archetype',
      description: 'Your selections align strongly with "The Conscious Connector" persona — values-driven individuals who make decisions based on community impact.',
      recommendation: 'We\'ll create a dedicated persona for this segment',
      confidence: 91
    },
    {
      id: 'conflict-1',
      type: 'conflict',
      title: 'Interesting tension',
      description: 'You\'ve selected both "Impulsive" and "Analytical" decision styles. This suggests multiple sub-segments within your audience.',
      recommendation: 'We\'ll split these into separate personas to maintain clarity',
      confidence: 88
    }
  ];

  const recommendations = [
    {
      id: 'rec-1',
      title: 'Time-based activation',
      description: 'Based on urgency triggers, this audience likely responds best to time-sensitive campaigns (48-72 hour windows)',
      action: 'Add to activation playbook'
    },
    {
      id: 'rec-2',
      title: 'Peer influence channel',
      description: 'Strong social proof indicators suggest referral programs and community-driven campaigns will outperform direct marketing',
      action: 'Add to channel strategy'
    },
    {
      id: 'rec-3',
      title: 'Trust-building sequence',
      description: 'Trust barriers detected. Recommend 3-touch educational sequence before conversion ask',
      action: 'Add to messaging strategy'
    }
  ];

  const toggleRecommendation = (id: string) => {
    if (acceptedRecommendations.includes(id)) {
      setAcceptedRecommendations(acceptedRecommendations.filter(r => r !== id));
    } else {
      setAcceptedRecommendations([...acceptedRecommendations, id]);
    }
  };

  const handleContinue = () => {
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen p-6 pt-28 pb-12"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-purple-600">AI Pattern Recognition</span>
          </div>
          <h2 className="mb-3 text-gray-900">Behavior Patterns</h2>
          <p className="text-gray-600">
            Based on your answers and selections, here's how this profile tends to behave. We'll turn these into starting blueprints for models.
          </p>
        </motion.div>

        {!showPatterns ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full mx-auto mb-4"
              />
              <p className="text-gray-600">Analyzing behavioral patterns...</p>
            </div>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 mb-8"
            >
              {patterns.map((pattern, index) => {
                const icons = {
                  correlation: TrendingUp,
                  gap: AlertCircle,
                  archetype: Sparkles,
                  conflict: Lightbulb
                };
                const colors = {
                  correlation: 'green',
                  gap: 'amber',
                  archetype: 'purple',
                  conflict: 'blue'
                };
                const Icon = icons[pattern.type as keyof typeof icons];
                const color = colors[pattern.type as keyof typeof colors];

                return (
                  <motion.div
                    key={pattern.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 bg-${color}-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 text-${color}-600`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-gray-900">{pattern.title}</h4>
                          <span className={`text-${color}-600 px-2 py-0.5 bg-${color}-50 rounded`}>
                            {pattern.confidence}% confidence
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{pattern.description}</p>
                        <div className={`bg-${color}-50 rounded-lg p-3 border border-${color}-200`}>
                          <p className={`text-${color}-900`}>
                            💡 {pattern.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-8"
            >
              <h3 className="mb-4 text-gray-900">Strategic recommendations</h3>
              <div className="space-y-3">
                {recommendations.map((rec, index) => {
                  const isAccepted = acceptedRecommendations.includes(rec.id);
                  return (
                    <motion.button
                      key={rec.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      onClick={() => toggleRecommendation(rec.id)}
                      className={`
                        w-full p-5 rounded-xl border-2 text-left transition-all
                        ${isAccepted
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                        }
                      `}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`
                            w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1
                            ${isAccepted
                              ? 'border-indigo-600 bg-indigo-600'
                              : 'border-gray-300'
                            }
                          `}
                        >
                          {isAccepted && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <div className="flex-1">
                          <h4 className={`mb-1 ${isAccepted ? 'text-indigo-900' : 'text-gray-900'}`}>
                            {rec.title}
                          </h4>
                          <p className="text-gray-600 mb-2">{rec.description}</p>
                          <span className="text-indigo-600">{rec.action}</span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Blueprints for Builder Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 mb-8"
            >
              <h3 className="mb-4 text-indigo-900">Blueprints for Builder</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600">•</span>
                  <span><strong>Signal:</strong> Impact + Community → Mission Alignment index</span>
                </div>
                <div className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600">•</span>
                  <span><strong>Gap:</strong> Emotional drivers with no channel preference → Channel propensity model</span>
                </div>
                <div className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600">•</span>
                  <span><strong>Tension:</strong> Impulsive + Analytical → Multi-path decision style split</span>
                </div>
              </div>
              <Button 
                onClick={onOpenBuilder} 
                variant="outline" 
                className="border-indigo-600 text-indigo-600 hover:bg-indigo-100"
              >
                Configure blueprints →
              </Button>
            </motion.div>
          </>
        )}

        <div className="flex justify-between">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={!showPatterns}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            Generate Personas
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}