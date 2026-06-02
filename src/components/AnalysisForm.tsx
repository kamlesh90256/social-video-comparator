import React, { useState } from "react";
import { Youtube, Film, RefreshCw } from "lucide-react";

interface AnalysisFormProps {
  initialYoutubeUrl: string;
  initialReelUrl: string;
  onAnalyze: (youtubeUrl: string, reelUrl: string) => void;
  isLoading: boolean;
}

export default function AnalysisForm({
  initialYoutubeUrl,
  initialReelUrl,
  onAnalyze,
  isLoading,
}: AnalysisFormProps) {
  const [youtubeUrl, setYoutubeUrl] = useState(initialYoutubeUrl);
  const [reelUrl, setReelUrl] = useState(initialReelUrl);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(youtubeUrl, reelUrl);
  };

  return (
    <section className="glass-panel p-6 rounded-2xl inner-stroke space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-on-surface">Source Configuration</h2>
        <span className="text-xs text-on-surface-variant bg-surface-container-high px-2.5 py-1 rounded-full font-mono">
          {isLoading ? "Running engines..." : "Ready for comparison"}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-on-surface-variant font-semibold uppercase flex items-center gap-2">
              <Youtube className="w-4 h-4 text-red-500" />
              YouTube URL
            </label>
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-2.5 flex items-center focus-within:border-primary transition-all">
              <input
                type="text"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="Paste YouTube link here..."
                disabled={isLoading}
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm w-full text-primary placeholder-on-surface-variant/40"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-on-surface-variant font-semibold uppercase flex items-center gap-2">
              <Film className="w-4 h-4 text-secondary" />
              Instagram Reel URL
            </label>
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-2.5 flex items-center focus-within:border-secondary transition-all">
              <input
                type="text"
                value={reelUrl}
                onChange={(e) => setReelUrl(e.target.value)}
                placeholder="Paste Reel link here..."
                disabled={isLoading}
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm w-full text-on-surface placeholder-on-surface-variant/40"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-secondary text-on-secondary px-6 py-3 rounded-xl text-xs font-bold hover:bg-secondary/90 hover:shadow-cyan-900/20 shadow-md active:scale-95 duration-150 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            <span>RUN CROSS-PLATFORM ANALYSIS</span>
          </button>
        </div>
      </form>
    </section>
  );
}
