"use client";
import { useState } from "react";
import DaumPostcode from "react-daum-postcode";
import { BlogData } from "../utils/templates";
import { MapPin, Utensils, PenTool, Image as ImageIcon, Sparkles, Settings2, Info } from "lucide-react";

export default function BlogForm({ formData, setFormData, onGenerate }: { 
  formData: BlogData, 
  setFormData: (data: BlogData) => void, 
  onGenerate: () => void 
}) {
  const [isPostcodeOpen, setIsPostcodeOpen] = useState(false);
  const [imageQuality, setImageQuality] = useState<"normal" | "high">("normal");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);
    const { images, ...dataToSave } = newData;
    localStorage.setItem("blogFormData", JSON.stringify(dataToSave));
  };

  const addTasteHint = () => {
    const hints = ["겉바속촉", "육즙이 팡팡 터지는", "단짠단짠의 정석", "불향이 가득 밴", "입에서 사르르 녹는", "감칠맛이 폭발하는", "중독성 강한 맵단", "식감이 예술인"];
    const randomHint = hints[Math.floor(Math.random() * hints.length)];
    const currentMemo = formData.userMemo ? formData.userMemo + ", " : "";
    setFormData({ ...formData, userMemo: currentMemo + randomHint });
  };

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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const promises = files.map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = new Image();
          img.onload = () => {
            const MAX_WIDTH = imageQuality === "normal" ? 800 : 1920;
            const qualityRatio = imageQuality === "normal" ? 0.7 : 1.0;
            let width = img.width;
            let height = img.height;
            if (width > MAX_WIDTH) {
              height = Math.floor(height * (MAX_WIDTH / width));
              width = MAX_WIDTH;
            }
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx?.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", qualityRatio));
          };
          img.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then((base64Images) => {
      setFormData({ ...formData, images: [...(formData.images || []), ...base64Images] });
    });
  };

  const removeImage = (index: number) => {
    const newImages = [...(formData.images || [])];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  return (
    <div className="space-y-6">
      
      {/* --- Card 1: 디테일 및 분위기 설정 --- */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <h3 className="flex items-center gap-2 text-base font-bold text-gray-800 border-b pb-3">
          <Settings2 className="w-5 h-5 text-green-500" />
          포스팅 분위기 설정
        </h3>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">블로그 문체 (말투)</label>
          <select name="tone" value={formData.tone || "friendly"} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none bg-gray-50 text-sm transition-all">
            <option value="friendly">다정한 이웃 소통체</option>
            <option value="mz">호들갑 떠는 MZ 스타일</option>
            <option value="pro">차분하고 전문적인 미식가</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">방문 날씨</label>
            <select name="weather" value={formData.weather || "sunny"} onChange={handleChange} className="w-full border border-gray-200 rounded-lg p-2 text-sm bg-gray-50">
              <option value="sunny">맑음</option>
              <option value="rainy">비</option>
              <option value="cloudy">흐림</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">동행자</label>
            <select name="companion" value={formData.companion || "couple"} onChange={handleChange} className="w-full border border-gray-200 rounded-lg p-2 text-sm bg-gray-50">
              <option value="couple">연인과 함께</option>
              <option value="family">가족과 함께</option>
              <option value="friend">친구와 함께</option>
              <option value="solo">혼자 (혼밥)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">방문 목적</label>
            <select name="purpose" value={formData.purpose || "데이트"} onChange={handleChange} className="w-full border border-gray-200 rounded-lg p-2 text-sm bg-gray-50">
              <option value="데이트">데이트</option>
              <option value="회식">회식</option>
              <option value="가족모임">가족모임</option>
              <option value="점심식사">점심식사</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">분위기</label>
            <select name="vibe" value={formData.vibe || "가성비"} onChange={handleChange} className="w-full border border-gray-200 rounded-lg p-2 text-sm bg-gray-50">
              <option value="가성비">가성비</option>
              <option value="분위기좋은">분위기좋은</option>
              <option value="조용한">조용한</option>
              <option value="인스타감성">인스타감성</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- Card 2: 식당 기본 정보 --- */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <h3 className="flex items-center gap-2 text-base font-bold text-gray-800 border-b pb-3">
          <Info className="w-5 h-5 text-green-500" />
          식당 기본 정보
        </h3>
        
        <div>
          <label className="flex items-center gap-1 text-sm font-semibold text-gray-700 mb-1">식당 이름</label>
          <input type="text" name="restaurantName" value={formData.restaurantName || ""} onChange={handleChange} placeholder="예: 연돈" className="w-full border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none transition-all" />
        </div>

        <div>
          <label className="flex items-center gap-1 text-sm font-semibold text-gray-700 mb-1">상세 주소</label>
          <div className="flex gap-2 mb-2">
            <input type="text" name="address" value={formData.address || ""} onChange={handleChange} placeholder="주소 검색을 눌러주세요" className="flex-1 border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm" readOnly />
            <button onClick={() => setIsPostcodeOpen(true)} className="bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-700 transition flex items-center gap-1">
              <MapPin className="w-4 h-4" /> 검색
            </button>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1 text-sm font-semibold text-gray-700 mb-1">대표 메뉴 및 가격</label>
          <input type="text" name="menuInfo" value={formData.menuInfo || ""} onChange={handleChange} placeholder="예: 등심돈까스 11,000원" className="w-full border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-green-400 focus:outline-none transition-all" />
        </div>
      </div>

      {/* --- Card 3: 방문자 메모 및 사진 --- */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <h3 className="flex items-center gap-2 text-base font-bold text-gray-800 border-b pb-3">
          <PenTool className="w-5 h-5 text-green-500" />
          생생한 후기 작성
        </h3>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-semibold text-gray-700">방문자 메모 (한 줄 평)</label>
            <button onClick={addTasteHint} className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full font-bold hover:bg-emerald-100 transition flex items-center gap-1 border border-emerald-100">
              <Sparkles className="w-3 h-3" /> 맛 표현 힌트
            </button>
          </div>
          <textarea name="userMemo" value={formData.userMemo || ""} onChange={handleChange} placeholder="예: 튀김옷이 바삭하고 고기가 입에서 녹음" rows={3} className="w-full border border-gray-200 rounded-xl p-2.5 resize-none focus:ring-2 focus:ring-green-400 focus:outline-none transition-all text-sm"></textarea>
        </div>

        <div className="pt-2">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
            <ImageIcon className="w-4 h-4 text-gray-500" /> 포스팅 사진 첨부
          </label>
          <div className="flex gap-4 mb-3">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="quality" checked={imageQuality === "normal"} onChange={() => setImageQuality("normal")} className="accent-green-500" />
              <span className="font-medium text-gray-600">일반 화질 (빠름)</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="quality" checked={imageQuality === "high"} onChange={() => setImageQuality("high")} className="accent-green-500" />
              <span className="font-medium text-gray-600">초고화질 (원본)</span>
            </label>
          </div>
          <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="w-full border border-dashed border-gray-300 bg-gray-50 rounded-xl p-3 text-sm cursor-pointer focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
          
          {formData.images && formData.images.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.images.map((img, idx) => (
                <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden border border-gray-200 shadow-sm group">
                  <img src={img} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                  <button onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">✕</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <button onClick={onGenerate} className="w-full bg-green-500 text-white font-bold text-lg py-4 rounded-2xl hover:bg-green-600 transition-all shadow-lg hover:shadow-green-500/30 flex items-center justify-center gap-2">
        <PenTool className="w-5 h-5" /> 맞춤형 포스팅 생성하기
      </button>

      {/* 주소 모달 */}
      {isPostcodeOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-all">
          <div className="bg-white p-5 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden">
            <button onClick={() => setIsPostcodeOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition bg-gray-100 rounded-full p-1">✕</button>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-green-500" /> 주소 검색</h3>
            <DaumPostcode onComplete={handleAddressComplete} autoClose />
          </div>
        </div>
      )}
    </div>
  );
}