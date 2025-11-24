import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowLeft, Download, Target, Heart, Zap, Shield, TrendingUp, Users, MessageSquare, Eye, Sparkles } from 'lucide-react';
import { BehaviorData } from '../App';
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';

interface PersonaOutputScreenProps {
  data: BehaviorData;
  onBack: () => void;
}

const PERSONAS = [
  {
    id: 'persona-1',
    name: 'The Conscious Connector',
    archetype: 'Values-Driven Community Builder',
    size: '32%',
    color: 'emerald',
    icon: Heart,
    description: 'Motivated by impact and belonging, this segment makes decisions based on community values and shared purpose. They are natural advocates who bring others along.',
    motivators: ['Impact Driven', 'Community Belonging', 'Social Influence'],
    behaviors: ['Peer recommendations', 'Long-term loyalty', 'Active advocacy'],
    emotionalDrivers: ['Pride in association', 'Hope for collective impact', 'Joy in connection'],
    barriers: ['Authenticity concerns', 'Greenwashing skepticism', 'Time constraints'],
    triggers: ['Social momentum', 'Peer endorsements', 'Community events'],
    channels: ['Social media communities', 'Email newsletters', 'In-person events'],
    messaging: [
      'Lead with community impact stories',
      'Showcase collective achievements',
      'Invite them to bring friends',
      'Emphasize shared values'
    ],
    ltv: 'High',
    activationStrategy: '3-touch community onboarding sequence with peer introduction'
  },
  {
    id: 'persona-2',
    name: 'The Analytical Achiever',
    archetype: 'Data-Driven Decision Maker',
    size: '28%',
    color: 'blue',
    icon: TrendingUp,
    description: 'Research-oriented and achievement-focused, this segment needs evidence and clear outcomes before committing. They value efficiency and measurable results.',
    motivators: ['Achievement Focus', 'Autonomy Seeking', 'Novelty (if proven)'],
    behaviors: ['Extensive research', 'Comparison shopping', 'ROI evaluation'],
    emotionalDrivers: ['Confidence in choice', 'Pride in smart decisions', 'Fear of waste'],
    barriers: ['Complexity aversion', 'Trust issues', 'Information overload'],
    triggers: ['Data and proof points', 'Authority endorsements', 'Free trials'],
    channels: ['Search', 'Long-form content', 'Webinars', 'Case studies'],
    messaging: [
      'Lead with data and evidence',
      'Provide comparison frameworks',
      'Offer detailed documentation',
      'Highlight efficiency gains'
    ],
    ltv: 'Medium-High',
    activationStrategy: 'Educational drip campaign with clear ROI demonstrations'
  },
  {
    id: 'persona-3',
    name: 'The Impulsive Explorer',
    archetype: 'Emotion-Led Early Adopter',
    size: '24%',
    color: 'purple',
    icon: Zap,
    description: 'Driven by curiosity and emotion, this segment moves quickly on gut feel. They love being first and sharing discoveries, but may churn if excitement fades.',
    motivators: ['Novelty Seeking', 'Status (early adopter)', 'Joy Seeking'],
    behaviors: ['Quick decisions', 'Social sharing', 'Multiple trials'],
    emotionalDrivers: ['Excitement', 'FOMO', 'Curiosity'],
    barriers: ['Boredom', 'Commitment phobia', 'Too many options'],
    triggers: ['Scarcity', 'Urgency', 'New features', 'Exclusivity'],
    channels: ['Social media ads', 'Influencer content', 'Mobile-first'],
    messaging: [
      'Create urgency and scarcity',
      'Emphasize what\'s new',
      'Make it shareable',
      'Keep it simple and visual'
    ],
    ltv: 'Medium',
    activationStrategy: 'Fast-track onboarding with immediate gratification moments'
  },
  {
    id: 'persona-4',
    name: 'The Cautious Traditionalist',
    archetype: 'Stability-Seeking Loyalist',
    size: '16%',
    color: 'amber',
    icon: Shield,
    description: 'Values consistency and proven approaches. Slow to adopt but incredibly loyal once trust is established. Prefers familiar brands and recommendations from trusted sources.',
    motivators: ['Tradition Rooted', 'Risk Avoidance', 'Consistency'],
    behaviors: ['Habitual loyalty', 'Word-of-mouth trust', 'Slow adoption'],
    emotionalDrivers: ['Safety', 'Trust', 'Comfort with familiar'],
    barriers: ['Change resistance', 'Trust issues', 'Complexity'],
    triggers: ['Authority figures', 'Long-term relationships', 'Guarantees'],
    channels: ['Direct mail', 'Email', 'Traditional media', 'Personal referrals'],
    messaging: [
      'Emphasize stability and reliability',
      'Use testimonials from similar users',
      'Provide guarantees and support',
      'Respect their pace'
    ],
    ltv: 'Very High',
    activationStrategy: 'Trust-building sequence with extensive support and guarantees'
  }
];

