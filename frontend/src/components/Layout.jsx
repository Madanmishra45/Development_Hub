import React from 'react';
import { 
  LayoutDashboard, Compass, Settings, LogOut, 
  Search, Bell, User, MessageSquare, Briefcase, Info 
} from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => (
  <aside className="w-72 h-screen fixed left-0 top-0 flex flex-col bg-[#0b0e14]/80 backdrop-blur-xl border-r border-slate-800/50 p-6 z-20">
    <div className="flex items-center gap-3 mb-12 px-2 cursor-pointer" onClick={() => setCurrentView('Dashboard')}>
      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700/50 shadow-lg shadow-primary/10">
        <div className="w-6 h-4 border-2 border-primary/60 rounded-sm relative">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-1 bg-primary/60"></div>
        </div>
      </div>
      <h1 className="text-xl font-bold text-white tracking-tight">
        Personal API Hub
      </h1>
    </div>

    {/* Profile Section */}
    <div 
      className="mb-10 px-2 py-4 rounded-2xl bg-slate-900/50 border border-slate-800/50 flex flex-col items-center text-center cursor-pointer hover:bg-slate-800/50 transition-colors group"
      onClick={() => window.open('https://github.com/Prajwal7387', '_blank')}
    >
       <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-blue-600 p-0.5 mb-3 group-hover:scale-105 transition-transform">
          <img 
            src="https://avatars.githubusercontent.com/u/189837652?v=4" 
            alt="Prajwal" 
            className="w-full h-full rounded-full object-cover bg-slate-800"
          />
       </div>
       <h2 className="text-white font-bold text-lg">Prajwal7387</h2>
       <p className="text-slate-500 text-xs">Full Stack Developer</p>
    </div>

    <nav className="flex-1 space-y-1">
      {[
        { icon: LayoutDashboard, label: 'Dashboard' },
        { icon: Compass, label: 'API Explorer' },
        { icon: Settings, label: 'Settings' },
      ].map((item) => (
        <button
          key={item.label}
          onClick={() => setCurrentView(item.label)}
          className={`flex items-center gap-4 w-full px-4 py-3.5 rounded-xl transition-all duration-300 group ${
            currentView === item.label 
              ? 'bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5' 
              : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
          }`}
        >
          <item.icon size={20} className={currentView === item.label ? 'text-primary' : 'text-slate-500 group-hover:text-slate-300'} />
          <span className="font-semibold text-sm">{item.label}</span>
        </button>
      ))}
    </nav>

    <div className="mt-auto space-y-2 pt-6 border-t border-slate-800/50">
      <button className="flex items-center gap-4 w-full px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all duration-300">
        <LogOut size={20} className="text-slate-500" />
        <span className="font-semibold text-sm">Sign Out</span>
      </button>
      <div className="px-4 py-2">
        <p className="text-[10px] text-slate-600 font-medium uppercase tracking-widest text-center">
          Made by Prajwal7387
        </p>
      </div>
    </div>
  </aside>
);

const Navbar = () => (
  <header className="h-20 flex items-center justify-between px-10 fixed top-0 right-0 left-72 bg-[#0b0e14]/40 backdrop-blur-md border-b border-slate-800/30 z-10">
    <div className="relative w-[500px] group">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={18} />
      <input 
        type="text" 
        placeholder="Search" 
        className="w-full bg-[#0d1117] border border-slate-800/50 rounded-2xl py-2.5 pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all"
      />
    </div>
    
    <div className="flex items-center gap-4">
      <button className="relative p-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 rounded-xl transition-all">
        <Bell size={20} />
        <span className="absolute top-2.5 right-2.5 w-4 h-4 bg-primary text-[10px] font-bold text-slate-900 rounded-full flex items-center justify-center border-2 border-[#0b0e14]">1</span>
      </button>
      <button className="p-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 rounded-xl transition-all">
        <MessageSquare size={20} />
      </button>
      <button className="p-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 rounded-xl transition-all">
        <Briefcase size={20} />
      </button>
      
      <div 
        className="ml-4 w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/50 p-0.5 shadow-lg overflow-hidden cursor-pointer hover:border-primary/50 transition-colors"
        onClick={() => window.open('https://github.com/Prajwal7387', '_blank')}
      >
        <img 
          src="https://avatars.githubusercontent.com/u/189837652?v=4" 
          alt="User" 
          className="w-full h-full rounded-lg object-cover bg-slate-900"
        />
      </div>
    </div>
  </header>
);

const Layout = ({ children, currentView, setCurrentView }) => {
  return (
    <div className="min-h-screen bg-[#0b0e14] text-slate-300 font-sans selection:bg-primary/20 selection:text-primary">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full"></div>
      </div>
      
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="ml-72 flex flex-col min-h-screen">
        <Navbar />
        <main className="mt-20 p-10 flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
