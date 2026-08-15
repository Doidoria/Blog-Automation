"use client";
import { useState, useEffect } from "react";
import { GeneratedPost } from "../utils/templates";
import { Copy, Highlighter, CheckCircle2, PenTool, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

export default function BlogPreview({ 
  generatedPost, 
  historyHtml, 
  keyword 
}: { 
  generatedPost?: GeneratedPost | null, 
  historyHtml?: string, 
  keyword?: string 
}) {
  const [isCopied, setIsCopied] = useState(false);
  const [selectedTitleIdx, setSelectedTitleIdx] = useState(0);
  const [isHighlight, setIsHighlight] = useState(false);

  useEffect(() => {
    setIsCopied(false);
    setSelectedTitleIdx(0);
  }, [generatedPost, historyHtml]);

  const finalHtml = historyHtml ? historyHtml : (generatedPost ? generatedPost.titles[selectedTitleIdx] + generatedPost.bodyHtml : "");

  let displayHtml = finalHtml;
  if (isHighlight && keyword && displayHtml) {
    const safeKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?![^<]*>)(${safeKeyword})`, 'gi'); 
    displayHtml = displayHtml.replace(regex, '<mark style="background-color: #fef08a; padding: 2px 4px; border-radius: 4px; font-weight: bold; color: #854d0e;">$1</mark>');
  }

  const handleCopy = async () => {
    if (!finalHtml) return;
    try {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = finalHtml;
      
      const clipboardItem = new ClipboardItem({
        "text/html": new Blob([finalHtml], { type: "text/html" }),
        "text/plain": new Blob([tempDiv.innerText], { type: "text/plain" }),
      });
      await navigator.clipboard.write([clipboardItem]);
      setIsCopied(true);
      toast.success("복사 완료! 블로그에 붙여넣기 하세요.", {
        style: { borderRadius: '12px', background: '#333', color: '#fff' }
      });
    } catch (err) {
      toast.error("복사에 실패했습니다. 권한을 확인해 주세요.");
    }
  };

  const getSeoData = () => {
    if (!finalHtml) return { charCount: 0, keywordCount: 0 };
    const rawText = finalHtml.replace(/<[^>]*>?/gm, '');
    const charCount = rawText.replace(/\s/g, '').length;
    let keywordCount = 0;
    if (keyword) {
      const safeKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = rawText.match(new RegExp(safeKeyword, 'gi'));
      keywordCount = matches ? matches.length : 0;
    }
    return { charCount, keywordCount };
  };

  const { charCount, keywordCount } = getSeoData();

  return (
    <div className="flex flex-col h-full bg-white p-5 rounded-2xl border border-gray-100 shadow-sm sticky top-8">
      <div className="flex justify-between items-end mb-4 border-b pb-3">
        <h3 className="text-base font-bold text-gray-800">미리보기</h3>
        
        {finalHtml && (
          <div className="flex gap-2">
            <button onClick={() => setIsHighlight(!isHighlight)} className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-bold transition border ${isHighlight ? "bg-yellow-50 text-yellow-700 border-yellow-200" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>
              <Highlighter className="w-3 h-3" /> 키워드 체크
            </button>
            <button onClick={handleCopy} className={`flex items-center gap-1 text-xs px-4 py-1.5 rounded-lg font-bold transition shadow-sm ${isCopied ? "bg-gray-100 text-gray-600" : "bg-green-500 text-white hover:bg-green-600"}`}>
              {isCopied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {isCopied ? "복사 완료!" : "블로그 복사"}
            </button>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-h-[500px] max-h-[600px] overflow-y-auto pr-2 custom-scrollbar relative">
        {generatedPost && !historyHtml && (
          <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <p className="text-xs font-bold text-slate-500 mb-3 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-green-500" /> 가장 마음에 드는 제목을 선택하세요
            </p>
            <div className="flex flex-col gap-2">
              {generatedPost.titles.map((title, idx) => (
                <button key={idx} onClick={() => setSelectedTitleIdx(idx)} className={`text-left text-sm px-4 py-3 rounded-xl border transition-all ${selectedTitleIdx === idx ? "bg-white border-green-500 shadow-sm ring-1 ring-green-500 font-bold text-gray-800" : "bg-transparent border-slate-200 text-gray-600 hover:bg-white"}`}>
                  {title.replace(/<\/?[^>]+(>|$)/g, "")}
                </button>
              ))}
            </div>
          </div>
        )}

        {finalHtml ? (
          <div className="prose prose-sm max-w-none text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: displayHtml }} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-3 pt-20">
            <PenTool className="w-12 h-12 text-gray-200" />
            <p className="text-sm font-medium">좌측 폼을 작성하고 생성 버튼을 눌러주세요</p>
          </div>
        )}
      </div>

      {finalHtml && (
        <div className="mt-4 bg-emerald-50 border border-emerald-100 rounded-xl p-4">
          <h4 className="text-xs font-bold text-emerald-800 mb-3 flex items-center gap-1">
            <Sparkles className="w-4 h-4" /> SEO 최적화 지수
          </h4>
          <div className="flex flex-col gap-2 text-sm text-gray-700">
            <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-emerald-50 shadow-sm">
              <span className="text-xs font-medium text-gray-500">글자 수 <span className="text-[10px]">(권장 1,000자)</span></span>
              <strong className={`text-sm ${charCount >= 1000 ? "text-emerald-600" : "text-rose-500"}`}>{charCount.toLocaleString()}자</strong>
            </div>
            <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-emerald-50 shadow-sm">
              <span className="text-xs font-medium text-gray-500">키워드 반복 <span className="text-[10px]">(권장 3~7회)</span></span>
              <strong className={`text-sm ${keywordCount >= 3 && keywordCount <= 7 ? "text-emerald-600" : (keywordCount > 7 ? "text-amber-500" : "text-rose-500")}`}>{keywordCount}회</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}