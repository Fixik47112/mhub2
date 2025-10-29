import Sidebar from '../Sidebar';

export default function SidebarExample() {
  const mockPlaylists = [
    { id: '1', name: 'Chill Vibes' },
    { id: '2', name: 'Workout Mix' },
    { id: '3', name: 'Road Trip Favorites' },
  ];

  return (
    <div className="h-screen">
      <Sidebar
        playlists={mockPlaylists}
        isAuthenticated={true}
        onCreatePlaylist={() => console.log('Create playlist clicked')}
        onSignIn={() => console.log('Sign in clicked')}
      />
    </div>
  );
}
