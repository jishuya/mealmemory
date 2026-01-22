import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme';

/**
 * @param {'default' | 'success' | 'error' | 'warning'} variant
 */
export function Badge({ children, variant = 'default' }) {
  return (
    <View style={[styles.badge, styles[variant]]}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.radius.full,
  },
  default: {
    backgroundColor: theme.colors.surface,
  },
  success: {
    backgroundColor: theme.colors.success,
  },
  error: {
    backgroundColor: theme.colors.error,
  },
  warning: {
    backgroundColor: theme.colors.warning,
  },
  text: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: '600',
    color: theme.colors.white,
  },
});
