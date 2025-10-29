# Music Streaming Application

## Overview
A web-based music streaming application with optional authentication, featuring playlists, real-time user chats, music sharing, privacy settings, and a recommendation system.

## Project Goals
- Optional authentication (guests can browse and play music, auth required for playlists/chats)
- Music playback with playlists
- Real-time user-to-user chat
- Privacy settings for user profiles and playlists
- Recommendation system filtering by mood, language, and base playlist selection
- **Important**: Do NOT call it "AI recommendations" - just "recommendations"

## Recent Changes

### 2025-10-27: Database Schema Implementation
- Created comprehensive PostgreSQL database schema with the following tables:
  - `users`: User accounts with Replit authentication support
  - `tracks`: Music tracks with metadata (title, artist, album, genre, mood, language, duration, cover art)
  - `playlists`: User playlists with public/private visibility
  - `playlist_tracks`: Many-to-many relationship between playlists and tracks with positioning
  - `liked_tracks`: User's liked/favorited tracks
  - `listening_history`: Track playback history for personalization
  - `messages`: Direct messages between users
  - `blocked_users`: User blocking for privacy
  - `privacy_settings`: User privacy preferences (profile visibility, playlist visibility, chat availability)
  - `recommendation_settings`: User recommendation preferences (mood, language, base playlist)

- Added composite unique constraints to prevent duplicates:
  - `playlist_tracks`: (playlistId, trackId)
  - `liked_tracks`: (userId, trackId)
  - `blocked_users`: (userId, blockedUserId)

- Implemented PostgreSQL storage layer (`server/storage.ts`) with complete CRUD operations
- Storage methods use `onConflictDoNothing` with fallback fetches to safely handle duplicate inserts
- All delete operations use compound predicates for clarity and safety

## Architecture

### Backend
- Express server with PostgreSQL database
- Drizzle ORM for type-safe database access
- Storage interface (`IStorage`) abstracts all data access
- All routes use storage interface for database operations

### Frontend
- React with Wouter for routing
- TanStack Query for data fetching and caching
- Shadcn UI components with Tailwind CSS
- Design inspired by Spotify/Apple Music/YouTube Music

### Database
- PostgreSQL via Neon (Replit's built-in database)
- Schema defined in `shared/schema.ts`
- Migrations via `npm run db:push`

## User Preferences
- Design aesthetic: Spotify/Apple Music/YouTube Music inspired
- Terminology: Use "recommendations" NOT "AI recommendations"
- Optional authentication: guests can browse, auth needed for features

## Project Structure
- `/shared/schema.ts`: Database schema and types
- `/server/db.ts`: Database connection setup
- `/server/storage.ts`: Storage interface and PostgreSQL implementation
- `/server/routes.ts`: API routes (to be implemented)
- `/client/src/`: Frontend React application
- `/client/src/pages/`: Page components
- `/client/src/components/`: Reusable UI components

## Next Steps
1. Implement authentication system (Replit Auth integration)
2. Build API routes for tracks, playlists, and user operations
3. Implement frontend pages and components
4. Add WebSocket support for real-time chat
5. Integrate OpenAI for recommendation generation
6. Add music player functionality

## Technical Notes
- All ID fields use UUID (varchar with gen_random_uuid())
- Timestamps managed automatically with defaultNow()
- Foreign keys configured with CASCADE delete for data integrity
- Storage methods are race-safe and handle conflicts gracefully
