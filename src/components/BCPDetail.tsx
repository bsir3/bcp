import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowLeft, Save, Copy, Target, Network, Check, ChevronDown } from 'lucide-react';
import { BCP } from '../App';
import { Badge } from './ui/badge';
import { AudienceTypeScreen } from './AudienceTypeScreen';
import { AdaptiveQuestioningScreen } from './AdaptiveQuestioningScreen';
import { BehaviorCardsScreen } from './BehaviorCardsScreen';
import { PatternsThemesScreen } from './PatternsThemesScreen';
import { TakeToBuilderPanel } from './TakeToBuilderPanel';

interface BCPDetailProps {
  bcp?: BCP;
  onSave: (bcp: BCP) => void;
  onBack: () => void;
}

const TABS = ['Audience', 'Questions', 'Behaviors', 'Patterns & Themes'];

export function BCPDetail({ bcp, onSave, onBack }: BCPDetailProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [showTakeToBuilder, setShowTakeToBuilder] = useState(false);
  const [isSaved, setIsSaved] = useState(true);
  const [profileName, setProfileName] = useState(bcp?.name || 'New Behavior Profile');
  const [linkedAudience, setLinkedAudience] = useState(bcp?.linkedAudiences[0] || '');
  const [primaryOutcome, setPrimaryOutcome] = useState(bcp?.primaryOutcome || 'Retention');
  const [status, setStatus] = useState<'draft' | 'active'>(bcp?.status || 'draft');
  
  const [behaviorData, setBehaviorData] = useState(bcp?.behaviorData || {
    audienceType: '',
    organizationType: '',
    conversationalInputs: ['', '', '', ''],
    selectedBehaviors: [],
    motivators: [],
    barriers: [],
    identitySignals: [],
    patterns: []
  });

  const updateBehaviorData = (updates: Partial<typeof behaviorData>) => {
    setBehaviorData(prev => ({ ...prev, ...updates }));
    setIsSaved(false);
  };

  const handleSave = () => {
    onSave({
      id: bcp?.id || '',
      name: profileName,
      linkedAudiences: linkedAudience ? [linkedAudience] : [],
      primaryOutcome,
      lastUpdated: bcp?.lastUpdated || '',
      owner: bcp?.owner || 'Current User',
      builderModels: bcp?.builderModels || 0,
      workshopUsage: bcp?.workshopUsage || 0,
      status,
      behaviorData
    });
    setIsSaved(true);
  };

  const handleDuplicate = () => {
    onSave({
      id: '',
      name: `${profileName} (Copy)`,
      linkedAudiences: linkedAudience ? [linkedAudience] : [],
      primaryOutcome,
      lastUpdated: '',
      owner: 'Current User',
      builderModels: 0,
      workshopUsage: 0,
      status: 'draft',
      behaviorData
    });
  };

  const nextTab = () => {
    if (activeTab < TABS.length - 1) {
      setActiveTab(activeTab + 1);
    }
  };

  const prevTab = () => {
    if (activeTab > 0) {
      setActiveTab(activeTab - 1);
    }
  };

  const outcomeOptions = ['Retention', 'Recurring', 'Acquisition', 'Engagement', 'Conversion'];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Local Page Header - No Global Nav */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-40">
          <div className="max-w-7xl mx-auto px-6 py-4">
            {/* Top Row */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4 flex-1">
                <Button onClick={onBack} variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <div className="flex-1">
                  <h1 className="text-gray-900">{profileName}</h1>
                  <p className="text-gray-600">
                    Behavioral Customer Profile for your audience
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {isSaved && (
                  <span className="flex items-center gap-2 text-green-600">
                    <Check className="w-4 h-4" />
                    Saved
                  </span>
                )}
                <Button onClick={handleSave} variant="default" size="sm" disabled={isSaved} className="bg-indigo-600 hover:bg-indigo-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save profile
                </Button>
                <Button onClick={handleDuplicate} variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-2" />
                  Save as…
                </Button>
                <Button onClick={() => setShowTakeToBuilder(true)} variant="ghost" size="sm">
                  <Target className="w-4 h-4 mr-2" />
                  Take to Builder
                </Button>
                <Button variant="ghost" size="sm">
                  <Network className="w-4 h-4 mr-2" />
                  Use in Workshop
                </Button>
              </div>
            </div>

            {/* Meta Row */}
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <select
                  value={linkedAudience}
                  onChange={(e) => {
                    setLinkedAudience(e.target.value);
                    setIsSaved(false);
                  }}
                  className="appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded-lg text-gray-900 bg-white outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 cursor-pointer"
                >
                  <option value="">Linked audience: None</option>
                  <option value="Political Donors">Political Donors</option>
                  <option value="E-commerce Customers">E-commerce Customers</option>
                  <option value="SaaS Users">SaaS Users</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={primaryOutcome}
                  onChange={(e) => {
                    setPrimaryOutcome(e.target.value);
                    setIsSaved(false);
                  }}
                  className="appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded-lg text-gray-900 bg-white outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 cursor-pointer"
                >
                  {outcomeOptions.map(option => (
                    <option key={option} value={option}>Primary outcome: {option}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <Badge variant={status === 'active' ? 'default' : 'outline'} className={status === 'active' ? 'bg-green-100 text-green-700 border-green-200' : ''}>
                {status === 'active' ? 'Active' : 'Draft'}
              </Badge>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 border-b border-gray-200 -mb-[1px]">
              {TABS.map((tab, index) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(index)}
                  className={`
                    px-4 py-2 border-b-2 transition-colors
                    ${activeTab === index
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto">
          {activeTab === 0 && (
            <AudienceTypeScreen
              data={behaviorData}
              onUpdate={updateBehaviorData}
              onNext={nextTab}
              onBack={onBack}
            />
          )}
          
          {activeTab === 1 && (
            <AdaptiveQuestioningScreen
              data={behaviorData}
              onUpdate={updateBehaviorData}
              onNext={nextTab}
              onBack={prevTab}
            />
          )}
          
          {activeTab === 2 && (
            <BehaviorCardsScreen
              data={behaviorData}
              onUpdate={updateBehaviorData}
              onNext={nextTab}
              onBack={prevTab}
            />
          )}
          
          {activeTab === 3 && (
            <PatternsThemesScreen
              data={behaviorData}
              onUpdate={updateBehaviorData}
              onNext={nextTab}
              onBack={prevTab}
              onOpenBuilder={() => setShowTakeToBuilder(true)}
            />
          )}
        </div>
      </div>

      {/* Take to Builder Panel */}
      {showTakeToBuilder && (
        <TakeToBuilderPanel
          behaviorData={behaviorData}
          profileName={profileName}
          onClose={() => setShowTakeToBuilder(false)}
        />
      )}
    </>
  );
}