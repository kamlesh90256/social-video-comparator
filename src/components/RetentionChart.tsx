import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { RetentionPoint } from "../types";
import { MoreVertical } from "lucide-react";

interface RetentionChartProps {
  data: RetentionPoint[];
}

export default function RetentionChart({ data }: RetentionChartProps) {
  return (
    <div className="glass-panel p-6 rounded-2xl inner-stroke flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant font-mono">
            Retention Analysis
          </h3>
          <p className="text-[10px] text-on-surface-variant/60 font-mono mt-0.5">Audience hold percentage per second</p>
        </div>
        <button className="text-on-surface-variant hover:text-on-surface p-1 hover:bg-surface-container-high rounded-md transition-all cursor-pointer">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorYt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c0c1ff" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#c0c1ff" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorReel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4cd7f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#4cd7f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />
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
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle" 
              iconSize={8} 
              wrapperStyle={{ fontSize: '11px', fontFamily: 'Inter' }}
            />
            <Area 
              type="monotone" 
              dataKey="youtube" 
              stroke="#c0c1ff" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorYt)" 
              name="youtube"
            />
            <Area 
              type="monotone" 
              dataKey="reel" 
              stroke="#4cd7f6" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorReel)" 
              name="reel"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center mt-3 text-[10px] font-mono text-on-surface-variant">
        <span>0:00</span>
        <span>Duration (sec)</span>
        <span>1:30</span>
      </div>
    </div>
  );
}
