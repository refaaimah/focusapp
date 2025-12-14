import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { spacing, typography, borderRadius, shadows, componentStyles, layout } from './designSystem';

export const historyStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: layout.screenPaddingH },
  
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg },
  header: { ...typography.h2, color: colors.text },
  subtitle: { ...typography.caption, color: colors.subtext },
  
  headerIconBtn: { width: 44, height: 44, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, ...shadows.sm },
  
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

  statGrid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
  statCard: { 
    flex: 1, 
    ...componentStyles.card,
    padding: spacing.md,
  },
  statLabel: { ...typography.label, color: colors.subtext, marginBottom: spacing.sm },
  statValue: { ...typography.h3, color: colors.text },

  timeline: { marginTop: spacing.sm },
  dayCard: { 
    ...componentStyles.card,
    padding: spacing.lg, 
    marginBottom: spacing.lg,
  },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.lg, alignItems: 'center' },
  dayTitle: { ...typography.h4, color: colors.text },
  dayMeta: { ...typography.caption, color: colors.subtext, fontWeight: '600' },

  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemRowLast: { borderBottomWidth: 0 },
  itemInfo: { flex: 1 },
  itemCat: { ...typography.bodyBold, color: colors.text },
  itemDate: { ...typography.captionSmall, color: colors.subtext, marginTop: spacing.xs },
  itemDuration: { ...typography.bodyBold, color: colors.primary },
  itemLoss: { ...typography.captionSmall, color: colors.danger, marginTop: spacing.xs, textAlign: 'right' },

  badge: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: borderRadius.md, backgroundColor: colors.primary, marginLeft: spacing.md },
  badgeText: { ...typography.captionSmall, fontWeight: '700', color: colors.background },
});
