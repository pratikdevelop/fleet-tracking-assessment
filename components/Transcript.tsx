
import React from 'react';
import { TranscriptEntry } from '../types';

interface TranscriptProps {
  transcript: TranscriptEntry[];
}

const SpeakerIcon: React.FC<{ speaker: string }> = ({ speaker }) => {
    const isSalesperson = speaker.toLowerCase().includes('salesperson');
    return (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${isSalesperson ? 'bg-indigo-500' : 'bg-purple-500'}`}>
            <span className="text-white font-bold">{speaker.charAt(0).toUpperCase()}</span>
        </div>
    );
};

export const Transcript: React.FC<TranscriptProps> = ({ transcript }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
      <h3 className="text-2xl font-bold mb-4 text-white">Call Transcript</h3>
      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {transcript.map((entry, index) => (
          <div key={index} className={`flex items-start p-3 rounded-lg ${entry.speaker.toLowerCase().includes('salesperson') ? 'bg-gray-700/50' : ''}`}>
             <SpeakerIcon speaker={entry.speaker} />
             <div className="w-full">
                <div className="flex justify-between items-baseline">
                    <p className={`font-bold ${entry.speaker.toLowerCase().includes('salesperson') ? 'text-indigo-400' : 'text-purple-400'}`}>
                        {entry.speaker}
                    </p>
                    <p className="text-xs text-gray-500">{entry.timestamp}</p>
                </div>
                <p className="text-gray-300 mt-1">{entry.text}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
