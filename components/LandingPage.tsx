
import React from 'react';

interface LandingPageProps {
  navigate: (path: string) => void;
}

const Feature: React.FC<{title: string, description: string, icon: React.ReactNode}> = ({title, description, icon}) => (
    <div className="bg-gray-800/30 p-6 rounded-lg border border-gray-700/50 text-left transform hover:scale-105 hover:border-indigo-500 transition-all duration-300">
        <div className="flex items-center mb-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg mr-4">{icon}</div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
        </div>
        <p className="mt-2 text-gray-400">{description}</p>
    </div>
);

const PricingCard: React.FC<{ plan: string, price: string, description: string, features: string[], popular?: boolean }> = ({ plan, price, description, features, popular }) => (
    <div className={`bg-gray-800/50 rounded-2xl p-8 border ${popular ? 'border-indigo-500 ring-2 ring-indigo-500' : 'border-gray-700'} relative flex flex-col transform hover:scale-105 transition-transform duration-300`}>
        {popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-500 text-white text-sm font-semibold rounded-full">Most Popular</div>}
        <h3 className="text-2xl font-bold text-white">{plan}</h3>
        <p className="mt-4 text-gray-400">{description}</p>
        <div className="mt-6">
            <span className="text-5xl font-extrabold text-white">{price}</span>
            { price !== 'Contact Us' && <span className="text-lg text-gray-400">/ month</span> }
        </div>
        <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-green-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
    </div>
);


const Nav: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="flex items-center">
                    <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600 cursor-pointer" onClick={() => navigate('/')}>Sales Coach AI</span>
                </div>
                <div className="hidden md:block">
                    <div className="ml-10 flex items-baseline space-x-4">
                        <button onClick={() => navigate('/pricing')} className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Pricing</button>
                        <button onClick={() => navigate('/signin')} className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Sign In</button>
                        <button onClick={() => navigate('/signup')} className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">Sign Up</button>
                    </div>
                </div>
            </div>
        </div>
    </nav>
);

export const LandingPage: React.FC<LandingPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Nav navigate={navigate} />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="text-center py-20 sm:py-32 px-4">
          <h1 className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600 leading-tight">
            Unlock Your Sales Potential.
          </h1>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
            Sales Coach AI analyzes your call recordings to provide actionable insights, helping you close more deals and master your craft.
          </p>
          <div className="mt-10">
            <button
              onClick={() => navigate('/signup')}
              className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get Started for Free
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-900/50 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-12">Why Sales Coach AI?</h2>
            <div className="grid md:grid-cols-3 gap-8">
               <Feature 
                  title="AI-Powered Transcription" 
                  description="Get accurate, speaker-diarized transcripts of your calls in minutes." 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h6l2-2h2l-2 2z" /></svg>}
               />
               <Feature 
                  title="Sentiment Analysis" 
                  description="Visualize call engagement and sentiment over time to understand key moments." 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                />
               <Feature 
                  title="Personalized Coaching" 
                  description="Receive a custom coaching card with your strengths and areas for improvement." 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                />
            </div>
          </div>
        </section>
        
        {/* Pricing Section */}
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-gray-400 text-center mb-12 max-w-2xl mx-auto">Choose the plan that's right for you. Get started for free, no credit card required.</p>
            <div className="grid md:grid-cols-2 gap-8">
                <PricingCard 
                    plan="Starter"
                    price="$0"
                    description="For individuals getting started with call analysis."
                    features={[
                        "5 call uploads per month",
                        "AI Transcription",
                        "Basic Sentiment Analysis",
                    ]}
                />
                <PricingCard 
                    plan="Pro"
                    price="$49"
                    description="For sales professionals who want to accelerate their growth."
                    features={[
                        "50 call uploads per month",
                        "Advanced Sentiment Analysis",
                        "AI Coaching Card",
                    ]}
                    popular
                />
            </div>
            <div className="text-center mt-12">
                <button
                  onClick={() => navigate('/pricing')}
                  className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors duration-300 text-lg group"
                >
                  View all features & plans <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </button>
            </div>
          </div>
        </section>

        <footer className="text-center py-10 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Sales Coach AI. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};
