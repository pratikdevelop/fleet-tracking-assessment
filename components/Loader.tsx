
import React from 'react';

export const Loader: React.FC = () => {
  const messages = [
    "Analyzing call transcript...",
    "Evaluating sentiment and tone...",
    "Identifying key moments...",
    "Generating coaching insights...",
    "Crafting your feedback...",
    "Almost there..."
  ];
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % messages.length;
      setMessage(messages[index]);
    }, 2500);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-800 rounded-lg shadow-xl text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
      <p className="text-xl font-semibold mt-6 text-white">Please wait</p>
      <p className="text-gray-400 mt-2 transition-opacity duration-500">{message}</p>
    </div>
  );
};
