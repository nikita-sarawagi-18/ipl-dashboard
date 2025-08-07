import React, { useState } from 'react';
import { Match } from '@/definitions/ipl';
import { formatDate, formatTime } from '@/utils/dummyData';
import { Calendar, MapPin, Clock, CheckCircle, Play, Calendar as CalendarIcon } from 'lucide-react';

interface ScheduleProps {
  matches: Match[];
}

const Schedule: React.FC<ScheduleProps> = ({ matches }) => {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live' | 'completed'>('all');

  const filteredMatches = matches.filter(match => {
    if (filter === 'all') return true;
    return match.status === filter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'live':
        return <Play size={16} className="text-green-500" />;
      case 'completed':
        return <CheckCircle size={16} className="text-blue-500" />;
      default:
        return <Clock size={16} className="text-orange-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'live':
        return 'LIVE';
      case 'completed':
        return 'COMPLETED';
      default:
        return 'UPCOMING';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-orange-100 text-orange-800';
    }
  };

  const groupMatchesByDate = (matches: Match[]) => {
    const grouped: { [key: string]: Match[] } = {};
    matches.forEach(match => {
      if (!grouped[match.date]) {
        grouped[match.date] = [];
      }
      grouped[match.date].push(match);
    });
    return grouped;
  };

  const groupedMatches = groupMatchesByDate(filteredMatches);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-ipl-blue to-ipl-orange text-white p-6">
        <h3 className="text-xl font-bold flex items-center">
          <CalendarIcon className="mr-2" size={24} />
          Match Schedule
        </h3>
        <p className="text-blue-100 text-sm mt-1">
          Complete IPL 2024 fixture list
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            { key: 'all', label: 'All Matches' },
            { key: 'upcoming', label: 'Upcoming' },
            { key: 'live', label: 'Live' },
            { key: 'completed', label: 'Completed' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              className={`
                py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${filter === tab.key
                  ? 'border-ipl-blue text-ipl-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.label}
              <span className="ml-2 bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
                {tab.key === 'all' 
                  ? matches.length 
                  : matches.filter(m => m.status === tab.key).length
                }
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Matches List */}
      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
        {Object.keys(groupedMatches).length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Calendar size={48} className="mx-auto mb-4 opacity-50" />
            <p>No matches found for the selected filter.</p>
          </div>
        ) : (
          Object.entries(groupedMatches)
            .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
            .map(([date, dayMatches], dateIndex) => (
              <div key={date} className="animate-slide-up" style={{ animationDelay: `${dateIndex * 100}ms` }}>
                {/* Date Header */}
                <div className="bg-gray-50 px-6 py-3 border-b border-gray-100">
                  <h4 className="font-semibold text-gray-800 flex items-center">
                    <Calendar size={16} className="mr-2" />
                    {formatDate(date)}
                  </h4>
                </div>

                {/* Matches for this date */}
                {dayMatches.map((match, matchIndex) => (
                  <div
                    key={match.id}
                    className="p-6 hover:bg-gray-50 transition-colors animate-slide-up"
                    style={{ animationDelay: `${(dateIndex * dayMatches.length + matchIndex) * 50}ms` }}
                  >
                    {/* Desktop Layout */}
                    <div className="hidden md:flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div 
                              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-1"
                              style={{ backgroundColor: match.homeTeam.color }}
                            >
                              {match.homeTeam.shortName}
                            </div>
                            <div className="text-xs text-gray-500">{match.homeTeam.shortName}</div>
                          </div>
                          
                          <div className="text-center">
                            <div className="text-gray-400 font-semibold mb-1">VS</div>
                            {match.status === 'live' && match.liveScore && (
                              <div className="text-xs text-green-600 font-semibold">
                                {match.liveScore.overs} OV
                              </div>
                            )}
                          </div>
                          
                          <div className="text-center">
                            <div 
                              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-1"
                              style={{ backgroundColor: match.awayTeam.color }}
                            >
                              {match.awayTeam.shortName}
                            </div>
                            <div className="text-xs text-gray-500">{match.awayTeam.shortName}</div>
                          </div>
                        </div>

                        <div className="ml-6">
                          <div className="font-medium text-gray-800">
                            {match.homeTeam.name} vs {match.awayTeam.name}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center mt-1">
                            <MapPin size={14} className="mr-1" />
                            {match.venue}
                          </div>
                          {match.result && (
                            <div className="text-sm text-blue-600 font-medium mt-1">
                              {match.result}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center justify-end mb-2">
                          {getStatusIcon(match.status)}
                          <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(match.status)}`}>
                            {getStatusText(match.status)}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {formatTime(match.time)}
                        </div>
                        {match.status === 'live' && match.liveScore && (
                          <div className="text-xs text-green-600 font-semibold mt-1">
                            {match.liveScore.homeTeamScore} | {match.liveScore.awayTeamScore}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Mobile Layout */}
                    <div className="md:hidden">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                            style={{ backgroundColor: match.homeTeam.color }}
                          >
                            {match.homeTeam.shortName}
                          </div>
                          <span className="text-gray-400 text-sm">vs</span>
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                            style={{ backgroundColor: match.awayTeam.color }}
                          >
                            {match.awayTeam.shortName}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center justify-end mb-1">
                            {getStatusIcon(match.status)}
                            <span className={`ml-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(match.status)}`}>
                              {getStatusText(match.status)}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600">
                            {formatTime(match.time)}
                          </div>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600 mb-2">
                        <div className="font-medium">
                          {match.homeTeam.shortName} vs {match.awayTeam.shortName}
                        </div>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <MapPin size={12} className="mr-1" />
                          {match.venue}
                        </div>
                      </div>

                      {match.result && (
                        <div className="text-sm text-blue-600 font-medium">
                          {match.result}
                        </div>
                      )}

                      {match.status === 'live' && match.liveScore && (
                        <div className="bg-green-50 rounded-lg p-2 mt-2">
                          <div className="text-xs text-green-700 font-semibold">
                            {match.liveScore.homeTeamScore} | {match.liveScore.awayTeamScore}
                          </div>
                          <div className="text-xs text-green-600">
                            {match.liveScore.overs} overs • {match.liveScore.currentInnings}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default Schedule;
