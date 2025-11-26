import React, { useState, useEffect } from 'react';
import { Resource, EmissionStats, CloudProvider, Region } from './types';
import { analyzeEmissions } from './services/geminiService';
import { ResourceForm } from './components/ResourceForm';
import { EmissionCard } from './components/EmissionCard';
import { Scheduler } from './components/Scheduler';
import { LeafIcon, CloudIcon, TrashIcon, ActivityIcon } from './components/Icons';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'scheduler'>('dashboard');
  const [resources, setResources] = useState<Resource[]>([
    { id: '1', name: 'Primary Web Server', provider: CloudProvider.AWS, type: 'm5.large', count: 2, region: Region.US_EAST },
    { id: '2', name: 'User DB', provider: CloudProvider.AWS, type: 'db.r5.xlarge', count: 1, region: Region.US_EAST },
    { id: '3', name: 'CI/CD Runner', provider: CloudProvider.GITHUB, type: 'Linux Runner', count: 5, region: Region.US_WEST },
  ]);
  const [stats, setStats] = useState<EmissionStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);

  // Trigger analysis when resources change
  useEffect(() => {
    const fetchStats = async () => {
      setLoadingStats(true);
      const data = await analyzeEmissions(resources);
      setStats(data);
      setLoadingStats(false);
    };
    
    // Debounce slightly to avoid too many calls
    const timer = setTimeout(fetchStats, 800);
    return () => clearTimeout(timer);
  }, [resources]);

  const addResource = (newRes: Omit<Resource, 'id'>) => {
    setResources([...resources, { ...newRes, id: crypto.randomUUID() }]);
  };

  const removeResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 p-2 rounded-lg">
                <LeafIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-500">
                GreenOps
              </span>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'dashboard' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('scheduler')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'scheduler' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                Carbon Scheduler
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' ? (
          <div className="space-y-8">
            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <EmissionCard 
                title="Est. Monthly Emissions" 
                value={loadingStats || !stats ? "..." : (stats.totalCo2Grams / 1000).toFixed(1)} 
                unit="kg CO2e"
                subtitle="Based on active resources"
                icon={<CloudIcon className="w-6 h-6 text-emerald-400" />}
                colorClass="bg-slate-800"
              />
              <EmissionCard 
                title="Tree Offset" 
                value={loadingStats || !stats ? "..." : stats.equivalencyTrees.toFixed(1)} 
                unit="Trees"
                subtitle="Required for sequestration/yr"
                icon={<LeafIcon className="w-6 h-6 text-green-400" />}
                colorClass="bg-slate-800"
              />
              <EmissionCard 
                title="Distance Equiv." 
                value={loadingStats || !stats ? "..." : stats.equivalencyMiles.toFixed(0)} 
                unit="Miles"
                subtitle="Driven in avg. passenger car"
                icon={<ActivityIcon className="w-6 h-6 text-orange-400" />}
                colorClass="bg-slate-800"
              />
            </div>

            {/* AI Recommendations */}
            {stats && stats.recommendations.length > 0 && (
              <div className="bg-gradient-to-r from-emerald-900/30 to-slate-800 border border-emerald-500/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                  <LeafIcon className="w-5 h-5" />
                  AI Optimization Insights
                </h3>
                <ul className="space-y-2">
                  {stats.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="text-emerald-500 mt-1">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Resources List & Form */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <ResourceForm onAdd={addResource} />
                
                <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden">
                  <div className="p-4 border-b border-slate-700">
                    <h3 className="font-semibold text-white">Active Resources</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-400">
                      <thead className="bg-slate-900/50 uppercase font-medium">
                        <tr>
                          <th className="px-6 py-3">Name</th>
                          <th className="px-6 py-3">Provider</th>
                          <th className="px-6 py-3">Type</th>
                          <th className="px-6 py-3">Count</th>
                          <th className="px-6 py-3">Region</th>
                          <th className="px-6 py-3">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {resources.map((res) => (
                          <tr key={res.id} className="hover:bg-slate-700/30 transition-colors">
                            <td className="px-6 py-4 font-medium text-white">{res.name}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                res.provider === CloudProvider.AWS ? 'bg-yellow-900/30 text-yellow-500' : 
                                res.provider === CloudProvider.AZURE ? 'bg-blue-900/30 text-blue-500' : 
                                'bg-slate-700 text-slate-300'
                              }`}>
                                {res.provider}
                              </span>
                            </td>
                            <td className="px-6 py-4">{res.type}</td>
                            <td className="px-6 py-4">{res.count}</td>
                            <td className="px-6 py-4">{res.region}</td>
                            <td className="px-6 py-4">
                              <button 
                                onClick={() => removeResource(res.id)}
                                className="text-slate-500 hover:text-red-400 transition-colors"
                              >
                                <TrashIcon className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {resources.length === 0 && (
                          <tr>
                            <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                              No resources tracked. Add one above.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                   <h4 className="font-semibold text-white mb-2">Why GreenOps?</h4>
                   <p className="text-sm text-slate-400 leading-relaxed">
                     Data centers account for ~1-2% of global electricity demand. Optimizing your "Software Carbon Intensity" (SCI) is crucial for sustainability goals (ESG) and often reduces costs (FinOps).
                   </p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                   <h4 className="font-semibold text-white mb-2">Current Grid Status</h4>
                   <div className="flex items-center gap-3 mt-4">
                     <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                     <span className="text-sm text-slate-300">US-East: <span className="text-emerald-400 font-medium">Clean (Wind High)</span></span>
                   </div>
                   <div className="flex items-center gap-3 mt-2">
                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                     <span className="text-sm text-slate-300">EU-Central: <span className="text-yellow-400 font-medium">Moderate</span></span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Scheduler />
        )}
      </main>
    </div>
  );
}

export default App;