"use client";

import DaumPostcode from "react-daum-postcode";
import { useState, useEffect, useRef } from "react";
import { BlogData, generateBlogPost } from "./utils/templates";

// --- 1) 입력 폼 컴포넌트 ---
function BlogForm({ formData, setFormData, onGenerate }: { 
  formData: BlogData, 
  setFormData: (data: BlogData) => void, 
  onGenerate: () => void 
}) {
  const [isPostcodeOpen, setIsPostcodeOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);
    
    const { images, ...dataToSave } = newData;
    localStorage.setItem("blogFormData", JSON.stringify(dataToSave));
  };

  // 이미지 파일 업로드 핸들러
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const promises = files.map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then((base64Images) => {
      setFormData({ ...formData, images: [...(formData.images || []), ...base64Images] });
    });
  };

  // 업로드된 이미지 삭제 핸들러
  const removeImage = (index: number) => {
    const newImages = [...(formData.images || [])];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  // 주소 검색 완료 핸들러
  const handleAddressComplete = (data: any) => {
    let fullAddress = data.address;
    let extraAddress = '';

    if (data.addressType === 'R') {
      if (data.bname !== '') extraAddress += data.bname;
      if (data.buildingName !== '') extraAddress += extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName;
      fullAddress += extraAddress !== '' ? ` (${extraAddress})` : '';
    }

    const newData = { ...formData, address: fullAddress };
    setFormData(newData);
    localStorage.setItem("blogFormData", JSON.stringify(newData));
    setIsPostcodeOpen(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">🎭 블로그 문체 (말투) 선택</label>
        <select 
          name="tone" 
          value={formData.tone || "friendly"} 
          onChange={handleChange}
          className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none bg-white cursor-pointer font-medium"
        >
          <option value="friendly">😊 다정한 이웃 소통체</option>
          <option value="mz">🔥 호들갑 떠는 MZ 스타일</option>
          <option value="pro">✒️ 차분하고 전문적인 미식가</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">식당 이름</label>
        <input 
          type="text" 
          name="restaurantName" 
          value={formData.restaurantName || ""} 
          onChange={handleChange} 
          placeholder="예: 연돈" 
          className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none" 
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">상세 주소</label>
        <div className="flex gap-2 mb-2">
          <input 
            type="text" 
            name="address" 
            value={formData.address || ""} 
            onChange={handleChange} 
            placeholder="주소 검색을 눌러주세요" 
            className="flex-1 border rounded-lg p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none bg-gray-50"
            readOnly
          />
          <button 
            onClick={() => setIsPostcodeOpen(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition font-medium"
          >
            🔍 주소 검색
          </button>
        </div>
        
        {/* 주소가 있을 때만 지도 버튼 표시 */}
        {formData.address && (
          <div className="flex gap-2 mt-2">
            <a 
              href={`https://map.naver.com/v5/search/${encodeURIComponent(formData.address)}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 text-center bg-[#03C75A] text-white text-sm font-bold py-2 rounded-lg hover:bg-[#02b350] transition"
            >
              🟢 네이버맵 확인
            </a>
            <a 
              href={`https://map.kakao.com/link/search/${encodeURIComponent(formData.address)}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 text-center bg-[#FEE500] text-[#191919] text-sm font-bold py-2 rounded-lg hover:bg-[#ebd300] transition"
            >
              🟡 카카오맵 확인
            </a>
          </div>
        )}
      </div>

      {/* 우편번호 검색 팝업 (오버레이) */}
      {isPostcodeOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-4 rounded-xl shadow-xl w-full max-w-md relative">
            <button 
              onClick={() => setIsPostcodeOpen(false)}
              className="absolute top-2 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold mb-4 mt-2">주소 검색</h3>
            <DaumPostcode onComplete={handleAddressComplete} autoClose />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">대표 메뉴 및 가격</label>
        <input 
          type="text" 
          name="menuInfo" 
          value={formData.menuInfo || ""} 
          onChange={handleChange} 
          placeholder="예: 등심돈까스 11,000원" 
          className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none" 
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">방문자 메모 (한 줄 평)</label>
        <textarea 
          name="userMemo" 
          value={formData.userMemo || ""} 
          onChange={handleChange} 
          placeholder="예: 튀김옷이 바삭하고 고기가 입에서 녹음" 
          rows={3} 
          className="w-full border rounded-lg p-2.5 resize-none focus:ring-2 focus:ring-green-400 focus:outline-none"
        ></textarea>
      </div>

      {/* 방문자 메모 아래에 이미지 업로드 UI */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">📸 포스팅 사진 업로드 (여러 장 선택 가능)</label>
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          onChange={handleImageUpload}
          className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none bg-white cursor-pointer text-sm"
        />
        {/* 업로드된 이미지 미리보기 썸네일 */}
        {formData.images && formData.images.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {formData.images.map((img, idx) => (
              <div key={idx} className="relative w-16 h-16 rounded-md overflow-hidden border border-gray-200">
                <img src={img} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                <button 
                  onClick={() => removeImage(idx)}
                  className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center opacity-80 hover:opacity-100"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button 
        onClick={onGenerate} 
        className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition shadow-md"
      >
        🎲 포스팅 생성하기 (10만 가지 랜덤 조합)
      </button>
    </div>
  );
}

// --- 2) 미리보기 및 복사 컴포넌트 ---
function BlogPreview({ html, keyword }: { html: string, keyword?: string }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [isCopied, setIsCopied] = useState(false);

  // 새로운 HTML이 생성될 때마다 복사 완료 버튼 상태를 초기화
  useEffect(() => {
    if (html) setIsCopied(false);
  }, [html]);

  const handleCopy = async () => {
    if (!previewRef.current) return;
    
    try {
      const htmlContent = previewRef.current.innerHTML;
      const textContent = previewRef.current.innerText;
      
      const clipboardItem = new ClipboardItem({
        "text/html": new Blob([htmlContent], { type: "text/html" }),
        "text/plain": new Blob([textContent], { type: "text/plain" }),
      });
      
      await navigator.clipboard.write([clipboardItem]);
      setIsCopied(true);
      alert("✅ 복사 완료! 네이버 블로그 스마트에디터에 '붙여넣기(Ctrl+V)' 하세요!");
    } catch (err) {
      console.error("복사 실패:", err);
      alert("복사에 실패했습니다. 브라우저 권한을 확인해 주세요.");
    }
  };

  // SEO 데이터 계산 로직
  const getSeoData = () => {
    if (!html) return { charCount: 0, keywordCount: 0 };
    
    // HTML 태그를 제거하여 순수 텍스트만 추출
    const rawText = html.replace(/<[^>]*>?/gm, '');
    // 공백을 제외한 글자 수 계산
    const charCount = rawText.replace(/\s/g, '').length;
    
    // 타겟 키워드(식당 이름) 반복 횟수 계산
    let keywordCount = 0;
    if (keyword) {
      // 대소문자 구분 없이 띄어쓰기 무시 후 검색하기 위한 정규식 처리
      const safeKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(safeKeyword, 'gi');
      const matches = rawText.match(regex);
      keywordCount = matches ? matches.length : 0;
    }
    
    return { charCount, keywordCount };
  };

  const { charCount, keywordCount } = getSeoData();

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-2">
        <label className="block text-sm font-semibold text-gray-700">미리보기 (HTML 서식 적용)</label>
        {html && (
          <button 
            onClick={handleCopy} 
            className={`text-sm px-4 py-1.5 rounded-full font-bold transition shadow-sm ${
              isCopied ? "bg-gray-200 text-gray-700" : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            {isCopied ? "복사 완료!" : "📋 네이버 블로그용 복사"}
          </button>
        )}
      </div>
      
      {/* 미리보기 본문 영역 */}
      <div className="flex-1 min-h-[400px] border border-gray-200 bg-gray-50 rounded-lg p-4 overflow-y-auto mb-4">
        {html ? (
          <div ref={previewRef} className="prose prose-sm max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">좌측에서 정보를 입력하고 생성 버튼을 눌러주세요.</div>
        )}
      </div>

      {/* 실시간 SEO 분석 대시보드 */}
      {html && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 shadow-sm">
          <h4 className="text-sm font-bold text-green-800 mb-2">📊 네이버 상위노출(SEO) 분석기</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-700">
            <div className="flex justify-between items-center bg-white p-2 rounded border border-green-100">
              <span>📝 공백 제외 글자 수:</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">(권장 1,000자 이상)</span>
                <strong className={`text-base ${charCount >= 1000 ? "text-green-600" : "text-red-500"}`}>
                  {charCount.toLocaleString()}자
                </strong>
              </div>
            </div>
            <div className="flex justify-between items-center bg-white p-2 rounded border border-green-100">
              <span>🔑 타겟 키워드 <b>[{keyword}]</b> 반복:</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">(권장 3~7회)</span>
                <strong className={`text-base ${keywordCount >= 3 && keywordCount <= 7 ? "text-green-600" : (keywordCount > 7 ? "text-yellow-600" : "text-red-500")}`}>
                  {keywordCount}회
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- 3) 메인 페이지 조립 ---
export default function BlogAutomator() {
  const [formData, setFormData] = useState<BlogData>({
    restaurantName: "", address: "", menuInfo: "", userMemo: "", tone: "friendly", 
    images: []
  });
  const [generatedHtml, setGeneratedHtml] = useState("");

  useEffect(() => {
    const savedData = localStorage.getItem("blogFormData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData({ ...parsedData, images: [] });
    }
  }, []);

  const handleGenerate = () => {
    if (!formData.restaurantName || !formData.address || !formData.menuInfo || !formData.userMemo) {
      alert("모든 항목을 입력해 주세요! 🥺");
      return;
    }
    setGeneratedHtml(generateBlogPost(formData));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 bg-green-500 text-white">
          <h1 className="text-2xl font-bold">✨ 네이버 찐블로거 자동화 툴 (Pro)</h1>
          <p className="mt-2 text-green-100">AI 느낌 0%! 클릭 한 번으로 사람 냄새나는 포스팅을 만들어보세요.</p>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <BlogForm formData={formData} setFormData={setFormData} onGenerate={handleGenerate} />
          <BlogPreview html={generatedHtml} keyword={formData.restaurantName} />
        </div>
      </div>
    </div>
  );
}