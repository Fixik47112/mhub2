# Design Guidelines: Web Music Streaming Application

## Design Approach

**Reference-Based Approach:** Drawing inspiration from industry leaders Spotify, Apple Music, and YouTube Music to create a modern, immersive music streaming experience that balances visual richness with functional clarity.

**Core Design Principles:**
- Immersive audio-first experience with bold visual hierarchy
- Seamless experience for both authenticated and guest users
- Album art and visual content as primary design elements
- Content-dense layouts that showcase music discovery

---

## Typography System

**Font Families:**
- Primary: Inter or DM Sans (Google Fonts) - clean, modern sans-serif for UI elements
- Display: Outfit or Space Grotesk - bold headings for emphasis
- Monospace: JetBrains Mono - track durations and metadata

**Hierarchy:**
- Hero/Display: 4xl-6xl (48-60px), bold weight
- Page Headers: 3xl-4xl (36-48px), semibold
- Section Headers: xl-2xl (20-30px), semibold
- Track Titles: base-lg (16-18px), medium
- Metadata: sm-base (14-16px), regular
- Captions: xs-sm (12-14px), regular

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, and 24 for consistency
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-24
- Grid gaps: gap-4, gap-6, gap-8
- Element margins: m-2, m-4, m-6

**Grid Structure:**
- Container: max-w-7xl with px-4 for page margins
- Sidebar Navigation: Fixed width 240px (w-60) on desktop, collapsible on mobile
- Main Content Area: flex-1 with responsive grid layouts
- Player Bar: Fixed height 90px (h-[90px]) at bottom

**Responsive Breakpoints:**
- Mobile: Single column, bottom navigation
- Tablet (md:): 2-column grids, sidebar visible
- Desktop (lg:): 3-4 column grids, full sidebar + player

---

## Core Layout Structure

### App Shell Architecture

**Fixed Sidebar (Desktop):**
- Logo at top with p-6
- Navigation menu with py-2 spacing between items
- "Create Playlist" button prominently placed
- User section at bottom (or "Sign In" CTA for guests)

**Collapsible Mobile Navigation:**
- Bottom navigation bar with 4-5 primary actions
- Hamburger menu for additional options

**Main Content Scroll Area:**
- Full height minus player bar
- Independent scrolling from sidebar
- Generous top padding (pt-8 to pt-12)

**Fixed Bottom Player Bar:**
- Spans full width
- Three-column layout: Track Info (30%) | Controls (40%) | Volume/Queue (30%)
- Elevated above content with subtle shadow

---

## Component Library

### 1. Hero Section (Home/Landing)

**Large Format Hero:**
- Full-width immersive section: h-[500px] to h-[600px]
- Featured playlist or new releases showcase
- Large album artwork: 300px-400px square
- Gradient overlay for text readability
- Primary CTA: "Play Now" or "Explore Music" with blurred background button
- Track metadata overlay

### 2. Music Cards (Grid Layouts)

**Album/Playlist Cards:**
- Square aspect ratio with album art
- Hover state: scale slightly (scale-105) with play button overlay
- Card content: p-4 with 2-line track title
- Grid: grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6
- Gap: gap-4 to gap-6

**Track List Items:**
- Horizontal layout with 48px-64px album thumbnail
- Track number, title, artist, album, duration columns
- Row height: h-14 to h-16
- Hover: subtle background change
- Right-aligned actions menu (three dots)

### 3. Music Player Controls

**Primary Controls (Center):**
- Large circular play/pause button: w-12 h-12
- Previous/Next buttons: w-10 h-10
- Shuffle and Repeat toggles
- All controls with generous hit areas (min 44px)

**Progress Bar:**
- Full width of center column
- Current time and total duration flanking
- Interactive scrubber with larger touch target
- Height: h-1 with h-2 on hover

**Volume Controls:**
- Speaker icon + slider
- Queue toggle button
- Connected devices option

