
import React, { useRef, useEffect } from 'react';
import { TranscriptEntry } from '../types';
import { timestampToSeconds } from '../services/utils';

interface TranscriptProps {
  transcript: TranscriptEntry[];
  currentTime: number;
}

const SpeakerIcon: React.FC<{ speaker: string }> = ({ speaker }) => {
    const isSalesperson = speaker.toLowerCase().includes('salesperson');
    return (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${isSalesperson ? 'bg-indigo-500' : 'bg-purple-500'}`}>
            <span className="text-white font-bold">{speaker.charAt(0).toUpperCase()}</span>
        </div>
    );
};

export const Transcript: React.FC<TranscriptProps> = ({ transcript, currentTime }) => {
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!Array.isArray(transcript)) return;

    // Find the index of the currently active transcript entry
    const activeEntryIndex = transcript.findIndex((entry, index) => {
      const entryStartSeconds = timestampToSeconds(entry.timestamp);
      // The end time of an entry is the start time of the next one
      const nextEntryStartSeconds =
        index + 1 < transcript.length
          ? timestampToSeconds(transcript[index + 1].timestamp)
          : Infinity;
      return currentTime >= entryStartSeconds && currentTime < nextEntryStartSeconds;
    });

    if (activeEntryIndex !== -1) {
      entryRefs.current[activeEntryIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentTime, transcript]);

  if (!Array.isArray(transcript) || transcript.length === 0) {
    return (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-white">Call Transcript</h3>
            <p className="text-gray-400">Transcript data is not available.</p>
        </div>
    );
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
      <h3 className="text-2xl font-bold mb-4 text-white">Call Transcript</h3>
      <div ref={scrollContainerRef} className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {transcript.map((entry, index) => {
          const entryStartSeconds = timestampToSeconds(entry.timestamp);
          const nextEntryStartSeconds = index + 1 < transcript.length ? timestampToSeconds(transcript[index + 1].timestamp) : Infinity;
          const isActive = currentTime >= entryStartSeconds && currentTime < nextEntryStartSeconds;

          const baseClasses = 'flex items-start p-3 rounded-lg transition-all duration-300 transform';
          const speakerBg = entry.speaker.toLowerCase().includes('salesperson') ? 'bg-gray-700/50' : '';
          const activeClasses = 'bg-indigo-900/60 ring-2 ring-indigo-500 scale-[1.02]';

          return (
            <div 
              key={index} 
              // FIX: The ref callback for an array of refs should not return a value. 
              // Changed implicit return with parentheses to a function body with curly braces.
              ref={(el) => {entryRefs.current[index] = el}}
              className={`${baseClasses} ${isActive ? activeClasses : speakerBg}`}
            >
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
          )
        })}
      </div>
    </div>
  );
};