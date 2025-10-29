import { useState } from "react";
import { Play, Pause, Heart, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TrackListItemProps {
  trackNumber: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  albumArt?: string;
  isPlaying?: boolean;
  isLiked?: boolean;
  onPlay?: () => void;
  onLike?: () => void;
  onAddToPlaylist?: () => void;
}

export default function TrackListItem({
  trackNumber,
  title,
  artist,
  album,
  duration,
  albumArt,
  isPlaying = false,
  isLiked = false,
  onPlay,
  onLike,
  onAddToPlaylist,
}: TrackListItemProps) {
  const [showPlay, setShowPlay] = useState(false);
  const [liked, setLiked] = useState(isLiked);

  return (
    <div
      className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 items-center h-14 px-4 rounded-md hover-elevate group"
      onMouseEnter={() => setShowPlay(true)}
      onMouseLeave={() => setShowPlay(false)}
      data-testid={`track-${trackNumber}`}
    >
      <div className="w-10 flex items-center justify-center">
        {showPlay || isPlaying ? (
          <Button
            size="icon"
            variant="ghost"
            className="w-8 h-8"
            onClick={onPlay}
            data-testid="button-play-track"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </Button>
        ) : (
          <span className="text-sm text-muted-foreground">{trackNumber}</span>
        )}
      </div>

      <div className="flex items-center gap-3 min-w-0">
        {albumArt && (
          <img
            src={albumArt}
            alt={title}
            className="w-10 h-10 rounded object-cover"
          />
        )}
        <div className="min-w-0">
          <p className="font-medium truncate" data-testid="track-title">
            {title}
          </p>
          <p className="text-sm text-muted-foreground truncate" data-testid="track-artist">
            {artist}
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-sm text-muted-foreground truncate" data-testid="track-album">
          {album}
        </p>
      </div>

      <Button
        size="icon"
        variant="ghost"
        className={`w-8 h-8 opacity-0 group-hover:opacity-100 ${liked ? 'opacity-100 text-primary' : ''}`}
        onClick={() => {
          setLiked(!liked);
          onLike?.();
        }}
        data-testid="button-like-track"
      >
        <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
      </Button>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground" data-testid="track-duration">
          {duration}
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="w-8 h-8 opacity-0 group-hover:opacity-100"
              data-testid="button-track-menu"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onAddToPlaylist}>
              Add to Playlist
            </DropdownMenuItem>
            <DropdownMenuItem>Add to Queue</DropdownMenuItem>
            <DropdownMenuItem>Share</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
