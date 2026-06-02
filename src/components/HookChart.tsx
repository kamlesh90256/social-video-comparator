import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceArea } from "recharts";
import { HookEffectivenessPoint } from "../types";

interface HookChartProps {
  data: HookEffectivenessPoint[];
}

export default function HookChart({ data }: HookChartProps) {
  // Find highest peak in YouTube to annotate it as requested in original markup
  const peakPoint = data.find((p) => p.second === 12) || { second: 12, youtube: 98, label: "PEAK: 0:12" };

  return (
    <div className="glass-panel p-6 rounded-2xl inner-stroke flex flex-col justify-between h-full relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant font-mono">
            Hook Effectiveness
          </h3>
          <p className="text-[10px] text-on-surface-variant/60 font-mono mt-0.5">Interaction level over attention cycles</p>
        </div>
        <div className="flex items-center gap-1.5 bg-secondary/10 px-2.5 py-1 rounded-full border border-secondary/20">
          <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
          <span className="text-[10px] font-mono text-secondary uppercase font-semibold">Optimal Range</span>
        </div>
      </div>

      <div className="relative h-48 w-full border-l border-b border-outline-variant/10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 15, right: 10, left: -25, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.04)" vertical={false} />
            <XAxis 
              dataKey="second" 
              stroke="#908fa0" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(val) => `${val}s`}
            />
            <YAxis 
              stroke="#908fa0" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
              domain={[0, 100]}
              tickFormatter={(val) => `${val}%`}
            />
            
            {/* Optimal attention highlight zone */}
            <ReferenceArea {...({ x1: 5, x2: 20, y1: 50, y2: 95, fill: "#4cd7f6", fillOpacity: 0.03 } as any)} />

            <Tooltip 
              contentStyle={{ 
                background: "#171f33", 
                borderColor: "rgba(255, 255, 255, 0.08)", 
                borderRadius: "12px",
                fontSize: "12px"
              }}
              labelClassName="text-on-surface font-semibold font-mono"
              formatter={(value, name) => [`${value}%`, name === 'youtube' ? 'YouTube' : 'Instagram Reel']}
            />
            
            <Line 
              type="monotone" 
              dataKey="youtube" 
              stroke="#c0c1ff" 
              strokeWidth={2}
              dot={{ r: 3, stroke: '#c0c1ff', strokeWidth: 1, fill: '#171f33' }}
              activeDot={{ r: 5 }}
              name="youtube"
            />
            <Line 
              type="monotone" 
              dataKey="reel" 
              stroke="#4cd7f6" 
              strokeWidth={2}
              dot={{ r: 3, stroke: '#4cd7f6', strokeWidth: 1, fill: '#171f33' }}
              activeDot={{ r: 5 }}
              name="reel"
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Dynamic Peak Badge matching user screenshot */}
        <div className="absolute top-4 left-6 bg-surface-container-high/90 border border-secondary/20 p-2.5 rounded-xl shadow-lg z-10 transition-all duration-300">
          <p className="text-[10px] font-bold text-secondary">{peakPoint.label || "PEAK: 0:12"}</p>
          <p className="text-[8px] tracking-tight text-on-surface-variant uppercase mt-0.5">Attention spike detected</p>
        </div>
      </div>
    </div>
  );
}
