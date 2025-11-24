import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { BehaviorData } from '../App';
import { useState } from 'react';

interface BehaviorCardsScreenProps {
  data: BehaviorData;
  onUpdate: (updates: Partial<BehaviorData>) => void;
  onNext: () => void;
  onBack: () => void;
}

// 8 canonical Workshop lenses with their behavior cards
const BEHAVIOR_LENSES = [
  {
    id: 'values',
    title: 'Values',
    subtitle: 'How this audience\'s principles and worldviews shape their choices.',
    color: 'emerald',
    cards: [
      { id: 'impact', label: 'Impact-Driven', desc: 'Acts when they see clear, tangible impact' },
      { id: 'community-first', label: 'Community-First', desc: 'Prioritizes local or community benefit over personal gain' },
      { id: 'fairness', label: 'Fairness & Justice', desc: 'Responds strongly to fairness, equity, or anti-exploitation themes' },
      { id: 'tradition', label: 'Tradition-Rooted', desc: 'Values heritage, consistency, and proven paths' },
      { id: 'innovation', label: 'Innovation-Oriented', desc: 'Drawn to progress, novelty, and forward-thinking ideas' },
      { id: 'autonomy', label: 'Autonomy-Seeking', desc: 'Values independence and self-directed choice' }
    ]
  },
  {
    id: 'emotional',
    title: 'Emotional',
    subtitle: 'Which emotions move them most when they decide to act.',
    color: 'amber',
    cards: [
      { id: 'hope', label: 'Hope-Oriented', desc: 'Responds to positive vision and possibility' },
      { id: 'fear', label: 'Fear-Avoidance', desc: 'Motivated to avoid negative outcomes or losses' },
      { id: 'anger', label: 'Anger/Justice', desc: 'Activated by unfairness or injustice' },
      { id: 'joy', label: 'Joy-Seeking', desc: 'Pursues happiness, fun, and positive experiences' },
      { id: 'pride', label: 'Pride-Based', desc: 'Values self-respect, dignity, and personal honor' },
      { id: 'curiosity', label: 'Curiosity-Driven', desc: 'Wants to learn, explore, and understand' }
    ]
  },
  {
    id: 'decision',
    title: 'Decision',
    subtitle: 'How they process information and trade off speed vs certainty.',
    color: 'blue',
    cards: [
      { id: 'analytical', label: 'Analytical', desc: 'Research-driven, compares options carefully' },
      { id: 'intuitive', label: 'Intuitive', desc: 'Gut-feel decisions, trusts instinct over data' },
      { id: 'social-proof', label: 'Social Proof', desc: 'Influenced heavily by what others do or say' },
      { id: 'impulsive', label: 'Impulsive', desc: 'Quick, emotional choices without deep deliberation' },
      { id: 'deliberative', label: 'Deliberative', desc: 'Slow, careful choices with extended consideration' },
      { id: 'risk-tolerant', label: 'Risk-Tolerant', desc: 'Comfortable with uncertainty and experimentation' }
    ]
  },
  {
    id: 'messaging',
    title: 'Messaging',
    subtitle: 'What kinds of messages, formats, and framing they respond to.',
    color: 'purple',
    cards: [
      { id: 'storytelling', label: 'Storytelling', desc: 'Responds to narrative and emotional arcs' },
      { id: 'data-driven', label: 'Data-Driven', desc: 'Persuaded by statistics, facts, and evidence' },
      { id: 'peer-voice', label: 'Peer Voice', desc: 'Trust testimonials and reviews from people like them' },
      { id: 'authority', label: 'Authority', desc: 'Trusts expert endorsements and official validation' },
      { id: 'aspirational', label: 'Aspirational', desc: 'Motivated by who they want to become' },
      { id: 'urgent', label: 'Urgent', desc: 'Responds to time-sensitive language and deadlines' }
    ]
  },
  {
    id: 'channel',
    title: 'Channel',
    subtitle: 'Where and how they prefer to be reached (device, platform, medium).',
    color: 'indigo',
    cards: [
      { id: 'mobile-first', label: 'Mobile-First', desc: 'Most engagement happens on their phone' },
      { id: 'desktop-deliberate', label: 'Desktop-Deliberate', desc: 'Important decisions happen on laptop/desktop' },
      { id: 'in-person', label: 'In-Person Anchored', desc: 'Events and offline touchpoints carry the most weight' },
      { id: 'email-primary', label: 'Email-Primary', desc: 'Email is their preferred communication channel' },
      { id: 'social-native', label: 'Social-Native', desc: 'Primarily reached through social media platforms' },
      { id: 'sms-responsive', label: 'SMS-Responsive', desc: 'Responds well to text message communications' }
    ]
  },
  {
    id: 'context',
    title: 'Context',
    subtitle: 'Situational factors around their decisions—timing, place, real-world context.',
    color: 'cyan',
    cards: [
      { id: 'evening-decider', label: 'Evening Decider', desc: 'Makes important decisions after work hours' },
      { id: 'weekend-active', label: 'Weekend-Active', desc: 'Most responsive on weekends' },
      { id: 'seasonal', label: 'Seasonal Pattern', desc: 'Behavior varies significantly by time of year' },
      { id: 'life-event', label: 'Life-Event Driven', desc: 'Triggered by major life transitions or milestones' },
      { id: 'local-context', label: 'Local-Context', desc: 'Strongly influenced by local events and community' },
      { id: 'busy-constrained', label: 'Time-Constrained', desc: 'Too busy to engage deeply, needs quick value' }
    ]
  },
  {
    id: 'identity',
    title: 'Identity',
    subtitle: 'How they see themselves and the roles that influence their behavior.',
    color: 'pink',
    cards: [
      { id: 'early-adopter', label: 'Early Adopter', desc: 'First to try new things, values innovation' },
      { id: 'leader', label: 'Natural Leader', desc: 'Influences others, opinion-shaper in their circles' },
      { id: 'caregiver', label: 'Caregiver', desc: 'Makes decisions based on impact on family/others' },
      { id: 'professional', label: 'Professional Identity', desc: 'Career and professional role shapes choices' },
      { id: 'community-member', label: 'Community Member', desc: 'Strong sense of belonging to a group or place' },
      { id: 'individualist', label: 'Individualist', desc: 'Stands apart, values unique personal expression' }
    ]
  },
  {
    id: 'purchase',
    title: 'Purchase',
    subtitle: 'How they think about value, price, risk, and commitment when spending.',
    color: 'rose',
    cards: [
      { id: 'price', label: 'Price-Sensitive', desc: 'Quickly changes behavior when cost rises or discounts vanish' },
      { id: 'quality-first', label: 'Quality-First', desc: 'Prefers higher quality even at higher prices' },
      { id: 'subscription-cautious', label: 'Subscription-Cautious', desc: 'Hesitant to commit to recurring payments' },
      { id: 'deal-hunter', label: 'Deal-Hunter', desc: 'Actively seeks discounts, sales, and promotions' },
      { id: 'value-maximizer', label: 'Value-Maximizer', desc: 'Calculates ROI and long-term value carefully' },
      { id: 'low-friction', label: 'Low-Friction Buyer', desc: 'Needs simple, fast checkout with minimal steps' }
    ]
  }
];

