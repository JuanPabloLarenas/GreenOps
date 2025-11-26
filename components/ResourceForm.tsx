import React, { useState } from 'react';
import { CloudProvider, Region, Resource } from '../types';
import { PlusIcon } from './Icons';

interface ResourceFormProps {
  onAdd: (resource: Omit<Resource, 'id'>) => void;
}

export const ResourceForm: React.FC<ResourceFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [provider, setProvider] = useState<CloudProvider>(CloudProvider.AWS);
  const [type, setType] = useState('t3.medium');
  const [count, setCount] = useState(1);
  const [region, setRegion] = useState<Region>(Region.US_EAST);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ name, provider, type, count, region });
    setName('');
    setType('t3.medium');
    setCount(1);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <PlusIcon className="w-5 h-5 text-emerald-500" />
        Add Resource
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Friendly Name</label>
          <input
            type="text"
            required
            placeholder="e.g. Web Server"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Provider</label>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as CloudProvider)}
            className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {Object.values(CloudProvider).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Type</label>
          <input
            type="text"
            required
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Count</label>
          <input
            type="number"
            min="1"
            required
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Region</label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as Region)}
            className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {Object.values(Region).map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 rounded transition-colors">
        Add to Inventory
      </button>
    </form>
  );
};