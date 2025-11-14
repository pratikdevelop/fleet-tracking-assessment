
import React from 'react';
import { CoachingCardData } from '../types';
import { CheckIcon, LightBulbIcon } from './icons';

interface CoachingCardProps {
  data: CoachingCardData;
}

export const CoachingCard: React.FC<CoachingCardProps> = ({ data }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700 sticky top-8">
      <h3 className="text-2xl font-bold mb-4 text-white">AI Coaching Card</h3>
      
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-green-400 flex items-center mb-3">
            <CheckIcon className="w-6 h-6 mr-2" />
            What Went Well
        </h4>
        <ul className="space-y-2 list-inside">
            {Array.isArray(data.strengths) && data.strengths.length > 0 ? (
                data.strengths.map((item, index) => (
                    <li key={index} className="text-gray-300 flex items-start">
                        <span className="text-green-400 mr-2 mt-1">&#8226;</span>
                        {item}
                    </li>
                ))
            ) : (
                <li className="text-gray-400">No specific strengths were identified.</li>
            )}
        </ul>
      </div>

      <div>
        <h4 className="text-lg font-semibold text-yellow-400 flex items-center mb-3">
            <LightBulbIcon className="w-6 h-6 mr-2" />
            Missed Opportunities
        </h4>
        <ul className="space-y-2 list-inside">
            {Array.isArray(data.opportunities) && data.opportunities.length > 0 ? (
                data.opportunities.map((item, index) => (
                    <li key={index} className="text-gray-300 flex items-start">
                        <span className="text-yellow-400 mr-2 mt-1">&#8226;</span>
                        {item}
                    </li>
                ))
            ) : (
                <li className="text-gray-400">No specific opportunities were identified.</li>
            )}
        </ul>
      </div>
    </div>
  );
};