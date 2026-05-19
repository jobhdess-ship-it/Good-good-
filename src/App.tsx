import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Feed } from './components/Feed';
import { Rightbar } from './components/Rightbar';
import { FriendsView } from './components/FriendsView';
import { MessagesView } from './components/MessagesView';
import { ChatBox } from './components/ChatBox';
import { Login } from './components/Login';

const MainLayout = () => {
  const { activeTab, activeChats, currentUser } = useAppContext();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="h-screen bg-slate-100 flex flex-col overflow-hidden font-sans text-slate-900">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        {activeTab === 'home' && (
          <>
            <Sidebar />
            <Feed />
            <Rightbar />
          </>
        )}
        
        {activeTab === 'friends' && (
          <FriendsView />
        )}
        
        {activeTab === 'messages' && (
          <MessagesView />
        )}

        {(activeTab === 'notifications' || activeTab === 'profile') && (
          <div className="flex-1 flex items-center justify-center font-semibold text-gray-500 text-xl mt-14 bg-white">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} view not implemented yet.
          </div>
        )}
      </div>

      {/* Floating Chat Boxes container */}
      <div className="fixed bottom-0 right-4 lg:right-10 flex flex-row-reverse items-end gap-2 pointer-events-none z-50">
        {activeChats.map(user => (
          <div key={user.id} className="pointer-events-auto">
            <ChatBox user={user} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

