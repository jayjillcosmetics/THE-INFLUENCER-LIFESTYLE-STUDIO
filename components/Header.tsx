import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-5xl sm:text-7xl font-display text-[#ff00ff]">
        THE LIFESTYLE INFLUENCER STUDIO
      </h1>
      <p className="text-gray-400 mt-2 text-lg">
        Your Personal AI Twinfluencer Playground.
      </p>
    </header>
  );
};