import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { fromError } from "zod-validation-error";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error: any) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.get("/api/tracks", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
      const tracks = await storage.getAllTracks(limit, offset);
      res.json(tracks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/tracks/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Query parameter 'q' is required" });
      }
      const tracks = await storage.searchTracks(query);
      res.json(tracks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/tracks/:id", async (req, res) => {
    try {
      const track = await storage.getTrack(req.params.id);
      if (!track) {
        return res.status(404).json({ message: "Track not found" });
      }
      res.json(track);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/tracks", async (req, res) => {
    try {
      const trackSchema = z.object({
        title: z.string(),
        artist: z.string(),
        album: z.string().optional(),
        genre: z.string().optional(),
        mood: z.string().optional(),
        language: z.string().optional(),
        duration: z.number(),
        coverArt: z.string().optional(),
        audioUrl: z.string(),
      });

      const data = trackSchema.parse(req.body);
      const track = await storage.createTrack(data);
      res.status(201).json(track);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/tracks/:id", async (req, res) => {
    try {
      await storage.deleteTrack(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/playlists", async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (userId) {
        const playlists = await storage.getUserPlaylists(userId);
        return res.json(playlists);
      }
      const playlists = await storage.getPublicPlaylists();
      res.json(playlists);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/playlists/:id", async (req, res) => {
    try {
      const playlist = await storage.getPlaylist(req.params.id);
      if (!playlist) {
        return res.status(404).json({ message: "Playlist not found" });
      }
      res.json(playlist);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/playlists/:id/tracks", async (req, res) => {
    try {
      const tracks = await storage.getPlaylistTracks(req.params.id);
      res.json(tracks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/playlists", async (req, res) => {
    try {
      const playlistSchema = z.object({
        userId: z.string(),
        name: z.string(),
        description: z.string().optional(),
        isPublic: z.boolean().default(true),
        coverImage: z.string().optional(),
      });

      const data = playlistSchema.parse(req.body);
      const playlist = await storage.createPlaylist(data);
      res.status(201).json(playlist);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/playlists/:id", async (req, res) => {
    try {
      const updateSchema = z.object({
        name: z.string().optional(),
        description: z.string().optional(),
        isPublic: z.boolean().optional(),
        coverImage: z.string().optional(),
      });

      const data = updateSchema.parse(req.body);
      const playlist = await storage.updatePlaylist(req.params.id, data);
      res.json(playlist);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/playlists/:id", async (req, res) => {
    try {
      await storage.deletePlaylist(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/playlists/:id/tracks", async (req, res) => {
    try {
      const addTrackSchema = z.object({
        trackId: z.string(),
        position: z.number().optional(),
      });

      const data = addTrackSchema.parse(req.body);
      const playlistTrack = await storage.addTrackToPlaylist({
        playlistId: req.params.id,
        ...data,
      });
      res.status(201).json(playlistTrack);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/playlists/:playlistId/tracks/:trackId", async (req, res) => {
    try {
      await storage.removeTrackFromPlaylist(req.params.playlistId, req.params.trackId);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/liked-tracks", async (req, res) => {
    try {
      const likedTracks = await storage.getLikedTracks(req.params.userId);
      res.json(likedTracks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/users/:userId/liked-tracks", async (req, res) => {
    try {
      const likeSchema = z.object({
        trackId: z.string(),
      });

      const data = likeSchema.parse(req.body);
      const likedTrack = await storage.likeTrack({
        userId: req.params.userId,
        trackId: data.trackId,
      });
      res.status(201).json(likedTrack);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/users/:userId/liked-tracks/:trackId", async (req, res) => {
    try {
      await storage.unlikeTrack(req.params.userId, req.params.trackId);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/listening-history", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const history = await storage.getListeningHistory(req.params.userId, limit);
      res.json(history);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/users/:userId/listening-history", async (req, res) => {
    try {
      const historySchema = z.object({
        trackId: z.string(),
      });

      const data = historySchema.parse(req.body);
      const history = await storage.addToListeningHistory({
        userId: req.params.userId,
        trackId: data.trackId,
      });
      res.status(201).json(history);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/messages/:userId/:otherUserId", async (req, res) => {
    try {
      const messages = await storage.getMessages(req.params.userId, req.params.otherUserId);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const messageSchema = z.object({
        senderId: z.string(),
        receiverId: z.string(),
        content: z.string(),
      });

      const data = messageSchema.parse(req.body);
      const message = await storage.createMessage(data);
      res.status(201).json(message);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/messages/:userId/:senderId/mark-read", async (req, res) => {
    try {
      await storage.markMessagesAsRead(req.params.userId, req.params.senderId);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/privacy-settings", async (req, res) => {
    try {
      const settings = await storage.getPrivacySettings(req.params.userId);
      if (!settings) {
        return res.status(404).json({ message: "Privacy settings not found" });
      }
      res.json(settings);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/users/:userId/privacy-settings", async (req, res) => {
    try {
      const privacySchema = z.object({
        profileVisibility: z.enum(['public', 'private', 'friends']),
        playlistVisibility: z.enum(['public', 'private', 'friends']),
        chatAvailability: z.boolean(),
      });

      const data = privacySchema.parse(req.body);
      const settings = await storage.createOrUpdatePrivacySettings({
        userId: req.params.userId,
        ...data,
      });
      res.json(settings);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/recommendation-settings", async (req, res) => {
    try {
      const settings = await storage.getRecommendationSettings(req.params.userId);
      if (!settings) {
        return res.status(404).json({ message: "Recommendation settings not found" });
      }
      res.json(settings);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/users/:userId/recommendation-settings", async (req, res) => {
    try {
      const recommendationSchema = z.object({
        mood: z.string().optional(),
        language: z.string().optional(),
        basePlaylistId: z.string().optional().nullable(),
      });

      const data = recommendationSchema.parse(req.body);
      const settings = await storage.createOrUpdateRecommendationSettings({
        userId: req.params.userId,
        ...data,
      });
      res.json(settings);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/users/:userId/block", async (req, res) => {
    try {
      const blockSchema = z.object({
        blockedUserId: z.string(),
      });

      const data = blockSchema.parse(req.body);
      const blocked = await storage.blockUser({
        userId: req.params.userId,
        blockedUserId: data.blockedUserId,
      });
      res.status(201).json(blocked);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const validationError = fromError(error);
        return res.status(400).json({ message: validationError.toString() });
      }
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/users/:userId/block/:blockedUserId", async (req, res) => {
    try {
      await storage.unblockUser(req.params.userId, req.params.blockedUserId);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
