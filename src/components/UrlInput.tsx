import React from 'react';
import { Search, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const UrlInput: React.FC<UrlInputProps> = ({ value, onChange, onSubmit, isLoading }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  return (
    <div className="relative w-full max-w-2xl group">
      <div className="absolute -inset-1 bg-gradient-to-r from-[#ff4e00] to-[#4e00ff] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
      <div className="relative flex items-center bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl">
        <div className="flex-1 flex items-center px-4">
          <Search className="w-5 h-5 text-white/40 mr-3" />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste your link here (YouTube, TikTok, Instagram...)"
            className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/20 py-3 text-lg"
            disabled={isLoading}
          />
        </div>
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className={cn(
            "px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center min-w-[140px]",
            isLoading 
              ? "bg-white/5 text-white/40 cursor-not-allowed" 
              : "bg-white text-black hover:bg-white/90 active:scale-95"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Parsing...
            </>
          ) : (
            'Download'
          )}
        </button>
      </div>
    </div>
  );
};
