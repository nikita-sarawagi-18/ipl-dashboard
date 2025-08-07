import React from 'react';
import { Trophy, Clock, Calendar } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'live', label: 'Live/Upcoming', icon: Clock },
    { id: 'table', label: 'Points Table', icon: Trophy },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
  ];

  return (
    <header className="bg-gradient-to-r from-ipl-blue to-ipl-orange text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            IPL 2024 Dashboard
          </h1>
          <p className="text-blue-100 text-sm md:text-base">
            Real-time Cricket Updates & Statistics
          </p>
        </div>
        
        <nav className="flex justify-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1 flex space-x-1">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`
                    flex items-center space-x-2 px-3 md:px-6 py-2 md:py-3 rounded-md transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-white text-ipl-blue font-semibold shadow-md'
                      : 'text-white hover:bg-white/20'
                    }
                  `}
                >
                  <IconComponent size={18} />
                  <span className="text-sm md:text-base">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
