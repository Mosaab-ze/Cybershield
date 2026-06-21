import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors } from '@/constants/theme';

const prompts = [
  'Summarize today\'s critical alerts',
  'Explain phishing indicators',
  'Draft incident summary',
];

export default function AssistantScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'I can help interpret alerts and draft response summaries.' },
  ]);

  function send() {
    if (!message.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', content: message }]);
    setMessage('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Based on current telemetry, prioritize the phishing campaign and block correlated domains.' },
      ]);
    }, 600);
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.prompts} horizontal showsHorizontalScrollIndicator={false}>
        {prompts.map((p) => (
          <TouchableOpacity key={p} style={styles.promptChip} onPress={() => setMessage(p)}>
            <Text style={styles.promptText}>{p}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent}>
        {messages.map((msg, i) => (
          <View key={i} style={[styles.bubble, msg.role === 'user' && styles.userBubble]}>
            <Text style={styles.bubbleText}>{msg.content}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask a security question..."
          placeholderTextColor={colors.muted}
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={send}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  prompts: { maxHeight: 48, paddingHorizontal: 12, paddingTop: 8 },
  promptChip: {
    backgroundColor: colors.panel2,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  promptText: { color: colors.muted, fontSize: 12 },
  chat: { flex: 1 },
  chatContent: { padding: 16 },
  bubble: {
    backgroundColor: colors.panel,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    maxWidth: '85%',
  },
  userBubble: { backgroundColor: 'rgba(77,163,255,0.15)', alignSelf: 'flex-end' },
  bubbleText: { color: colors.text, fontSize: 14, lineHeight: 20 },
  inputRow: { flexDirection: 'row', padding: 12, gap: 8, borderTopWidth: 1, borderTopColor: colors.border },
  input: {
    flex: 1,
    backgroundColor: colors.panel,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  sendBtn: { backgroundColor: colors.blue, borderRadius: 12, paddingHorizontal: 16, justifyContent: 'center' },
  sendText: { color: '#fff', fontWeight: '600' },
});
