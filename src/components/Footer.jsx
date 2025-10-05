import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* NASA Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">🚀 NASA Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://www.nasa.gov/osdr/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-blue-100 transition-colors"
                >
                  Open Science Data Repository
                </a>
              </li>
              <li>
                <a 
                  href="https://public.ksc.nasa.gov/nslsl/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-blue-100 transition-colors"
                >
                  Space Life Sciences Library
                </a>
              </li>
              <li>
                <a 
                  href="https://taskbook.nasaprs.com/tbp/welcome.cfm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-blue-100 transition-colors"
                >
                  NASA Task Book
                </a>
              </li>
            </ul>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">📊 Data Sources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://github.com/jgalazka/SB_publications" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-blue-100 transition-colors"
                >
                  608 Space Biology Publications
                </a>
              </li>
              <li>
                <span className="text-gray-400">Rule-based Theme Classification</span>
              </li>
              <li>
                <span className="text-gray-400">No AI Content Generation</span>
              </li>
            </ul>
          </div>

          {/* Challenge Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">🏆 Challenge</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://www.spaceappschallenge.org/2025/challenges/build-a-space-biology-knowledge-engine/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-blue-100 transition-colors"
                >
                  NASA Space Apps Challenge 2025
                </a>
              </li>
              <li>
                <span className="text-gray-400">Build a Space Biology Knowledge Engine</span>
              </li>
              <li>
                <span className="text-gray-400">Built for Space Apps Challenge</span>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ℹ️ About</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>SpaceBio Explorer</li>
              <li>Interactive Dashboard</li>
              <li>Research Trend Analysis</li>
              <li>Knowledge Gap Identification</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-blue-200">
          <p className="mb-2">
            <strong>Disclaimer:</strong> NASA does not endorse any non-U.S. Government entity and is not responsible 
            for information contained on non-U.S. Government websites.
          </p>
          <p>
            Built with React, Tailwind CSS, and Recharts | 
            Data processing with rule-based classification (no AI)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
