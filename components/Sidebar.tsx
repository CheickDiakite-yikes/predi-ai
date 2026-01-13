
import React, { useRef } from 'react';
import { ProjectAsset, BrandIdentity, AvatarIdentity, UsageStats } from '../types';

interface SidebarProps {
  assets: ProjectAsset[];
  brandIdentity: BrandIdentity | null;
  avatarIdentity: AvatarIdentity | null;
  onAddAsset: (asset: ProjectAsset) => void;
  onEditBrand: () => void;
  onEditAvatar: () => void;
  onStartCapture: () => void; 
  onClose?: () => void;
  onExitApp?: () => void;
  usageStats?: UsageStats;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  assets, 
  brandIdentity, 
  avatarIdentity, 
  onAddAsset, 
  onEditBrand, 
  onEditAvatar, 
  onStartCapture, 
  onClose, 
  onExitApp, 
  usageStats 
}) => {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const ALLOWED_IMAGE_TYPES = "image/png,image/jpeg,image/webp,image/heic,image/heif";
  const ALLOWED_DOC_TYPES = ".pdf,text/plain";

  // --- PRECISE UNIT ECONOMICS (Ref: Oct 2025 Pricing) ---
  // Nano Banana Pro: $0.15 per 4K image
  const COST_PER_IMAGE = 0.15; 
  // Veo 3.1 Fast: $0.15 per second (Average marketing clip = 5 seconds)
  const COST_PER_VIDEO = 0.75; 
  
  // Market Value Equivalents (Agency Proxy)
  const VALUE_PER_IMAGE = 75.00;  // Professional customized creative
  const VALUE_PER_VIDEO = 350.00; // High-fidelity social video motion

  const totalCost = usageStats ? (usageStats.imagesGenerated * COST_PER_IMAGE) + (usageStats.videosGenerated * COST_PER_VIDEO) : 0;
  const totalValue = usageStats ? (usageStats.imagesGenerated * VALUE_PER_IMAGE) + (usageStats.videosGenerated * VALUE_PER_VIDEO) : 0;
  const savings = totalValue - totalCost;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, category: 'logo' | 'avatar' | 'general') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === 'image/svg+xml') {
      alert("SVG files are not supported for AI analysis. Please upload a PNG or JPEG.");
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = (event.target?.result as string).split(',')[1];
      
      let type: ProjectAsset['type'] = 'pdf'; 
      if (category === 'logo') type = 'logo';
      else if (category === 'avatar') type = 'avatar';
      else if (file.type.startsWith('image/')) type = 'image';
      else if (file.type === 'text/plain') type = 'text';
      
      const newAsset: ProjectAsset = {
        id: Date.now().toString(),
        type: type,
        name: file.name,
        content: base64,
        mimeType: file.type
      };
      onAddAsset(newAsset);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="h-full flex flex-col bg-neo-yellow border-r-4 border-black shadow-neo md:shadow-none overflow-hidden">
      
      {/* Header / Mobile Close */}
      <div className="p-4 border-b-4 border-black flex justify-between items-start bg-neo-yellow sticky top-0 z-10">
        <div 
          onClick={onExitApp} 
          className="cursor-pointer hover:opacity-70 transition-opacity"
          title="Back to Landing Page"
        >
          <h1 className="font-display font-bold text-2xl md:text-3xl mb-1 text-black leading-tight">
            Predi<br/>AI
          </h1>
          <p className="font-sans text-[10px] font-medium bg-black text-white inline-block px-2 py-0.5">
            Marketing OS
          </p>
        </div>
        {onClose && (
          <button 
            onClick={onClose} 
            className="md:hidden p-2 bg-white border-2 border-black shadow-neo-sm active:translate-y-1 active:shadow-none transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="mb-6">
          <h2 className="font-display font-bold text-lg border-b-2 border-black mb-4 pb-1">Context Engine</h2>
          
          {/* Brand Identity Section */}
          <div className="mb-6">
            <label className="text-[10px] font-bold tracking-widest mb-2 block text-gray-700">BRAND IDENTITY</label>
            {brandIdentity ? (
              <div className="bg-white border-2 border-black shadow-neo-sm p-3 mb-2 animate-fade-in-up">
                <div className="flex gap-2 mb-3">
                   {brandIdentity.colors.map((c, i) => (
                     <div key={i} className="w-8 h-8 rounded-full border-2 border-black shadow-sm" style={{ backgroundColor: c }}></div>
                   ))}
                </div>
                <p className="text-xs text-gray-800 font-bold mb-3 truncate border-b border-gray-200 pb-2">{brandIdentity.vibe}</p>
                <button 
                  onClick={onEditBrand}
                  className="w-full bg-neo-pink border-2 border-black py-2 text-xs font-bold hover:bg-black hover:text-white hover:shadow-neo-sm transition-all"
                >
                  Edit DNA
                </button>
              </div>
            ) : (
              <button 
                onClick={() => logoInputRef.current?.click()}
                className="w-full bg-white border-2 border-black shadow-neo-sm p-4 font-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2 text-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                Upload Logo
              </button>
            )}
            <input type="file" ref={logoInputRef} className="hidden" accept={ALLOWED_IMAGE_TYPES} onChange={(e) => handleFileUpload(e, 'logo')} />
          </div>

          {/* Avatar Identity Section */}
          <div className="mb-6">
            <label className="text-[10px] font-bold tracking-widest mb-2 block text-gray-700">AVATAR / SPOKESPERSON</label>
            {avatarIdentity ? (
              <div className="bg-white border-2 border-black shadow-neo-sm p-3 mb-2 animate-fade-in-up">
                <div className="flex items-center gap-3 mb-3">
                   {/* Fix: Access referenceImages[0] instead of referenceImage */}
                   {avatarIdentity.referenceImages && avatarIdentity.referenceImages.length > 0 && (
                     <img src={`data:image/png;base64,${avatarIdentity.referenceImages[0]}`} className="w-12 h-12 border-2 border-black object-cover" alt="Avatar" />
                   )}
                   <div className="overflow-hidden">
                      <p className="text-xs font-bold truncate">{avatarIdentity.name || 'Spokesperson'}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase">Ready for Ads</p>
                   </div>
                </div>
                <button 
                  onClick={onEditAvatar}
                  className="w-full bg-neo-cyan border-2 border-black py-2 text-xs font-bold hover:bg-black hover:text-white hover:shadow-neo-sm transition-all"
                >
                  Manage Spokesperson
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <button 
                    onClick={() => avatarInputRef.current?.click()}
                    className="flex-1 bg-white border-2 border-black shadow-neo-sm p-3 font-bold text-xs hover:translate-y-[1px] hover:shadow-none transition-all flex flex-col items-center gap-1"
                  >
                    <span className="text-xl">📁</span>
                    Upload
                  </button>
                  <button 
                    onClick={onStartCapture}
                    className="flex-1 bg-white border-2 border-black shadow-neo-sm p-3 font-bold text-xs hover:translate-y-[1px] hover:shadow-none transition-all flex flex-col items-center gap-1"
                  >
                    <span className="text-xl">📸</span>
                    Selfie
                  </button>
                </div>
              </div>
            )}
            <input type="file" ref={avatarInputRef} className="hidden" accept={ALLOWED_IMAGE_TYPES} onChange={(e) => handleFileUpload(e, 'avatar')} />
          </div>

          {/* General Files Section */}
          <div className="mb-6">
            <label className="text-[10px] font-bold tracking-widest mb-2 block text-gray-700">SOURCES & DOCS</label>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-white border-2 border-black shadow-neo-sm p-4 font-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2 text-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              Upload Files
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept={`${ALLOWED_IMAGE_TYPES},${ALLOWED_DOC_TYPES}`} onChange={(e) => handleFileUpload(e, 'general')} />
          </div>

          {/* Unit Economics Widget */}
          <div className="mb-8">
            <label className="text-[10px] font-bold tracking-widest mb-2 block text-gray-700 uppercase">Unit Economics (High-Fi)</label>
            <div className="bg-neo-black border-2 border-black p-3 shadow-neo-sm text-white">
               <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] font-bold text-gray-400 uppercase">Estimated Value</span>
                  <span className="text-neo-lime font-bold">${totalValue.toLocaleString()}</span>
               </div>
               <div className="flex justify-between items-center mb-3">
                  <span className="text-[9px] font-bold text-gray-400 uppercase">Total API Cost</span>
                  <span className="text-white font-bold">${totalCost.toFixed(2)}</span>
               </div>
               <div className="bg-neo-lime text-black p-1 text-center font-black text-xs uppercase tracking-tighter">
                  SAVINGS: ${savings.toLocaleString()}
               </div>
               <p className="text-[8px] text-gray-500 mt-2 text-center uppercase font-bold tracking-tighter">Based on $0.15/Image + $0.15/sec Video</p>
            </div>
          </div>

          <div className="space-y-3">
            {assets.map((asset) => (
              <div key={asset.id} className="bg-white border-2 border-black p-2 shadow-neo-sm flex items-center justify-between group active:scale-[0.98] transition-transform">
                <div className="flex items-center gap-3 overflow-hidden w-full">
                  <div className={`w-10 h-10 flex-shrink-0 border-2 border-black flex items-center justify-center font-bold text-[10px] ${asset.type === 'logo' ? 'bg-neo-pink' : (asset.type === 'avatar' ? 'bg-neo-cyan' : 'bg-neo-lime')}`}>
                    {asset.type === 'logo' ? 'LOGO' : (asset.type === 'avatar' ? 'AVTR' : (asset.type === 'image' ? 'IMG' : 'DOC'))}
                  </div>
                  <div className="flex flex-col overflow-hidden w-full pr-1">
                    <span className="truncate text-sm font-bold">{asset.name}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[9px] uppercase text-gray-500 font-bold">{asset.type}</span>
                      {asset.status === 'digesting' ? (
                         <span className="text-[9px] font-bold text-yellow-600 ml-auto animate-pulse">Digesting...</span>
                      ) : (
                         <span className="text-[9px] font-bold text-green-600 ml-auto">Ready</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 border-t-4 border-black bg-white">
         <div className="bg-neo-pink border-2 border-black p-3 text-[10px] font-bold shadow-neo-sm leading-relaxed relative">
            STATUS: ONLINE<br/>
            MODEL: GEMINI 3 PRO<br/>
            VEO 3.1: READY
            {usageStats && (
              <div className="mt-3 pt-3 border-t border-black/20">
                 <div className="flex justify-between mb-1">
                   <span>IMAGES</span>
                   <span>{usageStats.imagesGenerated}/20</span>
                 </div>
                 <div className="w-full bg-black/10 h-1.5 rounded-full mb-2">
                    <div className="bg-black h-1.5 rounded-full" style={{ width: `${Math.min(100, (usageStats.imagesGenerated / 20) * 100)}%` }}></div>
                 </div>
                 <div className="flex justify-between mb-1">
                   <span>VIDEOS</span>
                   <span>{usageStats.videosGenerated}/5</span>
                 </div>
                 <div className="w-full bg-black/10 h-1.5 rounded-full">
                    <div className="bg-black h-1.5 rounded-full" style={{ width: `${Math.min(100, (usageStats.videosGenerated / 5) * 100)}%` }}></div>
                 </div>
              </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
