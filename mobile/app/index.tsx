import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, mockAlerts, securityScore } from '@/constants/theme';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>Security Score</Text>
        <Text style={styles.scoreValue}>{securityScore}</Text>
        <Text style={styles.scoreHint}>Posture improving</Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Analysis</Text>
      <View style={styles.quickRow}>
        {['URL', 'Email', 'Log', 'Command'].map((item) => (
          <TouchableOpacity key={item} style={styles.quickBtn}>
            <Text style={styles.quickText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Recent Alerts</Text>
      {mockAlerts.map((alert) => (
        <View key={alert.id} style={styles.alertCard}>
          <View style={styles.alertHeader}>
            <Text style={styles.alertTitle}>{alert.title}</Text>
            <View style={[styles.badge, alert.severity === 'critical' && styles.badgeCritical]}>
              <Text style={styles.badgeText}>{alert.severity}</Text>
            </View>
          </View>
          <Text style={styles.alertTime}>{alert.time}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 32 },
  scoreCard: {
    backgroundColor: colors.panel,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  scoreLabel: { color: colors.muted, fontSize: 14 },
  scoreValue: { color: colors.text, fontSize: 56, fontWeight: '700', marginTop: 8 },
  scoreHint: { color: colors.green, fontSize: 13, marginTop: 4 },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '600', marginBottom: 12 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  quickBtn: {
    backgroundColor: colors.panel2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  quickText: { color: colors.blue, fontSize: 14, fontWeight: '500' },
  alertCard: {
    backgroundColor: colors.panel,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 8,
  },
  alertHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  alertTitle: { color: colors.text, fontSize: 14, fontWeight: '500', flex: 1 },
  badge: {
    backgroundColor: 'rgba(255,181,71,0.15)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeCritical: { backgroundColor: 'rgba(255,93,93,0.15)' },
  badgeText: { color: colors.amber, fontSize: 11, textTransform: 'uppercase' },
  alertTime: { color: colors.muted, fontSize: 12, marginTop: 6 },
});
