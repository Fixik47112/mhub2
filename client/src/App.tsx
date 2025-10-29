import { Switch, Route } from "wouter";
import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Library from "@/pages/Library";
import Search from "@/pages/Search";
import Messages from "@/pages/Messages";
import Settings from "@/pages/Settings";
import Sidebar from "@/components/Sidebar";
import MusicPlayer from "@/components/MusicPlayer";
import ThemeToggle from "@/components/ThemeToggle";
import CreatePlaylistModal from "@/components/CreatePlaylistModal";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import albumArt1 from '@assets/generated_images/Album_cover_artwork_gradient_22bdfbb1.png';

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/search" component={Search} />
          <Route path="/library" component={Library} />
          <Route path="/messages" component={Messages} />
          <Route path="/settings" component={Settings} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [createPlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  const mockPlaylists = isAuthenticated ? [
    { id: '1', name: 'Chill Vibes' },
    { id: '2', name: 'Workout Mix' },
    { id: '3', name: 'Road Trip Favorites' },
  ] : [];

  const currentTrack = {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'The Synthwave Collective',
    albumArt: albumArt1,
    duration: 234,
  };

  const handleSignIn = () => {
    window.location.href = "/api/login";
  };

  const handleCreatePlaylist = () => {
    setCreatePlaylistOpen(true);
  };

  return (
    <TooltipProvider>
      <div className="flex h-screen w-full overflow-hidden">
        <aside className="w-60 flex-shrink-0 hidden md:block">
          <Sidebar
            playlists={mockPlaylists}
            isAuthenticated={isAuthenticated}
            onCreatePlaylist={handleCreatePlaylist}
            onSignIn={handleSignIn}
          />
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="flex items-center justify-between px-8 py-4 border-b border-border">
            <div className="flex-1" />
            <div className="flex items-center gap-4">
              <ThemeToggle />
              {!isAuthenticated && (
                <button
                  onClick={() => window.location.href = "/api/login"}
                  className="text-sm font-medium hover:text-primary transition-colors"
                  data-testid="button-sign-in-header"
                >
                  Sign In
                </button>
              )}
              {isAuthenticated && (
                <button
                  onClick={() => window.location.href = "/api/logout"}
                  className="text-sm font-medium hover:text-primary transition-colors"
                  data-testid="button-sign-out"
                >
                  Sign Out
                </button>
              )}
            </div>
          </header>

          <div className="flex-1 overflow-y-auto">
            <Router />
          </div>

          <MusicPlayer
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onNext={() => console.log('Next track')}
            onPrevious={() => console.log('Previous track')}
            onSeek={(time) => setCurrentTime(time)}
            onVolumeChange={(volume) => console.log('Volume:', volume)}
          />
        </main>
      </div>

      <CreatePlaylistModal
        open={createPlaylistOpen}
        onOpenChange={setCreatePlaylistOpen}
        onSubmit={(data) => {
          console.log('Create playlist:', data);
          toast({
            title: "Playlist Created",
            description: `"${data.name}" has been created successfully`,
          });
        }}
      />

      <Toaster />
    </TooltipProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
