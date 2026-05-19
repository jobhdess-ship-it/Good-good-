import React from 'react';
import { Users, Bookmark, Store, Video, Clock, ChevronDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Sidebar: React.FC = () => {
  const { currentUser, setActiveTab } = useAppContext();

  const SidebarItem = ({ icon: Icon, text, onClick }: { icon: any, text: string, onClick?: () => void }) => (
    <div 
      className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors"
      onClick={onClick}
    >
      <Icon className="text-blue-500" size={28} />
      <span className="font-medium text-sm text-slate-900">{text}</span>
    </div>
  );

  return (
    <div className="hidden lg:flex flex-col w-[280px] h-full overflow-y-auto p-4 flex-shrink-0 hide-scrollbar mt-14 gap-2">
      <div 
        className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors mb-2"
      >
        <img src={currentUser?.avatar} alt={currentUser?.name} className="w-8 h-8 rounded-full bg-blue-300" />
        <span className="font-semibold text-sm text-slate-900">{currentUser?.name}</span>
      </div>

      <SidebarItem icon={Users} text="Friends" onClick={() => setActiveTab('friends')} />
      <SidebarItem icon={Bookmark} text="Saved" />
      <SidebarItem icon={Store} text="Marketplace" />
      <SidebarItem icon={Video} text="Watch" />
      <SidebarItem icon={Clock} text="Memories" />
      
      <div className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors mt-2">
        <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center">
          <ChevronDown size={20} className="text-slate-700" />
        </div>
        <span className="font-medium text-sm text-slate-900">See more</span>
      </div>
      
      <div className="border-t border-slate-200 my-2 pt-4">
        <h3 className="text-slate-500 font-semibold text-base px-2 mb-2">Your shortcuts</h3>
        <div className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-md bg-slate-300 flex items-center justify-center font-bold text-slate-600">R</div>
          <span className="text-sm text-slate-900">React Developers</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-md bg-slate-300 flex items-center justify-center font-bold text-slate-600">UI</div>
          <span className="text-sm text-slate-900">UI Designers Guild</span>
        </div>
      </div>
    </div>
  );
};
