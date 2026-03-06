import React, { useState } from 'react';

export default function PatientForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    id: '', age: '', condition: '', gender: '', location: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, age: parseInt(formData.age, 10) });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
      <h2 className="text-xl font-semibold mb-4 text-slate-800">New Patient Entry</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium leading-6 text-slate-900">Patient ID</label>
          <input name="id" value={formData.id} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 text-slate-900">Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 text-slate-900">Condition/Diagnosis</label>
          <input name="condition" value={formData.condition} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 text-slate-900">Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3">
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium leading-6 text-slate-900">Location (City/Region)</label>
          <input name="location" value={formData.location} onChange={handleChange} required className="mt-1 block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3" />
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="submit" className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors">
          Add Patient
        </button>
      </div>
    </form>
  );
}
