import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getCarbonAwareSchedule } from '../services/geminiService';
import { SchedulerResult, Region } from '../types';
import { ZapIcon, ClockIcon } from './Icons';

export const Scheduler: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SchedulerResult | null>(null);
  const [jobType, setJobType] = useState("ML Model Training");
  const [duration, setDuration] = useState(2);
  const [region, setRegion] = useState<Region>(Region.US_EAST);

  const handleSchedule = async () => {
    setLoading(true);
    const data = await getCarbonAwareSchedule(region, duration, jobType);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-500/10 rounded-lg">
            <ZapIcon className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Carbon Aware Scheduler</h2>
            <p className="text-sm text-slate-400">Find the greenest time to run your heavy workloads.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-xs text-slate-400 mb-1">Job Description</label>
            <input 
              type="text" 
              value={jobType} 
              onChange={e => setJobType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Duration (Hours)</label>
            <input 
              type="number" 
              value={duration} 
              min={1} 
              max={24}
              onChange={e => setDuration(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <button 
              onClick={handleSchedule}
              disabled={loading}
              className={`w-full py-2 px-4 rounded font-medium text-white transition-colors ${loading ? 'bg-slate-600 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700'}`}
            >
              {loading ? 'Analyzing Grid...' : 'Find Best Time'}
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg min-h-[400px]">
            <h3 className="text-lg font-semibold text-white mb-4">Grid Intensity Forecast (24h)</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.forecast}>
                  <defs>
                    <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="hour" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                  <YAxis stroke="#94a3b8" fontSize={12} label={{ value: 'gCO2/kWh', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    itemStyle={{ color: '#34d399' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="intensity" 
                    stroke="#10b981" 
                    fillOpacity={1} 
                    fill="url(#colorIntensity)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recommendations Section */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
            <h3 className="text-lg font-semibold text-white mb-4">Recommended Windows</h3>
            <div className="space-y-4">
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 relative overflow-hidden group hover:border-emerald-500 transition-colors cursor-pointer">
                  {idx === 0 && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-xs font-bold text-white px-2 py-1 rounded-bl">
                      BEST
                    </div>
                  )}
                  <div className="flex items-center gap-3 mb-2">
                    <ClockIcon className="w-5 h-5 text-emerald-400" />
                    <span className="text-lg font-bold text-white">{rec.startTime}</span>
                  </div>
                  <p className="text-sm text-slate-300 mb-2">{rec.reason}</p>
                  <div className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">
                    Save ~{rec.savedEmissionPercent}% CO2
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};