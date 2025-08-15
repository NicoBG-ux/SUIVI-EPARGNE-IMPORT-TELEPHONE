import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1F2937', padding: 10 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 20, marginBottom: 8, textAlign: 'center' },
  subHeader: { color: '#9CA3AF', textAlign: 'center', marginBottom: 16 },
  bold: { fontWeight: 'bold', color: '#fff' },
  card: { backgroundColor: '#374151', borderRadius: 12, padding: 12, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  label: { color: '#9CA3AF', fontSize: 14 },
  input: { backgroundColor: '#1F2937', color: '#fff', borderRadius: 8, padding: 8, marginBottom: 8, borderWidth: 1, borderColor: '#5CC8FF' },
  inputGroup: { flex: 1, marginRight: 8 },
  row: { flexDirection: 'row', marginBottom: 8 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  status: { color: '#5CC8FF', textAlign: 'center', marginTop: 8 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  monthRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  gap: { fontWeight: 'bold', padding: 4, borderRadius: 6, textAlign: 'center' },
  gapPos: { backgroundColor: '#22c55e33', color: '#22c55e' },
  gapNeg: { backgroundColor: '#eab30833', color: '#eab308' },
});