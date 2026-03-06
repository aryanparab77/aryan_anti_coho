import React, { useState } from 'react';

export default function TrialForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    id: '', inclusion_criteria: '', exclusion_criteria: '', location: '', phase: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
      <h2 className="text-xl font-semibold mb-4 text-slate-800">New Clinical Trial</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium leading-6 text-slate-900">Trial ID</label>
          <input name="id" value={formData.id} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 text-slate-900">Phase</label>
          <select name="phase" value={formData.phase} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3">
            <option value="">Select Phase</option>
            <option value="Phase 1">Phase 1</option>
            <option value="Phase 2">Phase 2</option>
            <option value="Phase 3">Phase 3</option>
            <option value="Phase 4">Phase 4</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium leading-6 text-slate-900">Location</label>
          <input name="location" value={formData.location} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium leading-6 text-slate-900">Inclusion Criteria (Free Text)</label>
          <textarea name="inclusion_criteria" rows="3" value={formData.inclusion_criteria} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" placeholder="e.g. Age between 40 and 65 with Type 2 Diabetes" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium leading-6 text-slate-900">Exclusion Criteria (Free Text)</label>
          <textarea name="exclusion_criteria" rows="3" value={formData.exclusion_criteria} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" placeholder="e.g. History of heart disease" />
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="submit" className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors">
          Add Trial
        </button>
      </div>
    </form>
  );
}
