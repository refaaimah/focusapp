import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { spacing, typography, borderRadius, shadows, componentStyles, layout } from './designSystem';

export const reportsStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContainer: { paddingHorizontal: layout.screenPaddingH, paddingTop: layout.screenPaddingV, paddingBottom: layout.screenPaddingBottom },
  container: { paddingHorizontal: layout.screenPaddingH, paddingTop: layout.screenPaddingV, paddingBottom: layout.screenPaddingBottom },
  
  headerRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: spacing.lg },
  header: { ...typography.h2, color: colors.text },
  
  optionCard: { ...componentStyles.card, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, marginBottom: spacing.lg },
  optionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.md, gap: spacing.md },
  optionRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  optionDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  optionText: { ...typography.caption, color: colors.subtext },
  optionTextActive: { ...typography.caption, color: colors.text, fontWeight: '700' },
  
  statsRow: { flexDirection: 'row', gap: spacing.lg, marginBottom: spacing.xl },
  cardTitle: { ...typography.label, color: colors.subtext, marginBottom: spacing.sm },
  cardValue: { ...typography.h3, color: colors.text },
  
  chartContainer: { 
    backgroundColor: colors.background, 
    borderRadius: borderRadius.lg, 
    padding: spacing.lg, 
    marginBottom: spacing.xl, 
    elevation: 1, 
    borderWidth: 1, 
    borderColor: colors.border 
  },
  chartTitle: { ...typography.h4, color: colors.text, marginBottom: spacing.lg, textAlign: 'center' },
  
  graphStyle: { borderRadius: borderRadius.lg },
  noData: { textAlign: 'center', ...typography.caption, color: colors.subtext, marginVertical: spacing.xl, fontStyle: 'italic' },
  
  // History Section
  historySection: { marginTop: spacing.xl },
  historyHeader: { marginBottom: spacing.lg },
  historyTitle: { ...typography.h3, color: colors.text },
  historySubtitle: { ...typography.caption, color: colors.subtext, marginTop: spacing.sm },
  
  actionRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  actionBtn: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: spacing.sm, 
    ...componentStyles.buttonBase,
  },
  seedBtn: { backgroundColor: colors.primary },
  deleteBtn: { backgroundColor: colors.danger },
  actionText: { ...componentStyles.buttonText, color: colors.background },
  
  statGrid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  statCard: { 
    flex: 1, 
    ...componentStyles.card, 
    padding: spacing.md 
  },
  statLabel: { ...typography.label, color: colors.subtext, marginBottom: spacing.sm },
  statValue: { ...typography.h4, color: colors.text },
  
  timeline: { marginTop: spacing.lg },
  dayCard: { marginBottom: spacing.lg, borderRadius: borderRadius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, ...shadows.sm },
  dayHeader: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  dayTitle: { ...typography.h4, color: colors.text },
  dayMeta: { ...typography.captionSmall, color: colors.subtext, marginTop: spacing.sm },
  badge: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, backgroundColor: colors.primary, borderRadius: borderRadius.md, marginLeft: spacing.md },
  badgeText: { ...typography.captionSmall, fontWeight: '700', color: colors.background },
  
  itemRow: { paddingVertical: spacing.md, paddingHorizontal: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', borderBottomWidth: 1, borderBottomColor: colors.border },
  itemRowLast: { borderBottomWidth: 0 },
  itemInfo: { flex: 1 },
  itemCat: { ...typography.bodyBold, color: colors.text },
  itemDate: { ...typography.captionSmall, color: colors.subtext, marginTop: spacing.xs },
  itemDuration: { ...typography.bodyBold, color: colors.primary },
  itemLoss: { ...typography.captionSmall, color: colors.danger, marginTop: spacing.xs }
});
