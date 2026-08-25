import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Conversation } from '../types';
import { colors } from '../theme';
import { formatListTimestamp } from '../utils/formatTime';
import Avatar from './Avatar';

interface Props {
  conversation: Conversation;
  onPress: () => void;
}

export default function ChatListItem({ conversation, onPress }: Props) {
  const lastMessage = conversation.messages[conversation.messages.length - 1];
  const isUnread = conversation.unreadCount > 0;

  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Avatar
        initials={conversation.user.initials}
        color={conversation.user.avatarColor}
        online={conversation.user.online}
      />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {conversation.user.name}
          </Text>
          <Text style={[styles.time, isUnread && styles.timeUnread]}>
            {lastMessage ? formatListTimestamp(lastMessage.timestamp) : ''}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          <Text style={[styles.preview, isUnread && styles.previewUnread]} numberOfLines={1}>
            {lastMessage ? `${lastMessage.senderId === 'me' ? 'You: ' : ''}${lastMessage.text}` : 'No messages yet'}
          </Text>
          {isUnread ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {conversation.unreadCount > 99 ? '99+' : conversation.unreadCount}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.surface,
  },
  pressed: {
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    flexShrink: 1,
  },
  time: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 8,
  },
  timeUnread: {
    color: colors.primary,
    fontWeight: '600',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  preview: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
    marginRight: 8,
  },
  previewUnread: {
    color: colors.textPrimary,
    fontWeight: '500',
  },
  badge: {
    backgroundColor: colors.unreadBadge,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
