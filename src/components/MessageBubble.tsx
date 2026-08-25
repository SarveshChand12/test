import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Message } from '../types';
import { colors } from '../theme';
import { formatBubbleTime } from '../utils/formatTime';

interface Props {
  message: Message;
}

const STATUS_ICON: Record<Message['status'], string> = {
  sent: '✓',
  delivered: '✓✓',
  read: '✓✓',
};

export default function MessageBubble({ message }: Props) {
  const isMe = message.senderId === 'me';

  return (
    <View style={[styles.row, isMe ? styles.rowMe : styles.rowOther]}>
      <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
        <Text style={[styles.text, isMe ? styles.textMe : styles.textOther]}>{message.text}</Text>
        <View style={styles.meta}>
          <Text style={[styles.time, isMe ? styles.timeMe : styles.timeOther]}>
            {formatBubbleTime(message.timestamp)}
          </Text>
          {isMe ? (
            <Text style={[styles.status, message.status === 'read' && styles.statusRead]}>
              {STATUS_ICON[message.status]}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginVertical: 3,
    paddingHorizontal: 12,
  },
  rowMe: {
    justifyContent: 'flex-end',
  },
  rowOther: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  bubbleMe: {
    backgroundColor: colors.bubbleSent,
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    backgroundColor: colors.bubbleReceived,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  textMe: {
    color: colors.textOnPrimary,
  },
  textOther: {
    color: colors.textPrimary,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  time: {
    fontSize: 10,
  },
  timeMe: {
    color: 'rgba(255,255,255,0.75)',
  },
  timeOther: {
    color: colors.textSecondary,
  },
  status: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.75)',
    marginLeft: 4,
  },
  statusRead: {
    color: '#8FF7C6',
  },
});
