import { useState } from "react";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AlbumCardProps {
  id: string;
  title: string;
  artist: string;
  coverArt: string;
  onClick?: () => void;
  onPlay?: () => void;
}

export default function AlbumCard({ title, artist, coverArt, onClick, onPlay }: AlbumCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group cursor-pointer overflow-hidden hover-elevate active-elevate-2 transition-transform hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      data-testid={`album-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative aspect-square">
        <img
          src={coverArt}
          alt={title}
          className="w-full h-full object-cover"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Button
              size="icon"
              variant="default"
              className="w-12 h-12 rounded-full shadow-lg"
              onClick={(e) => {
                e.stopPropagation();
                onPlay?.();
              }}
              data-testid="button-play-album"
            >
              <Play className="w-6 h-6 ml-0.5" />
            </Button>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium truncate mb-1" data-testid="album-title">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground truncate" data-testid="album-artist">
          {artist}
        </p>
      </div>
    </Card>
  );
}
