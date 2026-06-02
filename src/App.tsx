import { useState, useEffect } from "react";
import { Search, Bell, User, Plus, RefreshCw, Layers, Cpu, CloudLightning, ShieldAlert, Sparkles, BookOpen, Settings } from "lucide-react";

import Sidebar from "./components/Sidebar";
import AnalysisForm from "./components/AnalysisForm";
import VideoCards from "./components/VideoCards";
import RetentionChart from "./components/RetentionChart";
import HookChart from "./components/HookChart";
import ChatPanel from "./components/ChatPanel";
import CitationsPanel from "./components/CitationsPanel";
import { ComparisonData, ChatMessage } from "./types";

export default function App() {
  const [currentTab, setCurrentTab] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSendingChat, setIsSendingChat] = useState(false);

  // Initialize the workspace with default analyzed values
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      setProgress(20);
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        const data = await res.json();
        setComparisonData(data);
        
        // Setup initial introductory messages
        setMessages([
          {
            id: "msg-1",
            sender: "ai",
            text: "Comparison model loaded. I've analyzed the YouTube transcript and found a 68% thematic overlap with the Reels hook style. How would you like to proceed?",
            timestamp: "14:22:01",
          },
          {
            id: "msg-2",
            sender: "user",
            text: "Summarize the key differences in audience retention between the first 10 seconds of both clips.",
            timestamp: "14:22:45",
          },
          {
            id: "msg-3",
            sender: "ai",
            text: "Analyzing temporal data... The YouTube video utilizes an analytical 'Question/Problem' hook which sees a 12% drop-off initially, whereas the Reel uses a 'Visual Pattern' title hook ('3 secrets for AI engineers') which maintains 94% attention through the first 8 seconds. This keeps initial churn exceptionally low.",
            timestamp: "14:23:10",
          }
        ]);
      } catch (err) {
        console.error("Initial load failed, fallback is handled:", err);
      } finally {
        setProgress(100);
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  // Run a new comparative analysis
  const handleAnalyze = async (youtubeUrl: string, reelUrl: string) => {
    setIsLoading(true);
    setProgress(0);
    
    // Simulate interactive analysis loader increments
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 15;
      });
    }, 450);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ youtubeUrl, reelUrl }),
      });
      const data = await res.json();
      
      clearInterval(interval);
      setProgress(100);
      setComparisonData(data);
      
      // Append a system message to indicate active model ingestion
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          sender: "ai",
          text: `🎯 Data ingestion complete.\nIngested long-form topic: "${data.ytMeta.title}"\nIngested short-form topic: "${data.reelMeta.title}"\n\nCross-platform analytics mapping model successfully compiled. How would you like me to inspect this comparison?`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        }
      ]);
    } catch (err) {
      console.error("Failed running compare process", err);
      clearInterval(interval);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit messages to the AI assistant
  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsSendingChat(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          comparisonData,
        }),
      });

      const aiMsg = await res.json();
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Failed sending message", err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "ai",
          text: "Apologies, I encountered an internal communication pipeline bottleneck. Please try checking your API connection.",
          timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        }
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  // On selecting a transcript citation, automatically push question to assistant
  const handleSelectCitation = (citeText: string) => {
    handleSendMessage(citeText);
  };

  if (!comparisonData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-surface text-on-surface font-sans">
        <div className="text-center space-y-4">
          <RefreshCw className="w-10 h-10 text-secondary animate-spin mx-auto" />
          <h2 className="text-lg font-semibold tracking-wider text-secondary uppercase font-mono">Initializing System Core...</h2>
          <p className="text-xs text-on-surface-variant font-mono">Compiling metrics, schemas & neural layers</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-surface text-on-surface font-sans selection:bg-primary-container selection:text-on-primary-container overflow-hidden">
      
      {/* Sidebar navigation */}
      <Sidebar 
        currentTab={currentTab} 
        onTabChange={setCurrentTab} 
        systemHealth={comparisonData.systemHealth}
      />

      {/* Main content viewport */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto bg-surface-container-lowest relative flex flex-col">
        
        {/* Top bar header navigation */}
        <header className="sticky top-0 w-full h-16 glass-panel border-b border-outline-variant/10 flex justify-between items-center px-6 z-40">
          <div className="flex items-center gap-8">
            <span className="text-base font-semibold text-secondary tracking-tight">Social Video Comparator</span>
            <nav className="flex gap-4">
              <button 
                onClick={() => setCurrentTab("dashboard")}
                className={`text-xs font-mono font-medium pb-1.5 transition-all cursor-pointer ${
                  currentTab === "dashboard" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                Comparison
              </button>
              <button 
                onClick={() => setCurrentTab("analytics")}
                className={`text-xs font-mono font-medium pb-1.5 transition-all cursor-pointer ${
                  currentTab === "analytics" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                Trends
              </button>
              <button 
                onClick={() => setCurrentTab("knowledge")}
                className={`text-xs font-mono font-medium pb-1.5 transition-all cursor-pointer ${
                  currentTab === "knowledge" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                Library
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-surface-container-high rounded-xl px-3 py-1.5 flex items-center gap-2 border border-outline-variant/10 focus-within:border-secondary/40 transition-colors">
              <Search className="w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Search experiments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs w-48 text-on-surface placeholder-on-surface-variant/40"
              />
            </div>
            <button className="text-on-surface-variant hover:text-secondary p-1.5 rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer">
              <Bell className="w-4 h-4" />
            </button>
            <button className="text-on-surface-variant hover:text-secondary p-1.5 rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer">
              <User className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Tab view components container */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          
          {currentTab === "dashboard" && (
            <div className="grid grid-cols-12 gap-6 items-start">
              
              {/* Dashboard Left Side: Forms, Video Cards, and Charts (8 cols) */}
              <div className="col-span-12 xl:col-span-8 space-y-6">
                
                {/* 1. URL Ingest Form */}
                <AnalysisForm 
                  initialYoutubeUrl={comparisonData.youtubeUrl}
                  initialReelUrl={comparisonData.reelUrl}
                  onAnalyze={handleAnalyze}
                  isLoading={isLoading}
                />

                {/* 2. Visual card metrics */}
                <VideoCards 
                  ytMeta={comparisonData.ytMeta}
                  reelMeta={comparisonData.reelMeta}
                  isLoading={isLoading}
                  progress={progress}
                />

                {/* 3. Recharts Graphics indicators */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <RetentionChart data={comparisonData.retention} />
                  <HookChart data={comparisonData.hooks} />
                </section>
              </div>

              {/* Dashboard Right Side: Chat assistant & Citations panel (4 cols) */}
              <div className="col-span-12 xl:col-span-4 h-full xl:h-[calc(100vh-140px)] flex flex-col gap-6">
                <ChatPanel 
                  messages={messages} 
                  onSendMessage={handleSendMessage} 
                  isSending={isSendingChat}
                />
                
                <CitationsPanel 
                  citations={comparisonData.citations} 
                  onSelectCitation={handleSelectCitation}
                />
              </div>

            </div>
          )}

          {currentTab === "analytics" && (
            <div className="glass-panel p-8 rounded-2xl inner-stroke space-y-6">
              <div className="flex items-center gap-3">
                <Layers className="w-8 h-8 text-secondary" />
                <div>
                  <h2 className="text-lg font-bold text-on-surface">Video Analytics Logs</h2>
                  <p className="text-xs text-on-surface-variant font-mono">Detailed cross-platform trend indexes</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/15">
                  <h3 className="text-xs font-bold text-primary tracking-widest uppercase font-mono mb-2">Primary Churn</h3>
                  <p className="text-3xl font-extrabold text-on-surface">12%</p>
                  <p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">Average YouTube audience drop-off recorded under first ten attention seconds.</p>
                </div>
                <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/15">
                  <h3 className="text-xs font-bold text-secondary tracking-widest uppercase font-mono mb-2">Retention Hold</h3>
                  <p className="text-3xl font-extrabold text-on-surface">94%</p>
                  <p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">Highest initial holder performance achieved in visual pattern Reels.</p>
                </div>
                <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/15">
                  <h3 className="text-xs font-bold text-tertiary tracking-widest uppercase font-mono mb-2">Attention Spike</h3>
                  <p className="text-3xl font-extrabold text-on-surface">0:12</p>
                  <p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">Dynamic timestamps illustrating strong user interactive retention spikes.</p>
                </div>
              </div>

              <div className="bg-surface-container/60 p-6 rounded-xl border border-outline-variant/10 text-xs leading-relaxed space-y-3">
                <h4 className="font-bold text-on-surface font-mono text-xs">Summary Evaluation Transcript:</h4>
                <p className="text-on-surface-variant italic">"{comparisonData.analysisSummary}"</p>
              </div>
            </div>
          )}

          {currentTab === "knowledge" && (
            <div className="glass-panel p-8 rounded-2xl inner-stroke space-y-6">
              <div className="flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-secondary" />
                <div>
                  <h2 className="text-lg font-bold text-on-surface">AI Knowledge Base</h2>
                  <p className="text-xs text-on-surface-variant font-mono">Auditor guidelines and prompt templates</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-surface-container p-4 rounded-xl border border-outline-variant/10 space-y-1">
                  <p className="text-xs font-semibold text-secondary font-mono">1. Video retention strategy manual</p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Always locate attention milestones under the first fifteen seconds. In structural long-form video, include high-demonstration markers inside secondary peaks to recover standard early viewer attrition.
                  </p>
                </div>
                <div className="bg-surface-container p-4 rounded-xl border border-outline-variant/10 space-y-1">
                  <p className="text-xs font-semibold text-secondary font-mono">2. Short form hook configuration tips</p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Use clear visual patterns paired with dynamic direct action wording in initial titles. Social viewers search for rapid value, leading to steep retention curve drop-offs if conceptual setups drag past eight seconds.
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentTab === "health" && (
            <div className="glass-panel p-8 rounded-2xl inner-stroke space-y-6">
              <div className="flex items-center gap-3">
                <Cpu className="w-8 h-8 text-secondary" />
                <div>
                  <h2 className="text-lg font-bold text-on-surface">Integrated Engine Health logs</h2>
                  <p className="text-xs text-on-surface-variant font-mono">Physical containers, neural components and indexes status</p>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs text-on-surface-variant bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10">
                <p className="text-emerald-400">● PostgreSQL DATABASE CONTAINER IS SECURE AND ONLINE</p>
                <p className="text-secondary">● QDRANT VECTOR SEARCH INDEX ACTIVE - RESPONDING UNDER 4MS</p>
                <p className="text-secondary">● LOCAL CACHING REDIS SHARDS RUNNING IN MULTI-THREAD MODALITY</p>
                <p className="text-on-surface/40 mt-6">// Diagnostics logs summary complete.</p>
              </div>
            </div>
          )}

          {currentTab === "settings" && (
            <div className="glass-panel p-8 rounded-2xl inner-stroke space-y-6">
              <div className="flex items-center gap-3">
                <Settings className="w-8 h-8 text-secondary" />
                <div>
                  <h2 className="text-lg font-bold text-on-surface">Analytics Engine Settings</h2>
                  <p className="text-xs text-on-surface-variant font-mono">Configure comparative parameters and API endpoints</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface font-mono block">Auditor standard comparison intervals (seconds)</label>
                  <div className="text-xs text-on-surface-variant">Default: 90 seconds</div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface font-mono block">Transcript scanning mode</label>
                  <div className="text-xs text-on-surface-variant">Default: Neural OCR + Audio stream processing</div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Floating Action Button (FAB) corresponding to user request screenshot bottom marker */}
      <button 
        onClick={() => {
          handleSendMessage("Give me a comprehensive cross-platform report of these two videos including citation timestamps");
          setCurrentTab("dashboard");
        }}
        className="fixed bottom-6 left-[calc(16rem-1.5rem)] z-50 bg-secondary hover:bg-secondary/90 w-12 h-12 rounded-full flex items-center justify-center text-on-secondary shadow-lg hover:scale-105 active:scale-95 transition-all group cursor-pointer border border-cyan-300/30"
        title="Trigger comprehensive comparative report"
      >
        <Plus className="w-5 h-5 transition-transform group-hover:rotate-90 text-on-secondary" />
      </button>

    </div>
  );
}
