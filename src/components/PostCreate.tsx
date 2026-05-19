import React, { useState } from 'react';
import { Video, Image, Smile } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const PostCreate: React.FC = () => {
  const [content, setContent] = useState('');
  const { currentUser, addPost } = useAppContext();

  const handleSubmit = () => {
    if (content.trim()) {
      addPost(content);
      setContent('');
    }
  };

  return (
    <div className="w-full max-w-[590px] bg-white rounded-lg shadow-sm p-4 flex flex-col gap-3 shrink-0 mb-4">
      <div className="flex gap-2">
        <img src={currentUser?.avatar} alt="Current User" className="w-10 h-10 rounded-full bg-blue-300 object-cover" />
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder={`What's on your mind, ${currentUser?.name?.split(' ')[0] || 'there'}?`}
          className="flex-1 bg-slate-100 rounded-full px-4 text-sm focus:outline-none placeholder-slate-500 hover:bg-slate-200 transition-colors cursor-text"
        />
      </div>
      <div className="h-[1px] bg-slate-100 my-1"></div>
      <div className="flex justify-between px-1 sm:px-4">
        <button className="flex-1 flex items-center justify-center gap-2 text-slate-500 font-semibold text-sm cursor-pointer py-1.5 px-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Video className="text-red-500" size={20} />
          <span className="hidden sm:inline">Live video</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 text-slate-500 font-semibold text-sm cursor-pointer py-1.5 px-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Image className="text-green-500" size={20} />
          <span className="hidden sm:inline">Photo/video</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 text-slate-500 font-semibold text-sm cursor-pointer py-1.5 px-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Smile className="text-yellow-500" size={20} />
          <span className="hidden sm:inline">Feeling/activity</span>
        </button>
      </div>
    </div>
  );
};
