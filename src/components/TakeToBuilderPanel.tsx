import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { X, Target, Sparkles, Check } from 'lucide-react';
import { BehaviorData } from '../App';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';

interface TakeToBuilderPanelProps {
  behaviorData: BehaviorData;
  profileName: string;
  onClose: () => void;
}

interface Blueprint {
  id: string;
  type: 'segment' | 'model';
  label: string;
  lenses: string[];
  description: string;
}

export function TakeToBuilderPanel({ behaviorData, profileName, onClose }: TakeToBuilderPanelProps) {
  const [selectedBlueprints, setSelectedBlueprints] = useState<string[]>([]);
  const [dataSource, setDataSource] = useState('universal-person-enriched');
  const [attachBCP, setAttachBCP] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [created, setCreated] = useState(false);

  // Generate blueprints based on behavior data
  const blueprints: Blueprint[] = [
    {
      id: 'segment-high-fit',
      type: 'segment',
      label: 'High-Fit Core Audience',
      lenses: ['Values', 'Identity', 'Emotional'],
      description: 'Based on Impact Driven + Community Belonging + Mission Alignment'
    },
    {
      id: 'model-recurring',
      type: 'model',
      label: 'Recurring Propensity Score',
      lenses: ['Purchase', 'Decision', 'Values'],
      description: 'Predict likelihood of recurring engagement based on profile behaviors'
    },
    {
      id: 'segment-lapsed',
      type: 'segment',
      label: 'Values-Drifted Lapsed',
      lenses: ['Emotional', 'Context'],
      description: 'Identify previously engaged who no longer align with core motivations'
    },
    {
      id: 'model-social',
      type: 'model',
      label: 'Social Momentum Sensitivity',
      lenses: ['Messaging', 'Decision', 'Channel'],
      description: 'Score responsiveness to peer influence and social proof signals'
    }
  ];

  const toggleBlueprint = (id: string) => {
    if (selectedBlueprints.includes(id)) {
      setSelectedBlueprints(selectedBlueprints.filter(b => b !== id));
    } else {
      setSelectedBlueprints([...selectedBlueprints, id]);
    }
  };

  const handleCreate = () => {
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      setCreated(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 z-10">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-gray-900">Take to Builder</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <p className="text-gray-600">
            Create models and segments from <span className="text-indigo-600">{profileName}</span>
          </p>
        </div>

        <div className="p-8 space-y-8">
          {created ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="mb-2 text-gray-900">Successfully created in Builder!</h3>
              <p className="text-gray-600">
                {selectedBlueprints.length} items created and tagged with this Behavior Profile
              </p>
            </motion.div>
          ) : (
            <>
              {/* Model & Segment Checklist */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-gray-900">Model & Segment Blueprints</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Select which models and segments to create based on this Behavior Profile.
                </p>

                <div className="space-y-3">
                  {blueprints.map((blueprint) => {
                    const isSelected = selectedBlueprints.includes(blueprint.id);
                    return (
                      <button
                        key={blueprint.id}
                        onClick={() => toggleBlueprint(blueprint.id)}
                        className={`
                          w-full p-4 rounded-xl border-2 text-left transition-all
                          ${isSelected
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                          }
                        `}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <Checkbox checked={isSelected} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant={blueprint.type === 'model' ? 'default' : 'secondary'}>
                                {blueprint.type === 'model' ? 'Score Model' : 'Segment'}
                              </Badge>
                              <span className={isSelected ? 'text-indigo-900' : 'text-gray-900'}>
                                {blueprint.label}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1 mb-2">
                              {blueprint.lenses.map(lens => (
                                <span
                                  key={lens}
                                  className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs"
                                >
                                  {lens}
                                </span>
                              ))}
                            </div>
                            <p className="text-gray-600">{blueprint.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Configuration Options */}
              <div>
                <h4 className="mb-4 text-gray-900">Configuration</h4>
                
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2 text-gray-700">Target data source</label>
                    <select
                      value={dataSource}
                      onChange={(e) => setDataSource(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="universal-person-enriched">Universal Person Enriched</option>
                      <option value="custom-audience">Custom Audience Data</option>
                      <option value="uploaded-list">Uploaded List</option>
                    </select>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <Checkbox
                      checked={attachBCP}
                      onCheckedChange={(checked) => setAttachBCP(checked as boolean)}
                      id="attach-bcp"
                    />
                    <div>
                      <label htmlFor="attach-bcp" className="text-gray-900 cursor-pointer">
                        Attach this BCP as the default profile
                      </label>
                      <p className="text-gray-600">
                        New models created from these blueprints will be tagged with this Behavior Profile
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary Action */}
              <div className="sticky bottom-0 bg-white pt-6 border-t border-gray-200">
                <Button
                  onClick={handleCreate}
                  disabled={selectedBlueprints.length === 0 || isCreating}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 h-12"
                >
                  {isCreating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Target className="w-5 h-5 mr-2" />
                      Create {selectedBlueprints.length} {selectedBlueprints.length === 1 ? 'Item' : 'Items'} in Builder
                    </>
                  )}
                </Button>
                <p className="text-center text-gray-600 mt-3">
                  We'll create these as draft models/segments in Builder, tagged with this Behavior Profile
                </p>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
