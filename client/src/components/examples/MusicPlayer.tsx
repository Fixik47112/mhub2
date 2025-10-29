import { useState } from 'react';
import MusicPlayer from '../MusicPlayer';
import albumArt1 from '@assets/generated_images/Album_cover_artwork_gradient_22bdfbb1.png';

export default function MusicPlayerExample() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(45);

  const mockTrack = {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'The Synthwave Collective',
    albumArt: albumArt1,
    duration: 234,
  };

  return (
    <div className="h-screen flex items-end">
      <MusicPlayer
        currentTrack={mockTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={() => console.log('Next track')}
        onPrevious={() => console.log('Previous track')}
        onSeek={(time) => setCurrentTime(time)}
        onVolumeChange={(volume) => console.log('Volume:', volume)}
      />
    </div>
  );
}
