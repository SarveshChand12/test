import { avatarPalette } from '../theme';
import { Conversation, Message, User } from '../types';

const NAMES = [
  'Aroha Ngata',
  'Liam Chen',
  'Sofia Reyes',
  'Noah Petrov',
  'Amara Okafor',
  'Kai Tanaka',
  'Priya Sharma',
  'Diego Fernandez',
  'Elena Volkov',
  'Marcus Johnson',
  'Fatima Al-Sayed',
  'Ravi Kumar',
  'Isabella Rossi',
  'Tomasz Kowalski',
  'Layla Hassan',
  'Ethan Walker',
  'Mei Lin',
  'Sione Taufa',
  'Grace O\'Brien',
  'Andres Silva',
];

const OPENERS = [
  'Hey! How\'s it going?',
  'Yo, long time no talk!',
  'Hey, are you free this weekend?',
  'Morning! Did you see the news?',
  'Hi! Quick question for you.',
  'Hey hey, what\'s up?',
];

const REPLIES = [
  'Pretty good, just been busy with work.',
  'Not much, just chilling. You?',
  'Yeah I saw that, crazy right?',
  'Sure, what\'s up?',
  'I\'m good! How about you?',
  'Same old, same old.',
];

const CHAT_LINES = [
  'Haha that\'s hilarious 😂',
  'No way, really?',
  'I know right!',
  'Let me check and get back to you.',
  'Sounds like a plan!',
  'Can\'t wait 🙌',
  'Did you finish that thing yet?',
  'Almost done, just a bit more.',
  'Let\'s catch up soon',
  'Definitely, count me in',
  'I\'ll send you the details later',
  'Thanks so much for that!',
  'No problem at all',
  'What time works for you?',
  'How about 7pm?',
  '7pm works for me 👍',
  'See you then!',
  'On my way',
  'Running a bit late, sorry!',
  'No worries, take your time',
  'Just landed ✈️',
  'Welcome back!',
  'Miss you already',
  'Same here ❤️',
  'Check this out',
  'That looks amazing',
  'Where was that taken?',
  'Downtown, near the old bridge',
  'We should go there sometime',
  'Agreed!',
  'lol true',
  'Good morning ☀️',
  'Good night 🌙',
  'Happy birthday! 🎉',
  'Thank you!! 🥳',
  'Congrats on the new job!',
  'Appreciate it, means a lot',
  'Can you send me the file?',
  'Sending it now',
  'Got it, thanks',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function initialsFor(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function makeUser(id: string, name: string): User {
  const online = Math.random() < 0.35;
  const lastSeen = Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 48);
  return {
    id,
    name,
    initials: initialsFor(name),
    avatarColor: pick(avatarPalette),
    online,
    lastSeen,
  };
}

function makeMessages(userId: string): Message[] {
  const count = 6 + Math.floor(Math.random() * 20);
  const messages: Message[] = [];

  let currentTime = Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 6);
  let lastSender: string | null = null;

  for (let i = 0; i < count; i++) {
    const isMe = i === 0 ? Math.random() < 0.5 : Math.random() < 0.5;
    const senderId = isMe ? 'me' : userId;

    let text: string;
    if (i === 0) {
      text = pick(OPENERS);
    } else if (i === 1) {
      text = pick(REPLIES);
    } else {
      text = pick(CHAT_LINES);
    }

    currentTime += 1000 * 60 * (1 + Math.floor(Math.random() * 90));
    if (currentTime > Date.now()) currentTime = Date.now();

    messages.push({
      id: `${userId}-msg-${i}`,
      senderId,
      text,
      timestamp: currentTime,
      status: senderId === 'me' ? pick(['sent', 'delivered', 'read'] as const) : 'read',
    });
    lastSender = senderId;
  }

  if (lastSender === 'me' && messages.length > 0) {
    messages[messages.length - 1].status = pick(['sent', 'delivered', 'read'] as const);
  }

  return messages;
}

export function generateConversations(): Conversation[] {
  const shuffledNames = [...NAMES].sort(() => Math.random() - 0.5);

  return shuffledNames.map((name, index) => {
    const userId = `user-${index}`;
    const user = makeUser(userId, name);
    const messages = makeMessages(userId);

    const unreadCandidates = [...messages].reverse();
    let unreadCount = 0;
    for (const msg of unreadCandidates) {
      if (msg.senderId === 'me') break;
      if (Math.random() < 0.6) {
        unreadCount++;
      } else {
        break;
      }
    }
    if (Math.random() < 0.5) unreadCount = 0;

    return {
      id: `conv-${index}`,
      user,
      messages,
      unreadCount,
    };
  });
}
