import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Search, MoreHorizontal } from 'lucide-react';

export const Rightbar: React.FC = () => {
  const { friends, openChat, friendRequests, acceptRequest, declineRequest } = useAppContext();

  return (
    <div className="hidden lg:flex flex-col w-[280px] h-full overflow-y-auto p-4 flex-shrink-0 mt-14 gap-6">
      
      {friendRequests.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-slate-500 font-semibold">Friend Requests</h3>
            <span className="text-blue-600 text-sm cursor-pointer hover:underline">See All</span>
          </div>
          <div className="flex flex-col gap-3">
            {friendRequests.slice(0, 2).map(req => (
              <div key={req.id} className="flex gap-3 items-start">
                <img src={req.user.avatar} alt={req.user.name} className="w-12 h-12 bg-slate-400 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="font-bold text-sm text-slate-900">{req.user.name}</span>
                    <span className="text-xs text-slate-500">2d</span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button 
                      onClick={() => acceptRequest(req.id)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 rounded-md transition-colors"
                    >
                      Confirm
                    </button>
                    <button 
                      onClick={() => declineRequest(req.id)}
                      className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-900 text-xs font-semibold py-2 rounded-md transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-slate-200 pt-4">
        <div className="flex justify-between items-center mb-3">
           <h3 className="text-slate-500 font-semibold">Contacts</h3>
           <div className="flex gap-3">
              <button className="hover:bg-slate-200 p-1 rounded-full text-slate-500"><Search size={16} /></button>
              <button className="hover:bg-slate-200 p-1 rounded-full text-slate-500"><MoreHorizontal size={16} /></button>
           </div>
        </div>
        <div className="flex flex-col gap-1">
          {friends.map(friend => (
            <div 
              key={friend.id}
              onClick={() => openChat(friend)}
              className="flex items-center gap-3 p-2 hover:bg-slate-200 rounded-lg cursor-pointer relative transition-colors"
            >
              <img src={friend.avatar} alt={friend.name} className="w-8 h-8 rounded-full bg-slate-300" />
              {friend.online && (
                <div className="absolute bottom-2 left-8 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
              <span className="text-sm text-slate-900 font-medium">{friend.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
