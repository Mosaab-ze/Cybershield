import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, mockAlerts } from '@/constants/theme';

export default function NotificationsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {mockAlerts.map((alert) => (
        <View key={alert.id} style={styles.card}>
          <Text style={styles.title}>{alert.title}</Text>
          <Text style={styles.time}>{alert.time}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16 },
  card: {
    backgroundColor: colors.panel,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 8,
  },
  title: { color: colors.text, fontSize: 14, fontWeight: '500' },
  time: { color: colors.muted, fontSize: 12, marginTop: 4 },
});
