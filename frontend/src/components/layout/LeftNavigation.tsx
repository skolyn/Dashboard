import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  BarChart3, 
  Archive, 
  Users, 
  Settings 
} from 'lucide-react';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '../ui/tooltip';

interface NavigationItem {
  id: string;
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  active?: boolean;
}

const navigationItems: NavigationItem[] = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', active: true },
  { id: 'search', icon: Search, label: 'Advanced Search' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'archive', icon: Archive, label: 'Study Archive' },
  { id: 'team', icon: Users, label: 'Team Management' },
  { id: 'settings', icon: Settings, label: 'System Settings' }
];

const LeftNavigation: React.FC = () => {
  return (
    <div className="w-20 bg-gray-900 flex flex-col items-center py-6">
      <TooltipProvider>
        <div className="space-y-4">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    className={`
                      w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-200
                      ${item.active 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }
                    `}
                  >
                    <Icon size={24} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="ml-2">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
};

export default LeftNavigation;