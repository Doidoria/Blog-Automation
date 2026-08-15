"use client";
import { useState, useEffect } from "react";
import { BlogData, HistoryItem, GeneratedPost, generateBlogPost } from "./utils/templates";
import BlogForm from "./components/BlogForm";
import BlogPreview from "./components/BlogPreview";
import HistoryModal from "./components/HistoryModal";
import { Toaster } from "react-hot-toast";
import { Save, UploadCloud, History, Sparkles } from "lucide-react";

export default function BlogAutomator() {
  const [formData, setFormData] = useState<BlogData>({
    restaurantName: "", address: "", menuInfo: "", userMemo: "", tone: "friendly", images: [],
    weather: "sunny", companion: "couple", purpose: "데이트", vibe: "가성비"
  });
  
  const [generatedPost, setGeneratedPost] = useState<GeneratedPost | null>(null);
  const [historyHtml, setHistoryHtml] = useState<string>("");
  
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem("blogFormData");
    if (savedData) setFormData({ ...JSON.parse(savedData), images: [] });
    const savedHistory = localStorage.getItem("blogHistory");
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  const handleGenerate = () => {
    if (!formData.restaurantName || !formData.address || !formData.menuInfo || !formData.userMemo) {
      alert("모든 항목을 입력해 주세요! 🥺");
      return;
    }
    const result = generateBlogPost(formData); // [cite: 1334]
    setGeneratedPost(result); // [cite: 1334]
    setHistoryHtml(""); // [cite: 1334]

    const combinedHtml = result.titles[0] + result.bodyHtml; // [cite: 1335]
    const newItem: HistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleString("ko-KR"),
      restaurantName: formData.restaurantName,
      html: combinedHtml,
    }; // [cite: 1336]
    const updatedHistory = [newItem, ...history].slice(0, 10); // [cite: 1337]
    setHistory(updatedHistory); // [cite: 1337]
    localStorage.setItem("blogHistory", JSON.stringify(updatedHistory)); // [cite: 1337]
  };

  const handleExportData = () => {
    const backupData = {
      blogFormData: localStorage.getItem("blogFormData"), // [cite: 1338]
      blogHistory: localStorage.getItem("blogHistory") // [cite: 1338]
    };
    const blob = new Blob([JSON.stringify(backupData)], { type: "application/json" }); // [cite: 1339]
    const url = URL.createObjectURL(blob); // [cite: 1339]
    const a = document.createElement("a"); // [cite: 1339]
    a.href = url; // [cite: 1339]
    a.download = `blog_backup_${new Date().toISOString().slice(0, 10)}.json`; // [cite: 1340]
    a.click(); // [cite: 1340]
    URL.revokeObjectURL(url); // [cite: 1340]
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; // [cite: 1340]
    if (!file) return; // [cite: 1341]
    const reader = new FileReader(); // [cite: 1341]
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string); // [cite: 1341]
        if (parsed.blogFormData) localStorage.setItem("blogFormData", parsed.blogFormData); // [cite: 1342]
        if (parsed.blogHistory) localStorage.setItem("blogHistory", parsed.blogHistory); // [cite: 1342]
        alert("데이터가 성공적으로 복구되었습니다! 새로고침합니다."); // [cite: 1342]
        window.location.reload(); // [cite: 1342]
      } catch (error) { // [cite: 1343]
        alert("유효하지 않은 백업 파일입니다. 🥲"); // [cite: 1343]
      } // [cite: 1344]
    };
    reader.readAsText(file); // [cite: 1344]
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans selection:bg-green-100">
      {/* 🔴 신규 추가: 세련된 토스트 알림을 위한 Toaster */}
      <Toaster position="top-center" /> 

      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* --- 헤더 --- */}
        <header className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-200">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">네이버 찐블로거 자동화 툴</h1>
              <p className="text-sm text-slate-500 font-medium mt-0.5">상위 1% 파워블로거의 감성을 클릭 한 번으로 복제하세요</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <label className="bg-slate-50 text-slate-600 font-bold px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition cursor-pointer text-sm flex items-center gap-2">
              <UploadCloud className="w-4 h-4" /> 복구
              <input type="file" accept=".json" className="hidden" onChange={handleImportData} />
            </label>
            <button onClick={handleExportData} className="bg-slate-50 text-slate-600 font-bold px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition text-sm flex items-center gap-2">
              <Save className="w-4 h-4" /> 백업
            </button>
            <button onClick={() => setIsHistoryOpen(true)} className="bg-green-50 text-green-600 font-bold px-4 py-2.5 rounded-xl border border-green-100 hover:bg-green-100 transition text-sm flex items-center gap-2">
              <History className="w-4 h-4" /> 히스토리
            </button>
          </div>
        </header>

        {/* --- 메인 컨텐츠 영역 (그리드 정렬 수정) --- */}
        <main className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6 items-start">
          <BlogForm formData={formData} setFormData={setFormData} onGenerate={handleGenerate} />
          
          <BlogPreview 
            generatedPost={generatedPost} 
            historyHtml={historyHtml} 
            keyword={formData.restaurantName} 
          />
        </main>

        {isHistoryOpen && (
          <HistoryModal 
            history={history} 
            onClose={() => setIsHistoryOpen(false)} 
            onLoad={(html) => {
              setHistoryHtml(html);
              setGeneratedPost(null);
              setIsHistoryOpen(false);
            }} 
          />
        )}

      </div>
    </div>
  );
}