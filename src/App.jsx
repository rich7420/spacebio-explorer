import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Filters from './components/Filters';
import PubList from './components/PubList';
import Header from './components/Header';
import Footer from './components/Footer';
import processedData from './data/processed-pubs.json';
import './App.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C', '#8DD1E1', '#D084D0'];

function App() {
  const [filters, setFilters] = useState({
    query: '',
    selectedTheme: 'all',
    yearRange: [processedData.statistics.yearRange.min, processedData.statistics.yearRange.max]
  });

  // Filter publications based on current filters
  const filteredPublications = useMemo(() => {
    return processedData.publications.filter(pub => {
      // Keyword search
      if (filters.query && !pub.title.toLowerCase().includes(filters.query.toLowerCase())) {
        return false;
      }
      
      // Theme filter
      if (filters.selectedTheme !== 'all' && !pub.themes.includes(filters.selectedTheme)) {
        return false;
      }
      
      // Year range filter
      if (pub.year && (pub.year < filters.yearRange[0] || pub.year > filters.yearRange[1])) {
        return false;
      }
      
      return true;
    });
  }, [filters]);

  // Prepare data for charts
  const chartData = useMemo(() => {
    // Year distribution for line chart
    const yearData = {};
    filteredPublications.forEach(pub => {
      if (pub.year) {
        yearData[pub.year] = (yearData[pub.year] || 0) + 1;
      }
    });
    
    const lineChartData = Object.entries(yearData)
      .map(([year, count]) => ({ year: parseInt(year), count }))
      .sort((a, b) => a.year - b.year);

    // Theme distribution for pie chart
    const themeData = {};
    filteredPublications.forEach(pub => {
      pub.themes.forEach(theme => {
        themeData[theme] = (themeData[theme] || 0) + 1;
      });
    });

    const pieChartData = Object.entries(themeData)
      .map(([theme, count]) => ({ 
        name: theme.charAt(0).toUpperCase() + theme.slice(1), 
        value: count 
      }))
      .sort((a, b) => b.value - a.value);

    return { lineChartData, pieChartData };
  }, [filteredPublications]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" style={{background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #312e81 100%)'}}>
      {/* 背景星空效果 */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-40 w-1.5 h-1.5 bg-blue-200 rounded-full opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute top-60 left-1/3 w-1 h-1 bg-purple-200 rounded-full opacity-50 animate-pulse delay-2000"></div>
        <div className="absolute top-80 right-1/4 w-1 h-1 bg-indigo-200 rounded-full opacity-30 animate-pulse delay-3000"></div>
        <div className="absolute top-32 left-2/3 w-1.5 h-1.5 bg-white rounded-full opacity-60 animate-pulse delay-4000"></div>
        <div className="absolute top-96 right-1/2 w-1 h-1 bg-blue-300 rounded-full opacity-40 animate-pulse delay-5000"></div>
      </div>
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Layout: sticky filters at left, content at right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left column - Filters */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 h-max panel p-6">
            <h2 className="text-xl font-semibold mb-4 title-gradient">Filters</h2>
            <Filters 
              filters={filters} 
              onFiltersChange={setFilters}
              themes={processedData.metadata.themes}
              yearRange={processedData.statistics.yearRange}
            />
          </aside>

          {/* Right column - Content */}
          <section className="lg:col-span-8 space-y-8">
            {/* Statistics Overview */}
            <div className="panel p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center title-gradient">
                <span className="mr-2">🌌</span> Research Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center panel-muted rounded-lg p-4 border border-white/10">
                  <div className="text-4xl font-extrabold text-blue-200">{filteredPublications.length}</div>
                  <div className="text-blue-100">Publications Found</div>
                </div>
                <div className="text-center panel-muted rounded-lg p-4 border border-white/10">
                  <div className="text-4xl font-extrabold text-green-200">{chartData.pieChartData.length}</div>
                  <div className="text-green-100">Research Themes</div>
                </div>
                <div className="text-center panel-muted rounded-lg p-4 border border-white/10">
                  <div className="text-4xl font-extrabold text-purple-200">
                    {filters.yearRange[1] - filters.yearRange[0] + 1}
                  </div>
                  <div className="text-purple-100">Year Span</div>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-8">
              {/* Publication Trends */}
              <div className="panel p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center title-gradient">
                  <span className="mr-2">📈</span> Publication Trends Over Time
                </h3>
                <div className="bg-white/5 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData.lineChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: 'white'
                        }} 
                      />
                      <Line type="monotone" dataKey="count" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#60A5FA' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Theme Distribution */}
              <div className="panel p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center title-gradient">
                  <span className="mr-2">🎯</span> Research Theme Distribution
                </h3>
                <div className="bg-white/5 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={chartData.pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {chartData.pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: 'white'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Publications List */}
            <PubList publications={filteredPublications} />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;