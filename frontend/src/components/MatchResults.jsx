import React from 'react';
import ExplanationPanel from './ExplanationPanel';

export default function MatchResults({ matches }) {
  if (!matches || matches.length === 0) {
    return <div className="text-slate-500 italic mt-6">No matches found yet. Select a patient and click "Find Matches".</div>;
  }

  return (
    <div className="mt-8 space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Top Trial Matches</h2>
      <div className="grid gap-6">
        {matches.map((match, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 flex flex-col md:flex-row">
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 border-b border-blue-100 pb-2 mb-2 inline-block">Trial ID: {match.trial_id}</h3>
                  <p className="text-sm text-slate-500">Location: {match.location || 'Unknown'} | Phase: {match.phase || 'N/A'}</p>
                </div>
                <div className="text-center bg-blue-50 rounded-lg p-3 border border-blue-100">
                  <span className="block text-sm font-medium text-blue-600 uppercase tracking-wide">Match Score</span>
                  <span className="block text-3xl font-bold text-blue-700">{Math.round(match.match_score * 100)}%</span>
                </div>
              </div>
              
              <ExplanationPanel explanations={match.explanation} />
              
            </div>
            <div className="bg-slate-50 p-6 md:w-64 border-t md:border-t-0 md:border-l border-slate-200 flex items-center justify-center">
               <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-150 ease-in-out">
                 Review Details
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
