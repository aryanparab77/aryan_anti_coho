import React from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/20/solid';

export default function ExplanationPanel({ explanations }) {
  if (!explanations || explanations.length === 0) return null;

  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wider">AI Explainability</h4>
      <ul className="space-y-2">
        {explanations.map((exp, idx) => {
          // A simple heuristic for styling explanations based on text content (mocking AI output)
          let Icon = CheckCircleIcon;
          let colorClass = "text-green-600";
          let bgClass = "bg-green-50";
          
          if (exp.toLowerCase().includes('fail') || exp.toLowerCase().includes('not met') || exp.toLowerCase().includes('mismatch')) {
             Icon = XCircleIcon;
             colorClass = "text-red-500";
             bgClass = "bg-red-50";
          } else if (exp.toLowerCase().includes('partial') || exp.toLowerCase().includes('warning')) {
             Icon = ExclamationTriangleIcon;
             colorClass = "text-amber-500";
             bgClass = "bg-amber-50";
          }

          return (
            <li key={idx} className={`flex items-start p-2 rounded-md ${bgClass}`}>
              <Icon className={`h-5 w-5 mr-3 flex-shrink-0 ${colorClass}`} aria-hidden="true" />
              <span className={`text-sm text-slate-700`}>{exp}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
