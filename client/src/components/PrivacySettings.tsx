import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface PrivacySettingsProps {
  settings: {
    profileVisibility: 'public' | 'private' | 'friends';
    showPlaylists: boolean;
    showLikedSongs: boolean;
    showListeningHistory: boolean;
    allowMessages: boolean;
  };
  onSettingsChange: (settings: any) => void;
}

export default function PrivacySettings({ settings, onSettingsChange }: PrivacySettingsProps) {
  const updateSetting = (key: string, value: any) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Visibility</CardTitle>
          <CardDescription>
            Control who can see your profile and activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={settings.profileVisibility}
            onValueChange={(value) => updateSetting('profileVisibility', value)}
          >
            <div className="flex items-center space-x-2 mb-3">
              <RadioGroupItem value="public" id="public" data-testid="radio-public" />
              <Label htmlFor="public" className="font-normal cursor-pointer">
                <div>
                  <p className="font-medium">Public</p>
                  <p className="text-sm text-muted-foreground">
                    Anyone can see your profile and playlists
                  </p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <RadioGroupItem value="friends" id="friends" data-testid="radio-friends" />
              <Label htmlFor="friends" className="font-normal cursor-pointer">
                <div>
                  <p className="font-medium">Friends Only</p>
                  <p className="text-sm text-muted-foreground">
                    Only people you follow can see your activity
                  </p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="private" id="private" data-testid="radio-private" />
              <Label htmlFor="private" className="font-normal cursor-pointer">
                <div>
                  <p className="font-medium">Private</p>
                  <p className="text-sm text-muted-foreground">
                    Only you can see your profile
                  </p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Activity Privacy</CardTitle>
          <CardDescription>
            Choose what others can see about your music activity
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-playlists">Show Playlists</Label>
              <p className="text-sm text-muted-foreground">
                Allow others to see your public playlists
              </p>
            </div>
            <Switch
              id="show-playlists"
              checked={settings.showPlaylists}
              onCheckedChange={(checked) => updateSetting('showPlaylists', checked)}
              data-testid="switch-show-playlists"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-liked">Show Liked Songs</Label>
              <p className="text-sm text-muted-foreground">
                Let others see what music you like
              </p>
            </div>
            <Switch
              id="show-liked"
              checked={settings.showLikedSongs}
              onCheckedChange={(checked) => updateSetting('showLikedSongs', checked)}
              data-testid="switch-show-liked"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-history">Show Listening History</Label>
              <p className="text-sm text-muted-foreground">
                Display your recently played tracks
              </p>
            </div>
            <Switch
              id="show-history"
              checked={settings.showListeningHistory}
              onCheckedChange={(checked) => updateSetting('showListeningHistory', checked)}
              data-testid="switch-show-history"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Messages</CardTitle>
          <CardDescription>
            Control who can send you messages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="allow-messages">Allow Direct Messages</Label>
              <p className="text-sm text-muted-foreground">
                Let other users send you messages
              </p>
            </div>
            <Switch
              id="allow-messages"
              checked={settings.allowMessages}
              onCheckedChange={(checked) => updateSetting('allowMessages', checked)}
              data-testid="switch-allow-messages"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
