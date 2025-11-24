import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BCPIndex } from './components/BCPIndex';
import { BCPDetail } from './components/BCPDetail';

export interface BehaviorData {
  audienceType: string;
  organizationType: string;
  conversationalInputs: string[];
  selectedBehaviors: string[];
  motivators: string[];
  barriers: string[];
  identitySignals: string[];
  patterns: Pattern[];
}

export interface Pattern {
  id: string;
  name: string;
  audienceSegment: string[];
  behaviorIngredients: string[];
  evidence: string;
  actionType: 'segment' | 'model' | 'flag' | 'experiment';
  priority: 'high' | 'medium' | 'low';
}

export interface BCP {
  id: string;
  name: string;
  linkedAudiences: string[];
  primaryOutcome: string;
  lastUpdated: string;
  owner: string;
  builderModels: number;
  workshopUsage: number;
  status: 'draft' | 'active';
  behaviorData: BehaviorData;
}

type View = 'index' | 'detail' | 'new';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('index');
  const [selectedBCPId, setSelectedBCPId] = useState<string | null>(null);
  const [bcps, setBCPs] = useState<BCP[]>([
    {
      id: 'bcp-1',
      name: 'POTS – Core Donors',
      linkedAudiences: ['Political Donors', 'Recurring Contributors'],
      primaryOutcome: 'Retention',
      lastUpdated: '2 hours ago',
      owner: 'Sarah Chen',
      builderModels: 3,
      workshopUsage: 2,
      status: 'active',
      behaviorData: {
        audienceType: 'donors',
        organizationType: 'Political Campaign',
        conversationalInputs: ['They want to feel their impact is real and visible', '', '', ''],
        selectedBehaviors: ['impact', 'belonging', 'hope'],
        motivators: [],
        barriers: [],
        identitySignals: [],
        patterns: []
      }
    },
    {
      id: 'bcp-2',
      name: 'DTC – Deal Hunters',
      linkedAudiences: ['E-commerce Customers'],
      primaryOutcome: 'Acquisition',
      lastUpdated: '1 day ago',
      owner: 'Mike Rodriguez',
      builderModels: 5,
      workshopUsage: 1,
      status: 'active',
      behaviorData: {
        audienceType: 'customers',
        organizationType: 'E-commerce',
        conversationalInputs: ['', '', '', ''],
        selectedBehaviors: ['price', 'urgency', 'impulsive'],
        motivators: [],
        barriers: [],
        identitySignals: [],
        patterns: []
      }
    },
    {
      id: 'bcp-3',
      name: 'SaaS – Enterprise Decision Makers',
      linkedAudiences: [],
      primaryOutcome: 'Recurring',
      lastUpdated: '3 days ago',
      owner: 'Sarah Chen',
      builderModels: 0,
      workshopUsage: 0,
      status: 'draft',
      behaviorData: {
        audienceType: 'buyers',
        organizationType: 'B2B SaaS',
        conversationalInputs: ['', '', '', ''],
        selectedBehaviors: [],
        motivators: [],
        barriers: [],
        identitySignals: [],
        patterns: []
      }
    }
  ]);

  const handleCreateNew = () => {
    setSelectedBCPId(null);
    setCurrentView('new');
  };

  const handleViewBCP = (id: string) => {
    setSelectedBCPId(id);
    setCurrentView('detail');
  };

  const handleBackToIndex = () => {
    setCurrentView('index');
    setSelectedBCPId(null);
  };

  const handleSaveBCP = (bcp: BCP) => {
    if (bcp.id) {
      // Update existing
      setBCPs(bcps.map(b => b.id === bcp.id ? bcp : b));
    } else {
      // Create new
      const newBCP = {
        ...bcp,
        id: `bcp-${Date.now()}`,
        lastUpdated: 'Just now',
        builderModels: 0,
        workshopUsage: 0
      };
      setBCPs([...bcps, newBCP]);
    }
    setCurrentView('index');
  };

  const handleDuplicateBCP = (id: string) => {
    const original = bcps.find(b => b.id === id);
    if (original) {
      const duplicate = {
        ...original,
        id: `bcp-${Date.now()}`,
        name: `${original.name} (Copy)`,
        lastUpdated: 'Just now',
        builderModels: 0,
        workshopUsage: 0,
        status: 'draft' as const
      };
      setBCPs([...bcps, duplicate]);
    }
  };

  const handleArchiveBCP = (id: string) => {
    setBCPs(bcps.filter(b => b.id !== id));
  };

  const selectedBCP = selectedBCPId ? bcps.find(b => b.id === selectedBCPId) : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <AnimatePresence mode="wait">
        {currentView === 'index' && (
          <BCPIndex
            key="index"
            bcps={bcps}
            onCreateNew={handleCreateNew}
            onViewBCP={handleViewBCP}
            onDuplicate={handleDuplicateBCP}
            onArchive={handleArchiveBCP}
          />
        )}
        
        {(currentView === 'detail' || currentView === 'new') && (
          <BCPDetail
            key={selectedBCPId || 'new'}
            bcp={selectedBCP}
            onSave={handleSaveBCP}
            onBack={handleBackToIndex}
          />
        )}
      </AnimatePresence>
    </div>
  );
}