export function BehaviorCardsScreen({ data, onUpdate, onNext, onBack }: BehaviorCardsScreenProps) {
  const [selectedCards, setSelectedCards] = useState<string[]>(data.selectedBehaviors);
  const [activeLens, setActiveLens] = useState(0);

  const toggleCard = (cardId: string) => {
    if (selectedCards.includes(cardId)) {
      setSelectedCards(selectedCards.filter(id => id !== cardId));
    } else {
      setSelectedCards([...selectedCards, cardId]);
    }
  };

  const handleContinue = () => {
    onUpdate({ selectedBehaviors: selectedCards });
    onNext();
  };

  const currentLens = BEHAVIOR_LENSES[activeLens];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen px-24 py-12"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <h2 className="mb-3 text-gray-900">Behavioral Signature</h2>
          <p className="text-gray-600 mb-2">
            Choose the behaviors and tendencies that best define this profile. We'll map these to behavioral lenses and enrichments for modeling.
          </p>
          <p className="text-gray-500 mb-6">
            You don't need to be perfect—this is about direction, not exact math.
          </p>

          {/* Lens Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {BEHAVIOR_LENSES.map((lens, index) => (
              <button
                key={lens.id}
                onClick={() => setActiveLens(index)}
                className={`
                  px-4 py-2 rounded-lg whitespace-nowrap transition-all
                  ${activeLens === index
                    ? `bg-${lens.color}-100 text-${lens.color}-700 border-2 border-${lens.color}-500`
                    : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-gray-300'
                  }
                `}
              >
                {lens.title}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={activeLens}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {/* Lens Header */}
          <div className={`bg-${currentLens.color}-50 rounded-xl p-6 border border-${currentLens.color}-200 mb-6`}>
            <h3 className={`text-${currentLens.color}-900 mb-2`}>{currentLens.title}</h3>
            <p className="text-gray-700">{currentLens.subtitle}</p>
          </div>

          {/* Behavior Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            {currentLens.cards.map((card, index) => {
              const isSelected = selectedCards.includes(card.id);
              return (
                <motion.button
                  key={card.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => toggleCard(card.id)}
                  className={`
                    p-5 rounded-xl border-2 text-left transition-all
                    ${isSelected
                      ? 'border-indigo-600 bg-indigo-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                    }
                  `}
                >
                  <div className={`mb-2 ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                    {card.label}
                  </div>
                  <p className="text-gray-600">{card.desc}</p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Selection Summary */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
          <h4 className="mb-2 text-gray-900">Selected: {selectedCards.length} behaviors</h4>
          <p className="text-gray-600 mb-4">
            We'll prioritize enrichments and lenses that match these behaviors when you move into Patterns and Builder.
          </p>
          {selectedCards.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedCards.map((cardId) => {
                const card = BEHAVIOR_LENSES
                  .flatMap(lens => lens.cards)
                  .find(c => c.id === cardId);
                return card ? (
                  <span
                    key={cardId}
                    className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full"
                  >
                    {card.label}
                  </span>
                ) : null;
              })}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={selectedCards.length === 0}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            Continue to Pattern Recognition
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}