import AlbumCard from '../AlbumCard';
import albumArt1 from '@assets/generated_images/Album_cover_artwork_gradient_22bdfbb1.png';

export default function AlbumCardExample() {
  return (
    <div className="p-8 max-w-xs">
      <AlbumCard
        id="1"
        title="Neon Nights"
        artist="Electric Dreams"
        coverArt={albumArt1}
        onClick={() => console.log('Album clicked')}
        onPlay={() => console.log('Play album')}
      />
    </div>
  );
}
