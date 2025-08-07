import React from 'react';
import { Match } from '@/definitions/ipl';
import { formatDate, formatTime } from '@/utils/dummyData';
import { MapPin, Clock, Radio } from 'lucide-react';

interface LiveMatchProps {
  match: Match | null;
  upcomingMatches: Match[];
}

const LiveMatch: React.FC<LiveMatchProps> = ({ match, upcomingMatches }) => {
  if (!match && upcomingMatches.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <div className="text-gray-500 mb-4">
          <Radio size={48} className="mx-auto mb-2 opacity-50" />
          <h3 className="text-xl font-semibold">No Matches Available</h3>
          <p>Check back soon for upcoming matches!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Live Match */}
      {match && (
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="font-semibold text-sm uppercase tracking-wide">LIVE</span>
            </div>
            <div className="text-sm opacity-90">
              {match.liveScore?.currentInnings}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Home Team */}
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  {match.homeTeam.shortName}
                </span>
              </div>
              <h4 className="font-semibold text-lg">{match.homeTeam.name}</h4>
              {match.liveScore && (
                <div className="text-2xl font-bold mt-2">
                  {match.liveScore.homeTeamScore}
                </div>
              )}
            </div>

            {/* VS / Overs */}
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">VS</div>
              {match.liveScore && (
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-sm opacity-90">Overs</div>
                  <div className="text-xl font-bold">{match.liveScore.overs}</div>
                </div>
              )}
            </div>

            {/* Away Team */}
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  {match.awayTeam.shortName}
                </span>
              </div>
              <h4 className="font-semibold text-lg">{match.awayTeam.name}</h4>
              {match.liveScore && (
                <div className="text-2xl font-bold mt-2">
                  {match.liveScore.awayTeamScore}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/20">
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <MapPin size={16} />
                <span>{match.venue}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Matches */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Clock className="mr-2" size={20} />
          {match ? 'Next Matches' : 'Upcoming Matches'}
        </h3>
        <div className="space-y-4">
          {upcomingMatches.slice(0, match ? 3 : 5).map((upcomingMatch, index) => (
            <div
              key={upcomingMatch.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-700">
                        {upcomingMatch.homeTeam.shortName}
                      </span>
                    </div>
                    <span className="text-gray-400">vs</span>
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-700">
                        {upcomingMatch.awayTeam.shortName}
                      </span>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="text-sm font-medium text-gray-800">
                      {upcomingMatch.homeTeam.shortName} vs {upcomingMatch.awayTeam.shortName}
                    </div>
                    <div className="text-xs text-gray-500">{upcomingMatch.venue}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-800">
                    {formatDate(upcomingMatch.date)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatTime(upcomingMatch.time)}
                  </div>
                </div>
              </div>
              <div className="md:hidden mt-3 pt-3 border-t border-gray-100">
                <div className="text-sm text-gray-600">{upcomingMatch.venue}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveMatch;
