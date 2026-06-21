import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors } from '@/constants/theme';

export default function AnalyzeScreen() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ score: number; severity: string } | null>(null);

  function analyze() {
    setResult({ score: 91, severity: 'critical' });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Paste URL, email, or command</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Enter suspicious content..."
        placeholderTextColor={colors.muted}
        value={input}
        onChangeText={setInput}
      />
      <TouchableOpacity style={styles.btn} onPress={analyze}>
        <Text style={styles.btnText}>Analyze</Text>
      </TouchableOpacity>
      {result ? (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>Threat Score: {result.score}</Text>
          <Text style={styles.resultSeverity}>Severity: {result.severity.toUpperCase()}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16 },
  label: { color: colors.muted, fontSize: 14, marginBottom: 8 },
  input: {
    backgroundColor: colors.panel,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    padding: 14,
    minHeight: 120,
    textAlignVertical: 'top',
    fontSize: 14,
  },
  btn: {
    backgroundColor: colors.blue,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  result: {
    marginTop: 20,
    backgroundColor: colors.panel,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.danger,
    padding: 16,
  },
  resultTitle: { color: colors.text, fontSize: 18, fontWeight: '600' },
  resultSeverity: { color: colors.danger, fontSize: 14, marginTop: 4 },
});
