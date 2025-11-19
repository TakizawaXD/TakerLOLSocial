# TakerLOL

A modern, mobile-first social network built with Expo and React Native. Share what makes you LOL with your friends!

## Features

- **Authentication**: Email/password sign-up and sign-in
- **User Profiles**: Customizable avatars, username, and bio
- **Posts**: Create posts with text and optional images
- **Feed**: Infinite scroll feed with posts from all users
- **LOL Reactions**: Like posts with animated LOL button
- **Comments**: Engage with posts through comments
- **Follow System**: Follow and unfollow other users
- **User Search**: Find users by username or bio
- **Notifications**: See when users LOL or comment on your posts
- **Responsive Design**: Beautiful mobile-first UI with liquid glass effects

## Technology Stack

- **Framework**: Expo SDK ~51.0.0
- **Language**: TypeScript
- **Navigation**: React Navigation 7+
- **State Management**: React Context API
- **Storage**: AsyncStorage for local persistence
- **UI Components**: Custom components with Feather icons
- **Animations**: React Native Reanimated with haptic feedback

## Project Structure

```
TakerLOL/
├── assets/                 # Images, icons, and avatars
│   ├── avatars/           # 8 preset gradient avatars
│   └── images/            # App icons and splash screen
├── components/            # Reusable UI components
│   ├── Avatar.tsx
│   ├── PostCard.tsx
│   ├── UserListItem.tsx
│   ├── NotificationItem.tsx
│   ├── FollowButton.tsx
│   ├── FloatingActionButton.tsx
│   └── ...
├── context/               # React Context providers
│   └── AuthContext.tsx
├── hooks/                 # Custom React hooks
│   ├── useTheme.ts
│   └── useScreenInsets.ts
├── navigation/            # Navigation configuration
│   ├── RootNavigator.tsx
│   ├── MainTabNavigator.tsx
│   ├── FeedStackNavigator.tsx
│   ├── SearchStackNavigator.tsx
│   ├── NotificationsStackNavigator.tsx
│   └── ProfileStackNavigator.tsx
├── screens/               # App screens
│   ├── AuthScreen.tsx
│   ├── FeedScreen.tsx
│   ├── SearchScreen.tsx
│   ├── NotificationsScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── PostDetailScreen.tsx
│   ├── CreatePostScreen.tsx
│   ├── UserProfileScreen.tsx
│   ├── EditProfileScreen.tsx
│   └── SettingsScreen.tsx
├── services/              # Business logic and data
│   └── dataService.ts
├── types/                 # TypeScript type definitions
│   └── index.ts
├── constants/             # Theme and design tokens
│   └── theme.ts
└── App.tsx                # Root component

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Scan the QR code with Expo Go app on your phone to view the app

## Usage

### Getting Started

1. **Sign Up**: Create a new account with email and password
2. **Set Up Profile**: Choose an avatar and add a bio
3. **Create Posts**: Tap the + button to create your first post
4. **Follow Users**: Search for users and follow them
5. **Engage**: LOL and comment on posts
6. **Explore**: Discover new users and content

### Key Features

#### Authentication
- Sign up with email and password
- Secure authentication with AsyncStorage
- Automatic session persistence

#### Posts
- Create posts with text (up to 500 characters)
- Attach images from your library
- Edit and delete your own posts
- View posts in chronological feed

#### Social Features
- LOL (like) posts with animated feedback
- Comment on posts
- Follow/unfollow users
- View follower and following counts

#### Profile
- Customize avatar from 8 preset options
- Edit username and bio
- View post history
- Manage settings

## Design System

### Colors
- **Primary**: #FF6B6B (Coral red)
- **Success**: #51CF66 (Green)
- **Background**: Dynamic (light/dark mode)
- **Text**: Adaptive with proper contrast

### Components
- Responsive cards with subtle borders
- Animated LOL button with haptic feedback
- Smooth transitions and gestures
- Native-feeling interactions

## Data Storage

The app uses AsyncStorage for local data persistence:
- User authentication state
- Posts and comments
- Following relationships
- Notifications

**Note**: This is a demo app. In production, you would use a real backend service like Firebase, Supabase, or a custom API.

## Future Enhancements

- [ ] Stories feature
- [ ] Direct messaging
- [ ] Hashtags and trending topics
- [ ] Video support
- [ ] Advanced notifications
- [ ] Analytics dashboard
- [ ] Post sharing
- [ ] Explore page

## Contributing

This is a demonstration project. Feel free to fork and customize it for your own needs!

## License

MIT License - Feel free to use this project for learning and personal projects.

## Support

For questions or issues, please open an issue on GitHub.

---

**TakerLOL** - Share what makes you LOL! 🎉
