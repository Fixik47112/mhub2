import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface RecommendationSettingsProps {
  settings: {
    mood: string;
    language: string;
    basePlaylist: string;
  };
  onSettingsChange: (settings: any) => void;
  playlists?: Array<{ id: string; name: string }>;
}

const moods = [
  { value: 'any', label: 'Any Mood', emoji: '🎵' },
  { value: 'energetic', label: 'Energetic', emoji: '⚡' },
  { value: 'chill', label: 'Chill', emoji: '😌' },
  { value: 'happy', label: 'Happy', emoji: '😊' },
  { value: 'sad', label: 'Sad', emoji: '😢' },
  { value: 'focus', label: 'Focus', emoji: '🎯' },
  { value: 'party', label: 'Party', emoji: '🎉' },
  { value: 'romantic', label: 'Romantic', emoji: '💕' },
  { value: 'workout', label: 'Workout', emoji: '💪' },
];

const languages = [
  { value: 'any', label: 'Any Language' },
  { value: 'en', label: 'English' },
  { value: 'ru', label: 'Russian' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'it', label: 'Italian' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'zh', label: 'Chinese' },
];

export default function RecommendationSettings({
  settings,
  onSettingsChange,
  playlists = [],
}: RecommendationSettingsProps) {
  const [selectedMoods, setSelectedMoods] = useState<string[]>(
    settings.mood === 'any' ? [] : [settings.mood]
  );

  const updateSetting = (key: string, value: any) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  const toggleMood = (moodValue: string) => {
    if (moodValue === 'any') {
      setSelectedMoods([]);
      updateSetting('mood', 'any');
      return;
    }

    const newMoods = selectedMoods.includes(moodValue)
      ? selectedMoods.filter(m => m !== moodValue)
      : [...selectedMoods, moodValue];
    
    setSelectedMoods(newMoods);
    updateSetting('mood', newMoods.length > 0 ? newMoods.join(',') : 'any');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Recommendation Settings</CardTitle>
          <CardDescription>
            Customize your music recommendations based on your preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Mood</Label>
            <p className="text-sm text-muted-foreground mb-3">
              Select one or more moods to personalize your recommendations
            </p>
            <div className="flex flex-wrap gap-2">
              {moods.map((mood) => {
                const isSelected = mood.value === 'any'
                  ? selectedMoods.length === 0
                  : selectedMoods.includes(mood.value);
                
                return (
                  <Badge
                    key={mood.value}
                    variant={isSelected ? "default" : "outline"}
                    className="cursor-pointer hover-elevate active-elevate-2 px-3 py-1.5"
                    onClick={() => toggleMood(mood.value)}
                    data-testid={`mood-${mood.value}`}
                  >
                    <span className="mr-1.5">{mood.emoji}</span>
                    {mood.label}
                  </Badge>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="language">Language</Label>
            <p className="text-sm text-muted-foreground mb-2">
              Filter recommendations by song language
            </p>
            <Select
              value={settings.language}
              onValueChange={(value) => updateSetting('language', value)}
            >
              <SelectTrigger id="language" data-testid="select-language">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label htmlFor="base-playlist">Base Playlist</Label>
            <p className="text-sm text-muted-foreground mb-2">
              Choose a playlist to base recommendations on
            </p>
            <Select
              value={settings.basePlaylist}
              onValueChange={(value) => updateSetting('basePlaylist', value)}
            >
              <SelectTrigger id="base-playlist" data-testid="select-base-playlist">
                <SelectValue placeholder="Select playlist" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None - Use listening history</SelectItem>
                {playlists.map((playlist) => (
                  <SelectItem key={playlist.id} value={playlist.id}>
                    {playlist.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
