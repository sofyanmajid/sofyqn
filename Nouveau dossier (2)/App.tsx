
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import MatchCenter from './components/MatchCenter';
import BottomNav from './components/BottomNav';
import MatchDetails from './components/MatchDetails';
import { MOCK_LEAGUES } from './constants';
import { Match, DailyMatches } from './types';
import { GoogleGenAI } from "@google/genai";

const CACHE_KEY = 'yalla_shoot_cache_v7';

const App: React.FC = () => {
  const [dailyData, setDailyData] = useState<DailyMatches>(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        return parsed.data || {};
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isSyncing, setIsSyncing] = useState(false);
  
  const fetchedDates = useRef<Set<string>>(new Set(Object.keys(dailyData)));

  const fetchMatchesForDates = useCallback(async (dates: string[]) => {
    const datesToFetch = dates.filter(d => !fetchedDates.current.has(d));
    if (datesToFetch.length === 0) return;
    
    datesToFetch.forEach(d => fetchedDates.current.add(d));
    setIsSyncing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: `قم بالبحث عن مباريات كرة القدم الحقيقية للتواريخ التالية: ${datesToFetch.join(', ')}. 
        أريد النتائج بتنسيق JSON حصرياً.
        الهيكل المطلوب ككائن (Object): { "YYYY-MM-DD": [ { "name": "اسم الدوري", "logo": "...", "matches": [...] } ] }
        تأكد من جلب الدوريات الكبرى (إنجليزي، إسباني، إيطالي، ألماني، دوري الأبطال، والدوريات العربية).
        استخدم اللغة العربية فقط.`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
        },
      });

      const newDataForDates = JSON.parse(response.text);
      if (newDataForDates && typeof newDataForDates === 'object') {
        setDailyData(prev => {
          const updated = { ...prev, ...newDataForDates };
          localStorage.setItem(CACHE_KEY, JSON.stringify({
            data: updated,
            timestamp: Date.now()
          }));
          return updated;
        });
      }
    } catch (error) {
      console.error(`Error fetching:`, error);
      datesToFetch.forEach(d => fetchedDates.current.delete(d));
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // الجلب المسبق للأيام المحيطة فور التشغيل
  useEffect(() => {
    const today = new Date();
    const datesToPreload = [];
    for (let i = -2; i <= 7; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      datesToPreload.push(d.toISOString().split('T')[0]);
    }
    fetchMatchesForDates(datesToPreload);
  }, [fetchMatchesForDates]);

  // تحديث عند تغيير التاريخ إذا لم تتوفر بيانات
  useEffect(() => {
    if (!dailyData[selectedDate]) {
      fetchMatchesForDates([selectedDate]);
    }
  }, [selectedDate, dailyData, fetchMatchesForDates]);

  // تحديد ما سيتم عرضه: البيانات المخزنة أولاً، وإلا حالة "تحميل"
  const displayLeagues = dailyData[selectedDate] || null;

  return (
    <div className="min-h-screen bg-[#f7f8fc] font-['Cairo'] relative overflow-x-hidden">
      {selectedMatch && (
        <MatchDetails match={selectedMatch} onBack={() => setSelectedMatch(null)} />
      )}
      
      <Header selectedDate={selectedDate} onDateChange={setSelectedDate} />
      
      {isSyncing && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40">
           <div className="bg-white/90 backdrop-blur shadow-lg border border-gray-100 px-4 py-1.5 rounded-full flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00a884] rounded-full animate-pulse"></div>
              <span className="text-[11px] font-bold text-[#00a884]">تحديث تلقائي...</span>
           </div>
        </div>
      )}

      <main className="max-w-xl mx-auto px-4 py-4 mb-28">
        <div key={selectedDate} className="animate-in fade-in duration-200">
          <MatchCenter 
            leagues={displayLeagues} 
            isLoading={!displayLeagues && isSyncing}
            onMatchClick={setSelectedMatch} 
          />
        </div>
      </main>

      {!selectedMatch && <BottomNav />}
    </div>
  );
};

export default App;
