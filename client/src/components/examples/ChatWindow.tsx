import ChatWindow from '../ChatWindow';
import albumArt1 from '@assets/generated_images/Album_cover_artwork_gradient_22bdfbb1.png';

export default function ChatWindowExample() {
  const mockMessages = [
    {
      id: '1',
      senderId: 'other',
      content: 'Hey! Have you heard this track?',
      timestamp: '10:30 AM',
      isOwn: false,
      sharedTrack: {
        title: 'Midnight Dreams',
        artist: 'The Synthwave Collective',
        coverArt: albumArt1,
      },
    },
    {
      id: '2',
      senderId: 'me',
      content: 'Yes! It\'s amazing!',
      timestamp: '10:32 AM',
      isOwn: true,
    },
    {
      id: '3',
      senderId: 'other',
      content: 'I thought you\'d like it',
      timestamp: '10:33 AM',
      isOwn: false,
    },
  ];

  return (
    <div className="h-screen max-w-2xl">
      <ChatWindow
        userName="Alex Johnson"
        messages={mockMessages}
        onSendMessage={(msg) => console.log('Send:', msg)}
        onBlockUser={() => console.log('Block user')}
        onClearChat={() => console.log('Clear chat')}
      />
    </div>
  );
}
