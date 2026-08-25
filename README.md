# Viber Clone (Prototype)

A Viber-style chat app prototype built with Expo + React Native, populated
with randomly generated users and conversations for testing.

## Features

- Chat list screen with search, avatars, unread badges, and last-message
  previews (Viber purple theme).
- Individual chat screen with message bubbles, timestamps, read receipts,
  and a message composer.
- Random mock data: users, online/last-seen status, and multi-message
  conversation history generated on each app launch.
- Sending a message updates the chat list ordering and preview instantly.

## Running with Expo Go

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm start
   ```

3. Scan the QR code with the **Expo Go** app on your Android device (or
   press `a` to launch an Android emulator).

## Project structure

```
App.tsx                  Navigation + provider setup
src/
  components/             Avatar, ChatListItem, MessageBubble
  context/ChatContext.tsx Shared in-memory chat state
  data/mockData.ts        Random user + conversation generator
  navigation/types.ts     Stack navigator param types
  screens/                ChatListScreen, ChatScreen
  theme.ts                Colors / palette
  utils/formatTime.ts     Timestamp formatting helpers
```

All data is generated in memory and resets on app reload — there is no
backend yet.
