"use client";
import { HistoryItem } from "../utils/templates";
import { useMemo } from "react";

export default function HistoryModal({ 
  history, 
  onClose, 
  onLoad 
}: { 
  history: HistoryItem[], 
  onClose: () => void, 
  onLoad: (html: string) => void 
}) {
  
  // 🔴 신규 추가: 잔디 심기용 데이터 가공 (최근 14일 기준)
  const { trackerDays, totalPosts } = useMemo(() => {
    const counts: Record<string, number> = {};
    
    // 날짜별 포스팅 카운트 (ko-KR 기준 "YYYY. MM. DD." 형태 파싱)
    history.forEach(item => {
      // 시간(오전/오후)을 제외하고 날짜 부분만 추출합니다.
      const dateOnly = item.date.split("오")[0].trim(); 
      counts[dateOnly] = (counts[dateOnly] || 0) + 1;
    });

    const today = new Date();
    const days = [];
    
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateString = d.toLocaleDateString("ko-KR").trim(); 
      
      days.push({
        date: dateString,
        count: counts[dateString] || 0,
        shortDate: `${d.getMonth() + 1}/${d.getDate()}`
      });
    }
    
    return { trackerDays: days, totalPosts: history.length };
  }, [history]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl">✕</button>
        <h3 className="text-xl font-bold mb-4 border-b pb-2">📚 내 포스팅 히스토리</h3>

        {/* 🔴 신규 추가: 포스팅 잔디 심기 트래커 UI */}
        <div className="mb-6 bg-gray-50 rounded-lg p-5 border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-bold text-gray-700 text-sm">🌱 나의 포스팅 잔디 (최근 14일)</h4>
            <span className="text-xs text-gray-500 font-bold bg-white px-2 py-1 rounded border">누적 {totalPosts}건</span>
          </div>
          
          <div className="flex justify-between items-end gap-1">
            {trackerDays.map((day, idx) => {
              // 포스팅 개수에 따라 잔디 색상 진하기 변경
              let bgColor = "bg-gray-200"; // 0건
              if (day.count === 1) bgColor = "bg-green-300";
              else if (day.count === 2) bgColor = "bg-green-500";
              else if (day.count >= 3) bgColor = "bg-green-700";

              return (
                <div key={idx} className="flex flex-col items-center gap-1 group relative">
                  {/* 마우스 호버 시 보여줄 툴팁 */}
                  <div className="absolute -top-8 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none z-10">
                    {day.date} ({day.count}건)
                  </div>
                  <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-md ${bgColor} transition-colors border border-black/5`}></div>
                  <span className="text-[10px] text-gray-400 mt-1">{day.shortDate}</span>
                </div>
              );
            })}
          </div>
          
          <div className="mt-4 flex justify-end items-center gap-2 text-xs text-gray-500">
            <span>0건</span>
            <div className="w-3 h-3 bg-gray-200 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-300 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-700 rounded-sm"></div>
            <span>3건+</span>
          </div>
        </div>
        
        {/* 기존 히스토리 리스트 */}
        {history.length === 0 ? (
          <p className="text-gray-500 text-center py-8">아직 저장된 포스팅이 없습니다.</p>
        ) : (
          <ul className="space-y-3">
            {history.map(item => (
              <li key={item.id} className="border p-4 rounded-lg flex justify-between items-center hover:bg-gray-50 transition shadow-sm bg-white">
                <div>
                  <p className="font-bold text-lg text-gray-800">{item.restaurantName} <span className="text-sm font-normal text-gray-500 ml-2">포스팅</span></p>
                  <p className="text-xs text-gray-400 mt-1">{item.date}</p>
                </div>
                <button 
                  onClick={() => onLoad(item.html)} 
                  className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold hover:bg-green-200 transition"
                >
                  불러오기
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}