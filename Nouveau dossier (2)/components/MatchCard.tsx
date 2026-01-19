
import React from 'react';
import { Match } from '../types';

interface MatchCardProps {
  match: Match;
  onClick?: () => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onClick }) => {
  const scores = match.score.split(' - ');
  const homeScore = parseInt(scores[0]);
  const awayScore = parseInt(scores[1]);

  return (
    <div 
      onClick={onClick}
      className="bg-white p-4 flex items-center justify-between border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors cursor-pointer"
    >
      {/* Home Team */}
      <div className="flex-1 flex items-center justify-end gap-3 min-w-0">
        <span className="font-bold text-gray-800 text-sm truncate">{match.homeTeam.name}</span>
        <div className="w-10 h-10 shrink-0 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-1">
          <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-full h-full object-contain" />
        </div>
      </div>

      {/* Score Area */}
      <div className="flex flex-col items-center mx-4 min-w-[100px]">
        <span className="text-[10px] font-bold text-gray-400 mb-1 whitespace-nowrap">
          {match.status}
        </span>
        <div className="bg-[#f7f8fc] px-4 py-1.5 rounded-full shadow-inner flex items-center gap-3">
          <span className={`text-lg font-black ${homeScore > awayScore ? 'text-[#00a884]' : 'text-gray-800'}`}>
            {scores[0]}
          </span>
          <span className="text-gray-300 font-bold">-</span>
          <span className={`text-lg font-black ${awayScore > homeScore ? 'text-[#00a884]' : 'text-gray-800'}`}>
            {scores[1]}
          </span>
        </div>
      </div>

      {/* Away Team */}
      <div className="flex-1 flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 shrink-0 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-1">
          <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-full h-full object-contain" />
        </div>
        <span className="font-bold text-gray-800 text-sm truncate">{match.awayTeam.name}</span>
      </div>
    </div>
  );
};

export default MatchCard;
