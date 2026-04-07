import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Zap, Shield, Globe, Github } from 'lucide-react';
import { Background } from './components/Background';
import { UrlInput } from './components/UrlInput';
import { MediaCard } from './components/MediaCard';
import { parseMediaUrl, MavixResponse } from './services/geminiService';

export default function App() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MavixResponse | null>(null);

  const handleParse = async () => {
    if (!url.trim()) return;
    
    setIsLoading(true);
    setResult(null);
    
    try {
      const response = await parseMediaUrl(url);
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white font-sans selection:bg-[#ff4e00] selection:text-white">
      <Background />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-[#ff4e00] to-[#4e00ff] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
              <Download className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">MAVIX</span>
          </div>
          
          <div className="flex items-center gap-8 text-sm font-medium text-white/60">
            <button className="px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
                Universal Media <br /> 
                <span className="text-[#ff4e00]">Extraction.</span>
              </h1>
              <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto leading-relaxed">
                The high-performance engine for downloading video and audio from any platform. 
                Highest quality guaranteed.
              </p>
            </motion.div>
          </div>

          {/* Input Section */}
          <div className="w-full flex flex-col items-center gap-12">
            <UrlInput 
              value={url} 
              onChange={setUrl} 
              onSubmit={handleParse} 
              isLoading={isLoading} 
            />

            <AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full max-w-2xl overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-[#ff4e00]/20 to-[#4e00ff]/20 border border-white/10 rounded-2xl p-4 flex items-center justify-center gap-4">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ scaleY: [1, 2, 1] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                          className="w-1 h-4 bg-[#ff4e00] rounded-full"
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium tracking-widest uppercase text-white/60">
                      Processing Media Stream...
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {result && (
                <MediaCard key={JSON.stringify(result)} data={result} />
              )}
            </AnimatePresence>
          </div>

          {/* Features Grid */}
          {!result && !isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full max-w-5xl"
            >
              <FeatureCard 
                icon={<Zap className="w-6 h-6 text-orange-500" />}
                title="Ultra Fast"
                description="Optimized engine for lightning-fast link parsing and metadata extraction."
              />
              <FeatureCard 
                icon={<Shield className="w-6 h-6 text-blue-500" />}
                title="Secure & Private"
                description="No tracking, no logs. Your downloads are your business."
              />
              <FeatureCard 
                icon={<Globe className="w-6 h-6 text-purple-500" />}
                title="Universal Support"
                description="Works with YouTube, TikTok, Instagram, Twitter, and 100+ other sites."
              />
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/20 text-sm">
            © 2026 MAVIX Engine. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-white/40">
            <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <span className="text-sm hover:text-white cursor-pointer transition-colors">Terms</span>
            <span className="text-sm hover:text-white cursor-pointer transition-colors">Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.08] transition-all duration-500 group">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-white/40 leading-relaxed text-sm">{description}</p>
    </div>
  );
}
