import { useState } from 'react';
import CreatePlaylistModal from '../CreatePlaylistModal';
import { Button } from '@/components/ui/button';

export default function CreatePlaylistModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <CreatePlaylistModal
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => console.log('Playlist created:', data)}
      />
    </div>
  );
}
