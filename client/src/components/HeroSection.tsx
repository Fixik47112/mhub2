import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  title: string;
  description: string;
  backgroundImage: string;
  onPlay?: () => void;
  onExplore?: () => void;
}

export default function HeroSection({
  title,
  description,
  backgroundImage,
  onPlay,
  onExplore,
}: HeroSectionProps) {
  return (
    <div className="relative h-[500px] rounded-lg overflow-hidden">
      <img
        src={backgroundImage}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      
      <div className="absolute inset-0 flex flex-col justify-end p-12">
        <h1 className="text-6xl font-bold text-white mb-4" data-testid="hero-title">
          {title}
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl" data-testid="hero-description">
          {description}
        </p>
        <div className="flex gap-4">
          <Button
            size="lg"
            variant="default"
            onClick={onPlay}
            data-testid="button-hero-play"
          >
            <Play className="w-5 h-5 mr-2 ml-0.5" />
            Play Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            onClick={onExplore}
            data-testid="button-hero-explore"
          >
            Explore Music
          </Button>
        </div>
      </div>
    </div>
  );
}
