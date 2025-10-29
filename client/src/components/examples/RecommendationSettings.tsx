import { useState } from 'react';
import RecommendationSettings from '../RecommendationSettings';
import { Button } from '@/components/ui/button';

export default function RecommendationSettingsExample() {
  const [settings, setSettings] = useState({
    mood: 'any',
    language: 'any',
    basePlaylist: 'none',
  });

  const mockPlaylists = [
    { id: '1', name: 'Chill Vibes' },
    { id: '2', name: 'Workout Mix' },
    { id: '3', name: 'Road Trip Favorites' },
  ];

  return (
    <div className="p-8 max-w-2xl">
      <RecommendationSettings
        settings={settings}
        onSettingsChange={(newSettings) => {
          setSettings(newSettings);
          console.log('Settings updated:', newSettings);
        }}
        playlists={mockPlaylists}
      />
      <div className="mt-4">
        <Button onClick={() => console.log('Apply settings:', settings)}>
          Apply Settings
        </Button>
      </div>
    </div>
  );
}
