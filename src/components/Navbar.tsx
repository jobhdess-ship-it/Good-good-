import React from 'react';
import { Search, Home, Users, Bell, MessageCircle, Menu } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, friendRequests } = useAppContext();

  const NavItem = ({ tab, icon: Icon, badgeCount = 0 }: { tab: any, icon: any, badgeCount?: number }) => {
    const isActive = activeTab === tab;
    return (
      <button 
        onClick={() => setActiveTab(tab)}
        className={`relative flex items-center justify-center p-2 transition-colors sm:w-24 w-12 h-full ${isActive ? 'text-blue-600 border-b-4 border-blue-600' : 'text-slate-500 hover:bg-slate-100 rounded-lg sm:my-1'}`}
      >
        <Icon size={28} className={isActive ? 'text-blue-600' : ''} />
        {badgeCount > 0 && (
          <span className="absolute top-2 right-2 sm:right-6 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            {badgeCount}
          </span>
        )}
      </button>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-4 z-50">
      {/* Left */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-2xl">
          f
        </div>
        <div className="hidden sm:flex relative items-center">
          <Search size={18} className="text-slate-500 absolute left-3 top-2.5 z-10" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-slate-100 border border-transparent focus:border-blue-500 focus:outline-none rounded-full py-2 px-4 pl-10 text-sm w-60 transition-colors"
          />
        </div>
      </div>

      {/* Middle - Navigation */}
      <div className="flex items-center justify-center h-full flex-1 max-w-xl gap-2 sm:gap-6">
        <NavItem tab="home" icon={Home} />
        <NavItem tab="friends" icon={Users} badgeCount={friendRequests.length} />
        <div className="hidden sm:block h-full">
          <NavItem tab="notifications" icon={Bell} badgeCount={1} />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <button className="sm:hidden w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-300">
          <Search size={20} />
        </button>
        <button className="hidden sm:flex w-10 h-10 bg-slate-200 rounded-full items-center justify-center text-slate-700 hover:bg-slate-300">
          <Menu size={20} />
        </button>
        <button className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-300 relative" onClick={() => setActiveTab('messages')}>
          <MessageCircle size={20} />
        </button>
        <button className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-300">
          <Bell size={20} />
        </button>
        <div className="w-10 h-10 bg-blue-100 rounded-full overflow-hidden border border-slate-200">
          <img 
            src={currentUser?.avatar} 
            alt={currentUser?.name} 
            className="w-full h-full object-cover cursor-pointer hover:opacity-90"
          />
        </div>
      </div>
    </nav>
  );
};
