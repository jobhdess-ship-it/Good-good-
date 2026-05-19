// A simple view for the messages tab if mobile users click message tab
import React from 'react';
import { useAppContext } from '../context/AppContext';

export const MessagesView: React.FC = () => {
  const { friends, openChat } = useAppContext();

  return (
    <div className="flex-1 max-w-4xl w-full mx-auto pb-20 pt-6 px-4 md:px-8 mt-14 overflow-y-auto hide-scrollbar bg-slate-100 min-h-screen">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-slate-900">Chats</h2>
      </div>

      <div className="flex flex-col gap-2 bg-white rounded-lg shadow-sm border border-slate-200 p-2">
        {friends.map(friend => (
          <div 
            key={friend.id}
            onClick={() => openChat(friend)}
            className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
          >
            <div className="relative">
              <img src={friend.avatar} alt={friend.name} className="w-14 h-14 rounded-full bg-slate-200" />
              {friend.online && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>}
            </div>
            <div>
              <div className="font-semibold text-slate-900">{friend.name}</div>
              <div className="text-sm text-slate-500">Tap to chat with {friend.name.split(' ')[0]}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
