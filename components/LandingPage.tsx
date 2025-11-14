
import React, { useState } from 'react';

interface LandingPageProps {
  onLogin: () => void;
}

const Feature: React.FC<{title: string, description: string}> = ({title, description}) => (
    <div className="bg-gray-800/30 p-4 rounded-lg border border-gray-700/50">
        <h3 className="text-xl font-semibold text-indigo-400">{title}</h3>
        <p className="mt-2 text-gray-400">{description}</p>
    </div>
);


export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here.
    // For this demo, we'll just log the user in.
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center justify-center p-4">
      <div className="max-w-7xl mx-auto text-center">
        <header className="mb-12">
          <h1 className="text-5xl sm:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            Sales Coach AI
          </h1>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
            Transform your sales calls into actionable coaching insights.
          </p>
        </header>

        <main className="grid md:grid-cols-2 gap-10 items-center">
          <div className="text-left space-y-6">
             <Feature title="AI-Powered Transcription" description="Get accurate, speaker-diarized transcripts of your calls in minutes." />
             <Feature title="Sentiment Analysis" description="Visualize call engagement and sentiment over time to understand key moments." />
             <Feature title="Personalized Coaching" description="Receive a custom coaching card with your strengths and areas for improvement." />
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-700">
            <h2 className="text-3xl font-bold text-white mb-6">Get Started</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 text-left mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 text-left mb-2">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 transition-all duration-300"
              >
                Login & Start Analyzing
              </button>
            </form>
             <p className="text-xs text-gray-500 mt-4">
                Note: Authentication is mocked. Any email/password will work.
            </p>
          </div>
        </main>
        
        <footer className="text-center mt-16 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Sales Coach AI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};
