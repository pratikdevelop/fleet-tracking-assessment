
import React from 'react';
import { AnalysisResult } from '../types';
import { Transcript } from './Transcript';
import { SentimentChart } from './SentimentChart';
import { CoachingCard } from './CoachingCard';

interface DashboardProps {
  result: AnalysisResult;
  audioFileName?: string;
  onReset: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ result, audioFileName, onReset }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Analysis Dashboard</h2>
          {audioFileName && <p className="text-gray-400 mt-1">Showing results for: <span className="font-medium text-gray-300">{audioFileName}</span></p>}
        </div>
        <button
            onClick={onReset}
            className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 9a9 9 0 0114.13-5.22M20 15a9 9 0 01-14.13 5.22" />
            </svg>
            Analyze Another Call
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <SentimentChart data={result.sentimentData} />
          <Transcript transcript={result.transcript} />
        </div>
        <div className="lg:col-span-1">
          <CoachingCard data={result.coachingCard} />
        </div>
      </div>
    </div>
  );
};
