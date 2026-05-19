import React from 'react';
import { useAppContext } from '../context/AppContext';

export const FriendsView: React.FC = () => {
  const { friendRequests, friends, acceptRequest, declineRequest } = useAppContext();

  return (
    <div className="flex-1 max-w-4xl w-full mx-auto pb-20 pt-6 px-4 md:px-8 mt-14 overflow-y-auto hide-scrollbar bg-slate-100 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Friends</h2>
      </div>

      {friendRequests.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-slate-900">Friend Requests</h3>
            <span className="text-blue-600 hover:bg-slate-200 px-2 py-1 rounded cursor-pointer">See all</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {friendRequests.map(req => (
              <div key={req.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="h-48 overflow-hidden bg-slate-300">
                  <img src={req.user.avatar} alt={req.user.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h4 className="font-semibold text-slate-900 mb-4">{req.user.name}</h4>
                  <div className="mt-auto flex flex-col gap-2">
                    <button 
                      onClick={() => acceptRequest(req.id)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 rounded-lg transition"
                    >
                      Confirm
                    </button>
                    <button 
                      onClick={() => declineRequest(req.id)}
                      className="w-full bg-slate-200 hover:bg-slate-300 text-slate-900 font-medium py-1.5 rounded-lg transition"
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

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-900">Your Friends</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {friends.map(friend => (
            <div key={friend.id} className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 flex items-center justify-between hover:bg-slate-50 transition cursor-pointer">
              <div className="flex items-center gap-4">
                <img src={friend.avatar} alt={friend.name} className="w-16 h-16 rounded-full object-cover bg-slate-200" />
                <h4 className="font-semibold text-slate-900">{friend.name}</h4>
              </div>
              <button className="bg-slate-200 hover:bg-slate-300 text-slate-800 p-2 rounded-lg transition">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 8a2 2 0 100-4 2 2 0 000 4zm0 6a2 2 0 100-4 2 2 0 000 4zm0 6a2 2 0 100-4 2 2 0 000 4z"/></svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
