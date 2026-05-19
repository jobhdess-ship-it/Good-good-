import React from 'react';
import { PostCreate } from './PostCreate';
import { PostCard } from './PostCard';
import { useAppContext } from '../context/AppContext';

export const Feed: React.FC = () => {
  const { posts, currentUser } = useAppContext();

  return (
    <section className="flex-1 flex flex-col items-center p-4 gap-4 overflow-y-auto bg-slate-100 mt-14 hide-scrollbar">
      {/* Story Bubbles Mock */}
      <div className="flex gap-2 w-full max-w-[590px] overflow-x-auto pb-2 shrink-0">
        <div className="w-28 h-48 bg-blue-100 rounded-xl relative overflow-hidden group shrink-0 cursor-pointer">
          <img src={currentUser?.avatar} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
          <div className="absolute top-2 left-2 w-8 h-8 flex items-center justify-center bg-blue-500 rounded-full text-white font-bold text-xl">+</div>
          <div className="absolute bottom-2 left-2 text-white font-bold text-xs">Create Story</div>
        </div>
        {[1,2,3,4].map((i, index) => (
          <div key={i} className="w-28 h-48 bg-slate-300 rounded-xl relative overflow-hidden shrink-0 cursor-pointer group">
            <div className="absolute top-2 left-2 w-8 h-8 border-2 border-blue-500 rounded-full bg-slate-200 z-10 overflow-hidden">
              <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-full h-full object-cover" />
            </div>
            <img src={`https://picsum.photos/200/300?random=${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
            <div className="absolute bottom-2 left-2 text-white font-bold text-xs z-10">Story {i}</div>
          </div>
        ))}
      </div>
      
      <div className="w-full max-w-[590px] shrink-0">
        <PostCreate />
      </div>
      
      <div className="w-full max-w-[590px] flex flex-col gap-4 shrink-0 pb-20">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};
