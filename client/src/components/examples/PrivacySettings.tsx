import { useState } from 'react';
import PrivacySettings from '../PrivacySettings';

export default function PrivacySettingsExample() {
  const [settings, setSettings] = useState({
    profileVisibility: 'public' as 'public' | 'private' | 'friends',
    showPlaylists: true,
    showLikedSongs: true,
    showListeningHistory: false,
    allowMessages: true,
  });

  return (
    <div className="p-8 max-w-2xl">
      <PrivacySettings
        settings={settings}
        onSettingsChange={(newSettings) => {
          setSettings(newSettings);
          console.log('Settings updated:', newSettings);
        }}
      />
    </div>
  );
}
