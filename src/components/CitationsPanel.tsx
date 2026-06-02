import { Link, Play } from "lucide-react";
import { Citation } from "../types";

interface CitationsPanelProps {
  citations: Citation[];
  onSelectCitation: (citeText: string) => void;
}

export default function CitationsPanel({ citations, onSelectCitation }: CitationsPanelProps) {
  return (
    <div className="h-48 glass-panel rounded-2xl inner-stroke flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 px-4 border-b border-outline-variant/10 bg-surface-container-low flex items-center gap-2">
        <Link className="w-4 h-4 text-on-surface-variant" />
        <span className="font-mono text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant">
          Citations &amp; Timestamps
        </span>
      </div>

      {/* Citations List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {citations.length === 0 ? (
          <div className="flex items-center justify-center h-full text-[11px] text-on-surface-variant/40 font-mono">
            No citation pointers index available
          </div>
        ) : (
          citations.map((cite) => {
            const isYt = cite.platform === "youtube";
            return (
              <div
                key={cite.id}
                onClick={() => onSelectCitation(`Can you explain the citation at ${cite.timestamp}? "${cite.text}"`)}
                className="flex items-start gap-3 group cursor-pointer hover:bg-surface-container-high/60 p-2 rounded-xl transition-all border border-transparent hover:border-outline-variant/10 active:scale-[0.98]"
                title="Click to query assistant about this citation"
              >
                {/* Visual marker inside square */}
                <div 
                  className={`w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center border transition-colors ${
                    isYt
                      ? "bg-red-950/20 border-red-500/20 text-red-550 group-hover:bg-red-950/30 group-hover:border-red-500/30"
                      : "bg-secondary/10 border-secondary/20 text-secondary group-hover:bg-secondary/20 group-hover:border-secondary/35"
                  }`}
                >
                  <Play className={`w-3.5 h-3.5 ${isYt ? "text-red-400" : "text-secondary"}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-on-surface truncate flex items-center gap-1.5 capitalize">
                    {cite.platform} 
                    <span className="font-mono text-[9px] text-on-surface-variant font-medium bg-surface-container-high px-1.5 py-0.5 rounded tracking-normal normal-case">
                      {cite.timestamp}
                    </span>
                  </p>
                  <p className="text-[10px] text-on-surface-variant italic truncate mt-0.5">
                    "{cite.text}"
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
