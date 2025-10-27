import { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [dramas, setDramas] = useState([]);

  useEffect(() => {
    fetchAnalytics();
    fetchDramas();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`${API}/analytics`);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const fetchDramas = async () => {
    try {
      const response = await axios.get(`${API}/dramas`);
      setDramas(response.data);
    } catch (error) {
      console.error('Error fetching dramas:', error);
    }
  };

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  const platformData = Object.entries(analytics.platformStats).map(([key, value]) => ({
    name: key,
    value: value.value
  }));

  // Generate engagement heatmap data
  const months = ['Jul', 'Aug', 'Sep', 'Oct'];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const getEngagementLevel = () => {
    const rand = Math.random();
    if (rand > 0.7) return 'high';
    if (rand > 0.4) return 'medium';
    return 'low';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white" data-testid="dashboard-title">Dashboard</h1>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="bg-transparent border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white"
            data-testid="export-data-btn"
          >
            <Download size={16} className="mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]" data-testid="total-dramas-card">
          <div className="text-gray-400 text-sm mb-2">Total Dramas</div>
          <div className="text-3xl font-bold text-white">{dramas.length.toLocaleString()}</div>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]" data-testid="active-viewers-card">
          <div className="text-gray-400 text-sm mb-2">Active Viewers</div>
          <div className="text-3xl font-bold text-white">{analytics.activeViewers.toLocaleString()}</div>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]" data-testid="total-views-card">
          <div className="text-gray-400 text-sm mb-2">Total Views</div>
          <div className="text-3xl font-bold text-white">{analytics.totalViews.toLocaleString()}</div>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]" data-testid="drama-uploads-card">
          <div className="text-gray-400 text-sm mb-2">Drama Uploads</div>
          <div className="text-3xl font-bold text-white">{analytics.dramaUploads.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Viewers by Country */}
        <div className="lg:col-span-2 bg-gradient-to-br from-[#6B21A8] to-[#4C1D95] rounded-xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Viewers by Country</h2>
            <Button
              size="sm"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              data-testid="export-country-data-btn"
            >
              <Download size={14} className="mr-2" />
              Export Data
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-4 flex-1">
              <div className="text-4xl font-bold text-white mb-2">12.4K</div>
              {analytics.countryStats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/90">{stat.country}</span>
                    <span className="text-white/70">{stat.percentage}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-white/60 to-white/40 rounded-full"
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* World Map Visualization */}
            <div className="flex-1 flex items-center justify-center relative">
              <div className="relative w-full h-64">
                <svg viewBox="0 0 200 120" className="w-full h-full opacity-40">
                  {/* Simplified world map dots */}
                  {Array.from({ length: 200 }).map((_, i) => (
                    <circle
                      key={i}
                      cx={Math.random() * 200}
                      cy={Math.random() * 120}
                      r="0.5"
                      fill="white"
                      opacity={Math.random()}
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center border-2 border-white/30">
                    <div className="text-2xl font-bold text-white">1.86 K</div>
                    <div className="text-xs text-white/70 mt-1">Australia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Source Breakdown */}
        <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]">
          <h2 className="text-lg font-semibold text-white mb-6">Platform Source Breakdown</h2>
          <div className="space-y-4">
            {Object.entries(analytics.platformStats).map(([platform, data]) => (
              <div key={platform}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-400">{platform}</span>
                  <div className="text-right">
                    <div className="text-white font-medium">{data.count.toLocaleString()}</div>
                    <div className="text-gray-500 text-xs">{data.value}%</div>
                  </div>
                </div>
                <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#6B21A8] rounded-full"
                    style={{ width: `${data.value}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="pt-4 border-t border-[#2A2A2A]">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Total</span>
                <span className="text-white font-medium">{analytics.totalViews.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Engagement Heatmap */}
        <div className="lg:col-span-2 bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">User Engagement</h2>
            <Button
              size="sm"
              variant="ghost"
              className="text-[#8B5CF6] hover:bg-[#8B5CF6]/10"
              data-testid="view-all-engagement-btn"
            >
              View all
            </Button>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2 text-xs text-gray-500">
              <div className="w-12"></div>
              {days.map(day => (
                <div key={day} className="w-3 text-center">{day % 5 === 0 ? day : ''}</div>
              ))}
            </div>
            {months.map(month => (
              <div key={month} className="flex gap-2 items-center">
                <div className="w-12 text-xs text-gray-500">{month}</div>
                <div className="flex gap-1">
                  {days.map(day => {
                    const level = getEngagementLevel();
                    return (
                      <div
                        key={day}
                        className={`w-3 h-3 rounded ${
                          level === 'high' ? 'bg-[#8B5CF6]' :
                          level === 'medium' ? 'bg-[#6B21A8]' :
                          'bg-[#2A2A2A]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
            <span>Low</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-[#2A2A2A] rounded" />
              <div className="w-3 h-3 bg-[#6B21A8] rounded" />
              <div className="w-3 h-3 bg-[#8B5CF6] rounded" />
            </div>
            <span>High</span>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#2A2A2A]">
          <h2 className="text-lg font-semibold text-white mb-6">Platform Distribution</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={platformData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={60} style={{ fontSize: '12px', fill: '#9CA3AF' }} />
              <Bar dataKey="value" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {platformData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <span className="text-gray-400">{item.name}</span>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;