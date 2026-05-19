import React, { useState, useRef, useEffect } from 'react';
import { X, Minimize2, Phone, Video, Send, Image as ImageIcon, Smile } from 'lucide-react';
import { User, Message } from '../types';
import { useAppContext } from '../context/AppContext';

export const ChatBox: React.FC<{ user: User }> = ({ user }) => {
  const { closeChat, messages, sendMessage, currentUser } = useAppContext();
  const [text, setText] = useState('');
  const chatMessages = messages[user.id] || [];
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  if (!currentUser) return null;

  const handleSend = () => {
    if (text.trim()) {
      sendMessage(user.id, text);
      setText('');
    }
  };

  return (
    <div className="w-72 bg-white rounded-t-lg shadow-[0_-2px_10px_rgba(0,0,0,0.1)] border-x border-t border-slate-200 flex flex-col overflow-hidden relative z-50 transform pointer-events-auto h-[400px]">
      {/* Chat Header */}
      <div className="bg-blue-50 border-b border-slate-200 flex items-center justify-between p-3 rounded-t-lg cursor-pointer hover:bg-blue-100/50 transition-colors">
        <div className="flex items-center gap-2">
          <div className="relative">
            <img src={user.avatar} className="w-8 h-8 bg-slate-300 rounded-full" alt={user.name} />
            {user.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>}
          </div>
          <div>
            <div className="font-bold text-sm leading-tight text-slate-900">{user.name}</div>
            <div className="text-[11px] text-slate-500 leading-tight">Active now</div>
          </div>
        </div>
        <div className="flex items-center gap-1 text-blue-600">
          <button className="p-1 hover:bg-slate-200/50 rounded-full"><Phone size={16} /></button>
          <button className="p-1 hover:bg-slate-200/50 rounded-full"><Video size={16} /></button>
          <button className="p-1 hover:bg-slate-200/50 rounded-full" onClick={() => closeChat(user.id)}><X size={16} /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 bg-white">
        {chatMessages.map(msg => {
          const isMe = msg.senderId === currentUser.id;
          return (
            <div key={msg.id} className={`flex max-w-[80%] ${isMe ? 'self-end bg-blue-600 text-white' : 'self-start bg-slate-100 text-slate-900'} px-3 py-2 rounded-lg text-xs`}>
              {msg.text}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="p-2 border-t border-slate-100 flex items-center gap-2 bg-white">
        <button className="text-blue-500 hover:bg-slate-100 p-1 rounded-full shrink-0"><ImageIcon size={18} /></button>
        <input 
          type="text" 
          placeholder="Aa"
          className="flex-1 bg-slate-100 rounded-full px-3 py-1.5 focus:outline-none text-sm min-w-0"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button className="text-blue-600 p-1 hover:bg-slate-100 rounded-full shrink-0" onClick={handleSend}>
          👍
        </button>
      </div>
    </div>
  );
};
