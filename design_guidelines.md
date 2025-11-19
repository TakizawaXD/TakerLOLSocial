# TakerLOL Design Guidelines

## Authentication Architecture
**Auth Required**: Full authentication system with Firebase Auth
- **Sign In Methods**:
  - Email/Password with account creation flow
  - Google Sign-In (SSO) - primary option
  - Apple Sign-In (iOS requirement)
- **Onboarding Flow**:
  1. Splash screen with app logo
  2. Welcome screen with "Sign in with Google" and "Sign in with Email" options
  3. Email registration: email → password → username selection → profile setup
  4. Profile setup: avatar selection/upload → bio (optional) → complete
- **Account Management**:
  - Settings screen with logout (confirmation alert required)
  - Nested "Delete Account" under Settings > Account > Delete Account (double confirmation required)

## Navigation Architecture
**Root Navigation**: Tab Bar Navigation (4 tabs + Floating Action Button)

**Tab Structure**:
1. **Home** (Feed icon) - Main feed
2. **Search** (Search icon) - User discovery
3. **Floating Action Button** - Create Post (center, elevated)
4. **Notifications** (Bell icon) - Activity feed
5. **Profile** (User icon) - Current user profile

**Navigation Stacks**:
- Home Stack: Feed → Post Detail → User Profile (other users)
- Search Stack: Search → User Profile (other users)
- Notifications Stack: Notifications List → Post Detail → User Profile
- Profile Stack: Own Profile → Settings → Edit Profile → Followers/Following Lists

**Modal Screens**:
- Create Post (full screen modal)
- Image Viewer (full screen with gesture dismiss)
- Comment Composer (bottom sheet modal, 70% height)

## Screen Specifications

### 1. Feed Screen (Home Tab)
- **Purpose**: Display chronological posts from followed users
- **Header**: Transparent, custom header
  - Left: App logo/wordmark "TakerLOL"
  - Right: None
  - No search bar
- **Layout**: 
  - Infinite scroll FlatList
  - Pull-to-refresh enabled
  - Safe area insets: top: headerHeight + 20, bottom: tabBarHeight + 20
- **Components**: PostCard (reusable), empty state for no posts
- **Loading**: Skeleton placeholders during initial load

### 2. Post Detail Screen
- **Purpose**: View single post with full comments
- **Header**: Default navigation header (non-transparent)
  - Left: Back button
  - Title: "Post"
  - Right: Share button (if own post: Edit/Delete menu)
- **Layout**:
  - ScrollView root
  - Post content at top (same as PostCard but expanded)
  - Comments list below
  - Safe area insets: top: 20, bottom: 90 (space for comment input)
- **Floating Elements**: 
  - Comment input bar (fixed at bottom)
  - Shadow: width: 0, height: -2, opacity: 0.10, radius: 2
  - Safe area: bottom: insets.bottom + 20

### 3. Create Post Screen (Modal)
- **Purpose**: Compose new post with text and optional image
- **Header**: Custom header (non-transparent)
  - Left: "Cancel" button (text)
  - Title: "New Post"
  - Right: "Post" button (primary color, disabled until valid)
- **Layout**:
  - Non-scrollable form
  - Text input (multiline, auto-focus, max 500 chars)
  - Image picker button with preview
  - Character counter
  - Safe area insets: top: 20, bottom: insets.bottom + 20
- **Submit/Cancel**: In header (no bottom buttons)

### 4. User Profile Screen
- **Purpose**: Display user info, posts, and follow stats
- **Header**: Transparent for own profile, default for others
  - Left: Back button (if other user)
  - Right: Settings icon (own profile) or Three-dot menu (other users: Report/Block)
- **Layout**:
  - ScrollView with sticky header effect
  - Profile header section (avatar, username, bio, follow button, stats)
  - Tab selector: Posts / LOLs (liked posts)
  - Posts grid below
  - Safe area insets: top: headerHeight + 20, bottom: tabBarHeight + 20
- **Components**: Avatar (large, circular), Follow button, Stats row, Post grid

### 5. Search Screen
- **Purpose**: Discover and search users
- **Header**: Custom with integrated search bar
  - Search bar with placeholder "Search users..."
  - No left/right buttons
- **Layout**:
  - Search bar fixed at top
  - Results list below (or suggested users if no query)
  - Safe area insets: top: headerHeight + 20, bottom: tabBarHeight + 20
- **Components**: UserListItem (avatar, username, bio preview, follow button)

