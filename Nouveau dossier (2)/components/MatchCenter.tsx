
import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import MatchCard from './MatchCard';
import { League, Match } from '../types';

interface MatchCenterProps {
  leagues: League[] | null;
  isLoading?: boolean;
  onMatchClick?: (match: Match) => void;
}

const SkeletonLeague = () => (
  <div className="bg-white rounded-[1.5rem] shadow-sm overflow-hidden border border-gray-100 animate-pulse mb-4">
    <div className="bg-gray-100 px-4 py-3 h-12"></div>
    <div className="p-4 space-y-4">
      <div className="h-16 bg-gray-50 rounded-xl"></div>
      <div className="h-16 bg-gray-50 rounded-xl"></div>
    </div>
  </div>
);

const MatchCenter: React.FC<MatchCenterProps> = ({ leagues, isLoading, onMatchClick }) => {
  // إذا كانت البيانات قيد الجلب ولم تتوفر بيانات سابقة بعد، نعرض الهيكل الفارغ (Skeleton)
  if (isLoading || leagues === null) {
    return (
      <div className="flex flex-col gap-4 pb-20">
        <SkeletonLeague />
        <SkeletonLeague />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-300 pb-20">
      {leagues.length > 0 ? (
        leagues.map((league, idx) => (
          <div key={idx} className="bg-white rounded-[1.5rem] shadow-sm overflow-hidden border border-gray-100">
            {/* League Header */}
            <div className="bg-[#eaebf2] px-4 py-3 flex items-center justify-between">
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="w-6 h-6" />
              </button>
              
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-700 text-[13px]">{league.name}</span>
                {league.logo && <img src={league.logo} alt={league.name} className="w-6 h-6 object-contain" />}
              </div>
            </div>
            
            {/* Matches List */}
            <div className="flex flex-col">
              {league.matches.map(match => (
                <MatchCard key={match.id} match={match} onClick={() => onMatchClick?.(match)} />
              ))}
            </div>
          </div>
        ))
      ) : (
        /* رسالة عدم وجود مباريات مطابقة للشاشة المطلوبة */
        <div className="flex items-center justify-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm mx-auto w-full max-w-sm">
          <p className="font-bold text-gray-400 text-lg">لا توجد مباريات لهذا اليوم</p>
        </div>
      )}
    </div>
  );
};

export default MatchCenter;
