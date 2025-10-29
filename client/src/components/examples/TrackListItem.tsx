import TrackListItem from '../TrackListItem';
import albumArt1 from '@assets/generated_images/Warm_sunset_album_cover_4a04f571.png';

export default function TrackListItemExample() {
  return (
    <div className="p-8 max-w-4xl">
      <div className="space-y-1">
        <TrackListItem
          trackNumber={1}
          title="Summer Breeze"
          artist="Chill Collective"
          album="Sunset Sessions"
          duration="3:45"
          albumArt={albumArt1}
          onPlay={() => console.log('Play track')}
          onLike={() => console.log('Like track')}
          onAddToPlaylist={() => console.log('Add to playlist')}
        />
        <TrackListItem
          trackNumber={2}
          title="Ocean Waves"
          artist="Chill Collective"
          album="Sunset Sessions"
          duration="4:12"
          albumArt={albumArt1}
          isLiked={true}
          onPlay={() => console.log('Play track')}
          onLike={() => console.log('Like track')}
          onAddToPlaylist={() => console.log('Add to playlist')}
        />
      </div>
    </div>
  );
}
