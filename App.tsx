
import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';
import { Loader } from './components/Loader';
import { AnalysisResult } from './types';
import { analyzeSalesCall } from './services/geminiService';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);

  const handleFileAnalyze = async (file: File) => {
    if (!file) {
      setError('Please select a file first.');
      return;
    }
    
    setAudioFile(file);
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Audio = (reader.result as string).split(',')[1];
        const mimeType = file.type;
        const result = await analyzeSalesCall(base64Audio, mimeType);
        setAnalysisResult(result);
      };
      reader.onerror = () => {
        setError('Failed to read the audio file.');
        setIsLoading(false);
      }
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
        // The loading state is managed within the reader's onloadend/onerror
        // to account for file reading time.
    }
  };
  
  // This effect will be triggered when analysisResult is set
  React.useEffect(() => {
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


  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            Sales Coach AI
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Upload your sales calls and get instant, AI-powered feedback.
          </p>
        </header>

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
            <Dashboard result={analysisResult} audioFileName={audioFile?.name} onReset={handleReset} />
          )}
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Sales Coach AI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
