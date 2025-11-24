import { Brain, LayoutDashboard, Target, Network, Settings } from 'lucide-react';

interface AppNavigationProps {
  currentView: string;
}

export function AppNavigation({ currentView }: AppNavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bcps', label: 'Behavior Profiles', icon: Brain },
    { id: 'builder', label: 'Builder', icon: Target },
    { id: 'workshop', label: 'Workshop', icon: Network },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-900">Moonbrush</span>
            </div>

            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    className={`
                      px-4 py-2 rounded-lg flex items-center gap-2 transition-colors
                      ${isActive
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-600">SC</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
