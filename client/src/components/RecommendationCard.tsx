import { Music2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface RecommendationCardProps {
  id: string;
  title: string;
  artist: string;
  coverArt: string;
  reason: string;
  confidence: number;
  onClick?: () => void;
  onPlay?: () => void;
}

export default function RecommendationCard({
  title,
  artist,
  coverArt,
  reason,
  confidence,
  onClick,
  onPlay,
}: RecommendationCardProps) {
  return (
    <Card
      className="group cursor-pointer hover-elevate active-elevate-2 overflow-hidden"
      onClick={onClick}
      data-testid="card-recommendation"
    >
      <div className="flex gap-4 p-4">
        <img
          src={coverArt}
          alt={title}
          className="w-20 h-20 rounded-md object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 mb-1">
            <Music2 className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium truncate" data-testid="recommendation-title">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground truncate" data-testid="recommendation-artist">
                {artist}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
            {reason}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {Math.round(confidence * 100)}% match
            </Badge>
            <Button
              size="sm"
              variant="default"
              onClick={(e) => {
                e.stopPropagation();
                onPlay?.();
              }}
              data-testid="button-play-recommendation"
            >
              Play
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
