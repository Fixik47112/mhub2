import RecommendationCard from '../RecommendationCard';
import albumArt1 from '@assets/generated_images/Album_cover_artwork_gradient_22bdfbb1.png';

export default function RecommendationCardExample() {
  return (
    <div className="p-8 max-w-md">
      <RecommendationCard
        id="1"
        title="Cosmic Journey"
        artist="Space Explorers"
        coverArt={albumArt1}
        reason="Based on your love for synthwave and electronic music"
        confidence={0.92}
        onClick={() => console.log('Recommendation clicked')}
        onPlay={() => console.log('Play recommendation')}
      />
    </div>
  );
}
