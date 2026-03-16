import React, { useState, useEffect } from 'react';
import { 
  Github, Music, Cloud, Twitter, Zap, Activity,
  TrendingUp, GitCommit, GitBranch, Clock, Wind, Droplets,
  MoreVertical, ExternalLink, ChevronRight, CheckCircle2,
  Calendar, MapPin, Eye, Play, Pause, SkipBack, SkipForward
} from 'lucide-react';
import { 
  RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis,
  PieChart, Pie, Cell
} from 'recharts';
import * as api from '../services/api';

const DashboardCard = ({ title, icon: Icon, children, className = "", secondaryIcon: SIcon }) => (
  <div className={`bg-[#12161f]/60 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-6 transition-all duration-500 hover:border-slate-700/50 hover:bg-[#151a26]/80 flex flex-col group ${className}`}>
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-xl font-bold text-white flex items-center gap-3">
        {Icon && <Icon size={24} className="text-primary group-hover:scale-110 transition-transform duration-500" />}
        {title}
      </h3>
      {SIcon ? (
         <SIcon size={20} className="text-slate-600" />
      ) : (
        <div className="w-10 h-10 bg-slate-900/50 rounded-xl flex items-center justify-center border border-slate-800/50 group-hover:bg-slate-800 transition-colors">
          <MoreVertical size={16} className="text-slate-500" />
        </div>
      )}
    </div>
    <div className="flex-1">
      {children}
    </div>
  </div>
);

