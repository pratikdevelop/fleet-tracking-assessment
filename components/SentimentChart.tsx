
import React from 'react';
import { SentimentDataPoint } from '../types';

interface SentimentChartProps {
  data: SentimentDataPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-700/80 backdrop-blur-sm p-3 rounded-lg border border-gray-600 shadow-lg">
          <p className="label text-white font-bold">{`Time: ${label}`}</p>
          <p className="intro text-indigo-400">{`Engagement: ${payload[0].value}`}</p>
          <p className="desc text-gray-300">{`Sentiment: ${payload[0].payload.sentiment}`}</p>
        </div>
      );
    }
  
    return null;
};

export const SentimentChart: React.FC<SentimentChartProps> = ({ data }) => {
  // Access Recharts from the window object inside the component to ensure it has loaded
  const Recharts = (window as any).Recharts;

  if (!Recharts || !Recharts.ResponsiveContainer) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700 flex items-center justify-center" style={{minHeight: '350px'}}>
        <p className="text-gray-400">Loading Chart Library...</p>
      </div>
    );
  }
  
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold mb-6 text-white">Engagement Over Time</h3>
        <div style={{ width: '100%', height: 300 }} className="flex items-center justify-center">
            <p className="text-gray-400">No engagement data available to display.</p>
        </div>
      </div>
    );
  }

  const { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } = Recharts;

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
      <h3 className="text-2xl font-bold mb-6 text-white">Engagement Over Time</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <AreaChart
            data={data}
            margin={{
              top: 5, right: 30, left: -10, bottom: 5,
            }}
          >
            <defs>
                <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis dataKey="timestamp" stroke="#a0aec0" />
            <YAxis domain={[0, 10]} stroke="#a0aec0" />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#a0aec0' }} />
            <Area type="monotone" dataKey="engagement" name="Engagement Score" stroke="#6366f1" fillOpacity={1} fill="url(#colorEngagement)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
