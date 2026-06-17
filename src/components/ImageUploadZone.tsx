"use client";

import { useState, useRef } from "react";

interface ImageUploadZoneProps {
  name: string;
}

export function ImageUploadZone({ name }: ImageUploadZoneProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName(null);
    }
  };

  return (
    <label
      htmlFor={`${name}-upload`}
      className={`group flex flex-col items-center justify-center gap-3 border-2 border-dashed ${fileName ? 'border-green-500 bg-green-50' : 'border-slate-200 hover:border-[#E31C22] bg-slate-50 hover:bg-red-50/40'} rounded-xl px-6 py-8 cursor-pointer transition-all duration-200`}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 ${fileName ? 'bg-green-100' : 'bg-slate-100 group-hover:bg-red-100'}`}>
        {fileName ? (
          <svg className="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-slate-400 group-hover:text-[#E31C22] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
          </svg>
        )}
      </div>

      <div className="text-center">
        {fileName ? (
          <>
            <p className="text-sm font-semibold text-green-700">File Selected</p>
            <p className="text-xs text-green-600/80 mt-0.5 max-w-[200px] truncate">{fileName}</p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-slate-600 group-hover:text-[#E31C22] transition-colors">
              Click to upload image
            </p>
            <p className="text-xs text-slate-400 mt-0.5">PNG, JPG, WEBP up to 10MB</p>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        id={`${name}-upload`}
        name={name}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={handleFileChange}
      />
    </label>
  );
}
