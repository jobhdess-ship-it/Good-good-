import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, PostType, FriendRequest, Message, TabType } from './types';
import { auth, db } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy, addDoc, updateDoc, doc, getDoc, setDoc, deleteDoc, where } from 'firebase/firestore';

interface AppContextType {
  currentUser: User | null;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  posts: PostType[];
  addPost: (content: string) => void;
  toggleLike: (postId: string) => void;
  friends: User[];
  friendRequests: FriendRequest[];
  acceptRequest: (requestId: string) => void;
  declineRequest: (requestId: string) => void;
  sendFriendRequest: (userId: string) => void;
  activeChats: User[];
  openChat: (user: User) => void;
  closeChat: (userId: string) => void;
  messages: Record<string, Message[]>;
  sendMessage: (friendId: string, text: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authInitialized, setAuthInitialized] = useState(false);

  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [posts, setPosts] = useState<PostType[]>([]);
  const [friends, setFriends] = useState<User[]>([]);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  
  const [activeChats, setActiveChats] = useState<User[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setCurrentUser({
            id: user.uid,
            name: data.name,
            avatar: data.avatar,
            online: data.online
          });
        }
      } else {
        setCurrentUser(null);
      }
      setAuthInitialized(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!firebaseUser) return;
    const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      const fetchedPosts: PostType[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          author: {
            id: data.authorId,
            name: data.authorName,
            avatar: data.authorAvatar || 'https://i.pravatar.cc/150?u=' + data.authorId
          },
          content: data.content,
          image: data.image,
          timestamp: new Date(data.timestamp).toLocaleString(),
          likes: data.likes,
          comments: data.comments,
          isLiked: false // TODO: fetch likes count and isLiked status from subcollection
        };
      });
      setPosts(fetchedPosts);
    });
    return unsub;
  }, [firebaseUser]);

  useEffect(() => {
    if (!firebaseUser) return;
    // Listen to friends
    const friendsQ = collection(db, `users/${firebaseUser.uid}/friends`);
    const unsubFriends = onSnapshot(friendsQ, async (snapshot) => {
      const friendIds = snapshot.docs.map(d => d.id);
      const friendDocs = await Promise.all(friendIds.map(fid => getDoc(doc(db, 'users', fid))));
      const newFriends: User[] = friendDocs.filter(d => d.exists()).map(d => ({ id: d.id, name: d.data()!.name, avatar: d.data()!.avatar, online: d.data()!.online }));
      setFriends(newFriends);
    });

    // Listen to friend requests
    const requestsQ = collection(db, `users/${firebaseUser.uid}/friendRequests`);
    const unsubRequests = onSnapshot(requestsQ, (snapshot) => {
      const reqs: FriendRequest[] = snapshot.docs.map(d => ({
        id: d.id,
        user: { id: d.data().senderId, name: d.data().senderName, avatar: d.data().senderAvatar || 'https://i.pravatar.cc/150?u='+d.data().senderId },
        status: d.data().status
      }));
      setFriendRequests(reqs.filter(r => r.status === 'pending'));
    });

    return () => { unsubFriends(); unsubRequests(); };
  }, [firebaseUser]);

  // Load chats metadata
  useEffect(() => {
    if (!firebaseUser) return;
    const unsubChats = onSnapshot(query(collection(db, 'chats'), where('participants', 'array-contains', firebaseUser.uid)), (snapshot) => {
      const myChats = snapshot.docs;
      // Load messages for each active chat
      myChats.forEach(chatDoc => {
        const otherParticipantId = chatDoc.data().participants.find((p: string) => p !== firebaseUser.uid);
        if (otherParticipantId) {
          onSnapshot(query(collection(db, `chats/${chatDoc.id}/messages`), orderBy('timestamp', 'asc')), (msgSnapshot) => {
            const msgs = msgSnapshot.docs.map(md => ({
              id: md.id,
              senderId: md.data().senderId,
              text: md.data().text,
              timestamp: new Date(md.data().timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }));
            setMessages(prev => ({ ...prev, [otherParticipantId]: msgs }));
          });
        }
      });
    });
    return unsubChats;
  }, [firebaseUser]);

  const addPost = async (content: string) => {
    if (!currentUser) return;
    try {
      await addDoc(collection(db, 'posts'), {
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorAvatar: currentUser.avatar,
        content,
        timestamp: Date.now(),
        likes: 0,
        comments: 0
      });
    } catch (err) {
      console.error(err);
    }
  };

  const toggleLike = async (postId: string) => {
    if (!currentUser) return;
    const curPost = posts.find(p => p.id === postId);
    if (!curPost) return;
    try {
      // Simplistic top-level likes counter update for demo purposes
      await updateDoc(doc(db, 'posts', postId), {
        likes: curPost.likes + 1
      });
    } catch (e) {
      console.error(e);
    }
  };

  const sendFriendRequest = async (userId: string) => {
    // A function to easily mock sending another user a request
    if (!currentUser) return;
    try {
      await setDoc(doc(db, `users/${userId}/friendRequests`, currentUser.id), {
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderAvatar: currentUser.avatar,
        status: 'pending',
        timestamp: Date.now()
      });
    } catch(err) { console.error(err) }
  };

  const acceptRequest = async (requestId: string) => {
    if (!currentUser) return;
    try {
      await setDoc(doc(db, `users/${currentUser.id}/friends`, requestId), {
        friendId: requestId,
        timestamp: Date.now()
      });
      await setDoc(doc(db, `users/${requestId}/friends`, currentUser.id), {
        friendId: currentUser.id,
        timestamp: Date.now()
      });
      await deleteDoc(doc(db, `users/${currentUser.id}/friendRequests`, requestId));
    } catch (e) { console.error(e) }
  };

  const declineRequest = async (requestId: string) => {
    if (!currentUser) return;
    try {
      await deleteDoc(doc(db, `users/${currentUser.id}/friendRequests`, requestId));
    } catch (e) { console.error(e) }
  };

  const openChat = async (user: User) => {
    if (!activeChats.find(c => c.id === user.id)) {
      setActiveChats([...activeChats, user]);
      if (!currentUser) return;
      // Initialize chat if doesn't exist
      // Here we just use a combined ID string for simplicity as chatId: min_max
      const chatId = [currentUser.id, user.id].sort().join('_');
      const chatDoc = await getDoc(doc(db, 'chats', chatId));
      if (!chatDoc.exists()) {
        await setDoc(doc(db, 'chats', chatId), {
          participants: [currentUser.id, user.id],
          timestamp: Date.now(),
          lastMessage: ''
        });
      }
    }
  };

  const closeChat = (userId: string) => {
    setActiveChats(activeChats.filter(c => c.id !== userId));
  };

  const sendMessage = async (friendId: string, text: string) => {
    if (!currentUser) return;
    const chatId = [currentUser.id, friendId].sort().join('_');
    try {
      await addDoc(collection(db, `chats/${chatId}/messages`), {
        senderId: currentUser.id,
        text,
        timestamp: Date.now()
      });
      await updateDoc(doc(db, 'chats', chatId), {
        lastMessage: text,
        timestamp: Date.now()
      });
    } catch (e) { console.error(e) }
  };

  if (!authInitialized) {
    return <div className="h-screen flex items-center justify-center bg-slate-100">Loading...</div>;
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      activeTab, setActiveTab,
      posts, addPost, toggleLike,
      friends, friendRequests, acceptRequest, declineRequest, sendFriendRequest,
      activeChats, openChat, closeChat,
      messages, sendMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