### 4. Navigation & Search

**Top Bar (if not using sidebar):**
- Search bar: max-w-xl centered or left-aligned
- User profile dropdown on right
- Browse/Discover tabs

**Search Results:**
- Categorized sections: Tracks, Albums, Artists, Playlists
- "See All" links for each category
- Preview 4-5 items per category

### 5. Playlist Management

**Playlist Header:**
- Large cover art: 200px-250px square
- Playlist title: text-4xl to text-5xl
- Creator info with avatar
- Metadata: track count, total duration, privacy badge
- Primary actions: Play, Share, Edit (owner only)
- Secondary actions row: Add to Queue, Download, etc.

**Create/Edit Playlist Modal:**
- Center overlay with backdrop blur
- max-w-md width
- Upload/select cover art (square preview)
- Text input for name and description
- Privacy toggle: Public/Private with clear indicators
- Drag-and-drop track ordering for edit mode

### 6. Authentication States

**Guest User Experience:**
- Full browsing and playback capabilities
- Inline CTAs for features requiring auth: "Sign in to create playlists"
- Non-intrusive auth prompts with dismiss option
- "Sign Up" hero banner on home (dismissible)

**Authenticated Features UI:**
- "Your Library" section in sidebar
- "Create Playlist" button always visible
- User dropdown: Profile, Settings, Logout
- "Liked Songs" quick access

### 7. Share Functionality

**Share Modal:**
- Copy link button with visual confirmation
- Social media quick share buttons
- QR code for mobile sharing
- Embed code option (optional)
- Compact design: max-w-sm

### 8. Privacy Controls

**Privacy Settings Badge:**
- Small pill badge next to playlist titles
- Icons: Lock (Private), Globe (Public)
- Toggle in playlist settings

**Settings Panel:**
- Clear section headers with dividers
- Toggle switches for privacy options
- Explanatory text: text-sm with reduced opacity

---

## Key Interaction Patterns

**Hover States:**
- Album cards: lift effect with play button overlay appearing
- Track rows: background change + show action buttons
- Navigation items: background change + subtle left border accent

**Loading States:**
- Skeleton screens matching card/list layouts
- Pulse animation on placeholders
- Optimistic UI for playback actions

**Empty States:**
- Large centered icons (w-24 h-24)
- Encouraging message: text-xl
- Primary action button below
- Example: "Your Library is Empty - Start by creating your first playlist"

---

## Images

**Primary Hero Image:**
- Yes, large hero section featuring curated playlist or new release
- Dimensions: 1400x600px minimum, cover position
- Gradient overlay for text legibility
- Positioned at top of home/landing page

**Album Artwork Placeholders:**
- Generate solid gradient backgrounds when artwork unavailable
- Use music note icon centered
- Maintain square aspect ratio consistently

**User Avatars:**
- Circular: 32px-48px for UI elements
- Larger: 120px-200px for profile pages
- Default: initials on gradient background

---

## Accessibility Considerations

**Keyboard Navigation:**
- Tab order: Search → Main navigation → Content → Player controls
- Clear focus indicators on all interactive elements
- Spacebar for play/pause, arrow keys for seeking

**Screen Reader Support:**
- ARIA labels for all icon-only buttons
- Live region announcements for track changes
- Semantic HTML for playlist structures

**Visual Accessibility:**
- Minimum touch target: 44x44px for all controls
- Sufficient contrast for all text elements
- Clear visual feedback for all interactive states
- Never rely on color alone for state indication

---

## Icon Library

**Selected Library:** Heroicons (via CDN)
- Play, Pause, Forward, Backward for player controls
- Heart for likes, Plus for adding
- Share, Menu, Search, User icons
- Volume, Queue, Shuffle, Repeat icons
- All icons at 20px or 24px base size

---

This comprehensive design system creates a premium music streaming experience that rivals industry leaders while maintaining simplicity for guest users and rich functionality for authenticated members.