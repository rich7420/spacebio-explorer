import React from 'react';

const Header = () => {
  return (
    <header className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white py-12 overflow-hidden" style={{background: 'linear-gradient(90deg, #1e3a8a 0%, #312e81 50%, #7c3aed 100%)'}}>
      {/* 背景星空效果 */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute top-32 left-1/4 w-1.5 h-1.5 bg-white rounded-full opacity-50 animate-pulse delay-2000"></div>
        <div className="absolute top-16 right-1/3 w-1 h-1 bg-white rounded-full opacity-30 animate-pulse delay-3000"></div>
        <div className="absolute top-24 left-2/3 w-2 h-2 bg-white rounded-full opacity-70 animate-pulse delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
            🚀 SpaceBio Explorer
          </h1>
          <p className="text-2xl md:text-3xl mb-4 font-light">
            NASA Space Biology Knowledge Engine
          </p>
          <p className="text-blue-200 text-lg mb-8 max-w-4xl mx-auto">
            Dynamic Dashboard for NASA Bioscience - Rule-based Exploration (No AI) | 
            Resources: OSDR, Task Book
          </p>
          <div className="flex justify-center flex-wrap gap-4 text-sm">
            <span className="bg-blue-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30">
              📊 Interactive Search
            </span>
            <span className="bg-indigo-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-indigo-400/30">
              🔬 Theme Classification
            </span>
            <span className="bg-purple-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-400/30">
              📈 Research Trends
            </span>
            <span className="bg-blue-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30">
              🔗 NASA Resources
            </span>
          </div>
        </div>
      </div>
      
      {/* 底部波浪效果 */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1200 120" className="w-full h-12 fill-gray-50">
          <path d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </header>
  );
};

export default Header;
