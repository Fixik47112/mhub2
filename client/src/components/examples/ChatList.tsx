import { useState } from 'react';
import ChatList from '../ChatList';

export default function ChatListExample() {
  const [selectedChatId, setSelectedChatId] = useState('1');

  const mockChats = [
    {
      id: '1',
      userName: 'Alex Johnson',
      lastMessage: 'Check out this new track!',
      timestamp: '2m ago',
      unreadCount: 2,
      isOnline: true,
    },
    {
      id: '2',
      userName: 'Sarah Miller',
      lastMessage: 'Thanks for the playlist',
      timestamp: '1h ago',
      unreadCount: 0,
      isOnline: true,
    },
    {
      id: '3',
      userName: 'Mike Chen',
      lastMessage: 'What do you think about...',
      timestamp: '3h ago',
      unreadCount: 1,
      isOnline: false,
    },
  ];

  return (
    <div className="h-screen max-w-md">
      <ChatList
        chats={mockChats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
      />
    </div>
  );
}
