import { StyleSheet } from 'react-native';

export const RADIUS = 28;

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0A0A0A' },
  card: {
    flex: 1,
    backgroundColor: '#000',
    borderRadius: RADIUS * 1.2,
    margin: 12,
    overflow: 'hidden',
  },
  titleWrap: { paddingHorizontal: 24, paddingTop: 40 },
  title: { color: '#fff', fontSize: 36, fontWeight: '800' },
  line: { width: '82%', height: 10, backgroundColor: '#1a1a1a', borderRadius: 8 },
  ctaRow: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  outlinedBtn: {
    borderWidth: 1.5,
    borderColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 999,
    backgroundColor: 'transparent',
  },
  outlinedText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  filledBtn: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
  },
  filledText: { color: '#000', fontWeight: '800', fontSize: 16 },
  curves: { position: 'absolute', right: -20, top: 40, opacity: 0.9 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
