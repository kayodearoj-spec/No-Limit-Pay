import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', rate: 1450 },
  { name: 'Tue', rate: 1480 },
  { name: 'Wed', rate: 1465 },
  { name: 'Thu', rate: 1510 },
  { name: 'Fri', rate: 1495 },
  { name: 'Sat', rate: 1525 },
  { name: 'Sun', rate: 1540 },
];

export default function ExchangeGraph({ base = 'USD', target = 'NGN' }: { base?: string, target?: string }) {
  return (
    <div className="w-full h-32 mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C55E" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="rate" 
            stroke="#22C55E" 
            strokeWidth={4}
            fillOpacity={1} 
            fill="url(#colorRate)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
