
import React, { useState, useEffect } from 'react';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';
import { Loader } from './components/Loader';
import { AnalysisResult } from './types';
import { analyzeSalesCall } from './services/geminiService';
import { LandingPage } from './components/LandingPage';
import { SignInPage } from './components/SignInPage';
import { SignUpPage } from './components/SignUpPage';
import { PricingPage } from './components/PricingPage';
import { AuthenticatedHeader } from './components/AuthenticatedHeader';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [page, setPage] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => {
      setPage(window.location.pathname);
    };
    window.addEventListener('popstate', onLocationChange);
    return () => window.removeEventListener('popstate', onLocationChange);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setPage(path);
  };
  
  const handleFileAnalyze = async (file: File) => {
    if (!file) {
      setError('Please select a file first.');
      return;
    }
    
    setAudioFile(file);
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Audio = (reader.result as string).split(',')[1];
        const mimeType = file.type;
        const result = await analyzeSalesCall(base64Audio, mimeType);
        setAnalysisResult(result);
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      setError('Failed to read the audio file.');
      setIsLoading(false);
    }
    reader.readAsDataURL(file);
  };
  
  useEffect(() => {
    if(analysisResult){
        setIsLoading(false);
    }
  }, [analysisResult]);

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
    setAudioFile(null);
  };
  
  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate('/dashboard');
  };

  const handleLogout = () => {
      handleReset();
      setIsAuthenticated(false);
      navigate('/');
  }
  
  const renderDashboard = () => (
     <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <AuthenticatedHeader onLogout={handleLogout} />
        <main>
          {!analysisResult && !isLoading && (
            <FileUpload onAnalyze={handleFileAnalyze} isLoading={isLoading} />
          )}
          {isLoading && <Loader />}
          {error && !isLoading && (
            <div className="text-center p-8 bg-gray-800 rounded-lg shadow-xl">
              <p className="text-red-400 text-xl mb-4">Analysis Failed</p>
              <p className="text-gray-300 mb-6">{error}</p>
              <button
                onClick={handleReset}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                Try Again
              </button>
            </div>
          )}
          {analysisResult && !isLoading && (
            <Dashboard result={analysisResult} audioFile={audioFile} onReset={handleReset} />
          )}
        </main>
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Sales Coach AI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );

  const renderPage = () => {
    if (isAuthenticated) {
        if (page === '/dashboard') {
            return renderDashboard();
        }
        // Redirect authenticated users from other pages to dashboard
        navigate('/dashboard');
        return renderDashboard();
    }

    switch (page) {
      case '/signin':
        return <SignInPage onLogin={handleLogin} navigate={navigate} />;
      case '/signup':
        return <SignUpPage onSignUp={handleLogin} navigate={navigate} />; // onSignUp logs in user directly
      case '/pricing':
        return <PricingPage navigate={navigate} />;
      default:
        return <LandingPage navigate={navigate} />;
    }
  };

  return <>{renderPage()}</>;
};

export default App;
