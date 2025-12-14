import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { spacing, typography, borderRadius, shadows, componentStyles, layout } from './designSystem';

export const homeStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContainer: { 
    alignItems: 'center', 
    paddingHorizontal: layout.screenPaddingH, 
    paddingTop: layout.screenPaddingV, 
    paddingBottom: layout.screenPaddingBottom,
  },
  
  header: { ...typography.h1, color: colors.text, marginBottom: spacing.xs },
  subtitle: { ...typography.caption, color: colors.subtext, marginBottom: spacing.lg },

  // Grid Selectors
  gridContainer: { width: '100%', marginBottom: spacing.lg },
  gridLabel: { ...typography.label, color: colors.subtext, marginBottom: spacing.sm },
  gridRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  gridItem: { 
    ...componentStyles.gridItem,
  },
  gridItemActive: { 
    ...componentStyles.gridItemActive,
  },
  gridText: { ...typography.caption, color: colors.text },
  gridTextActive: { ...typography.caption, color: colors.background },
  addGridItem: { borderColor: colors.accent, borderStyle: 'dashed' },
  addGridIcon: { color: colors.accent, fontSize: 20 },

  // Timer (circle)
  timerContainer: { marginBottom: spacing.xl, marginTop: spacing.sm, alignItems: 'center', justifyContent: 'center' },
  timerOuter: { width: 240, height: 240, justifyContent: 'center', alignItems: 'center' },
  timerCircle: { 
    width: 200, height: 200, borderRadius: 100, backgroundColor: colors.background, 
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: colors.border,
    ...shadows.md,
  },
  timerCircleActive: { borderWidth: 2, borderColor: colors.primary, backgroundColor: '#FAFAFA' },
  timerText: { fontSize: 48, fontWeight: '900', color: colors.text, fontVariant: ['tabular-nums'] },
  statusText: { ...typography.captionSmall, letterSpacing: 2, color: colors.subtext, marginTop: spacing.md, textTransform: 'uppercase' },
  progressWrap: { width: '100%', maxWidth: 240, alignItems: 'center', marginTop: spacing.lg },
  progressBar: { width: '100%', height: 4, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2, backgroundColor: colors.primary },
  progressLabel: { marginTop: spacing.sm, ...typography.captionSmall, color: colors.subtext },

  // Selector modal options
  selectContent: { width: '85%', ...componentStyles.card },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  optionText: { ...typography.bodyBold, color: colors.text },
  optionAdd: { gap: spacing.sm, borderBottomWidth: 0 },

  // Controls
  statsRow: { flexDirection: 'row', marginBottom: spacing.lg, alignItems: 'center', justifyContent: 'center', width: '100%', gap: spacing.md },
  statBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.primary, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: borderRadius.full },
  statLabel: { ...typography.captionSmall, color: colors.background, fontWeight: '900' },
  statChip: { backgroundColor: colors.border, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: borderRadius.md, borderWidth: 1, minWidth: 60, alignItems: 'center', borderColor: colors.border },
  statChipText: { ...typography.body, fontWeight: '900', color: colors.text },
  btnRow: { flexDirection: 'row', alignItems: 'center', width: '100%', gap: spacing.md, paddingHorizontal: layout.screenPaddingH, paddingVertical: spacing.lg, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
  resetBtn: { flex: 1, ...componentStyles.buttonBase, backgroundColor: colors.background, borderWidth: 2, borderColor: colors.danger },
  resetText: { ...componentStyles.buttonText, color: colors.danger },

  // Summary (modal)
  summaryOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', justifyContent: 'center', alignItems: 'center' },
  summaryContent: { width: '85%', ...componentStyles.card, ...shadows.lg },
  summaryTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  divider: { width: '100%', height: 1, backgroundColor: colors.divider, marginBottom: spacing.md },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: spacing.sm },
  summaryLabel: { ...typography.caption, color: colors.subtext },
  summaryValue: { ...typography.bodyBold, color: colors.text },
  summaryBtnRow: { flexDirection: 'row', marginTop: spacing.lg, gap: spacing.md, width: '100%' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', ...componentStyles.card, ...shadows.lg, padding: spacing.xl },
  modalTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.lg },
  input: { ...componentStyles.input, marginBottom: spacing.lg },
  modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.lg },
});
