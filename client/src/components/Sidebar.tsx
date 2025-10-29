import { Home, Search, Library, PlusSquare, Heart, Music, MessageCircle, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface SidebarProps {
  playlists?: Array<{ id: string; name: string }>;
  isAuthenticated?: boolean;
  onCreatePlaylist?: () => void;
  onSignIn?: () => void;
}

export default function Sidebar({ 
  playlists = [], 
  isAuthenticated = false,
  onCreatePlaylist,
  onSignIn
}: SidebarProps) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Search", path: "/search" },
    { icon: Library, label: "Your Library", path: "/library", authRequired: true },
    { icon: MessageCircle, label: "Messages", path: "/messages", authRequired: true },
    { icon: Settings, label: "Settings", path: "/settings", authRequired: true },
  ];

  return (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Music className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold">MusicStream</h1>
        </div>
      </div>

      <nav className="px-3 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          const isDisabled = item.authRequired && !isAuthenticated;

          return (
            <Link key={item.path} href={item.path}>
              <Button
                variant="ghost"
                className={`w-full justify-start mb-1 ${isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}`}
                disabled={isDisabled}
                onClick={(e) => {
                  if (isDisabled) {
                    e.preventDefault();
                    onSignIn?.();
                  }
                }}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <Separator className="my-4" />

      {isAuthenticated ? (
        <>
          <div className="px-3">
            <Button
              variant="ghost"
              className="w-full justify-start mb-1"
              onClick={onCreatePlaylist}
              data-testid="button-create-playlist"
            >
              <PlusSquare className="w-5 h-5 mr-3" />
              Create Playlist
            </Button>
            <Link href="/liked">
              <Button
                variant="ghost"
                className={`w-full justify-start mb-1 ${location === '/liked' ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}`}
                data-testid="nav-liked-songs"
              >
                <Heart className="w-5 h-5 mr-3" />
                Liked Songs
              </Button>
            </Link>
          </div>

          <Separator className="my-4" />

          <div className="flex-1 px-3">
            <ScrollArea className="h-full">
              <div className="space-y-1">
                {playlists.map((playlist) => (
                  <Link key={playlist.id} href={`/playlist/${playlist.id}`}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-sm truncate"
                      data-testid={`playlist-${playlist.id}`}
                    >
                      {playlist.name}
                    </Button>
                  </Link>
                ))}
              </div>
            </ScrollArea>
          </div>
        </>
      ) : (
        <div className="px-6 py-4">
          <p className="text-sm text-muted-foreground mb-4">
            Sign in to create playlists and save your favorite songs
          </p>
          <Button
            variant="default"
            className="w-full"
            onClick={onSignIn}
            data-testid="button-sign-in"
          >
            Sign In
          </Button>
        </div>
      )}
    </div>
  );
}
