
import React from 'react';
import { Search, Filter, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeaderProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const Header: React.FC<HeaderProps> = ({ selectedDate, onDateChange }) => {
  const formatDateLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('ar-EG', options);
  };

  const getDayLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    return `مباريات ${new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(date)}`;
  };

  const shiftDate = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    onDateChange(d.toISOString().split('T')[0]);
  };

  return (
    <div className="bg-[#f7f8fc] px-4 pt-4 pb-2 sticky top-0 z-50">
      {/* Top Logo and Title Row */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col items-end">
          <h2 className="text-[#00a884] font-black text-xl leading-none">
            {getDayLabel(selectedDate)}
          </h2>
        </div>
        <div className="flex items-center gap-1">
           <div className="flex flex-col items-center">
              <div className="w-10 h-3 flex gap-1 justify-end">
                <div className="w-4 h-1.5 bg-[#00a884] rounded-full transform -skew-x-12"></div>
                <div className="w-2 h-1.5 bg-[#00a884] rounded-full transform -skew-x-12"></div>
              </div>
              <div className="text-gray-900 font-black text-3xl leading-none tracking-tighter">
                <span className="inline-block transform -skew-x-12">A</span>
              </div>
           </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm py-2">
        <div className="flex items-center gap-5">
          <button className="text-gray-800 hover:text-[#00a884] transition-colors">
            <Search className="w-6 h-6 stroke-[2.5]" />
          </button>
          <button className="text-gray-800 hover:text-[#00a884] transition-colors">
            <Filter className="w-6 h-6 stroke-[2.5]" />
          </button>
          <button className="text-gray-800 hover:text-[#00a884] transition-colors">
            <Calendar className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-gray-800">
          <button onClick={() => shiftDate(-1)} className="hover:text-[#00a884]">
            <ChevronRight className="w-5 h-5 stroke-[3]" />
          </button>
          <span className="font-bold text-[15px]">{formatDateLabel(selectedDate)}</span>
          <button onClick={() => shiftDate(1)} className="hover:text-[#00a884]">
            <ChevronLeft className="w-5 h-5 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