const GitHubHeatmap = ({ data = [] }) => {
  // Mocking a small grid like in screenshot
  const rows = 4;
  const cols = 20;
  const grid = Array.from({ length: rows * cols }, (_, i) => Math.floor(Math.random() * 4));

  return (
    <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 mt-4">
      {grid.map((val, i) => (
        <div 
          key={i} 
          className={`aspect-square rounded-[2px] ${
            val === 0 ? 'bg-[#1a1f2e]' : 
            val === 1 ? 'bg-green-900/40' : 
            val === 2 ? 'bg-green-700/60' : 'bg-green-500/80'
          }`}
        ></div>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const [data, setData] = useState({
    github: null,
    spotify: null,
    weather: null,
    twitter: null,
    productivity: null,
    activity: [],
    isPlaying: false,
    spotifyError: null
  });

  const handleSpotifyLogin = async () => {
    try {
      const response = await api.spotifyLogin();
      window.location.href = response.data.auth_url;
    } catch (error) {
      console.error("Error starting Spotify login:", error);
      alert("Spotify configuration missing! Please ensure you have added your Client ID and Secret to the backend .env file as instructed in the walkthrough.");
    }
  };

  const handleSpotifyControl = async (action) => {
    try {
      await api.spotifyControl(action);
      if (action === 'play') setData(prev => ({ ...prev, isPlaying: true }));
      if (action === 'pause') setData(prev => ({ ...prev, isPlaying: false }));
      
      // Update activity feed with the new action
      const newActivity = {
        type: 'spotify',
        content: `${action.charAt(0).toUpperCase() + action.slice(1)}ed Spotify playback`,
        time: 'Just now'
      };
      setData(prev => ({ ...prev, activity: [newActivity, ...prev.activity] }));
    } catch (error) {
      console.error(`Error controlling Spotify (${action}):`, error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const results = await Promise.allSettled([
          api.getGitHubStats(),
          api.getSpotifyStats(),
          api.getWeatherStats(),
          api.getTwitterStats(),
          api.getProductivityStats(),
          api.getRecentActivity()
        ]);

        const [gh, sp, we, tw, pr, ac] = results;

        setData({
          github: gh.status === 'fulfilled' ? gh.value.data : null,
          spotify: sp.status === 'fulfilled' ? sp.value.data : null,
          weather: we.status === 'fulfilled' ? we.value.data : null,
          twitter: tw.status === 'fulfilled' ? tw.value.data : null,
          productivity: pr.status === 'fulfilled' ? pr.value.data : null,
          activity: ac.status === 'fulfilled' ? ac.value.data : [],
          isPlaying: (sp.status === 'fulfilled' && sp.value.data?.is_playing) || false,
          spotifyError: sp.status === 'rejected' && sp.reason.response?.status === 401 ? 'auth' : null
        });
      } catch (error) {
        console.error("Critical error fetching dashboard data:", error);
      }
    };
    fetchData();
  }, []);

  const productivityData = data.productivity ? [
    { name: 'Score', value: data.productivity.score, fill: '#38bdf8' },
    { name: 'Remaining', value: 100 - data.productivity.score, fill: '#1a1f2e' }
  ] : [];

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      {/* Welcome Section */}
      <section className="relative overflow-hidden p-10 bg-gradient-to-r from-[#12161f] to-[#0b0e14] rounded-[40px] border border-slate-800/50 shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
            Welcome back, Prajwal!
          </h2>
          <p className="text-slate-400 text-lg font-medium leading-relaxed">
            A bridge for developers to access multiple API integrations from a single platform
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Row 1: Left 8 cols (GH/Spotify), Right 4 cols (Productivity) */}
        
        <div className="lg:col-span-8 flex flex-col gap-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
              {/* GitHub Card */}
              <DashboardCard title="GitHub" icon={Github} className="min-h-[400px]">
                {data.github && (
                  <div className="flex flex-col h-full">
                    <div className="grid grid-cols-1 gap-2 border-b border-slate-800/50 pb-6 mb-6">
                       <div className="flex items-center justify-between">
                          <span className="text-slate-400 font-medium">Commits This Week</span>
                          <span className="text-3xl font-black text-white tracking-tighter">{data.github.commits_this_week}</span>
                       </div>
                       <div className="flex items-center justify-between">
                          <span className="text-slate-400 font-medium">Repositories</span>
                          <span className="text-3xl font-black text-white tracking-tighter">{data.github.repositories}</span>
                       </div>
                       <div className="flex items-center justify-between">
                          <span className="text-slate-400 font-medium">Pull Requests</span>
                          <span className="text-3xl font-black text-white tracking-tighter">8</span>
                       </div>
                    </div>
                    
                    <div className="flex-1">
                       <GitHubHeatmap />
                    </div>

                    <button 
                      onClick={() => window.open('https://github.com/Prajwal7387', '_blank')}
                      className="mt-6 w-full py-3 bg-[#1e2533] hover:bg-[#252d3d] text-primary font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group"
                    >
                      View Details <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </DashboardCard>

              {/* Spotify Card */}
              <DashboardCard title="Spotify" icon={Music} className="min-h-[400px]">
                {data.spotifyError === 'auth' ? (
                  <div className="flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-3xl border border-dashed border-slate-700 h-full">
                    <Music size={48} className="text-slate-600 mb-4" />
                    <p className="text-slate-400 font-bold text-center mb-6">Connect your Spotify to see real-time activity</p>
                    <button 
                      onClick={handleSpotifyLogin}
                      className="w-full py-4 bg-primary text-slate-900 font-black rounded-2xl hover:scale-105 transition-all shadow-lg shadow-primary/20"
                    >
                      Connect Spotify
                    </button>
                  </div>
                ) : data.spotify && (
                  <div className="flex flex-col h-full">
                    <div className="flex items-start gap-4 mb-6 border-b border-slate-800/50 pb-6">
                       <div className="w-16 h-16 bg-slate-800 rounded-xl overflow-hidden shadow-lg flex-shrink-0 border border-slate-700/50">
                          <img 
                            src={data.spotify.album_art || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop"} 
                            alt="Album" 
                            className="w-full h-full object-cover"
                          />
                       </div>
                       <div className="min-w-0">
                          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">
                            {data.isPlaying ? 'Now Playing' : 'Last Played'}
                          </p>
                          <h4 className="text-lg font-black text-white leading-tight truncate">{data.spotify.top_song}</h4>
                          <p className="text-slate-400 text-sm font-semibold truncate ">{data.spotify.artist}</p>
                        </div>
                     </div>

                     <div className="flex items-center justify-center gap-6 mb-8 py-2 bg-slate-900/30 rounded-2xl border border-slate-800/30">
                        <button 
                          onClick={() => handleSpotifyControl('previous')}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                        >
                          <SkipBack size={20} fill="currentColor" />
                        </button>
                        <button 
                          onClick={() => handleSpotifyControl(data.isPlaying ? 'pause' : 'play')}
                          className="w-12 h-12 bg-primary text-slate-900 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
                        >
                          {data.isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                        </button>
                        <button 
                          onClick={() => handleSpotifyControl('next')}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                        >
                          <SkipForward size={20} fill="currentColor" />
                        </button>
                     </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                       <div>
                          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-wider mb-1">Minutes Listened Today</p>
                          <p className="text-3xl font-black text-white tracking-tighter">125</p>
                       </div>
                       <div>
                          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-wider mb-1">Artists This Month</p>
                          <p className="text-3xl font-black text-white tracking-tighter">28</p>
                       </div>
                    </div>

                    <div className="space-y-2 flex-1">
                       {data.spotify.top_5_songs.map((song, i) => (
                         <div key={i} className="flex items-center gap-3 text-sm group/item cursor-pointer">
                            <span className="text-slate-600 font-bold w-4">{i + 1}.</span>
                            <span className="text-slate-400 group-hover/item:text-white transition-colors truncate">{song}</span>
                         </div>
                       ))}
                    </div>

                    <button 
                      onClick={() => window.open('https://open.spotify.com/', '_blank')}
                      className="mt-6 w-full py-3 bg-[#1e2533] hover:bg-[#252d3d] text-primary font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group"
                    >
                      View Details <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </DashboardCard>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Weather Card */}
              <DashboardCard title="Weather" icon={Cloud} className="min-h-[320px] bg-gradient-to-br from-[#12161f]/60 to-[#1e293b]/40">
                {data.weather && (
                  <div className="relative h-full flex flex-col pt-4">
                     <div className="flex justify-between items-start mb-auto">
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <MapPin size={16} className="text-primary" />
                              <h4 className="text-2xl font-black text-white tracking-tight">{data.weather.city}</h4>
                           </div>
                           <p className="text-slate-400 font-semibold mb-6">{data.weather.condition}</p>
                           <p className="text-slate-500 font-bold text-xs">Humidity: {data.weather.humidity}%</p>
                           <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Wind {data.weather.wind_speed} km/h</p>
                        </div>
                        <div className="flex flex-col items-end">
                           <span className="text-6xl font-black text-white tracking-tighter">{data.weather.temperature}<span className="text-primary text-4xl">°C</span></span>
                        </div>
                     </div>

                     <div className="mt-8 bg-slate-900/50 rounded-2xl p-4 overflow-hidden relative">
                        <img 
                          src="https://images.unsplash.com/photo-1534088568595-a066f7104221?q=80&w=600&auto=format&fit=crop" 
                          alt="Weather BG" 
                          className="absolute inset-0 w-full h-full object-cover opacity-20"
                        />
                        <button 
                          onClick={() => window.open('https://weather.com/', '_blank')}
                          className="relative w-full py-2.5 bg-primary overflow-hidden group/btn rounded-xl shadow-lg shadow-primary/20"
                        >
                           <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></span>
                           <span className="relative text-slate-900 font-black flex items-center justify-center gap-2">
                             View Details <ChevronRight size={18} />
                           </span>
                        </button>
                     </div>
                  </div>
                )}
              </DashboardCard>

              {/* Twitter Card */}
              <DashboardCard title="Twitter" icon={Twitter} className="min-h-[320px]">
                {data.twitter && (
                  <div className="flex flex-col h-full pt-4">
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-4">Recent Tweet</p>
                    <div className="p-6 bg-[#0d1117] rounded-[32px] border border-slate-800/50 flex-1 flex flex-col justify-center relative shadow-inner">
                       <span className="text-slate-400 font-medium leading-relaxed italic text-lg z-10">
                          <span className="text-primary font-bold mr-2">@Prajwal7387</span>  
                          Building the Personal API Hub project!
                       </span>
                       <Twitter size={80} className="absolute right-6 bottom-6 text-primary/5 opacity-40 -z-0" />
                    </div>
                    <button 
                      onClick={() => window.open('https://twitter.com/Prajwal7387', '_blank')}
                      className="mt-6 w-full py-3 bg-[#1e2533] hover:bg-[#252d3d] text-primary font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group"
                    >
                      View Details <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </DashboardCard>
           </div>
        </div>

        {/* Right Sidebar: 4 cols */}
        <div className="lg:col-span-4 flex flex-col gap-8">
           {/* Productivity Card */}
           <DashboardCard title="Productivity Score" icon={Zap} className="min-h-[450px]">
             {data.productivity && (
               <div className="flex flex-col items-center justify-center h-full">
                 <div className="relative w-full aspect-square max-w-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={productivityData}
                          innerRadius="75%"
                          outerRadius="95%"
                          startAngle={210}
                          endAngle={-30}
                          paddingAngle={0}
                          dataKey="value"
                        >
                          <Cell key="cell-0" fill="url(#colorProductivity)" cornerRadius={20} />
                          <Cell key="cell-1" fill="#1a1f2e" />
                        </Pie>
                        <defs>
                          <linearGradient id="colorProductivity" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="#2dd4bf" />
                          </linearGradient>
                        </defs>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                       <span className="text-7xl font-black text-white tracking-tighter">72</span>
                    </div>
                 </div>
                 
                 <div className="text-center mt-[-20px] mb-8">
                    <p className="text-slate-400 font-bold text-lg">Good Productivity</p>
                 </div>

                 <div className="w-full space-y-4 pt-6 border-t border-slate-800/50">
                    {[
                      { icon: CheckCircle2, label: 'API Requests', value: 321, color: 'text-primary' },
                      { icon: Github, label: 'Commits', value: 32, color: 'text-white' },
                      { icon: Music, label: 'Minutes Listened', value: 125, color: 'text-green-500' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between group/stat">
                         <div className="flex items-center gap-3">
                            <item.icon size={18} className={`${item.color} group-hover/stat:scale-110 transition-transform`} />
                            <span className="text-slate-400 font-bold text-sm tracking-tight">{item.label}:</span>
                         </div>
                         <span className="text-white font-black text-lg">{item.value}</span>
                      </div>
                    ))}
                 </div>

                 <button 
                    onClick={() => window.open('https://github.com/Prajwal7387', '_blank')}
                    className="mt-8 w-full py-4 bg-[#1e2533] hover:bg-[#252d3d] text-primary font-black rounded-[24px] transition-all flex items-center justify-center gap-2 group"
                  >
                   View Details <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                 </button>
               </div>
             )}
           </DashboardCard>

           {/* Small Recent Activity */}
           <DashboardCard title="Recent Activity" icon={Activity} className="flex-1">
              <div className="space-y-6 pt-2">
                 {[
                   { icon: CheckCircle2, label: 'API Requests', value: 321, color: 'text-green-500' },
                   { icon: Github, label: 'Commits', value: 32, color: 'text-slate-400' },
                   { icon: Music, label: 'Minutes Listened', value: 125, color: 'text-green-500' },
                 ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-1">
                       <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg bg-slate-900 border border-slate-800 shadow-sm ${item.color}`}>
                             <item.icon size={16} />
                          </div>
                          <span className="text-slate-400 font-bold text-sm tracking-tight">{item.label}: <span className="text-white ml-1">{item.value}</span></span>
                       </div>
                    </div>
                 ))}
                 
                  <button 
                    onClick={() => window.open('https://github.com/Prajwal7387', '_blank')}
                    className="w-full py-3 bg-[#1e2533] hover:bg-[#252d3d] text-slate-400 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group"
                  >
                     View All Activity <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
              </div>
           </DashboardCard>
        </div>
      </div>

      {/* Footer / Long Activity Timeline */}
      <section className="mt-12">
         <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-white">Recent Activity</h3>
            <button className="text-slate-500 font-bold text-sm hover:text-primary transition-colors flex items-center gap-2">
               View All Activity <ChevronRight size={16} />
            </button>
         </div>
         
         <div className="space-y-4">
            {[
               { icon: CheckCircle2, text: 'Merged pull request "Feature Update"', time: '41 hour ago', color: 'text-green-500' },
               { icon: Cloud, text: 'Fetched weather data for New York', time: '1 day ago', color: 'text-blue-400', iconColor: 'text-blue-400' },
            ].map((feed, i) => (
               <div key={i} className="bg-[#12161f]/40 border border-slate-800/50 rounded-[28px] p-6 flex items-center justify-between hover:bg-[#151a26]/60 transition-colors group">
                  <div className="flex items-center gap-6">
                     <div className={`w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner ${feed.iconColor || feed.color}`}>
                        <feed.icon size={20} />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-white font-bold group-hover:text-primary transition-colors">{feed.text}</span>
                        <span className="text-slate-500 font-semibold text-sm">{feed.time}</span>
                     </div>
                  </div>
                  <SIcon icon={Activity} />
               </div>
            ))}
         </div>
      </section>
    </div>
  );
};

// Internal Small Icon component
const SIcon = ({ icon: Icon }) => (
  <div className="p-2 text-slate-700">
    <Icon size={18} />
  </div>
);

export default Dashboard;
