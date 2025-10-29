import { useState } from 'react';
import SharePlaylistModal from '../SharePlaylistModal';
import { Button } from '@/components/ui/button';

export default function SharePlaylistModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Share Modal</Button>
      <SharePlaylistModal
        open={open}
        onOpenChange={setOpen}
        playlistUrl="https://musicstream.app/playlist/abc123"
        playlistName="Chill Vibes"
      />
    </div>
  );
}
