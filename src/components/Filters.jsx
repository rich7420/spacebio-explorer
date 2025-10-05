import React from 'react';

const Filters = ({ filters, onFiltersChange, themes, yearRange }) => {
  const handleQueryChange = (e) => {
    onFiltersChange({ ...filters, query: e.target.value });
  };

  const handleThemeChange = (e) => {
    onFiltersChange({ ...filters, selectedTheme: e.target.value });
  };

  const handleYearRangeChange = (e) => {
    const value = parseInt(e.target.value);
    onFiltersChange({ ...filters, yearRange: [value, filters.yearRange[1]] });
  };

  const handleYearRangeMaxChange = (e) => {
    const value = parseInt(e.target.value);
    onFiltersChange({ ...filters, yearRange: [filters.yearRange[0], value] });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-2 flex items-center title-gradient">
        <span className="mr-2">🔍</span> Filter Publications
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Keyword Search */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-blue-200 mb-2">
            🔍 Search Keywords
          </label>
          <input
            type="text"
            id="search"
            value={filters.query}
            onChange={handleQueryChange}
            placeholder="Search in titles..."
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder-gray-300"
          />
        </div>

        {/* Theme Filter */}
        <div>
          <label htmlFor="theme" className="block text-sm font-medium text-blue-200 mb-2">
            🏷️ Research Theme
          </label>
          <select
            id="theme"
            value={filters.selectedTheme}
            onChange={handleThemeChange}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white"
          >
            <option value="all" className="bg-gray-800">All Themes</option>
            {themes.map(theme => (
              <option key={theme} value={theme} className="bg-gray-800">
                {theme.charAt(0).toUpperCase() + theme.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Year Range */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            📅 Publication Year Range
          </label>
          <div className="space-y-2">
            <div>
              <label htmlFor="yearMin" className="text-xs text-gray-300">From:</label>
              <input
                type="range"
                id="yearMin"
                min={yearRange.min}
                max={yearRange.max}
                value={filters.yearRange[0]}
                onChange={handleYearRangeChange}
                className="w-full accent-blue-400"
              />
              <span className="text-sm text-blue-200">{filters.yearRange[0]}</span>
            </div>
            <div>
              <label htmlFor="yearMax" className="text-xs text-gray-300">To:</label>
              <input
                type="range"
                id="yearMax"
                min={yearRange.min}
                max={yearRange.max}
                value={filters.yearRange[1]}
                onChange={handleYearRangeMaxChange}
                className="w-full accent-blue-400"
              />
              <span className="text-sm text-blue-200">{filters.yearRange[1]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      <div className="mt-6 pt-4 border-t border-white/20">
        <div className="flex flex-wrap gap-2">
          {filters.query && (
            <span className="bg-blue-500/30 text-blue-200 px-3 py-1 rounded-full text-sm border border-blue-400/30">
              Search: "{filters.query}"
            </span>
          )}
          {filters.selectedTheme !== 'all' && (
            <span className="bg-green-500/30 text-green-200 px-3 py-1 rounded-full text-sm border border-green-400/30">
              Theme: {filters.selectedTheme.charAt(0).toUpperCase() + filters.selectedTheme.slice(1)}
            </span>
          )}
          <span className="bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full text-sm border border-purple-400/30">
            Years: {filters.yearRange[0]} - {filters.yearRange[1]}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Filters;
