import React from 'react';
import { ThumbsUp, MessageSquare, Share2, MoreHorizontal, Globe } from 'lucide-react';
import { PostType } from '../types';
import { useAppContext } from '../context/AppContext';

export const PostCard: React.FC<{ post: PostType }> = ({ post }) => {
  const { toggleLike } = useAppContext();

  return (
    <article className="w-full max-w-[590px] bg-white rounded-lg shadow-sm shrink-0">
      {/* Header */}
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full bg-slate-400" />
            <div className="flex flex-col">
              <span className="font-bold text-sm text-slate-900 cursor-pointer hover:underline">{post.author.name}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                {post.timestamp} · <Globe size={12} />
              </span>
            </div>
          </div>
          <button className="text-slate-500 hover:bg-slate-100 p-1 rounded-full transition">
            <MoreHorizontal size={20} />
          </button>
        </div>
        <p className="text-sm text-slate-900">{post.content}</p>
      </div>

      {post.image && (
        <div className="w-full aspect-video bg-slate-300 flex items-center justify-center text-slate-400 overflow-hidden">
          <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Stats and Actions */}
      <div className="p-3 flex flex-col gap-3">
        <div className="flex justify-between items-center text-xs text-slate-500 px-1">
          <div className="flex items-center gap-1">
            <div className="bg-blue-600 p-1 rounded-full text-white inline-flex shrink-0">
              <ThumbsUp size={10} className="fill-white" />
            </div>
             <span>{post.likes}</span>
          </div>
          <div className="flex gap-2">
            <span className="hover:underline cursor-pointer">{post.comments} comments</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">0 shares</span>
          </div>
        </div>
        
        <div className="h-[1px] bg-slate-100"></div>
        
        <div className="flex justify-around py-1 px-2">
          <button 
            onClick={() => toggleLike(post.id)}
            className={`flex flex-1 justify-center items-center gap-2 font-semibold text-sm py-1.5 px-2 rounded-lg hover:bg-slate-100 transition-colors ${post.isLiked ? 'text-blue-600' : 'text-slate-500'}`}
          >
            <ThumbsUp size={18} className={post.isLiked ? "fill-blue-600" : ""} />
            <span>Like</span>
          </button>
          <button className="flex flex-1 justify-center items-center gap-2 text-slate-500 font-semibold text-sm py-1.5 px-2 rounded-lg hover:bg-slate-100 transition-colors">
            <MessageSquare size={18} />
            <span>Comment</span>
          </button>
          <button className="flex flex-1 justify-center items-center gap-2 text-slate-500 font-semibold text-sm py-1.5 px-2 rounded-lg hover:bg-slate-100 transition-colors">
            <Share2 size={18} />
            <span>Share</span>
          </button>
        </div>
      </div>
    </article>
  );
};
