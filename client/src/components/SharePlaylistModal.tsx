import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SharePlaylistModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  playlistUrl: string;
  playlistName: string;
}

export default function SharePlaylistModal({
  open,
  onOpenChange,
  playlistUrl,
  playlistName,
}: SharePlaylistModalProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(playlistUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-share-playlist">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            Share Playlist
          </DialogTitle>
          <DialogDescription>
            Share "{playlistName}" with your friends
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="link">Playlist Link</Label>
            <div className="flex gap-2">
              <Input
                id="link"
                value={playlistUrl}
                readOnly
                data-testid="input-share-link"
              />
              <Button
                size="icon"
                onClick={copyToClipboard}
                data-testid="button-copy-link"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