### 6. Notifications Screen
- **Purpose**: View activity (new LOLs, comments, followers)
- **Header**: Default navigation header
  - Title: "Notifications"
  - Right: Mark all read icon
- **Layout**:
  - FlatList of notification items
  - Group by date (Today, Yesterday, This Week)
  - Safe area insets: top: 20, bottom: tabBarHeight + 20
- **Components**: NotificationItem (avatar, text, timestamp, unread indicator)

### 7. Edit Profile Screen
- **Purpose**: Update username, bio, avatar
- **Header**: Default navigation header
  - Left: Cancel
  - Title: "Edit Profile"
  - Right: "Save" button
- **Layout**:
  - Scrollable form
  - Avatar picker at top
  - Text inputs for username and bio
  - Safe area insets: top: 20, bottom: insets.bottom + 20

## Design System

### Color Palette
- **Primary**: #FF6B6B (vibrant coral for LOL reactions and CTAs)
- **Primary Dark**: #E85555
- **Background**: #FFFFFF (light mode), #000000 (dark mode)
- **Surface**: #F8F9FA (light mode), #1A1A1A (dark mode)
- **Text Primary**: #212529 (light mode), #FFFFFF (dark mode)
- **Text Secondary**: #6C757D (light mode), #A0A0A0 (dark mode)
- **Border**: #DEE2E6 (light mode), #333333 (dark mode)
- **Success**: #51CF66 (follow button active state)
- **Danger**: #FF6B6B (delete, unfollow)

### Typography
- **Display**: System font, 28pt, Bold - Screen titles
- **Headline**: System font, 20pt, Semibold - Section headers
- **Body**: System font, 16pt, Regular - Post content, comments
- **Caption**: System font, 14pt, Regular - Timestamps, metadata
- **Small**: System font, 12pt, Regular - Helper text

### Spacing Scale
- xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32

### Component Specifications

**PostCard**:
- White background, subtle border (1px, border color)
- Padding: lg
- Header: Avatar (40px) + Username + Timestamp
- Content: Text (body font) + Optional image (16:9 ratio, rounded corners 8px)
- Footer: LOL button + count, Comment button + count
- No drop shadow, but touchable feedback on press

**LOL Button**:
- Animated heart icon from Feather icons
- Unfilled when not LOL'd, filled with primary color when LOL'd
- Scale animation on press: 1.0 → 1.3 → 1.0 (150ms)
- Haptic feedback on press

**Follow Button**:
- Filled primary button when not following: "Follow"
- Outlined button when following: "Following"
- Width: 100px, height: 32px, border radius: 16px
- Press feedback: opacity 0.7

**Floating Action Button (Create Post)**:
- Size: 56px diameter
- Primary color background
- White "+" icon (Feather, 24px)
- Position: Center of tab bar, elevated 8px above
- Drop shadow: width: 0, height: 2, opacity: 0.10, radius: 2

**Avatar**:
- Circular, sizes: sm (32px), md (40px), lg (80px), xl (120px)
- Border: 2px white (for contrast on colored backgrounds)
- Default: Generated avatars with gradient backgrounds (8 presets)

**Comment Input Bar**:
- Fixed bottom bar, white background
- Avatar (32px) + Text input + Send button
- Send button: Primary color icon, disabled when empty
- Padding: md, border top: 1px border color

### Visual Design
- **Icons**: Feather icons from @expo/vector-icons exclusively
- **No Emojis**: Use icons for all UI elements
- **Touch Feedback**: All interactive elements have opacity change (activeOpacity: 0.7)
- **Shadows**: Only for floating elements (FAB, modals)
- **Images**: Rounded corners (8px) for post images, circular for avatars
- **Animations**: Smooth spring animations for LOL button, fade transitions for screens

### Critical Assets
1. **App Icon**: "TakerLOL" logo (minimalist, geometric, primary color)
2. **Avatar Presets** (8 total): Abstract gradient avatars in different color combinations:
   - Coral to orange gradient
   - Blue to purple gradient
   - Green to teal gradient
   - Pink to red gradient
   - Purple to blue gradient
   - Yellow to orange gradient
   - Teal to blue gradient
   - Red to pink gradient
3. **Empty States**: Simple icon + text illustrations for:
   - No posts in feed
   - No search results
   - No notifications

### Accessibility
- Minimum touch target: 44x44pt
- Color contrast ratio: 4.5:1 for text
- Screen reader labels for all interactive elements
- Haptic feedback for important actions (LOL, follow, post)
- Keyboard navigation support for text inputs
- Image alt text required for all uploaded images