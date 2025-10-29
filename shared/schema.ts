import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb, unique, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username"),
  email: text("email"),
  firstName: text("first_name"),
  lastName: text("last_name"),
  profileImageUrl: text("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const tracks = pgTable("tracks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  artist: text("artist").notNull(),
  album: text("album"),
  duration: integer("duration").notNull(),
  filePath: text("file_path").notNull(),
  coverArtPath: text("cover_art_path"),
  language: text("language").default('en'),
  uploadedBy: varchar("uploaded_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const playlists = pgTable("playlists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  coverArtPath: text("cover_art_path"),
  isPublic: boolean("is_public").default(false).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const playlistTracks = pgTable("playlist_tracks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playlistId: varchar("playlist_id").references(() => playlists.id, { onDelete: 'cascade' }).notNull(),
  trackId: varchar("track_id").references(() => tracks.id, { onDelete: 'cascade' }).notNull(),
  position: integer("position").notNull(),
  addedAt: timestamp("added_at").defaultNow().notNull(),
}, (table) => ({
  uniquePlaylistTrack: unique().on(table.playlistId, table.trackId),
}));

export const likedTracks = pgTable("liked_tracks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  trackId: varchar("track_id").references(() => tracks.id, { onDelete: 'cascade' }).notNull(),
  likedAt: timestamp("liked_at").defaultNow().notNull(),
}, (table) => ({
  uniqueUserTrack: unique().on(table.userId, table.trackId),
}));

export const listeningHistory = pgTable("listening_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  trackId: varchar("track_id").references(() => tracks.id, { onDelete: 'cascade' }).notNull(),
  playedAt: timestamp("played_at").defaultNow().notNull(),
  duration: integer("duration"),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  receiverId: varchar("receiver_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  content: text("content").notNull(),
  sharedTrackId: varchar("shared_track_id").references(() => tracks.id, { onDelete: 'set null' }),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const blockedUsers = pgTable("blocked_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  blockedUserId: varchar("blocked_user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  blockedAt: timestamp("blocked_at").defaultNow().notNull(),
}, (table) => ({
  uniqueBlockedPair: unique().on(table.userId, table.blockedUserId),
}));

export const privacySettings = pgTable("privacy_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  profileVisibility: text("profile_visibility").default('public').notNull(),
  showPlaylists: boolean("show_playlists").default(true).notNull(),
  showLikedSongs: boolean("show_liked_songs").default(true).notNull(),
  showListeningHistory: boolean("show_listening_history").default(false).notNull(),
  allowMessages: boolean("allow_messages").default(true).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const recommendationSettings = pgTable("recommendation_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  mood: text("mood").default('any').notNull(),
  language: text("language").default('any').notNull(),
  basePlaylistId: varchar("base_playlist_id").references(() => playlists.id, { onDelete: 'set null' }),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertTrackSchema = createInsertSchema(tracks).omit({ id: true, createdAt: true });
export const insertPlaylistSchema = createInsertSchema(playlists).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPlaylistTrackSchema = createInsertSchema(playlistTracks).omit({ id: true, addedAt: true });
export const insertLikedTrackSchema = createInsertSchema(likedTracks).omit({ id: true, likedAt: true });
export const insertListeningHistorySchema = createInsertSchema(listeningHistory).omit({ id: true, playedAt: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true, isRead: true });
export const insertBlockedUserSchema = createInsertSchema(blockedUsers).omit({ id: true, blockedAt: true });
export const insertPrivacySettingsSchema = createInsertSchema(privacySettings).omit({ id: true, updatedAt: true });
export const insertRecommendationSettingsSchema = createInsertSchema(recommendationSettings).omit({ id: true, updatedAt: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;

export type Track = typeof tracks.$inferSelect;
export type InsertTrack = z.infer<typeof insertTrackSchema>;

export type Playlist = typeof playlists.$inferSelect;
export type InsertPlaylist = z.infer<typeof insertPlaylistSchema>;

export type PlaylistTrack = typeof playlistTracks.$inferSelect;
export type InsertPlaylistTrack = z.infer<typeof insertPlaylistTrackSchema>;

export type LikedTrack = typeof likedTracks.$inferSelect;
export type InsertLikedTrack = z.infer<typeof insertLikedTrackSchema>;

export type ListeningHistory = typeof listeningHistory.$inferSelect;
export type InsertListeningHistory = z.infer<typeof insertListeningHistorySchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type BlockedUser = typeof blockedUsers.$inferSelect;
export type InsertBlockedUser = z.infer<typeof insertBlockedUserSchema>;

export type PrivacySettings = typeof privacySettings.$inferSelect;
export type InsertPrivacySettings = z.infer<typeof insertPrivacySettingsSchema>;

export type RecommendationSettings = typeof recommendationSettings.$inferSelect;
export type InsertRecommendationSettings = z.infer<typeof insertRecommendationSettingsSchema>;
