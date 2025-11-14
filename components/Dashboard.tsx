
import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { Transcript } from './Transcript';
import { SentimentChart } from './SentimentChart';
import { CoachingCard } from './CoachingCard';
import { AudioPlayer } from './AudioPlayer';

interface DashboardProps {
  result: AnalysisResult;
  audioFile: File | null;
  onReset: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ result, audioFile, onReset }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const audioFileName = audioFile?.name;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Analysis Dashboard</h2>
          {audioFileName && <p className="text-gray-400 mt-1">Showing results for: <span className="font-medium text-gray-300">{audioFileName}</span></p>}
        </div>
        <button
            onClick={onReset}
            className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center self-end sm:self-center"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 9a9 9 0 0114.13-5.22M20 15a9 9 0 01-14.13 5.22" />
            </svg>
            Analyze Another Call
        </button>
      </div>

      {audioFile && (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-4 text-white">Call Recording</h3>
          <AudioPlayer file={audioFile} onTimeUpdate={setCurrentTime} />
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {result.sentimentData && <SentimentChart data={result.sentimentData} />}
          {result.transcript && <Transcript transcript={result.transcript} currentTime={currentTime} />}
        </div>
        <div className="lg:col-span-1">
          {result.coachingCard && <CoachingCard data={result.coachingCard} />}
        </div>
      </div>
    </div>
  );
};