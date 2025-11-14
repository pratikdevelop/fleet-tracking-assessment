
import React from 'react';

interface PricingPageProps {
  navigate: (path: string) => void;
}

const Nav: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="flex items-center">
                    <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600 cursor-pointer" onClick={() => navigate('/')}>Sales Coach AI</span>
                </div>
                <div className="hidden md:block">
                    <div className="ml-10 flex items-baseline space-x-4">
                        <button onClick={() => navigate('/pricing')} className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium bg-gray-700">Pricing</button>
                        <button onClick={() => navigate('/signin')} className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Sign In</button>
                        <button onClick={() => navigate('/signup')} className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">Sign Up</button>
                    </div>
                </div>
            </div>
        </div>
    </nav>
);

const PricingCard: React.FC<{ plan: string, price: string, description: string, features: string[], popular?: boolean }> = ({ plan, price, description, features, popular }) => (
    <div className={`bg-gray-800/50 rounded-2xl p-8 border ${popular ? 'border-indigo-500 ring-2 ring-indigo-500' : 'border-gray-700'} relative flex flex-col`}>
        {popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-500 text-white text-sm font-semibold rounded-full">Most Popular</div>}
        <h3 className="text-2xl font-bold text-white">{plan}</h3>
        <p className="mt-4 text-gray-400">{description}</p>
        <div className="mt-6">
            <span className="text-5xl font-extrabold text-white">{price}</span>
            { price !== 'Contact Us' && <span className="text-lg text-gray-400">/ month</span> }
        </div>
        <ul className="mt-8 space-y-4 text-gray-300">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-green-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <div className="mt-auto pt-8">
            <button className={`w-full py-3 px-6 rounded-lg font-bold transition-all duration-300 ${popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>
                Get Started with {plan}
            </button>
        </div>
    </div>
);

export const PricingPage: React.FC<PricingPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Nav navigate={navigate} />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h1 className="text-5xl sm:text-6xl font-extrabold text-white">
                    Find the perfect plan for your team
                </h1>
                <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
                    Start for free, or unlock powerful features to take your sales coaching to the next level.
                </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                <PricingCard 
                    plan="Starter"
                    price="$0"
                    description="For individuals getting started with call analysis."
                    features={[
                        "5 call uploads per month",
                        "AI Transcription",
                        "Basic Sentiment Analysis",
                        "Email support"
                    ]}
                />
                <PricingCard 
                    plan="Pro"
                    price="$49"
                    description="For sales professionals who want to accelerate their growth."
                    features={[
                        "50 call uploads per month",
                        "AI Transcription & Diarization",
                        "Advanced Sentiment Analysis",
                        "AI Coaching Card",
                        "Priority email support"
                    ]}
                    popular
                />
                <PricingCard 
                    plan="Enterprise"
                    price="Contact Us"
                    description="For sales teams looking for a complete coaching solution."
                    features={[
                        "Unlimited call uploads",
                        "All Pro features",
                        "Team performance dashboards",
                        "CRM Integration",
                        "Dedicated account manager"
                    ]}
                />
            </div>
        </div>
      </main>
      <footer className="text-center py-10 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Sales Coach AI. All rights reserved.</p>
      </footer>
    </div>
  );
};
