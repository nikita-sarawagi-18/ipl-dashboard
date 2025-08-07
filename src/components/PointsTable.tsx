import React from 'react';
import { PointsTable as PointsTableType } from '@/definitions/ipl';
import { Trophy, TrendingUp, TrendingDown } from 'lucide-react';

interface PointsTableProps {
  pointsTable: PointsTableType;
}

const PointsTable: React.FC<PointsTableProps> = ({ pointsTable }) => {
  const getPositionColor = (position: number) => {
    if (position <= 4) return 'text-green-600 bg-green-50';
    if (position <= 6) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getPositionIcon = (position: number) => {
    if (position <= 4) return <TrendingUp size={16} className="text-green-600" />;
    if (position <= 6) return <TrendingUp size={16} className="text-yellow-600" />;
    return <TrendingDown size={16} className="text-red-600" />;
  };

  const formatRecentForm = (recent: string[]) => {
    return recent.map((result, index) => (
      <span
        key={index}
        className={`
          inline-block w-6 h-6 rounded-full text-xs font-bold text-white text-center leading-6 mx-0.5
          ${result === 'W' ? 'bg-green-500' : result === 'L' ? 'bg-red-500' : 'bg-gray-400'}
        `}
      >
        {result}
      </span>
    ));
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-ipl-blue to-ipl-orange text-white p-6">
        <h3 className="text-xl font-bold flex items-center">
          <Trophy className="mr-2" size={24} />
          IPL 2024 Points Table
        </h3>
        <p className="text-blue-100 text-sm mt-1">
          Last updated: {new Date(pointsTable.lastUpdated).toLocaleString()}
        </p>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Position
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Team
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                P
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                W
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                L
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                NRR
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pts
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Recent
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {pointsTable.entries.map((entry, index) => (
              <tr
                key={entry.team.id}
                className={`hover:bg-gray-50 transition-colors animate-slide-up`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className={`
                      inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold
                      ${getPositionColor(entry.position)}
                    `}>
                      {entry.position}
                    </span>
                    <div className="ml-2">
                      {getPositionIcon(entry.position)}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div 
                        className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: entry.team.color }}
                      >
                        {entry.team.shortName}
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {entry.team.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                  {entry.played}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-green-600 font-semibold">
                  {entry.won}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-red-600 font-semibold">
                  {entry.lost}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                  <span className={entry.netRunRate >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {entry.netRunRate > 0 ? '+' : ''}{entry.netRunRate}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-bold text-ipl-blue">
                  {entry.points}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex justify-center">
                    {formatRecentForm(entry.recent)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-gray-200">
        {pointsTable.entries.map((entry, index) => (
          <div
            key={entry.team.id}
            className={`p-4 animate-slide-up`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <span className={`
                  inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold
                  ${getPositionColor(entry.position)}
                `}>
                  {entry.position}
                </span>
                <div 
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: entry.team.color }}
                >
                  {entry.team.shortName}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {entry.team.shortName}
                  </div>
                  <div className="text-xs text-gray-500">
                    {entry.team.name}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-ipl-blue">{entry.points}</div>
                <div className="text-xs text-gray-500">Points</div>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 text-center text-sm">
              <div>
                <div className="text-gray-500">P</div>
                <div className="font-medium">{entry.played}</div>
              </div>
              <div>
                <div className="text-gray-500">W</div>
                <div className="font-medium text-green-600">{entry.won}</div>
              </div>
              <div>
                <div className="text-gray-500">L</div>
                <div className="font-medium text-red-600">{entry.lost}</div>
              </div>
              <div>
                <div className="text-gray-500">NRR</div>
                <div className={`font-medium ${entry.netRunRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {entry.netRunRate > 0 ? '+' : ''}{entry.netRunRate}
                </div>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="text-xs text-gray-500 mb-1">Recent Form</div>
              <div className="flex">
                {formatRecentForm(entry.recent)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 px-6 py-3">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <span className="w-3 h-3 bg-green-50 border border-green-200 rounded mr-1"></span>
              Qualified (Top 4)
            </span>
            <span className="flex items-center">
              <span className="w-3 h-3 bg-yellow-50 border border-yellow-200 rounded mr-1"></span>
              Eliminators (5-6)
            </span>
            <span className="flex items-center">
              <span className="w-3 h-3 bg-red-50 border border-red-200 rounded mr-1"></span>
              Eliminated (7-10)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PointsTable;
