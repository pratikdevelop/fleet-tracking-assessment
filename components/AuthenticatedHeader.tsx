
import React from 'react';

// Header for authenticated users with a logout button
export const AuthenticatedHeader: React.FC<{ onLogout: () => void }> = ({ onLogout }) => (
    <header className="mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-left">
           <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            Sales Coach AI
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Upload your sales calls and get instant, AI-powered feedback.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 self-end sm:self-center"
        >
          Logout
        </button>
      </div>
    </header>
);
