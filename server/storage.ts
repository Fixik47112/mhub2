import { db } from "./db";
import { eq, sql, and } from "drizzle-orm";
import * as schema from "@shared/schema";
import type {
  User,
  InsertUser,
  UpsertUser,
  Track,
  InsertTrack,
  Playlist,
  InsertPlaylist,
  PlaylistTrack,
  InsertPlaylistTrack,
  LikedTrack,
  InsertLikedTrack,
  ListeningHistory,
  InsertListeningHistory,
  Message,
  InsertMessage,
  BlockedUser,
  InsertBlockedUser,
  PrivacySettings,
  InsertPrivacySettings,
  RecommendationSettings,
  InsertRecommendationSettings,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  getTrack(id: string): Promise<Track | undefined>;
  getAllTracks(limit?: number, offset?: number): Promise<Track[]>;
  searchTracks(query: string): Promise<Track[]>;
  createTrack(track: InsertTrack): Promise<Track>;
  deleteTrack(id: string): Promise<void>;
  
  getPlaylist(id: string): Promise<Playlist | undefined>;
  getUserPlaylists(userId: string): Promise<Playlist[]>;
  getPublicPlaylists(limit?: number): Promise<Playlist[]>;
  createPlaylist(playlist: InsertPlaylist): Promise<Playlist>;
  updatePlaylist(id: string, data: Partial<Playlist>): Promise<Playlist>;
  deletePlaylist(id: string): Promise<void>;
  
  getPlaylistTracks(playlistId: string): Promise<(PlaylistTrack & { track: Track })[]>;
  addTrackToPlaylist(data: InsertPlaylistTrack): Promise<PlaylistTrack>;
  removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void>;
  
  getLikedTracks(userId: string): Promise<(LikedTrack & { track: Track })[]>;
  likeTrack(data: InsertLikedTrack): Promise<LikedTrack>;
  unlikeTrack(userId: string, trackId: string): Promise<void>;
  isTrackLiked(userId: string, trackId: string): Promise<boolean>;
  
  getListeningHistory(userId: string, limit?: number): Promise<(ListeningHistory & { track: Track })[]>;
  addToListeningHistory(data: InsertListeningHistory): Promise<ListeningHistory>;
  
  getMessages(userId: string, otherUserId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(userId: string, senderId: string): Promise<void>;
  deleteMessages(userId: string, otherUserId: string): Promise<void>;
  
  blockUser(data: InsertBlockedUser): Promise<BlockedUser>;
  unblockUser(userId: string, blockedUserId: string): Promise<void>;
  isUserBlocked(userId: string, blockedUserId: string): Promise<boolean>;
  getBlockedUsers(userId: string): Promise<string[]>;
  
  getPrivacySettings(userId: string): Promise<PrivacySettings | undefined>;
  createOrUpdatePrivacySettings(data: InsertPrivacySettings): Promise<PrivacySettings>;
  
  getRecommendationSettings(userId: string): Promise<RecommendationSettings | undefined>;
  createOrUpdateRecommendationSettings(data: InsertRecommendationSettings): Promise<RecommendationSettings>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(schema.users).values(insertUser).returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(schema.users)
      .values(userData)
      .onConflictDoUpdate({
        target: schema.users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getTrack(id: string): Promise<Track | undefined> {
    const [track] = await db.select().from(schema.tracks).where(eq(schema.tracks.id, id));
    return track;
  }

  async getAllTracks(limit = 50, offset = 0): Promise<Track[]> {
    return db.select().from(schema.tracks).limit(limit).offset(offset);
  }

  async searchTracks(query: string): Promise<Track[]> {
    const searchPattern = `%${query}%`;
    return db.select().from(schema.tracks).where(
      sql`${schema.tracks.title} ILIKE ${searchPattern} OR ${schema.tracks.artist} ILIKE ${searchPattern} OR ${schema.tracks.album} ILIKE ${searchPattern}`
    );
  }

  async createTrack(track: InsertTrack): Promise<Track> {
    const [newTrack] = await db.insert(schema.tracks).values(track).returning();
    return newTrack;
  }

  async deleteTrack(id: string): Promise<void> {
    await db.delete(schema.tracks).where(eq(schema.tracks.id, id));
  }

  async getPlaylist(id: string): Promise<Playlist | undefined> {
    const [playlist] = await db.select().from(schema.playlists).where(eq(schema.playlists.id, id));
    return playlist;
  }

  async getUserPlaylists(userId: string): Promise<Playlist[]> {
    return db.select().from(schema.playlists).where(eq(schema.playlists.userId, userId));
  }

  async getPublicPlaylists(limit = 20): Promise<Playlist[]> {
    return db.select().from(schema.playlists)
      .where(eq(schema.playlists.isPublic, true))
      .limit(limit);
  }

  async createPlaylist(playlist: InsertPlaylist): Promise<Playlist> {
    const [newPlaylist] = await db.insert(schema.playlists).values(playlist).returning();
    return newPlaylist;
  }

  async updatePlaylist(id: string, data: Partial<Playlist>): Promise<Playlist> {
    const [updated] = await db.update(schema.playlists)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.playlists.id, id))
      .returning();
    return updated;
  }

  async deletePlaylist(id: string): Promise<void> {
    await db.delete(schema.playlists).where(eq(schema.playlists.id, id));
  }

  async getPlaylistTracks(playlistId: string): Promise<(PlaylistTrack & { track: Track })[]> {
    const results = await db
      .select()
      .from(schema.playlistTracks)
      .leftJoin(schema.tracks, eq(schema.playlistTracks.trackId, schema.tracks.id))
      .where(eq(schema.playlistTracks.playlistId, playlistId))
      .orderBy(schema.playlistTracks.position);
    
    return results.map(r => ({
      ...r.playlist_tracks,
      track: r.tracks!
    }));
  }

  async addTrackToPlaylist(data: InsertPlaylistTrack): Promise<PlaylistTrack> {
    const [playlistTrack] = await db.insert(schema.playlistTracks)
      .values(data)
      .onConflictDoNothing()
      .returning();
    
    if (!playlistTrack) {
      const [existing] = await db.select().from(schema.playlistTracks)
        .where(
          and(
            eq(schema.playlistTracks.playlistId, data.playlistId),
            eq(schema.playlistTracks.trackId, data.trackId)
          )
        );
      return existing;
    }
    
    return playlistTrack;
  }

  async removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void> {
    await db.delete(schema.playlistTracks)
      .where(
        and(
          eq(schema.playlistTracks.playlistId, playlistId),
          eq(schema.playlistTracks.trackId, trackId)
        )
      );
  }

  async getLikedTracks(userId: string): Promise<(LikedTrack & { track: Track })[]> {
    const results = await db
      .select()
      .from(schema.likedTracks)
      .leftJoin(schema.tracks, eq(schema.likedTracks.trackId, schema.tracks.id))
      .where(eq(schema.likedTracks.userId, userId))
      .orderBy(sql`${schema.likedTracks.likedAt} DESC`);
    
    return results.map(r => ({
      ...r.liked_tracks,
      track: r.tracks!
    }));
  }

  async likeTrack(data: InsertLikedTrack): Promise<LikedTrack> {
    const [liked] = await db.insert(schema.likedTracks)
      .values(data)
      .onConflictDoNothing()
      .returning();
    
    if (!liked) {
      const [existing] = await db.select().from(schema.likedTracks)
        .where(
          and(
            eq(schema.likedTracks.userId, data.userId),
            eq(schema.likedTracks.trackId, data.trackId)
          )
        );
      return existing;
    }
    
    return liked;
  }

  async unlikeTrack(userId: string, trackId: string): Promise<void> {
    await db.delete(schema.likedTracks)
      .where(
        and(
          eq(schema.likedTracks.userId, userId),
          eq(schema.likedTracks.trackId, trackId)
        )
      );
  }

  async isTrackLiked(userId: string, trackId: string): Promise<boolean> {
    const [result] = await db.select().from(schema.likedTracks)
      .where(
        and(
          eq(schema.likedTracks.userId, userId),
          eq(schema.likedTracks.trackId, trackId)
        )
      );
    return !!result;
  }

  async getListeningHistory(userId: string, limit = 50): Promise<(ListeningHistory & { track: Track })[]> {
    const results = await db
      .select()
      .from(schema.listeningHistory)
      .leftJoin(schema.tracks, eq(schema.listeningHistory.trackId, schema.tracks.id))
      .where(eq(schema.listeningHistory.userId, userId))
      .orderBy(sql`${schema.listeningHistory.playedAt} DESC`)
      .limit(limit);
    
    return results.map(r => ({
      ...r.listening_history,
      track: r.tracks!
    }));
  }

  async addToListeningHistory(data: InsertListeningHistory): Promise<ListeningHistory> {
    const [history] = await db.insert(schema.listeningHistory).values(data).returning();
    return history;
  }

  async getMessages(userId: string, otherUserId: string): Promise<Message[]> {
    return db.select().from(schema.messages)
      .where(
        sql`(${schema.messages.senderId} = ${userId} AND ${schema.messages.receiverId} = ${otherUserId}) 
        OR (${schema.messages.senderId} = ${otherUserId} AND ${schema.messages.receiverId} = ${userId})`
      )
      .orderBy(schema.messages.createdAt);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(schema.messages).values(message).returning();
    return newMessage;
  }

  async markMessagesAsRead(userId: string, senderId: string): Promise<void> {
    await db.update(schema.messages)
      .set({ isRead: true })
      .where(
        and(
          eq(schema.messages.receiverId, userId),
          eq(schema.messages.senderId, senderId)
        )
      );
  }

  async deleteMessages(userId: string, otherUserId: string): Promise<void> {
    await db.delete(schema.messages)
      .where(
        sql`(${schema.messages.senderId} = ${userId} AND ${schema.messages.receiverId} = ${otherUserId}) 
        OR (${schema.messages.senderId} = ${otherUserId} AND ${schema.messages.receiverId} = ${userId})`
      );
  }

  async blockUser(data: InsertBlockedUser): Promise<BlockedUser> {
    const [blocked] = await db.insert(schema.blockedUsers)
      .values(data)
      .onConflictDoNothing()
      .returning();
    
    if (!blocked) {
      const [existing] = await db.select().from(schema.blockedUsers)
        .where(
          and(
            eq(schema.blockedUsers.userId, data.userId),
            eq(schema.blockedUsers.blockedUserId, data.blockedUserId)
          )
        );
      return existing;
    }
    
    return blocked;
  }

  async unblockUser(userId: string, blockedUserId: string): Promise<void> {
    await db.delete(schema.blockedUsers)
      .where(
        and(
          eq(schema.blockedUsers.userId, userId),
          eq(schema.blockedUsers.blockedUserId, blockedUserId)
        )
      );
  }

  async isUserBlocked(userId: string, blockedUserId: string): Promise<boolean> {
    const [result] = await db.select().from(schema.blockedUsers)
      .where(
        and(
          eq(schema.blockedUsers.userId, userId),
          eq(schema.blockedUsers.blockedUserId, blockedUserId)
        )
      );
    return !!result;
  }

  async getBlockedUsers(userId: string): Promise<string[]> {
    const results = await db.select({ blockedUserId: schema.blockedUsers.blockedUserId })
      .from(schema.blockedUsers)
      .where(eq(schema.blockedUsers.userId, userId));
    return results.map(r => r.blockedUserId);
  }

  async getPrivacySettings(userId: string): Promise<PrivacySettings | undefined> {
    const [settings] = await db.select().from(schema.privacySettings)
      .where(eq(schema.privacySettings.userId, userId));
    return settings;
  }

  async createOrUpdatePrivacySettings(data: InsertPrivacySettings): Promise<PrivacySettings> {
    const existing = await this.getPrivacySettings(data.userId);
    
    if (existing) {
      const [updated] = await db.update(schema.privacySettings)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(schema.privacySettings.userId, data.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(schema.privacySettings).values(data).returning();
      return created;
    }
  }

  async getRecommendationSettings(userId: string): Promise<RecommendationSettings | undefined> {
    const [settings] = await db.select().from(schema.recommendationSettings)
      .where(eq(schema.recommendationSettings.userId, userId));
    return settings;
  }

  async createOrUpdateRecommendationSettings(data: InsertRecommendationSettings): Promise<RecommendationSettings> {
    const existing = await this.getRecommendationSettings(data.userId);
    
    if (existing) {
      const [updated] = await db.update(schema.recommendationSettings)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(schema.recommendationSettings.userId, data.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(schema.recommendationSettings).values(data).returning();
      return created;
    }
  }
}

export const storage = new DbStorage();
