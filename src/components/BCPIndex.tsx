import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Plus, MoreVertical, Brain, Users, Target, TrendingUp, Clock, User } from 'lucide-react';
import { BCP } from '../App';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';

interface BCPIndexProps {
  bcps: BCP[];
  onCreateNew: () => void;
  onViewBCP: (id: string) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
}

export function BCPIndex({ bcps, onCreateNew, onViewBCP, onDuplicate, onArchive }: BCPIndexProps) {
  const outcomeColors: Record<string, string> = {
    'Retention': 'bg-green-100 text-green-700 border-green-200',
    'Recurring': 'bg-blue-100 text-blue-700 border-blue-200',
    'Acquisition': 'bg-purple-100 text-purple-700 border-purple-200'
  };

  // Helper to extract key behavioral traits from BCP data
  const getBehavioralTraits = (bcp: BCP): string[] => {
    const traits: string[] = [];
    const behaviors = bcp.behaviorData.selectedBehaviors;
    
    // Map behavior IDs to readable labels (showing top 3)
    const traitMap: Record<string, string> = {
      'impact': 'Impact-driven',
      'belonging': 'Community belonging',
      'price': 'Price-sensitive',
      'urgency': 'Urgency-responsive',
      'impulsive': 'Impulsive',
      'analytical': 'Analytical',
      'hope': 'Hope-oriented',
      'early-adopter': 'Early adopter',
      'status': 'Status-seeking',
      'social': 'Social momentum'
    };
    
    behaviors.slice(0, 3).forEach(id => {
      if (traitMap[id]) {
        traits.push(traitMap[id]);
      }
    });
    
    return traits;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-12 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-indigo-600" />
              </div>
              <h1 className="text-gray-900">Behavior Profiles</h1>
            </div>
            <p className="text-gray-600">
              Define how your audiences think and decide. Use these profiles to create models and segments in Builder.
            </p>
          </div>
          <Button onClick={onCreateNew} className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" />
            New Behavior Profile
          </Button>
        </div>

        {bcps.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center"
          >
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="mb-2 text-gray-900">No Behavior Profiles yet</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              Create a behavioral ICP for your key audiences, then use it to seed models in Builder and lenses in Workshop.
            </p>
            <Button onClick={onCreateNew} className="bg-indigo-600 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-2" />
              Create Behavior Profile
            </Button>
          </motion.div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Behavior Profile</th>
                  <th className="px-6 py-3 text-left text-gray-700">Linked Audience</th>
                  <th className="px-6 py-3 text-left text-gray-700">Primary Outcome</th>
                  <th className="px-6 py-3 text-left text-gray-700">Status</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {bcps.map((bcp, index) => {
                  const traits = getBehavioralTraits(bcp);
                  return (
                    <motion.tr
                      key={bcp.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => onViewBCP(bcp.id)}
                      className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Brain className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div>
                            <div className="text-gray-900 mb-1">{bcp.name}</div>
                            {traits.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {traits.map((trait, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs">
                                    {trait}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {bcp.linkedAudiences.length > 0 ? (
                          <Badge variant="secondary">
                            {bcp.linkedAudiences[0]}
                          </Badge>
                        ) : (
                          <span className="text-gray-400">None</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={outcomeColors[bcp.primaryOutcome] || 'bg-gray-100 text-gray-700'}>
                          {bcp.primaryOutcome}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={bcp.status === 'active' ? 'default' : 'outline'} className={bcp.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}>
                          {bcp.status === 'active' ? 'Active' : 'Draft'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreVertical className="w-4 h-4 text-gray-600" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e) => {
                              e.stopPropagation();
                              onViewBCP(bcp.id);
                            }}>
                              Edit profile
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => {
                              e.stopPropagation();
                              onDuplicate(bcp.id);
                            }}>
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                onArchive(bcp.id);
                              }}
                              className="text-red-600"
                            >
                              Archive
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}