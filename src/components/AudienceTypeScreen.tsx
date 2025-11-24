import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, Users, Building2, Heart, ShoppingCart, Vote, Briefcase, UserCircle, TrendingUp } from 'lucide-react';
import { BehaviorData } from '../App';
import { useState } from 'react';

interface AudienceTypeScreenProps {
  data: BehaviorData;
  onUpdate: (updates: Partial<BehaviorData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const AUDIENCE_TYPES = [
  { id: 'customers', label: 'Customers', icon: ShoppingCart, color: 'bg-blue-500' },
  { id: 'donors', label: 'Donors', icon: Heart, color: 'bg-rose-500' },
  { id: 'users', label: 'Users', icon: UserCircle, color: 'bg-purple-500' },
  { id: 'members', label: 'Members', icon: Users, color: 'bg-indigo-500' },
  { id: 'voters', label: 'Voters', icon: Vote, color: 'bg-green-500' },
  { id: 'employees', label: 'Employees', icon: Briefcase, color: 'bg-orange-500' },
  { id: 'buyers', label: 'Buyers', icon: TrendingUp, color: 'bg-emerald-500' },
  { id: 'other', label: 'Other', icon: Building2, color: 'bg-gray-500' },
];

export function AudienceTypeScreen({ data, onUpdate, onNext }: AudienceTypeScreenProps) {
  const [selectedType, setSelectedType] = useState(data.audienceType);
  const [orgType, setOrgType] = useState(data.organizationType);

  const handleContinue = () => {
    onUpdate({ 
      audienceType: selectedType,
      organizationType: orgType 
    });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen flex items-center justify-center px-24 py-12"
    >
      <div className="max-w-4xl w-full mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <h2 className="mb-3 text-gray-900">Who do you want to understand?</h2>
          <p className="text-gray-600">
            Select the primary audience this Behavior Profile is for. You can reuse the same profile across multiple audiences later.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {AUDIENCE_TYPES.map((type, index) => {
            const Icon = type.icon;
            const isSelected = selectedType === type.id;
            
            return (
              <motion.button
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedType(type.id)}
                className={`
                  p-6 rounded-xl border-2 transition-all text-left
                  ${isSelected 
                    ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                  }
                `}
              >
                <div className={`w-10 h-10 ${type.color} rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className={isSelected ? 'text-indigo-900' : 'text-gray-900'}>
                  {type.label}
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <label className="block mb-3 text-gray-900">
            What type of organization are you?
            <span className="text-gray-500 ml-2">(optional)</span>
          </label>
          <input
            type="text"
            value={orgType}
            onChange={(e) => setOrgType(e.target.value)}
            placeholder="e.g., B2B SaaS, Nonprofit, Agency, Political campaign, E-commerce…"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
          />
          <p className="text-gray-500 mt-2">
            This helps us tailor future questions and suggestions.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-end"
        >
          <Button
            onClick={handleContinue}
            disabled={!selectedType}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            Continue
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}