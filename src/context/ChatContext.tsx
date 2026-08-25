import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { generateConversations } from '../data/mockData';
import { Conversation, Message } from '../types';

interface ChatContextValue {
  conversations: Conversation[];
  getConversation: (id: string) => Conversation | undefined;
  sendMessage: (conversationId: string, text: string) => void;
  markRead: (conversationId: string) => void;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(() => generateConversations());

  const getConversation = useCallback(
    (id: string) => conversations.find((c) => c.id === id),
    [conversations],
  );

  const sendMessage = useCallback((conversationId: string, text: string) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== conversationId) return conv;
        const newMessage: Message = {
          id: `${conv.id}-msg-${conv.messages.length}-${Date.now()}`,
          senderId: 'me',
          text,
          timestamp: Date.now(),
          status: 'sent',
        };
        return { ...conv, messages: [...conv.messages, newMessage] };
      }),
    );
  }, []);

  const markRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => (conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv)),
    );
  }, []);

  const value = useMemo(
    () => ({ conversations, getConversation, sendMessage, markRead }),
    [conversations, getConversation, sendMessage, markRead],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
