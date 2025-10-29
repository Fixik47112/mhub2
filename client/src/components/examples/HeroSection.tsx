import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/Hero_banner_music_visualization_8b742da8.png';

export default function HeroSectionExample() {
  return (
    <div className="p-8">
      <HeroSection
        title="Discover Your Sound"
        description="Explore millions of tracks and create the perfect playlist for every moment. Stream your favorite music anytime, anywhere."
        backgroundImage={heroImage}
        onPlay={() => console.log('Play clicked')}
        onExplore={() => console.log('Explore clicked')}
      />
    </div>
  );
}
