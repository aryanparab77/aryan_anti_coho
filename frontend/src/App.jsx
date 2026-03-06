import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import PatientForm from './components/PatientForm';
import TrialForm from './components/TrialForm';
import MatchResults from './components/MatchResults';

// Mock Patient Data for prototype dashboard
const mockPatient = {
  id: "PT-901",
  age: 55,
  condition: "Type 2 Diabetes, Hypertension",
  gender: "Male",
  location: "New York, NY"
};

// Mock Trials Data for prototype dashboard
const mockTrials = [
  {
    id: "NCT100123",
    inclusion_criteria: "Age between 40 and 65. Diagnosis of Type 2 Diabetes. Must be Male.",
    exclusion_criteria: "History of cancer.",
    location: "New York, NY",
    phase: "Phase 2"
  },
  {
    id: "NCT200456",
    inclusion_criteria: "Age > 18 years. Diagnosis of Type 2 Diabetes.",
    exclusion_criteria: "History of hypertension.",
    location: "Boston, MA",
    phase: "Phase 3"
  },
  {
    id: "NCT300789",
    inclusion_criteria: "Age between 50 and 70. Diagnosis of Alzheimer's.",
    exclusion_criteria: "Severe heart disease.",
    location: "New York, NY",
    phase: "Phase 1"
  }
];

function Dashboard() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFindMatches = async () => {
    setLoading(true);
    setError(null);
    try {
      // In a real app, this would fetch the patient and all active trials from Supabase.
      // For this prototype, we send the mocked data to the AI Engine for matching.
      const response = await axios.post('http://localhost:8000/match', {
        patient: mockPatient,
        trials: mockTrials
      });
      setMatches(response.data.matches);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch matches. Ensure the AI Engine is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 mb-2">Clinical Trial Matcher</h1>
      <p className="mb-6 text-slate-600">Select a patient profile to automatically find matching clinical trials based on structured rules and AI similarity.</p>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-xl font-semibold text-slate-800">Current Patient Profile</h2>
           <button 
             onClick={handleFindMatches} 
             disabled={loading}
             className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all flex items-center justify-center min-w-[180px]"
           >
             {loading ? "Analyzing..." : "Find Matches AI ✨"}
           </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
           <div><span className="block text-xs font-semibold text-slate-500 uppercase">Patient ID</span><span className="font-medium">{mockPatient.id}</span></div>
           <div><span className="block text-xs font-semibold text-slate-500 uppercase">Age / Gender</span><span className="font-medium">{mockPatient.age} / {mockPatient.gender}</span></div>
           <div className="col-span-2 md:col-span-1"><span className="block text-xs font-semibold text-slate-500 uppercase">Condition</span><span className="font-medium">{mockPatient.condition}</span></div>
           <div><span className="block text-xs font-semibold text-slate-500 uppercase">Location</span><span className="font-medium">{mockPatient.location}</span></div>
        </div>
        {error && <div className="mt-4 text-red-600 text-sm">{error}</div>}
      </div>

      <MatchResults matches={matches} />
    </div>
  );
}

const Patients = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-slate-800 mb-6">Patient Management</h1>
    <PatientForm onSubmit={(data) => console.log('Saved Patient:', data)} />
  </div>
);

const Trials = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-slate-800 mb-6">Clinical Trial Management</h1>
    <TrialForm onSubmit={(data) => console.log('Saved Trial:', data)} />
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
        <nav className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col gap-2 shadow-sm z-10">
          <div className="flex items-center gap-2 mb-8">
             <div className="bg-blue-600 p-2 rounded-lg">
               <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
               </svg>
             </div>
             <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">TrialMatch AI</span>
          </div>
          
          <Link to="/" className="text-slate-600 hover:text-blue-700 hover:bg-blue-50 font-medium p-3 rounded-lg transition-colors flex items-center gap-3">
             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
             Dashboard
          </Link>
          <Link to="/patients" className="text-slate-600 hover:text-blue-700 hover:bg-blue-50 font-medium p-3 rounded-lg transition-colors flex items-center gap-3">
             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
             Patients
          </Link>
          <Link to="/trials" className="text-slate-600 hover:text-blue-700 hover:bg-blue-50 font-medium p-3 rounded-lg transition-colors flex items-center gap-3">
             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
             Clinical Trials
          </Link>
        </nav>

        <main className="flex-1 overflow-auto bg-slate-50/50">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/trials" element={<Trials />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
