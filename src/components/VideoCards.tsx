import { CheckCircle2, AlertCircle } from "lucide-react";
import { VideoMetadata } from "../types";

interface VideoCardsProps {
  ytMeta: VideoMetadata;
  reelMeta: VideoMetadata;
  isLoading: boolean;
  progress: number;
}

export default function VideoCards({ ytMeta, reelMeta, isLoading, progress }: VideoCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Card 1: YouTube Panel */}
      <div className="glass-panel rounded-2xl overflow-hidden inner-stroke flex flex-col transition-all duration-300 hover:border-outline-variant/50">
        <div className="aspect-video w-full relative">
          <img 
            className="w-full h-full object-cover brightness-75 select-none" 
            src={ytMeta.thumbnailUrl || "https://lh3.googleusercontent.com/aida-public/AB6AXuBSV5WmSiLRp8bLzvtPrUnAb2jYXAqpQ33-6VxaWWBLnUGXKT9OWFXVDkbJZ2Ha1DwY2h_v9mGN10I6m6kpWKNPrhLYPBbkxhEHg3CaJlunQkIdJsgrpdEsy6HaygZ5p30dhGlByGVujWs3UyPc3xlUzUUMvVlVSGK51vzhDNAIKGcEFrwlVn2V073hNfpfY7sKaulCsvvtw0HherrgcqOa0NDOlLHzry0gLYVJEcaZA2pl2YxW1r9mQ0F-yWIg2bqjAoZDmRD93ZQ"} 
            alt={ytMeta.title}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-lowest via-transparent to-transparent"></div>
          <div className="absolute top-4 right-4 bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wider rounded-sm shadow">
            LIVE
          </div>
        </div>
        
        <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-on-surface truncate">{ytMeta.title}</h3>
            <p className="text-xs text-on-surface-variant font-medium">{ytMeta.creator} • {ytMeta.subscribers}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/10">
              <p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Views</p>
              <p className="text-lg font-bold text-primary">{ytMeta.views}</p>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/10">
              <p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Engagement</p>
              <p className="text-lg font-bold text-secondary">{ytMeta.engagement}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-outline-variant/15 text-xs text-on-surface-variant">
            <span>{ytMeta.statusText || "Processing transcript..."}</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Card 2: Instagram Reel Panel (supports Loading and Loaded states) */}
      {isLoading ? (
        <div className="glass-panel rounded-2xl overflow-hidden inner-stroke flex flex-col relative ai-border min-h-[340px]">
          <div className="aspect-video w-full bg-surface-container-highest flex items-center justify-center overflow-hidden relative">
            <div className="scanline absolute inset-0 opacity-20"></div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin mb-4"></div>
              <span className="font-mono text-xs text-secondary tracking-widest animate-pulse font-bold">INGESTING DATA...</span>
            </div>
          </div>
          <div className="p-5 space-y-4 flex-1 bg-surface-container/40 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-5 w-3/4 bg-surface-container-highest rounded-md animate-pulse"></div>
              <div className="h-4 w-1/2 bg-surface-container-highest rounded-md animate-pulse"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-container-low/50 h-16 rounded-xl animate-pulse"></div>
              <div className="bg-surface-container-low/50 h-16 rounded-xl animate-pulse"></div>
            </div>

            <div className="pt-3 border-t border-outline-variant/15 flex items-center justify-between text-xs">
              <span className="text-on-surface-variant">Comparison in progress</span>
              <span className="text-secondary font-mono font-bold text-sm">{progress}%</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden inner-stroke flex flex-col transition-all duration-300 hover:border-outline-variant/50">
          <div className="aspect-video w-full bg-surface-container-highest relative flex items-center justify-center overflow-hidden">
            {/* Cinematic short container background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/30 to-cyan-950/30"></div>
            <div className="scanline absolute inset-0 opacity-15"></div>
            <div className="relative text-center p-4">
              <div className="w-14 h-14 bg-secondary/10 border border-secondary/30 rounded-2xl flex items-center justify-center mx-auto mb-2 text-secondary shadow-lg">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <span className="text-[10px] font-mono font-semibold tracking-wider text-secondary uppercase">METRIC INDEX ACTIVE</span>
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-on-surface truncate">{reelMeta.title}</h3>
              <p className="text-xs text-on-surface-variant font-medium">{reelMeta.creator} • {reelMeta.subscribers}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/10">
                <p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Views</p>
                <p className="text-lg font-bold text-primary">{reelMeta.views}</p>
              </div>
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/10">
                <p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Engagement</p>
                <p className="text-lg font-bold text-secondary">{reelMeta.engagement}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-outline-variant/15 text-xs text-on-surface-variant">
              <span>{reelMeta.statusText || "Analysis completed"}</span>
              <CheckCircle2 className="w-5 h-5 text-secondary" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