export function PersonaOutputScreen({ data, onBack }: PersonaOutputScreenProps) {
  const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen p-6 pt-28 pb-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-green-600">Intelligence Complete</span>
          </div>
          <h2 className="mb-3 text-gray-900">Your Behavioral Personas</h2>
          <p className="text-gray-600">
            We've generated 4 high-fidelity behavioral personas based on your inputs. 
            Each is ready to activate across channels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-4 mb-8">
          {PERSONAS.map((persona, index) => {
            const Icon = persona.icon;
            const isSelected = selectedPersona.id === persona.id;
            return (
              <motion.button
                key={persona.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedPersona(persona)}
                className={`
                  p-5 rounded-xl border-2 text-left transition-all
                  ${isSelected
                    ? `border-${persona.color}-500 bg-${persona.color}-50 shadow-lg`
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                  }
                `}
              >
                <div className={`w-12 h-12 bg-${persona.color}-500 rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className={`mb-1 ${isSelected ? `text-${persona.color}-900` : 'text-gray-900'}`}>
                  {persona.name}
                </h4>
                <p className="text-gray-600 mb-2">{persona.archetype}</p>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{persona.size} of audience</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={selectedPersona.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden"
        >
          <div className={`bg-gradient-to-r from-${selectedPersona.color}-500 to-${selectedPersona.color}-600 p-8 text-white`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="mb-2">{selectedPersona.name}</h2>
                <p className="text-white/90 mb-4">{selectedPersona.archetype}</p>
                <p className="text-white/80 max-w-3xl">{selectedPersona.description}</p>
              </div>
              <Button variant="secondary" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
            <div className="flex gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Users className="w-3 h-3 mr-1" />
                {selectedPersona.size} of total audience
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <TrendingUp className="w-3 h-3 mr-1" />
                LTV: {selectedPersona.ltv}
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="profile" className="p-8">
            <TabsList className="mb-6">
              <TabsTrigger value="profile">
                <Eye className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="messaging">
                <MessageSquare className="w-4 h-4 mr-2" />
                Messaging
              </TabsTrigger>
              <TabsTrigger value="activation">
                <Target className="w-4 h-4 mr-2" />
                Activation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <div>
                <h4 className="mb-3 text-gray-900 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-500" />
                  Intrinsic Motivators
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.motivators.map(m => (
                    <Badge key={m} variant="secondary">{m}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Key Behaviors
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.behaviors.map(b => (
                    <Badge key={b} variant="secondary">{b}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-gray-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  Emotional Drivers
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.emotionalDrivers.map(e => (
                    <Badge key={e} variant="secondary">{e}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-gray-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-500" />
                  Barriers & Friction Points
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.barriers.map(b => (
                    <Badge key={b} variant="outline" className="border-red-200 text-red-700">{b}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-gray-900 flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-500" />
                  Triggers & Activators
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.triggers.map(t => (
                    <Badge key={t} variant="secondary" className="bg-green-50 text-green-700">{t}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-gray-900">Recommended Channels</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.channels.map(c => (
                    <Badge key={c} variant="outline">{c}</Badge>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="messaging" className="space-y-4">
              <div className="bg-indigo-50 rounded-lg p-6 border border-indigo-200">
                <h4 className="mb-4 text-indigo-900">Messaging Strategy</h4>
                <ul className="space-y-3">
                  {selectedPersona.messaging.map((msg, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-gray-700">{msg}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-5 border border-green-200">
                  <h5 className="mb-3 text-green-900">What to Highlight</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Community impact and collective wins</li>
                    <li>• Authentic stories and testimonials</li>
                    <li>• Opportunities for involvement</li>
                    <li>• Long-term relationship benefits</li>
                  </ul>
                </div>
                <div className="bg-red-50 rounded-lg p-5 border border-red-200">
                  <h5 className="mb-3 text-red-900">What to Avoid</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Overly corporate language</li>
                    <li>• Transactional framing</li>
                    <li>• Pressure tactics</li>
                    <li>• Inauthenticity or exaggeration</li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="activation" className="space-y-6">
              <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                <h4 className="mb-3 text-purple-900">Activation Strategy</h4>
                <p className="text-gray-700 mb-4">{selectedPersona.activationStrategy}</p>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Target className="w-4 h-4 mr-2" />
                  Build This Audience
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-gray-200">
                  <h5 className="mb-3 text-gray-900">Recommended Sequence</h5>
                  <ol className="space-y-3">
                    <li className="flex gap-3">
                      <span className="text-indigo-600">1.</span>
                      <div>
                        <p className="text-gray-900">Initial Touch</p>
                        <p className="text-gray-600">Community story + value alignment</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-indigo-600">2.</span>
                      <div>
                        <p className="text-gray-900">Engagement</p>
                        <p className="text-gray-600">Peer introduction or testimonial</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-indigo-600">3.</span>
                      <div>
                        <p className="text-gray-900">Conversion</p>
                        <p className="text-gray-600">Soft ask with social proof</p>
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="bg-white rounded-lg p-5 border border-gray-200">
                  <h5 className="mb-3 text-gray-900">Success Metrics</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Engagement rate: Target 12-15%</li>
                    <li>• Peer referrals: Track viral coefficient</li>
                    <li>• Time to conversion: 7-14 days</li>
                    <li>• Retention: 6-month benchmark</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
                <h5 className="mb-3">Ready to Activate?</h5>
                <p className="mb-4 text-white/90">
                  Export this persona as a targetable audience, custom model, or activation playbook.
                </p>
                <div className="flex gap-3">
                  <Button variant="secondary">
                    <Download className="w-4 h-4 mr-2" />
                    Export Persona
                  </Button>
                  <Button variant="secondary">
                    <Target className="w-4 h-4 mr-2" />
                    Build Audience
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        <div className="flex justify-between mt-8">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patterns
          </Button>
          <Button className="bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            Export All Personas
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
