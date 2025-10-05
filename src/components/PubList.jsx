import React, { useState, useMemo } from 'react';

const PubList = ({ publications }) => {
  const [pageSize, setPageSize] = useState(20); // 每頁顯示20篇
  const [currentPage, setCurrentPage] = useState(1);

  const getThemeColor = (theme) => {
    const colors = {
      bone: 'bg-orange-100 text-orange-800',
      muscle: 'bg-red-100 text-red-800',
      plant: 'bg-green-100 text-green-800',
      human: 'bg-blue-100 text-blue-800',
      micro: 'bg-purple-100 text-purple-800',
      stem: 'bg-pink-100 text-pink-800',
      immune: 'bg-yellow-100 text-yellow-800',
      cardiovascular: 'bg-indigo-100 text-indigo-800',
      neurological: 'bg-teal-100 text-teal-800',
      radiation: 'bg-gray-100 text-gray-800'
    };
    return colors[theme] || 'bg-gray-100 text-gray-800';
  };

  // 計算分頁
  const paginatedPublications = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return publications.slice(startIndex, endIndex);
  }, [publications, currentPage, pageSize]);

  const totalPages = Math.ceil(publications.length / pageSize);

  if (publications.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-6xl mb-4">🔬</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">No Results Found</h3>
        <p className="text-gray-600 mb-4">
          No publications match your current filters. This could indicate a knowledge gap!
        </p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 font-medium">
            💡 Exploring this gap could help Mars missions and future space exploration!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center title-gradient">
          <span className="mr-2">📚</span> Publications ({publications.length})
        </h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-blue-200">
            Showing {paginatedPublications.length} of {publications.length} publications
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm text-blue-200">Per page:</label>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-white/30 rounded px-2 py-1 text-sm bg-white/10 backdrop-blur-sm text-white"
            >
              <option value={10} className="bg-gray-800">10</option>
              <option value={20} className="bg-gray-800">20</option>
              <option value={50} className="bg-gray-800">50</option>
              <option value={100} className="bg-gray-800">100</option>
            </select>
          </div>
        </div>
      </div>

      {/* 分頁控制 */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
          >
            ← Previous
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
          >
            Next →
          </button>
        </div>
        <div className="text-sm text-gray-500">
          {((currentPage - 1) * pageSize) + 1}-{Math.min(currentPage * pageSize, publications.length)} of {publications.length}
        </div>
      </div>

      {/* 文獻列表 */}
      <div className="space-y-4">
        {paginatedPublications.map((pub) => (
          <div key={pub.id} className="panel-muted border border-white/10 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:bg-white/10">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold text-white flex-1 pr-4">
                {pub.title}
              </h3>
              <div className="flex-shrink-0">
                {pub.year && (
                  <span className="bg-blue-500/30 text-blue-200 px-2 py-1 rounded text-sm border border-blue-400/30">
                    {pub.year}
                  </span>
                )}
              </div>
            </div>

            <div className="mb-3">
              <p className="text-blue-200 text-sm">
                <span className="font-medium">Authors:</span> {pub.authors}
              </p>
              {pub.doi && (
                <p className="text-blue-200 text-sm">
                  <span className="font-medium">DOI:</span> {pub.doi}
                </p>
              )}
            </div>

            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {pub.themes.map((theme) => (
                  <span
                    key={theme}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getThemeColor(theme)}`}
                  >
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-400">
                ID: {pub.id}
              </div>
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500/30 hover:bg-blue-500/50 text-blue-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-blue-400/30 backdrop-blur-sm"
              >
                📖 View Paper
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 知識缺口分析 */}
      {publications.length < 50 && (
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            🔍 Knowledge Gap Analysis
          </h3>
          <p className="text-blue-700">
            With only {publications.length} publications in this category, there may be opportunities 
            for new research that could benefit future space missions and Earth applications.
          </p>
        </div>
      )}
    </div>
  );
};

export default PubList;
