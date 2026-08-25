export interface User {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  online: boolean;
  lastSeen: number;
}

export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  status: MessageStatus;
}

export interface Conversation {
  id: string;
  user: User;
  messages: Message[];
  unreadCount: number;
}
