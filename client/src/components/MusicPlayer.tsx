import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface Track {
  id: string;
  title: string;
  artist: string;
  albumArt?: string;
  duration: number;
}

interface MusicPlayerProps {
  currentTrack?: Track;
  onPlayPause?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onSeek?: (time: number) => void;
  onVolumeChange?: (volume: number) => void;
  isPlaying?: boolean;
  currentTime?: number;
}

export default function MusicPlayer({
  currentTrack,
  onPlayPause,
  onNext,
  onPrevious,
  onSeek,
  onVolumeChange,
  isPlaying = false,
  currentTime = 0,
}: MusicPlayerProps) {
  const [volume, setVolume] = useState([80]);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = currentTrack ? (currentTime / currentTrack.duration) * 100 : 0;

  if (!currentTrack) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[90px] bg-card border-t border-card-border px-4">
      <div className="flex items-center justify-between h-full max-w-[1800px] mx-auto gap-4">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          {currentTrack.albumArt && (
            <img
              src={currentTrack.albumArt}
              alt={currentTrack.title}
              className="w-14 h-14 rounded-md object-cover"
              data-testid="player-album-art"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-medium truncate" data-testid="player-track-title">
              {currentTrack.title}
            </p>
            <p className="text-sm text-muted-foreground truncate" data-testid="player-track-artist">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className={`w-8 h-8 ${shuffle ? 'text-primary' : ''}`}
              onClick={() => {
                setShuffle(!shuffle);
                console.log('Shuffle toggled:', !shuffle);
              }}
              data-testid="button-shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="w-9 h-9"
              onClick={onPrevious}
              data-testid="button-previous"
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="default"
              className="w-10 h-10"
              onClick={onPlayPause}
              data-testid="button-play-pause"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="w-9 h-9"
              onClick={onNext}
              data-testid="button-next"
            >
              <SkipForward className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className={`w-8 h-8 ${repeat ? 'text-primary' : ''}`}
              onClick={() => {
                setRepeat(!repeat);
                console.log('Repeat toggled:', !repeat);
              }}
              data-testid="button-repeat"
            >
              <Repeat className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-muted-foreground w-10 text-right" data-testid="player-current-time">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[progress]}
              max={100}
              step={0.1}
              className="flex-1"
              onValueChange={(value) => {
                const newTime = (value[0] / 100) * currentTrack.duration;
                onSeek?.(newTime);
              }}
              data-testid="slider-progress"
            />
            <span className="text-xs text-muted-foreground w-10" data-testid="player-duration">
              {formatTime(currentTrack.duration)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 justify-end flex-1">
          <Volume2 className="w-5 h-5" />
          <Slider
            value={volume}
            max={100}
            step={1}
            className="w-24"
            onValueChange={(value) => {
              setVolume(value);
              onVolumeChange?.(value[0]);
            }}
            data-testid="slider-volume"
          />
        </div>
      </div>
    </div>
  );
}
