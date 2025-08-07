import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LiveMatch from './components/LiveMatch';
import PointsTable from './components/PointsTable';
import Schedule from './components/Schedule';
import Loading from './components/Loading';
import Error from './components/Error';
import { IPLData } from './definitions/ipl';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('live');
  const [data, setData] = useState<IPLData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/scrape');
      const result = await response.json();
      
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error || 'Failed to fetch data');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Set up auto-refresh every 5 minutes for live updates
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    if (loading) {
      return <Loading message="Fetching latest IPL updates..." />;
    }

    if (error) {
      return <Error message={error} onRetry={fetchData} />;
    }

    if (!data) {
      return <Error message="No data available" onRetry={fetchData} />;
    }

    switch (activeTab) {
      case 'live':
        return (
          <LiveMatch 
            match={data.liveMatch || null} 
            upcomingMatches={data.upcomingMatches} 
          />
        );
      case 'table':
        return <PointsTable pointsTable={data.pointsTable} />;
      case 'schedule':
        return <Schedule matches={data.matches} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Status Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-3 h-3 rounded-full ${data?.liveMatch ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
              <span className="text-sm text-gray-600">
                {data?.liveMatch ? 'Live match in progress' : 'No live matches'}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              Last updated: {data ? new Date(data.lastUpdated).toLocaleTimeString() : '--:--'}
            </div>
          </div>

          {/* Main Content */}
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 text-sm">
            IPL Dashboard 2024 • Built with Next.js & TypeScript
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Data updates every 5 minutes during live matches
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
