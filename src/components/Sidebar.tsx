import { LayoutDashboard, BarChart2, Database, Activity, Settings, HelpCircle, FileText } from "lucide-react";

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  systemHealth: {
    postgresql: 'healthy' | 'unhealthy';
    qdrant: 'active' | 'inactive';
    redis: 'online' | 'offline';
  };
}

export default function Sidebar({ currentTab, onTabChange, systemHealth }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Video Analysis", icon: BarChart2 },
    { id: "knowledge", label: "Knowledge Base", icon: Database },
    { id: "health", label: "System Health", icon: Activity },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside 
      className="h-screen w-64 fixed left-0 top-0 bg-surface-container border-r border-outline-variant/20 backdrop-blur-xl flex flex-col py-6 z-50 transition-all duration-300"
      id="side-nav-bar"
    >
      <div className="px-6 mb-8">
        <h1 className="text-xl font-bold text-on-surface tracking-tight">Pro-Tech AI</h1>
        <p className="text-xs font-medium text-on-surface-variant opacity-70">V-Analytics Engine</p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "text-secondary border-r-2 border-secondary bg-surface-container-high font-bold"
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-4 space-y-6">
        {/* System Health Widget */}
        <div className="glass-panel p-4 rounded-xl space-y-3">
          <h3 className="text-xs font-semibold text-secondary uppercase tracking-widest font-mono">System Health</h3>
          <div className="space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">PostgreSQL</span>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full status-glow-green ${
                  systemHealth.postgresql === 'healthy' ? 'bg-emerald-500' : 'bg-red-500'
                }`}></span>
                <span className={`text-[10px] ${
                  systemHealth.postgresql === 'healthy' ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {systemHealth.postgresql === 'healthy' ? 'Healthy' : 'Error'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">Qdrant</span>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full status-glow-cyan ${
                  systemHealth.qdrant === 'active' ? 'bg-secondary' : 'bg-amber-500'
                }`}></span>
                <span className={`text-[10px] ${
                  systemHealth.qdrant === 'active' ? 'text-secondary' : 'text-amber-400'
                }`}>
                  {systemHealth.qdrant === 'active' ? 'Active' : 'Offline'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">Redis</span>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full status-glow-cyan ${
                  systemHealth.redis === 'online' ? 'bg-secondary' : 'bg-red-500'
                }`}></span>
                <span className={`text-[10px] ${
                  systemHealth.redis === 'online' ? 'text-secondary' : 'text-red-400'
                }`}>
                  {systemHealth.redis === 'online' ? 'Online' : 'Stopped'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-outline-variant/10 space-y-1">
          <a
            href="#help"
            className="flex items-center gap-3 px-4 py-2 text-xs font-medium text-on-surface-variant hover:text-on-surface rounded transition-all"
          >
            <HelpCircle className="w-4 h-4 text-on-surface-variant" />
            <span>Help</span>
          </a>
          <a
            href="#docs"
            className="flex items-center gap-3 px-4 py-2 text-xs font-medium text-on-surface-variant hover:text-on-surface rounded transition-all"
          >
            <FileText className="w-4 h-4 text-on-surface-variant" />
            <span>Documentation</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
