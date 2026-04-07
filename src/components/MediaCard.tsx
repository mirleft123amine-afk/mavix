import React, { useState, useEffect } from 'react';
import { Download, Video, Music, Clock, User, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MavixResponse, DownloadLink } from '../services/geminiService';
import { cn } from '../lib/utils';
import { ConfirmationDialog } from './ConfirmationDialog';

interface MediaCardProps {
  data: MavixResponse;
}

export const MediaCard: React.FC<MediaCardProps> = ({ data }) => {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedLink, setSelectedLink] = useState<DownloadLink | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const simulateDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    setDownloadComplete(false);

    const duration = 3000; // 3 seconds
    const interval = 50;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsDownloading(false);
          setDownloadComplete(true);
          setTimeout(() => setDownloadComplete(false), 3000); // Reset after 3s
          return 100;
        }
        return prev + step;
      });
    }, interval);
  };

  if (data.mavix_status === 'error') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl p-6 bg-red-500/10 border border-red-500/20 rounded-2xl backdrop-blur-xl text-red-200 text-center"
      >
        <p className="text-lg font-medium whitespace-pre-line">{data.error_message}</p>
      </motion.div>
    );
  }

  const { media_info, download_links } = data;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-3xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
    >
      <div className="flex flex-col md:flex-row">
        {/* Thumbnail Section */}
        <div className="relative w-full md:w-2/5 aspect-video md:aspect-square overflow-hidden group">
          <img
            src={media_info?.thumbnail}
            alt={media_info?.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="px-2 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded text-[10px] uppercase tracking-widest text-white/80">
              {media_info?.platform}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white leading-tight mb-4 line-clamp-2">
              {media_info?.title}
            </h2>
            
            <div className="flex flex-wrap gap-4 text-white/60 text-sm mb-8">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {media_info?.duration}
              </div>
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Author: High Quality
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {download_links?.map((link, idx) => (
              <button
                key={idx}
                disabled={isDownloading}
                className={cn(
                  "w-full group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300",
                  isDownloading ? "opacity-50 cursor-not-allowed" : "",
                  link.format === 'MP4' 
                    ? "bg-white text-black border-white hover:bg-white/90" 
                    : "bg-transparent text-white border-white/20 hover:bg-white/5 hover:border-white/40"
                )}
                onClick={() => {
                  setSelectedLink(link);
                  setIsConfirmOpen(true);
                }}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    link.format === 'MP4' ? "bg-black/5" : "bg-white/10"
                  )}>
                    {link.format === 'MP4' ? <Video className="w-5 h-5" /> : <Music className="w-5 h-5" />}
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Download {link.format}</div>
                    <div className="text-[10px] uppercase tracking-wider opacity-60">{link.quality}</div>
                  </div>
                </div>
                <Download className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>

          <AnimatePresence>
            {(isDownloading || downloadComplete) && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      {downloadComplete ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-[#ff4e00] animate-spin" />
                      )}
                      <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                        {downloadComplete ? 'Download Complete' : `Downloading ${selectedLink?.format}...`}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-white/40">
                      {Math.round(downloadProgress)}%
                    </span>
                  </div>
                  
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${downloadProgress}%` }}
                      className={cn(
                        "h-full transition-colors duration-300",
                        downloadComplete ? "bg-green-500" : "bg-gradient-to-r from-[#ff4e00] to-[#4e00ff]"
                      )}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {data.ad_placement_hint && (
            <div className="mt-6 p-3 bg-white/5 border border-white/5 rounded-xl text-[10px] text-white/20 text-center italic">
              {data.ad_placement_hint}
            </div>
          )}
        </div>
      </div>

      <ConfirmationDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          if (selectedLink) {
            simulateDownload();
          }
        }}
        title="Confirm Download"
        message={`Are you sure you want to download this media in ${selectedLink?.format} format (${selectedLink?.quality})?`}
        confirmLabel="Download Now"
        cancelLabel="Not Now"
      />
    </motion.div>
  );
};
